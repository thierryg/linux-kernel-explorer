#include "analyze/Benchmarks.h"

#include "core/Text.h"

#include <algorithm>
#include <chrono>
#include <cstring>
#include <ctime>
#include <memory>
#include <sched.h>
#include <thread>
#include <unistd.h>
#include <vector>

namespace lke {
namespace {

using Clock = std::chrono::steady_clock;

double secondsSince(Clock::time_point start)
{
    return std::chrono::duration<double>(Clock::now() - start).count();
}

qint64 nanoseconds(const timespec& time)
{
    return qint64{time.tv_sec} * 1'000'000'000 + time.tv_nsec;
}

} // namespace

double LatencyReport::percentile(double percent) const
{
    if (samplesUs.isEmpty()) {
        return 0;
    }
    const auto index = static_cast<qsizetype>(percent / 100.0 * static_cast<double>(samplesUs.size() - 1) + 0.5);
    return samplesUs[std::clamp<qsizetype>(index, 0, samplesUs.size() - 1)];
}

LatencyReport measureWakeUpLatency(int count, int intervalUs, const std::atomic_bool& cancelled)
{
    LatencyReport report;
    // A thread of its own: its real-time priority ends with it.
    std::thread([&] {
        sched_param priority{};
        priority.sched_priority = 80;
        report.realTime = ::sched_setscheduler(0, SCHED_FIFO, &priority) == 0;
        report.samplesUs.reserve(count);
        timespec next{};
        ::clock_gettime(CLOCK_MONOTONIC, &next);
        for (int i = 0; i < count && !cancelled; ++i) {
            const qint64 target = nanoseconds(next) + qint64{intervalUs} * 1000;
            next.tv_sec = static_cast<time_t>(target / 1'000'000'000);
            next.tv_nsec = static_cast<long>(target % 1'000'000'000);
            ::clock_nanosleep(CLOCK_MONOTONIC, TIMER_ABSTIME, &next, nullptr);
            timespec now{};
            ::clock_gettime(CLOCK_MONOTONIC, &now);
            report.samplesUs.append(static_cast<double>(nanoseconds(now) - target) / 1000.0);
            if (nanoseconds(now) > target + qint64{intervalUs} * 1000) {
                next = now; // A long delay is counted once, not for each missed period.
            }
        }
    }).join();
    std::ranges::sort(report.samplesUs);
    return report;
}

Result<double> measureContextSwitch(int iterations)
{
    int request[2], answer[2];
    if (::pipe(request) != 0) {
        return fail(ErrorCode::Io, "A pipe could not be created."_s);
    }
    if (::pipe(answer) != 0) {
        ::close(request[0]), ::close(request[1]);
        return fail(ErrorCode::Io, "A pipe could not be created."_s);
    }
    // Both threads share one CPU: each message then costs a real context switch.
    const auto pin = [cpu = ::sched_getcpu()] {
        cpu_set_t set;
        CPU_ZERO(&set);
        CPU_SET(static_cast<unsigned>(std::max(0, cpu)), &set);
        (void)::sched_setaffinity(0, sizeof(set), &set);
    };
    double seconds = 0;
    bool valid = true;
    std::thread echo([&] {
        pin();
        char byte = 0;
        while (::read(request[0], &byte, 1) == 1 && ::write(answer[1], &byte, 1) == 1) {
        }
    });
    std::thread sender([&] {
        pin();
        char byte = 1;
        const auto start = Clock::now();
        for (int i = 0; i < iterations && valid; ++i) {
            valid = ::write(request[1], &byte, 1) == 1 && ::read(answer[0], &byte, 1) == 1;
        }
        seconds = secondsSince(start);
        ::close(request[1]); // Ends the other thread.
    });
    sender.join();
    echo.join();
    ::close(request[0]), ::close(answer[0]), ::close(answer[1]);
    if (!valid || iterations < 1) {
        return fail(ErrorCode::Io, "The measurement was interrupted."_s);
    }
    return seconds * 1e6 / iterations / 2.0;
}

double measureMemoryCopy()
{
    constexpr std::size_t kSize = 64U * 1024 * 1024; // Larger than most last level caches.
    const auto source = std::make_unique<char[]>(kSize), target = std::make_unique<char[]>(kSize);
    std::memset(source.get(), 1, kSize);
    std::memset(target.get(), 2, kSize);
    double best = 0;
    for (int i = 0; i < 5; ++i) {
        const auto start = Clock::now();
        std::memcpy(target.get(), source.get(), kSize);
        __asm__ volatile("" : : "r"(target.get()) : "memory"); // Keeps the copy.
        best = std::max(best, static_cast<double>(kSize) / secondsSince(start));
    }
    return best;
}

double measureComputation(int threads, int milliseconds)
{
    std::atomic<quint64> total{0};
    std::vector<std::thread> workers;
    const auto start = Clock::now();
    const auto end = start + std::chrono::milliseconds(milliseconds);
    for (int i = 0; i < threads; ++i) {
        workers.emplace_back([&total, end, seed = static_cast<quint64>(i) + 1] {
            quint64 state = seed * 0x9e3779b97f4a7c15ULL, iterations = 0;
            double sum = 0;
            while (Clock::now() < end) {
                for (int step = 0; step < 1000; ++step) {
                    state ^= state << 13U, state ^= state >> 7U, state ^= state << 17U;
                    sum = sum * 0.5 + static_cast<double>(state & 0xffU);
                }
                iterations += 1000;
            }
            volatile double sink = sum + static_cast<double>(state); // Keeps the loop.
            (void)sink;
            total += iterations;
        });
    }
    for (auto& worker : workers) {
        worker.join();
    }
    return static_cast<double>(total.load()) / secondsSince(start);
}

BenchmarkReport runBenchmarks(const std::function<void(int)>& progress, const std::atomic_bool& cancelled)
{
    BenchmarkReport report;
    report.threads = std::max(1, static_cast<int>(std::thread::hardware_concurrency()));
    progress(0);
    report.wakeUp = measureWakeUpLatency(2500, 1000, cancelled);
    progress(45);
    if (cancelled) {
        return report;
    }
    report.contextSwitchUs = measureContextSwitch(50000).value_or(0);
    progress(60);
    report.memoryCopyBytes = measureMemoryCopy();
    progress(70);
    if (cancelled) {
        return report;
    }
    report.singleThreadScore = measureComputation(1, 800);
    progress(85);
    report.allThreadsScore = measureComputation(report.threads, 800);
    progress(100);
    return report;
}

} // namespace lke
