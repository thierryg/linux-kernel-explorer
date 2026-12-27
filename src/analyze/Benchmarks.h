/// @file Benchmarks.h
/// Short measurements that tell whether the machine reaches its potential.
#pragma once

#include "core/Result.h"

#include <QList>

#include <atomic>
#include <functional>

namespace lke {

struct LatencyReport
{
    QList<double> samplesUs; ///< Sorted wake-up delays.
    bool realTime{false};    ///< True when the thread ran with SCHED_FIFO.
    [[nodiscard]] double percentile(double percent) const;
    [[nodiscard]] double maximum() const { return samplesUs.isEmpty() ? 0 : samplesUs.last(); }
};

struct BenchmarkReport
{
    LatencyReport wakeUp;            ///< Same principle as cyclictest.
    double contextSwitchUs{0};       ///< Round trip through two pipes, divided by two.
    double memoryCopyBytes{0};       ///< Bytes copied per second by one thread.
    double singleThreadScore{0};     ///< Iterations per second of one thread.
    double allThreadsScore{0};
    int threads{0};
    [[nodiscard]] double scaling() const { return singleThreadScore > 0 ? allThreadsScore / singleThreadScore : 0; }
};

/// Sleeps `count` times for `intervalUs` and measures how late the thread wakes up.
[[nodiscard]] LatencyReport measureWakeUpLatency(int count, int intervalUs, const std::atomic_bool& cancelled);
[[nodiscard]] Result<double> measureContextSwitch(int iterations);
[[nodiscard]] double measureMemoryCopy();
/// Integer and floating point work during `milliseconds`, on `threads` threads.
[[nodiscard]] double measureComputation(int threads, int milliseconds);

/// Runs everything in about six seconds. `progress` receives values from 0 to 100.
[[nodiscard]] BenchmarkReport runBenchmarks(const std::function<void(int)>& progress, const std::atomic_bool& cancelled);

} // namespace lke
