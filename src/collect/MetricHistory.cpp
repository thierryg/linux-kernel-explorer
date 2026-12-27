#include "collect/MetricHistory.h"

#include <QDir>
#include <QFileInfo>

#include <algorithm>
#include <array>
#include <sqlite3.h>

namespace lke {
namespace {

/// Columns of the table, in the order of the statements.
constexpr std::array kFields{&HistoryPoint::cpu, &HistoryPoint::memory, &HistoryPoint::swap, &HistoryPoint::contextSwitches, &HistoryPoint::diskBytes,
                             &HistoryPoint::networkBytes, &HistoryPoint::gpu, &HistoryPoint::cpuPressure, &HistoryPoint::memoryPressure, &HistoryPoint::ioPressure};

struct StatementDeleter { void operator()(sqlite3_stmt* statement) const { sqlite3_finalize(statement); } };
using Statement = std::unique_ptr<sqlite3_stmt, StatementDeleter>;

std::unexpected<Error> databaseError(sqlite3* database)
{
    return fail(ErrorCode::Io, "The history could not be used."_s, QString::fromUtf8(sqlite3_errmsg(database)));
}

} // namespace

HistoryPoint historyPoint(const Snapshot& s, const Rates& r)
{
    HistoryPoint point;
    point.time = s.time.toSecsSinceEpoch();
    point.cpu = r.cpu.busy, point.memory = r.memoryUsedPercent, point.swap = r.swapUsedPercent, point.contextSwitches = r.contextSwitches;
    for (const auto& disk : r.disks) {
        point.diskBytes += disk.readBytes + disk.writeBytes;
    }
    for (const auto& interface : r.interfaces) {
        point.networkBytes += interface.name == "lo"_s ? 0 : interface.rxBytes + interface.txBytes;
    }
    for (const double load : r.gpuUtilization) {
        point.gpu = std::max(point.gpu, load);
    }
    point.cpuPressure = s.cpuPressure.some.avg10, point.memoryPressure = s.memoryPressure.some.avg10, point.ioPressure = s.ioPressure.some.avg10;
    return point;
}

Result<std::unique_ptr<MetricHistory>> MetricHistory::open(const QString& file)
{
    if (file != ":memory:"_s && !QDir().mkpath(QFileInfo(file).absolutePath())) {
        return fail(ErrorCode::Io, "Cannot create the directory of the history."_s);
    }
    sqlite3* database = nullptr;
    const int code = sqlite3_open_v2(file.toUtf8().constData(), &database, SQLITE_OPEN_READWRITE | SQLITE_OPEN_CREATE | SQLITE_OPEN_NOMUTEX, nullptr);
    std::unique_ptr<MetricHistory> history(new MetricHistory(database));
    if (code != SQLITE_OK) {
        return databaseError(database);
    }
    sqlite3_busy_timeout(database, 2000);
    const auto status = history->execute("PRAGMA journal_mode=WAL; PRAGMA synchronous=NORMAL;"
                                         "CREATE TABLE IF NOT EXISTS metrics(time INTEGER PRIMARY KEY, cpu REAL, memory REAL, swap REAL, switches REAL,"
                                         " disk REAL, network REAL, gpu REAL, cpu_psi REAL, memory_psi REAL, io_psi REAL) WITHOUT ROWID;");
    if (!status) {
        return std::unexpected(status.error());
    }
    return history;
}

MetricHistory::~MetricHistory()
{
    sqlite3_close(m_database);
}

Status MetricHistory::execute(const char* sql) const
{
    return sqlite3_exec(m_database, sql, nullptr, nullptr, nullptr) == SQLITE_OK ? Status{} : Status(databaseError(m_database));
}

Status MetricHistory::add(const Snapshot& snapshot, const Rates& rates)
{
    if (!rates.valid) {
        return {};
    }
    m_pending.append(historyPoint(snapshot, rates));
    if (m_pending.last().time - m_pending.first().time < kPeriodSeconds) {
        return {};
    }
    HistoryPoint mean;
    mean.gpu = 0;
    mean.time = m_pending.last().time;
    for (const auto field : kFields) {
        double sum = 0;
        for (const auto& point : m_pending) {
            sum += point.*field;
        }
        mean.*field = sum / static_cast<double>(m_pending.size());
    }
    m_pending.clear();
    if (m_written++ % 360 == 0) { // About once per hour.
        const auto sql = "DELETE FROM metrics WHERE time < %1"_s.arg(mean.time - qint64{kRetentionDays} * 86400);
        if (const auto status = execute(sql.toUtf8().constData()); !status) {
            return status;
        }
    }
    return insert(mean);
}

Status MetricHistory::insert(const HistoryPoint& point)
{
    sqlite3_stmt* raw = nullptr;
    if (sqlite3_prepare_v2(m_database, "INSERT OR REPLACE INTO metrics VALUES(?,?,?,?,?,?,?,?,?,?,?)", -1, &raw, nullptr) != SQLITE_OK) {
        return databaseError(m_database);
    }
    const Statement statement(raw);
    sqlite3_bind_int64(raw, 1, point.time);
    for (std::size_t i = 0; i < kFields.size(); ++i) {
        sqlite3_bind_double(raw, static_cast<int>(i) + 2, point.*kFields[i]);
    }
    return sqlite3_step(raw) == SQLITE_DONE ? Status{} : Status(databaseError(m_database));
}

Result<QList<HistoryPoint>> MetricHistory::since(qint64 time, int maximum) const
{
    sqlite3_stmt* raw = nullptr;
    const char* sql = "SELECT MAX(time),AVG(cpu),AVG(memory),AVG(swap),AVG(switches),AVG(disk),AVG(network),AVG(gpu),AVG(cpu_psi),AVG(memory_psi),AVG(io_psi)"
                      " FROM metrics WHERE time>=?1 GROUP BY (time-?1)/?2 ORDER BY 1";
    if (sqlite3_prepare_v2(m_database, sql, -1, &raw, nullptr) != SQLITE_OK) {
        return databaseError(m_database);
    }
    const Statement statement(raw);
    const qint64 span = std::max<qint64>(1, QDateTime::currentSecsSinceEpoch() - time);
    sqlite3_bind_int64(raw, 1, time);
    sqlite3_bind_int64(raw, 2, std::max<qint64>(1, span / std::max(1, maximum)));
    QList<HistoryPoint> result;
    while (sqlite3_step(raw) == SQLITE_ROW) {
        HistoryPoint point;
        point.time = sqlite3_column_int64(raw, 0);
        for (std::size_t i = 0; i < kFields.size(); ++i) {
            point.*kFields[i] = sqlite3_column_double(raw, static_cast<int>(i) + 1);
        }
        result.append(point);
    }
    return result;
}

} // namespace lke
