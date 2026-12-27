#include "core/ProcessRunner.h"

#include "core/Text.h"

#include <QProcess>
#include <QStandardPaths>

namespace lke {

QString SystemProcessRunner::locate(const QString& program) const
{
    const auto path = QStandardPaths::findExecutable(program);
    // Administration tools are often missing from the PATH of a regular user.
    return path.isEmpty() ? QStandardPaths::findExecutable(program, {"/usr/sbin"_s, "/sbin"_s, "/usr/local/sbin"_s}) : path;
}

Result<ProcessOutput> SystemProcessRunner::run(const QString& program, const QStringList& arguments,
                                               int timeoutMs)
{
    const auto path = locate(program);
    if (path.isEmpty()) {
        return fail(ErrorCode::NotFound, "The program %1 is not installed."_s.arg(program));
    }
    QProcess process;
    auto environment = QProcessEnvironment::systemEnvironment();
    environment.insert("LC_ALL"_s, "C.UTF-8"_s);
    environment.insert("PAGER"_s, "cat"_s);
    process.setProcessEnvironment(environment);
    process.setStandardInputFile(QProcess::nullDevice());
    process.start(path, arguments);
    if (!process.waitForStarted(timeoutMs)) {
        return fail(ErrorCode::Process, "%1 could not start."_s.arg(program), process.errorString());
    }
    if (!process.waitForFinished(timeoutMs)) {
        process.kill();
        process.waitForFinished(1000);
        return fail(ErrorCode::Timeout, "%1 did not finish in time."_s.arg(program));
    }
    if (process.exitStatus() != QProcess::NormalExit) {
        return fail(ErrorCode::Process, "%1 stopped abnormally."_s.arg(program), process.errorString());
    }
    return ProcessOutput{process.exitCode(), process.readAllStandardOutput(), process.readAllStandardError()};
}

} // namespace lke
