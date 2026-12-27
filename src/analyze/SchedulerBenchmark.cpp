#include "analyze/SchedulerBenchmark.h"

#include "tuning/TuningService.h"

#include <QFile>
#include <QRegularExpression>
#include <QStorageInfo>

#include <algorithm>
#include <cerrno>
#include <chrono>
#include <cmath>
#include <cstdlib>
#include <cstring>
#include <ctime>
#include <fcntl.h>
#include <random>
#include <sched.h>
#include <sys/stat.h>
#include <sys/sysmacros.h>
#include <thread>
#include <unistd.h>
#include <vector>

namespace lke {
namespace {

using Clock = std::chrono::steady_clock;
using Kind = TrialMetric::Kind;

constexpr qint64 kFileSize = 256LL * 1024 * 1024;
constexpr std::size_t kSmallBlock = 4096, kLargeBlock = 1024 * 1024;

double microseconds(Clock::duration duration)
{
    return std::chrono::duration<double, std::micro>(duration).count();
}

double percentile(std::vector<double>& values, double percent)
{
    if (values.empty()) {
        return 0;
    }
    std::ranges::sort(values);
    return values[static_cast<std::size_t>(percent / 100.0 * static_cast<double>(values.size() - 1))];
}

struct AlignedDeleter { void operator()(void* memory) const { std::free(memory); } };
using AlignedBuffer = std::unique_ptr<char, AlignedDeleter>;

AlignedBuffer alignedBuffer(std::size_t size)
{
    AlignedBuffer buffer(static_cast<char*>(std::aligned_alloc(4096, size))); // O_DIRECT needs it.
    if (buffer) {
        // Pseudo random content: a compressing disk must not cheat.
        std::minstd_rand random(42);
        for (std::size_t i = 0; i + sizeof(quint32) <= size; i += sizeof(quint32)) {
            const auto value = static_cast<quint32>(random());
            std::memcpy(buffer.get() + i, &value, sizeof(value));
        }
    }
    return buffer;
}

std::vector<double> randomReads(int file, Clock::time_point end, unsigned seed, const std::atomic_bool& cancelled)
{
    std::vector<double> delays;
    const auto buffer = alignedBuffer(kSmallBlock);
    std::mt19937_64 random(seed);
    std::uniform_int_distribution<qint64> block(0, kFileSize / qint64{kSmallBlock} - 1);
    while (buffer && !cancelled) {
        const auto start = Clock::now();
        if (start >= end || ::pread(file, buffer.get(), kSmallBlock, block(random) * qint64{kSmallBlock}) != static_cast<ssize_t>(kSmallBlock)) {
            break;
        }
        delays.push_back(microseconds(Clock::now() - start));
    }
    return delays;
}

qint64 sequentialWrites(int file, Clock::time_point end, const std::atomic_bool& cancelled)
{
    const auto buffer = alignedBuffer(kLargeBlock);
    qint64 written = 0;
    while (buffer && !cancelled && Clock::now() < end) {
        if (::pwrite(file, buffer.get(), kLargeBlock, written % kFileSize) != static_cast<ssize_t>(kLargeBlock)) {
            break;
        }
        written += qint64{kLargeBlock};
    }
    return written;
}

} // namespace

QString metricName(Kind kind)
{
    switch (kind) {
    case Kind::Latency: return Tr::tr("Median latency");
    case Kind::TailLatency: return Tr::tr("Latency (99 %)");
    case Kind::LoadedLatency: return Tr::tr("Latency under load (99 %)");
    case Kind::Throughput: return Tr::tr("Operations");
    case Kind::Bandwidth: return Tr::tr("Bandwidth");
    }
    return {};
}

QString TrialMetric::text() const
{
    return lowerIsBetter() ? text::formatNanoseconds(value * 1000) : kind == Kind::Bandwidth ? text::formatBytes(value) + "/s"_s : text::formatCount(value) + "/s"_s;
}

Result<QList<TrialResult>> runTrials(const QList<Trial>& trials, const TrialEnvironment& environment, const Measurement& measure,
                                     const std::function<void(int)>& progress, const std::atomic_bool& cancelled)
{
    QList<TrialResult> results;
    for (qsizetype i = 0; i < trials.size() && !cancelled; ++i) {
        progress(static_cast<int>(100 * i / trials.size()));
        TrialResult result{trials[i], {}, {}};
        QString transaction;
        if (!trials[i].changes.isEmpty()) {
            const auto applied = environment.apply(trials[i].changes);
            if (!applied) {
                result.error = applied.error().message;
                results.append(result);
                continue;
            }
            transaction = *applied;
        }
        if (auto metrics = measure(trials[i])) {
            result.metrics = std::move(*metrics);
        } else {
            result.error = metrics.error().message;
        }
        results.append(result);
        if (!transaction.isEmpty()) {
            // Continuing on unknown settings would give wrong results.
            if (const auto status = environment.undo(transaction); !status) {
                return fail(ErrorCode::Integrity, Tr::tr("The original settings could not be restored after the trial %1. Undo the last change in the history.").arg(trials[i].name), status.error().fullText());
            }
        }
    }
    progress(100);
    return results;
}

TrialRanking rankTrials(const QList<TrialResult>& results, Workload workload)
{
    const bool latency = workload != Workload::Server;
    const QHash<Kind, double> weights = latency ? QHash<Kind, double>{{Kind::Latency, 0.15}, {Kind::TailLatency, 0.25}, {Kind::LoadedLatency, 0.45}, {Kind::Throughput, 0.1}, {Kind::Bandwidth, 0.05}}
                                                : QHash<Kind, double>{{Kind::Latency, 0.1}, {Kind::TailLatency, 0.1}, {Kind::LoadedLatency, 0.15}, {Kind::Throughput, 0.4}, {Kind::Bandwidth, 0.25}};
    QHash<Kind, double> best;
    for (const auto& result : results) {
        for (const auto& metric : result.metrics) {
            auto& reference = best[metric.kind];
            reference = reference == 0 ? metric.value : metric.lowerIsBetter() ? std::min(reference, metric.value) : std::max(reference, metric.value);
        }
    }
    TrialRanking ranking;
    double highest = 0, current = 0;
    for (const auto& result : results) {
        // Weighted geometric mean of the ratios to the best value: no unit dominates.
        double sum = 0, weight = 0;
        for (const auto& metric : result.metrics) {
            const double reference = best.value(metric.kind);
            if (metric.value > 0 && reference > 0) {
                const double ratio = metric.lowerIsBetter() ? reference / metric.value : metric.value / reference;
                sum += weights.value(metric.kind) * std::log(ratio);
                weight += weights.value(metric.kind);
            }
        }
        const double score = weight > 0 ? 100.0 * std::exp(sum / weight) : 0;
        ranking.scores.append(score);
        if (score > highest) {
            highest = score;
            ranking.best = result.trial.name;
        }
        if (result.trial.current) {
            current = score;
        }
    }
    ranking.gainPercent = current > 0 ? 100.0 * (highest / current - 1.0) : 0;
    ranking.significant = ranking.gainPercent >= 10;
    return ranking;
}

QString conclusion(const QList<TrialResult>& results, const TrialRanking& ranking)
{
    const auto measured = std::ranges::count_if(results, [](const auto& result) { return result.error.isEmpty() && !result.metrics.isEmpty(); });
    if (measured < 2) {
        return Tr::tr("Nothing can be compared: only %1 configuration could be measured.").arg(measured);
    }
    const auto current = std::ranges::find_if(results, [](const auto& result) { return result.trial.current; });
    if (current != results.end() && current->trial.name == ranking.best) {
        return Tr::tr("Keep the current configuration: %1 has the best result.").arg(ranking.best);
    }
    return ranking.significant ? Tr::tr("%1 is %2 % better than the current configuration.").arg(ranking.best).arg(ranking.gainPercent, 0, 'f', 0)
                               : Tr::tr("Keep the current configuration: the difference with %1 is within the noise.").arg(ranking.best);
}

QStringList disksOf(const IFileSystem& files, const QString& directory)
{
    struct stat info{};
    if (::stat(QFile::encodeName(directory).constData(), &info) != 0) {
        return {};
    }
    auto number = "%1:%2"_s.arg(major(info.st_dev)).arg(minor(info.st_dev));
    if (major(info.st_dev) == 0) {
        // Btrfs and ZFS use anonymous numbers: the mounted device gives the real one.
        const auto device = QStorageInfo(directory).device();
        if (::stat(device.constData(), &info) != 0 || !S_ISBLK(info.st_mode)) {
            return {};
        }
        number = "%1:%2"_s.arg(major(info.st_rdev)).arg(minor(info.st_rdev));
    }
    QStringList result, queue{files.canonical("/sys/dev/block/"_s + number)};
    while (!queue.isEmpty()) {
        const auto path = queue.takeFirst();
        if (path.isEmpty()) {
            continue;
        }
        const auto slaves = files.list(path + "/slaves"_s);
        for (const auto& slave : slaves) {
            queue.append(files.canonical("/sys/class/block/"_s + slave));
        }
        if (slaves.isEmpty()) {
            const auto disk = files.exists(path + "/partition"_s) ? path.section(QLatin1Char('/'), -2, -2) : path.section(QLatin1Char('/'), -1);
            if (!result.contains(disk)) {
                result.append(disk);
            }
        }
    }
    return result;
}

QList<Trial> ioTrials(const IFileSystem& files, const QString& disk)
{
    const auto path = "/sys/block/%1/queue/scheduler"_s.arg(disk);
    const auto content = files.text(path);
    const auto selected = selectedValue(content);
    QList<Trial> result;
    for (auto name : text::words(content)) {
        name.remove(QLatin1Char('[')).remove(QLatin1Char(']'));
        const bool current = name == selected;
        const Trial trial{name, current, current ? QList<TuningChange>{} : QList<TuningChange>{{path, name}}, SchedPolicy::Other, 0};
        current ? result.prepend(trial) : result.append(trial);
    }
    return result;
}

QList<Trial> processTrials(const IFileSystem& files)
{
    QList<Trial> result{{policyName(SchedPolicy::Other), true, {}, SchedPolicy::Other, 0},
                        {policyName(SchedPolicy::Batch), false, {}, SchedPolicy::Batch, 0},
                        {policyName(SchedPolicy::RoundRobin) + " 50"_s, false, {}, SchedPolicy::RoundRobin, 50},
                        {policyName(SchedPolicy::Fifo) + " 50"_s, false, {}, SchedPolicy::Fifo, 50}};
    const auto governor = ReadinessChecker::governorOf(files);
    if (!governor.fix.isEmpty()) {
        result.append({Tr::tr("Governor performance"), false, governor.fix, SchedPolicy::Other, 0});
    }
    // debugfs is closed to regular users: the names are proposed, and the helper decides.
    const auto debug = "/sys/kernel/debug/sched/"_s;
    for (const auto& mode : {"none"_s, "voluntary"_s, "full"_s}) {
        result.append({Tr::tr("Preemption %1").arg(mode), false, {{debug + "preempt"_s, mode}}, SchedPolicy::Other, 0});
    }
    for (const auto& [name, slice] : {std::pair{"0.7 ms"_s, "700000"_s}, {"3 ms"_s, "3000000"_s}, {"8 ms"_s, "8000000"_s}}) {
        result.append({Tr::tr("Time slice %1").arg(name), false, {{debug + "base_slice_ns"_s, slice}}, SchedPolicy::Other, 0});
    }
    return result;
}

constexpr int kRounds = 3;

Result<QList<TrialMetric>> measureIo(const QString& directory, int millisecondsPerTest, const std::atomic_bool& cancelled)
{
    if (QStorageInfo(directory).bytesAvailable() < 4 * kFileSize) {
        return fail(ErrorCode::Io, Tr::tr("The test needs 1 GiB of free space."));
    }
    auto name = QFile::encodeName(directory + "/lke-bench-XXXXXX"_s);
    const int file = ::mkostemp(name.data(), O_DIRECT | O_CLOEXEC);
    if (file < 0) {
        return fail(ErrorCode::Io, Tr::tr("Direct I/O is not possible in %1: %2").arg(directory, QString::fromLocal8Bit(std::strerror(errno))));
    }
    ::unlink(name.constData()); // The space is freed even if the program stops abruptly.
    const std::unique_ptr<const int, void (*)(const int*)> guard(&file, [](const int* descriptor) { ::close(*descriptor); });

    const auto buffer = alignedBuffer(kLargeBlock);
    for (qint64 offset = 0; offset < kFileSize && !cancelled; offset += qint64{kLargeBlock}) {
        if (!buffer || ::pwrite(file, buffer.get(), kLargeBlock, offset) != static_cast<ssize_t>(kLargeBlock)) {
            return fail(ErrorCode::Io, Tr::tr("The test file could not be written."));
        }
    }
    ::fdatasync(file);

    const auto duration = std::chrono::milliseconds(std::max(1, millisecondsPerTest / kRounds));
    // One stall of the disk must not decide the result: the median of several rounds is kept.
    QHash<Kind, std::vector<double>> rounds;
    for (int round = 0; round < kRounds && !cancelled; ++round) {
        QList<TrialMetric> metrics;
        auto alone = randomReads(file, Clock::now() + duration, 1, cancelled);
        metrics.append({Kind::Latency, percentile(alone, 50)});
        metrics.append({Kind::TailLatency, percentile(alone, 99)});

        { // Many readers: number of operations.
            constexpr int kReaders = 16;
            std::vector<std::thread> threads;
            std::atomic<quint64> operations{0};
            const auto start = Clock::now();
            for (int i = 0; i < kReaders; ++i) {
                threads.emplace_back([&, i] { operations += randomReads(file, start + duration, static_cast<unsigned>(i) + 10U, cancelled).size(); });
            }
            for (auto& thread : threads) {
                thread.join();
            }
            metrics.append({Kind::Throughput, static_cast<double>(operations.load()) * 1e6 / microseconds(Clock::now() - start)});
        }
        { // One reader during writes. This is where the I/O schedulers differ most.
            constexpr int kWriters = 4;
            std::vector<std::thread> threads;
            std::atomic<qint64> bytes{0};
            const auto start = Clock::now();
            for (int i = 0; i < kWriters; ++i) {
                threads.emplace_back([&] { bytes += sequentialWrites(file, start + duration, cancelled); });
            }
            auto loaded = randomReads(file, start + duration, 99, cancelled);
            for (auto& thread : threads) {
                thread.join();
            }
            metrics.append({Kind::Bandwidth, static_cast<double>(bytes.load()) * 1e6 / microseconds(Clock::now() - start)});
            metrics.append({Kind::LoadedLatency, percentile(loaded, 99)});
        }
        for (const auto& metric : std::as_const(metrics)) {
            rounds[metric.kind].push_back(metric.value);
        }
    }
    if (cancelled) {
        return fail(ErrorCode::Conflict, Tr::tr("The measurement was interrupted."));
    }
    QList<TrialMetric> metrics;
    for (const auto kind : {Kind::Latency, Kind::TailLatency, Kind::Throughput, Kind::Bandwidth, Kind::LoadedLatency}) {
        metrics.append({kind, percentile(rounds[kind], 50)});
    }
    return metrics;
}

Result<QList<TrialMetric>> measureScheduling(const Trial& trial, int milliseconds, const std::atomic_bool& cancelled)
{
    const auto processors = std::max(1U, std::thread::hardware_concurrency());
    std::atomic_bool stop{false};
    std::atomic<quint64> work{0};
    std::vector<std::thread> load;
    // One ordinary busy thread per CPU, as during a build or in a loaded game.
    for (unsigned i = 0; i < processors; ++i) {
        load.emplace_back([&stop, &work] {
            quint64 state = 88172645463325252ULL, iterations = 0;
            while (!stop) {
                for (int step = 0; step < 1000; ++step) {
                    state ^= state << 13U, state ^= state >> 7U, state ^= state << 17U;
                }
                ++iterations;
            }
            work += iterations + (state & 1U);
        });
    }
    std::vector<double> delays;
    int failure = 0;
    const auto start = Clock::now();
    std::thread probe([&] {
        sched_param parameter{};
        parameter.sched_priority = trial.priority;
        if (trial.policy != SchedPolicy::Other && ::sched_setscheduler(0, static_cast<int>(trial.policy), &parameter) != 0) {
            failure = errno;
            return;
        }
        while (!cancelled && Clock::now() - start < std::chrono::milliseconds(milliseconds)) {
            const auto expected = Clock::now() + std::chrono::milliseconds(1);
            const auto target = std::chrono::duration_cast<std::chrono::nanoseconds>(expected.time_since_epoch()).count();
            const timespec wake{static_cast<time_t>(target / 1'000'000'000), static_cast<long>(target % 1'000'000'000)};
            ::clock_nanosleep(CLOCK_MONOTONIC, TIMER_ABSTIME, &wake, nullptr);
            delays.push_back(microseconds(Clock::now() - expected));
        }
    });
    probe.join();
    const double seconds = microseconds(Clock::now() - start) / 1e6;
    stop = true;
    for (auto& thread : load) {
        thread.join();
    }
    if (failure == EPERM) {
        return fail(ErrorCode::Denied, Tr::tr("Real-time policies need a privilege. Run: sudo lke-cli bench-process"));
    }
    if (failure != 0 || cancelled) {
        return fail(ErrorCode::Conflict, Tr::tr("The measurement was interrupted."));
    }
    return QList<TrialMetric>{{Kind::Latency, percentile(delays, 50)}, {Kind::LoadedLatency, percentile(delays, 99)}, {Kind::Throughput, static_cast<double>(work.load()) * 1000.0 / seconds}};
}

} // namespace lke
