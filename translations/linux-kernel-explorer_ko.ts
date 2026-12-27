<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="ko_KR">
<context>
    <name>Core</name>
    <message>
        <source>The processors are saturated</source>
        <translation>프로세서 포화 상태</translation>
    </message>
    <message>
        <source>%1 busy, tasks waited for a CPU %2 of the time, load average %3 for %4 CPUs</source>
        <translation>사용률 %1, 태스크가 CPU를 기다린 시간 비율 %2, 로드 평균 %3 (CPU %4개)</translation>
    </message>
    <message>
        <source>More tasks are ready to run than there are processors. Find the largest consumers in Processes, lower their priority or limit them with a cgroup.</source>
        <translation>실행 대기 중인 태스크가 프로세서 수보다 많습니다. 프로세스 페이지에서 가장 많이 사용하는 프로세스를 찾아 우선순위를 낮추거나 cgroup으로 제한하세요.</translation>
    </message>
    <message>
        <source>One processor is saturated while the others are idle</source>
        <translation>한 프로세서는 포화, 나머지는 유휴 상태</translation>
    </message>
    <message>
        <source>busiest CPU: %1, average: %2</source>
        <translation>가장 바쁜 CPU: %1, 평균: %2</translation>
    </message>
    <message>
        <source>A single thread limits the speed. More cores would not help: a higher frequency, a performance governor or a better parallel program would.</source>
        <translation>단일 스레드가 속도를 제한합니다. 코어를 늘려도 도움이 되지 않으며, 더 높은 주파수, performance 거버너 또는 병렬화가 더 잘 된 프로그램이 필요합니다.</translation>
    </message>
    <message>
        <source>The hypervisor takes processor time from this machine</source>
        <translation>하이퍼바이저가 이 머신의 프로세서 시간을 가져감</translation>
    </message>
    <message>
        <source>%1 stolen</source>
        <translation>%1 스틸됨</translation>
    </message>
    <message>
        <source>The physical host is overloaded. Only its administrator can solve this.</source>
        <translation>물리 호스트에 과부하가 걸려 있습니다. 해당 호스트의 관리자만 해결할 수 있습니다.</translation>
    </message>
    <message>
        <source>The processor slows down because it is too hot</source>
        <translation>과열로 인해 프로세서 속도 저하</translation>
    </message>
    <message>
        <source>%1 throttling events in the window</source>
        <translation>측정 구간 내 스로틀링 이벤트 %1건</translation>
    </message>
    <message>
        <source>Clean the fans, renew the thermal paste or lower the power limits. No software setting replaces a working cooling system.</source>
        <translation>팬을 청소하고 서멀 페이스트를 다시 바르거나 전력 제한을 낮추세요. 어떤 소프트웨어 설정도 제대로 작동하는 냉각 장치를 대신할 수 없습니다.</translation>
    </message>
    <message>
        <source>Interrupts saturate one processor</source>
        <translation>인터럽트로 한 프로세서가 포화 상태</translation>
    </message>
    <message>
        <source>CPU %1 spends %2 of its time in interrupts</source>
        <translation>CPU %1이(가) 시간의 %2을(를) 인터럽트 처리에 사용합니다</translation>
    </message>
    <message>
        <source>Spread the interrupts with irqbalance, with their affinity, or with RPS for a network adapter that has a single queue.</source>
        <translation>irqbalance, 인터럽트 affinity 설정, 또는 큐가 하나뿐인 네트워크 어댑터의 경우 RPS를 사용해 인터럽트를 분산하세요.</translation>
    </message>
    <message>
        <source>The rate of context switches is very high</source>
        <translation>컨텍스트 스위치 빈도가 매우 높음</translation>
    </message>
    <message>
        <source>%1 per second and per CPU</source>
        <translation>CPU당 초당 %1회</translation>
    </message>
    <message>
        <source>Threads wake each other up too often: lock contention, small messages or timers. Sort the processes by context switches to find them.</source>
        <translation>락 경합, 작은 메시지 또는 타이머 때문에 스레드가 서로를 너무 자주 깨웁니다. 컨텍스트 스위치 순으로 프로세스를 정렬해 찾아보세요.</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>메모리</translation>
    </message>
    <message>
        <source>The memory is nearly exhausted</source>
        <translation>메모리가 거의 소진됨</translation>
    </message>
    <message>
        <source>%1 used, tasks waited for memory %2 of the time</source>
        <translation>사용률 %1, 태스크가 메모리를 기다린 시간 비율 %2</translation>
    </message>
    <message>
        <source>The kernel spends time to free memory. Close programs or add memory. Compare the PSS of the processes, not their RSS.</source>
        <translation>커널이 메모리를 확보하는 데 시간을 쓰고 있습니다. 프로그램을 종료하거나 메모리를 추가하세요. 프로세스는 RSS가 아니라 PSS로 비교하세요.</translation>
    </message>
    <message>
        <source>The system swaps continuously</source>
        <translation>시스템이 계속 스왑 중</translation>
    </message>
    <message>
        <source>%1/s read, %2/s written</source>
        <translation>읽기 %1/s, 쓰기 %2/s</translation>
    </message>
    <message>
        <source>The working set does not fit in memory. Swap in is the most harmful part, because a program waits for each page.</source>
        <translation>작업 집합이 메모리에 다 들어가지 않습니다. 프로그램이 페이지마다 기다려야 하므로 스왑 인이 가장 큰 피해를 줍니다.</translation>
    </message>
    <message>
        <source>The kernel killed a process to recover memory</source>
        <translation>커널이 메모리 회수를 위해 프로세스를 강제 종료함</translation>
    </message>
    <message>
        <source>%1 processes killed in the window</source>
        <translation>측정 구간 내 강제 종료된 프로세스 %1개</translation>
    </message>
    <message>
        <source>Search is:oom in the kernel log to know which one, and which memory cgroup or zone was full.</source>
        <translation>커널 로그에서 is:oom을 검색하면 어떤 프로세스인지, 어느 메모리 cgroup 또는 존이 가득 찼는지 알 수 있습니다.</translation>
    </message>
    <message>
        <source>Programs wait for the defragmentation of the memory</source>
        <translation>프로그램이 메모리 조각 모음을 기다림</translation>
    </message>
    <message>
        <source>%1 direct compactions per second</source>
        <translation>초당 직접 컴팩션 %1회</translation>
    </message>
    <message>
        <source>Huge pages are requested, but the free memory is fragmented. Use the madvise mode of transparent huge pages, or reserve huge pages at boot.</source>
        <translation>huge page가 요청되었지만 여유 메모리가 단편화되어 있습니다. transparent huge pages의 madvise 모드를 사용하거나 부팅 시 huge page를 예약하세요.</translation>
    </message>
    <message>
        <source>Disk</source>
        <translation>디스크</translation>
    </message>
    <message>
        <source>The disk %1 limits the system</source>
        <translation>디스크 %1이(가) 시스템 성능을 제한함</translation>
    </message>
    <message>
        <source>%1 busy, %2 ms per request, %3 requests queued, tasks waited for I/O %4 of the time</source>
        <translation>사용률 %1, 요청당 %2 ms, 대기 요청 %3개, 태스크가 I/O를 기다린 시간 비율 %4</translation>
    </message>
    <message>
        <source>Reduce the simultaneous accesses, use an I/O scheduler such as bfq or mq-deadline for a slow disk, or write dirty pages earlier.</source>
        <translation>동시 접근을 줄이거나, 느린 디스크에는 bfq 또는 mq-deadline 같은 I/O 스케줄러를 사용하거나, 더티 페이지를 더 일찍 기록하세요.</translation>
    </message>
    <message>
        <source>Network</source>
        <translation>네트워크</translation>
    </message>
    <message>
        <source>The link %1 is saturated</source>
        <translation>링크 %1 포화 상태</translation>
    </message>
    <message>
        <source>%1 of the capacity</source>
        <translation>용량의 %1</translation>
    </message>
    <message>
        <source>The link speed is the limit. The fq and bbr pair keeps the latency low while it is full.</source>
        <translation>링크 속도가 한계입니다. fq와 bbr을 함께 사용하면 링크가 가득 차도 지연 시간이 낮게 유지됩니다.</translation>
    </message>
    <message>
        <source>Network packets are lost by this machine</source>
        <translation>이 머신에서 네트워크 패킷이 손실됨</translation>
    </message>
    <message>
        <source>%1 dropped and %2 in error per second</source>
        <translation>초당 %1개 드롭, %2개 오류</translation>
    </message>
    <message>
        <source>The processors do not empty the receive queues fast enough, or the cable is faulty. Raise the backlog and the budget, and spread the interrupts.</source>
        <translation>프로세서가 수신 큐를 충분히 빨리 비우지 못하거나 케이블에 결함이 있습니다. backlog와 budget을 늘리고 인터럽트를 분산하세요.</translation>
    </message>
    <message>
        <source>TCP sends many segments again</source>
        <translation>TCP 세그먼트 재전송이 많음</translation>
    </message>
    <message>
        <source>%1 of the segments</source>
        <translation>전체 세그먼트의 %1</translation>
    </message>
    <message>
        <source>The path is congested or loses packets. Check the Wi-Fi signal and the cable first.</source>
        <translation>경로가 혼잡하거나 패킷이 손실되고 있습니다. 먼저 Wi-Fi 신호와 케이블을 확인하세요.</translation>
    </message>
    <message>
        <source>A server refuses connections because its queue is full</source>
        <translation>서버의 큐가 가득 차 연결이 거부됨</translation>
    </message>
    <message>
        <source>%1 connections per second</source>
        <translation>초당 연결 %1건</translation>
    </message>
    <message>
        <source>The program accepts connections too slowly, or its queue is too short. Raise somaxconn and the backlog of the program.</source>
        <translation>프로그램이 연결을 너무 느리게 수락하거나 큐가 너무 짧습니다. somaxconn과 프로그램의 backlog를 늘리세요.</translation>
    </message>
    <message>
        <source>The connection tracking table is nearly full</source>
        <translation>연결 추적 테이블이 거의 가득 참</translation>
    </message>
    <message>
        <source>New connections will be dropped. Raise the limit, or shorten the timeouts.</source>
        <translation>새 연결이 드롭됩니다. 한도를 늘리거나 타임아웃을 줄이세요.</translation>
    </message>
    <message>
        <source>Files</source>
        <translation>파일</translation>
    </message>
    <message>
        <source>The limit of open files is nearly reached</source>
        <translation>열린 파일 수 한도에 거의 도달함</translation>
    </message>
    <message>
        <source>Programs will fail to open files. Look for a program that leaks descriptors before you raise the limit.</source>
        <translation>프로그램이 파일을 열지 못하게 됩니다. 한도를 늘리기 전에 디스크립터를 누수하는 프로그램이 있는지 확인하세요.</translation>
    </message>
    <message>
        <source>The graphics processor is the limit</source>
        <translation>그래픽 프로세서가 한계</translation>
    </message>
    <message>
        <source>%1 busy</source>
        <translation>사용률 %1</translation>
    </message>
    <message>
        <source>This is the normal state of a game or of a computation. To raise the frame rate, lower the resolution or the quality.</source>
        <translation>게임이나 연산 작업에서는 정상적인 상태입니다. 프레임 속도를 높이려면 해상도나 품질을 낮추세요.</translation>
    </message>
    <message>
        <source>The memory of the graphics processor is full</source>
        <translation>그래픽 프로세서의 메모리가 가득 참</translation>
    </message>
    <message>
        <source>Data moves through PCI Express, which is much slower. Lower the texture quality or the size of the model.</source>
        <translation>데이터가 훨씬 느린 PCI Express를 통해 이동합니다. 텍스처 품질이나 모델 크기를 낮추세요.</translation>
    </message>
    <message>
        <source>%1, %2 running</source>
        <translation>%1, 실행 중 %2</translation>
    </message>
    <message>
        <source>%1 throttling events</source>
        <translation>스로틀링 이벤트 %1건</translation>
    </message>
    <message>
        <source>%1, swap %2/s</source>
        <translation>%1, 스왑 %2/s</translation>
    </message>
    <message>
        <source>%1 OOM kills</source>
        <translation>OOM 강제 종료 %1건</translation>
    </message>
    <message>
        <source>Disk %1</source>
        <translation>디스크 %1</translation>
    </message>
    <message>
        <source>%1 queued, %2 ms</source>
        <translation>대기 %1개, %2 ms</translation>
    </message>
    <message>
        <source>Network %1</source>
        <translation>네트워크 %1</translation>
    </message>
    <message>
        <source>%1 drops/s</source>
        <translation>드롭 %1/s</translation>
    </message>
    <message>
        <source>%1 errors/s</source>
        <translation>오류 %1/s</translation>
    </message>
    <message>
        <source>memory %1</source>
        <translation>메모리 %1</translation>
    </message>
    <message>
        <source>Nothing limits the machine</source>
        <translation>머신을 제한하는 요소 없음</translation>
    </message>
    <message>
        <source>Limited by the GPU</source>
        <translation>GPU에 의해 제한됨</translation>
    </message>
    <message>
        <source>Limited by one thread</source>
        <translation>단일 스레드에 의해 제한됨</translation>
    </message>
    <message>
        <source>Limited by the CPU</source>
        <translation>CPU에 의해 제한됨</translation>
    </message>
    <message>
        <source>Limited by the memory</source>
        <translation>메모리에 의해 제한됨</translation>
    </message>
    <message>
        <source>Limited by the disk</source>
        <translation>디스크에 의해 제한됨</translation>
    </message>
    <message>
        <source>Limited by the temperature</source>
        <translation>온도에 의해 제한됨</translation>
    </message>
    <message>
        <source>Frequency governor</source>
        <translation>주파수 거버너</translation>
    </message>
    <message>
        <source>The performance governor avoids the delay of the frequency changes. It uses more energy: apply it only while it is useful, as GameMode does.</source>
        <translation>performance 거버너는 주파수 전환에 따른 지연을 없앱니다. 에너지를 더 사용하므로 GameMode처럼 필요할 때만 적용하세요.</translation>
    </message>
    <message>
        <source>not managed by the kernel</source>
        <translation>커널이 관리하지 않음</translation>
    </message>
    <message>
        <source>not supported by this kernel</source>
        <translation>이 커널에서 지원하지 않음</translation>
    </message>
    <message>
        <source>installed</source>
        <translation>설치됨</translation>
    </message>
    <message>
        <source>not installed</source>
        <translation>설치되지 않음</translation>
    </message>
    <message>
        <source>PCI Express link of %1</source>
        <translation>%1의 PCI Express 링크</translation>
    </message>
    <message>
        <source>A card that uses fewer lanes than it supports is in the wrong slot, or badly inserted.</source>
        <translation>카드가 지원하는 것보다 적은 레인을 사용한다면 잘못된 슬롯에 꽂혔거나 제대로 장착되지 않은 것입니다.</translation>
    </message>
    <message>
        <source>Clock source</source>
        <translation>클록 소스</translation>
    </message>
    <message>
        <source>The TSC is read in a few nanoseconds. hpet and acpi_pm need more than one microsecond, and slow down every program that measures time.</source>
        <translation>TSC는 몇 나노초면 읽을 수 있습니다. hpet과 acpi_pm은 1마이크로초 이상 걸려, 시간을 측정하는 모든 프로그램을 느리게 만듭니다.</translation>
    </message>
    <message>
        <source>Memory maps</source>
        <translation>메모리 맵</translation>
    </message>
    <message>
        <source>Several Windows games crash under Proton with the old limit of 65530.</source>
        <translation>기존 한도인 65530에서는 여러 Windows 게임이 Proton에서 비정상 종료됩니다.</translation>
    </message>
    <message>
        <source>Split lock penalty</source>
        <translation>split lock 페널티</translation>
    </message>
    <message>
        <source>The penalty slows down games that lock two cache lines at once.</source>
        <translation>이 페널티는 두 캐시 라인을 한 번에 잠그는 게임을 느리게 만듭니다.</translation>
    </message>
    <message>
        <source>Transparent huge pages</source>
        <translation>Transparent huge pages</translation>
    </message>
    <message>
        <source>The madvise mode lets each program choose, and avoids pauses.</source>
        <translation>madvise 모드는 각 프로그램이 선택할 수 있게 하며 멈춤 현상을 방지합니다.</translation>
    </message>
    <message>
        <source>GameMode (Feral Interactive) applies the performance settings only while a game runs.</source>
        <translation>GameMode(Feral Interactive)는 게임이 실행되는 동안에만 성능 설정을 적용합니다.</translation>
    </message>
    <message>
        <source>MangoHud displays the frame times and what limits them inside the game.</source>
        <translation>MangoHud는 게임 안에서 프레임 시간과 이를 제한하는 요소를 표시합니다.</translation>
    </message>
    <message>
        <source>Gamescope (Valve) isolates the game in its own compositor and scales the image.</source>
        <translation>Gamescope(Valve)는 게임을 자체 컴포지터에 격리하고 화면 크기를 조정합니다.</translation>
    </message>
    <message>
        <source>Preemptible kernel</source>
        <translation>선점형 커널</translation>
    </message>
    <message>
        <source>standard kernel</source>
        <translation>표준 커널</translation>
    </message>
    <message>
        <source>PREEMPT_RT bounds the latency. A standard kernel only improves the average.</source>
        <translation>PREEMPT_RT는 지연 시간의 상한을 보장합니다. 표준 커널은 평균만 개선합니다.</translation>
    </message>
    <message>
        <source>Isolated CPUs</source>
        <translation>격리된 CPU</translation>
    </message>
    <message>
        <source>none</source>
        <translation>없음</translation>
    </message>
    <message>
        <source>Reserve CPUs with isolcpus, nohz_full and rcu_nocbs on the kernel command line.</source>
        <translation>커널 명령줄에서 isolcpus, nohz_full, rcu_nocbs로 CPU를 예약하세요.</translation>
    </message>
    <message>
        <source>Timer migration</source>
        <translation>타이머 마이그레이션</translation>
    </message>
    <message>
        <source>Timers stay on the CPU that armed them.</source>
        <translation>타이머는 자신을 설정한 CPU에 그대로 남습니다.</translation>
    </message>
    <message>
        <source>NUMA balancing</source>
        <translation>NUMA balancing</translation>
    </message>
    <message>
        <source>The sampling page faults add latency.</source>
        <translation>샘플링용 페이지 폴트가 지연 시간을 늘립니다.</translation>
    </message>
    <message>
        <source>Hard lockup detector</source>
        <translation>하드 lockup 감지기</translation>
    </message>
    <message>
        <source>It interrupts every CPU periodically.</source>
        <translation>모든 CPU를 주기적으로 인터럽트합니다.</translation>
    </message>
    <message>
        <source>Their background defragmentation causes unexpected page faults.</source>
        <translation>백그라운드 조각 모음이 예기치 않은 페이지 폴트를 일으킵니다.</translation>
    </message>
    <message>
        <source>Background compaction</source>
        <translation>백그라운드 컴팩션</translation>
    </message>
    <message>
        <source>It moves pages, and their next access causes a fault.</source>
        <translation>페이지를 이동시키며, 해당 페이지에 다음 접근할 때 폴트가 발생합니다.</translation>
    </message>
    <message>
        <source>Simultaneous multithreading</source>
        <translation>동시 멀티스레딩</translation>
    </message>
    <message>
        <source>active</source>
        <translation>활성</translation>
    </message>
    <message>
        <source>inactive</source>
        <translation>비활성</translation>
    </message>
    <message>
        <source>Two threads of one core disturb each other. Leave the sibling of a real-time CPU empty.</source>
        <translation>한 코어의 두 스레드는 서로를 방해합니다. 실시간 CPU의 형제 스레드는 비워 두세요.</translation>
    </message>
    <message>
        <source>Deepest idle state</source>
        <translation>가장 깊은 유휴 상태</translation>
    </message>
    <message>
        <source>exit latency %1 µs</source>
        <translation>종료 지연 시간 %1 µs</translation>
    </message>
    <message>
        <source>Deep idle states wake up slowly. The application can hold /dev/cpu_dma_latency open to avoid them.</source>
        <translation>깊은 유휴 상태는 깨어나는 데 오래 걸립니다. 애플리케이션이 /dev/cpu_dma_latency를 열어 두면 이를 피할 수 있습니다.</translation>
    </message>
    <message>
        <source>cyclictest (rt-tests) is the reference to measure the latency for hours under load.</source>
        <translation>cyclictest(rt-tests)는 부하 상태에서 몇 시간 동안 지연 시간을 측정하는 표준 도구입니다.</translation>
    </message>
    <message>
        <source>rtla finds which kernel function caused a latency.</source>
        <translation>rtla는 어떤 커널 함수가 지연을 유발했는지 찾아 줍니다.</translation>
    </message>
    <message>
        <source>Connection queue</source>
        <translation>연결 큐</translation>
    </message>
    <message>
        <source>A short queue refuses connections during peaks.</source>
        <translation>큐가 짧으면 트래픽이 몰릴 때 연결이 거부됩니다.</translation>
    </message>
    <message>
        <source>Receive buffer</source>
        <translation>수신 버퍼</translation>
    </message>
    <message>
        <source>Needed for one fast connection over a long distance.</source>
        <translation>장거리의 빠른 연결 하나에 필요합니다.</translation>
    </message>
    <message>
        <source>Send buffer</source>
        <translation>송신 버퍼</translation>
    </message>
    <message>
        <source>Automatic groups</source>
        <translation>자동 그룹</translation>
    </message>
    <message>
        <source>They are designed for desktops, and distort the priorities of services.</source>
        <translation>데스크톱용으로 설계되어 서비스의 우선순위를 왜곡합니다.</translation>
    </message>
    <message>
        <source>SYN flood protection</source>
        <translation>SYN flood 방어</translation>
    </message>
    <message>
        <source>Keeps a public server reachable during an attack.</source>
        <translation>공격 중에도 공개 서버에 접속할 수 있게 유지합니다.</translation>
    </message>
    <message>
        <source>Pressure stall information</source>
        <translation>Pressure stall information</translation>
    </message>
    <message>
        <source>available</source>
        <translation>사용 가능</translation>
    </message>
    <message>
        <source>missing</source>
        <translation>없음</translation>
    </message>
    <message>
        <source>Add psi=1 to the kernel command line to measure the saturation.</source>
        <translation>포화도를 측정하려면 커널 명령줄에 psi=1을 추가하세요.</translation>
    </message>
    <message>
        <source>TuneD applies complete profiles, and changes them according to the load.</source>
        <translation>TuneD는 전체 프로필을 적용하며 부하에 따라 프로필을 바꿉니다.</translation>
    </message>
    <message>
        <source>irqbalance spreads the interrupts over the processors.</source>
        <translation>irqbalance는 인터럽트를 여러 프로세서에 분산합니다.</translation>
    </message>
    <message>
        <source>Gaming</source>
        <translation>게임</translation>
    </message>
    <message>
        <source>Low latency</source>
        <translation>저지연</translation>
    </message>
    <message>
        <source>Real time</source>
        <translation>실시간</translation>
    </message>
    <message>
        <source>Server</source>
        <translation>서버</translation>
    </message>
    <message>
        <source>%1 uses the highest real-time priority</source>
        <translation>%1이(가) 최고 실시간 우선순위를 사용함</translation>
    </message>
    <message>
        <source>The priority 99 belongs to the kernel threads that migrate tasks and detect lockups. An application should stay below.</source>
        <translation>우선순위 99는 태스크를 마이그레이션하고 lockup을 감지하는 커널 스레드의 몫입니다. 애플리케이션은 그보다 낮게 두어야 합니다.</translation>
    </message>
    <message>
        <source>The real-time task %1 waits for a processor</source>
        <translation>실시간 태스크 %1이(가) 프로세서를 기다림</translation>
    </message>
    <message>
        <source>%1 ms of delay per second</source>
        <translation>초당 %1 ms 지연</translation>
    </message>
    <message>
        <source>A task of equal or higher priority occupies its processor. Raise its priority, or give it a processor of its own.</source>
        <translation>우선순위가 같거나 높은 태스크가 프로세서를 점유하고 있습니다. 우선순위를 높이거나 전용 프로세서를 할당하세요.</translation>
    </message>
    <message>
        <source>The real-time task %1 does not use the isolated processors</source>
        <translation>실시간 태스크 %1이(가) 격리된 프로세서를 사용하지 않음</translation>
    </message>
    <message>
        <source>processors allowed: %1, isolated: %2</source>
        <translation>허용된 프로세서: %1, 격리된 프로세서: %2</translation>
    </message>
    <message>
        <source>The scheduler never moves a task to an isolated processor: the affinity must be set explicitly.</source>
        <translation>스케줄러는 태스크를 격리된 프로세서로 절대 옮기지 않으므로 affinity를 명시적으로 설정해야 합니다.</translation>
    </message>
    <message>
        <source>Several SCHED_FIFO tasks share the processor %1</source>
        <translation>여러 SCHED_FIFO 태스크가 프로세서 %1을(를) 공유함</translation>
    </message>
    <message>
        <source>With SCHED_FIFO, a task keeps the processor until it sleeps. Separate them, or order their priorities by period (rate monotonic).</source>
        <translation>SCHED_FIFO에서는 태스크가 잠들 때까지 프로세서를 계속 점유합니다. 태스크를 분리하거나 주기에 따라 우선순위를 정하세요(rate monotonic).</translation>
    </message>
    <message>
        <source>No processor is reserved for the real-time tasks</source>
        <translation>실시간 태스크용으로 예약된 프로세서가 없음</translation>
    </message>
    <message>
        <source>Any task or interrupt can delay a control loop. Reserve processors on the kernel command line, for example: isolcpus=managed_irq,domain,2-3 nohz_full=2-3 rcu_nocbs=2-3.</source>
        <translation>어떤 태스크나 인터럽트든 제어 루프를 지연시킬 수 있습니다. 커널 명령줄에서 프로세서를 예약하세요. 예: isolcpus=managed_irq,domain,2-3 nohz_full=2-3 rcu_nocbs=2-3.</translation>
    </message>
    <message>
        <source>Interrupts reach the isolated processors</source>
        <translation>인터럽트가 격리된 프로세서에 전달됨</translation>
    </message>
    <message>
        <source>%1 interrupt lines</source>
        <translation>인터럽트 라인 %1개</translation>
    </message>
    <message>
        <source>Each interrupt delays the real-time task. Move them to the other processors. Interrupts managed by the driver, such as those of NVMe queues, refuse the change.</source>
        <translation>인터럽트가 발생할 때마다 실시간 태스크가 지연됩니다. 다른 프로세서로 옮기세요. NVMe 큐처럼 드라이버가 관리하는 인터럽트는 변경이 거부됩니다.</translation>
    </message>
    <message>
        <source>Ordinary tasks run on the isolated processors</source>
        <translation>일반 태스크가 격리된 프로세서에서 실행됨</translation>
    </message>
    <message>
        <source>Their affinity contains an isolated processor. Restrict it to: %1.</source>
        <translation>affinity에 격리된 프로세서가 포함되어 있습니다. 다음으로 제한하세요: %1.</translation>
    </message>
    <message>
        <source>%1 waits for a processor</source>
        <translation>%1이(가) 프로세서를 기다림</translation>
    </message>
    <message>
        <source>The process is ready, but other tasks run instead: this is what causes irregular frame times and audio dropouts. A higher priority shortens the wait.</source>
        <translation>프로세스는 실행 준비가 되었지만 다른 태스크가 대신 실행됩니다. 이것이 불규칙한 프레임 시간과 오디오 끊김의 원인입니다. 우선순위를 높이면 대기 시간이 줄어듭니다.</translation>
    </message>
    <message>
        <source>The thread %1 of %2 saturates a processor</source>
        <translation>%2의 스레드 %1이(가) 프로세서를 포화시킴</translation>
    </message>
    <message>
        <source>%1 of CPU %2</source>
        <translation>CPU %2의 %1</translation>
    </message>
    <message>
        <source>The speed depends on this thread only. Give it the fastest cores and the highest frequency. In a game, reduce the settings that load the CPU: view distance, simulation, number of characters.</source>
        <translation>속도가 이 스레드 하나에 달려 있습니다. 가장 빠른 코어와 가장 높은 주파수를 할당하세요. 게임에서는 시야 거리, 시뮬레이션, 캐릭터 수처럼 CPU에 부하를 주는 설정을 낮추세요.</translation>
    </message>
    <message>
        <source>%1 runs partly on the efficient cores</source>
        <translation>%1이(가) 일부 효율 코어에서 실행됨</translation>
    </message>
    <message>
        <source>%1 busy threads</source>
        <translation>바쁜 스레드 %1개</translation>
    </message>
    <message>
        <source>This processor has two types of cores. Keeping a latency-sensitive process on the performance cores (%1) avoids slow frames.</source>
        <translation>이 프로세서에는 두 종류의 코어가 있습니다. 지연에 민감한 프로세스를 성능 코어(%1)에 유지하면 느린 프레임을 피할 수 있습니다.</translation>
    </message>
    <message>
        <source>%1 is often interrupted by other tasks</source>
        <translation>%1이(가) 다른 태스크에 자주 선점됨</translation>
    </message>
    <message>
        <source>%1 of its context switches are involuntary</source>
        <translation>컨텍스트 스위치의 %1이(가) 비자발적입니다</translation>
    </message>
    <message>
        <source>The process uses its whole time slice, or a task of higher priority takes its place. A longer slice (base_slice_ns) or SCHED_BATCH improves computations; a higher priority improves latency.</source>
        <translation>프로세스가 타임 슬라이스를 모두 사용하거나 우선순위가 더 높은 태스크가 자리를 차지합니다. 슬라이스를 늘리거나(base_slice_ns) SCHED_BATCH를 쓰면 연산 성능이, 우선순위를 높이면 지연 시간이 개선됩니다.</translation>
    </message>
    <message>
        <source>Background tasks compete with the interactive ones</source>
        <translation>백그라운드 태스크가 대화형 태스크와 경쟁함</translation>
    </message>
    <message>
        <source>SCHED_BATCH and a nice value of 10 leave the processor to the interactive tasks, without stopping the others.</source>
        <translation>SCHED_BATCH와 nice 값 10을 사용하면 다른 태스크를 멈추지 않고 대화형 태스크에 프로세서를 양보합니다.</translation>
    </message>
    <message>
        <source>The eBPF scheduler %1 is active</source>
        <translation>eBPF 스케줄러 %1 활성</translation>
    </message>
    <message>
        <source>It replaces the default policy for ordinary tasks. Real-time and deadline tasks keep their classes.</source>
        <translation>일반 태스크의 기본 정책을 대체합니다. 실시간 및 데드라인 태스크는 기존 클래스를 유지합니다.</translation>
    </message>
    <message>
        <source>This kernel accepts an eBPF scheduler</source>
        <translation>이 커널은 eBPF 스케줄러를 지원함</translation>
    </message>
    <message>
        <source>The scx project provides schedulers for this use: scx_lavd was designed for games, and scx_bpfland for interactive tasks under load. Compare them with the measurements of this program.</source>
        <translation>scx 프로젝트는 이런 용도의 스케줄러를 제공합니다. scx_lavd는 게임용으로, scx_bpfland는 부하 상태의 대화형 태스크용으로 설계되었습니다. 이 프로그램의 측정 기능으로 비교해 보세요.</translation>
    </message>
    <message>
        <source>The real-time bandwidth safeguard is disabled</source>
        <translation>실시간 대역폭 안전장치가 비활성화됨</translation>
    </message>
    <message>
        <source>A real-time task that loops freezes its processor. This is acceptable only for a proven application on isolated processors.</source>
        <translation>무한 루프에 빠진 실시간 태스크는 해당 프로세서를 멈추게 합니다. 이는 격리된 프로세서에서 검증된 애플리케이션을 실행할 때만 허용할 수 있습니다.</translation>
    </message>
    <message>
        <source>The frequency of the processors follows the load with a delay</source>
        <translation>프로세서 주파수가 부하를 지연되어 따라감</translation>
    </message>
    <message>
        <source>Median latency</source>
        <translation>지연 시간 중앙값</translation>
    </message>
    <message>
        <source>Latency (99 %)</source>
        <translation>지연 시간 (99 %)</translation>
    </message>
    <message>
        <source>Latency under load (99 %)</source>
        <translation>부하 시 지연 시간 (99 %)</translation>
    </message>
    <message>
        <source>Operations</source>
        <translation>연산</translation>
    </message>
    <message>
        <source>Bandwidth</source>
        <translation>대역폭</translation>
    </message>
    <message>
        <source>The original settings could not be restored after the trial %1. Undo the last change in the history.</source>
        <translation>시험 실행 %1 후 원래 설정을 복원하지 못했습니다. 기록에서 마지막 변경을 실행 취소하세요.</translation>
    </message>
    <message>
        <source>Nothing can be compared: only %1 configuration could be measured.</source>
        <translation>비교할 수 없음: 측정 가능한 구성이 %1개뿐입니다.</translation>
    </message>
    <message>
        <source>Keep the current configuration: %1 has the best result.</source>
        <translation>현재 구성 유지: %1의 결과가 가장 좋습니다.</translation>
    </message>
    <message>
        <source>%1 is %2 % better than the current configuration.</source>
        <translation>%1이(가) 현재 구성보다 %2 % 더 좋습니다.</translation>
    </message>
    <message>
        <source>Keep the current configuration: the difference with %1 is within the noise.</source>
        <translation>현재 구성 유지: %1과(와)의 차이는 측정 오차 범위 이내입니다.</translation>
    </message>
    <message>
        <source>Governor performance</source>
        <translation>거버너 performance</translation>
    </message>
    <message>
        <source>Preemption %1</source>
        <translation>선점 %1</translation>
    </message>
    <message>
        <source>Time slice %1</source>
        <translation>타임 슬라이스 %1</translation>
    </message>
    <message>
        <source>The test needs 1 GiB of free space.</source>
        <translation>이 테스트에는 1 GiB의 여유 공간이 필요합니다.</translation>
    </message>
    <message>
        <source>Direct I/O is not possible in %1: %2</source>
        <translation>%1에서는 직접 I/O를 사용할 수 없습니다: %2</translation>
    </message>
    <message>
        <source>The test file could not be written.</source>
        <translation>테스트 파일을 쓸 수 없습니다.</translation>
    </message>
    <message>
        <source>The measurement was interrupted.</source>
        <translation>측정이 중단되었습니다.</translation>
    </message>
    <message>
        <source>Real-time policies need a privilege. Run: sudo lke-cli bench-process</source>
        <translation>실시간 정책에는 권한이 필요합니다. 실행: sudo lke-cli bench-process</translation>
    </message>
    <message>
        <source>Processor</source>
        <translation>프로세서</translation>
    </message>
    <message>
        <source>Processes</source>
        <translation>프로세스</translation>
    </message>
    <message>
        <source>Storage</source>
        <translation>저장 장치</translation>
    </message>
    <message>
        <source>Limits</source>
        <translation>제한</translation>
    </message>
    <message>
        <source>Security</source>
        <translation>보안</translation>
    </message>
    <message>
        <source>The turbo frequencies are disabled</source>
        <translation>터보 주파수가 비활성화됨</translation>
    </message>
    <message>
        <source>One busy thread can lose a third of its speed. The setting is useful only for constant timings or less heat.</source>
        <translation>바쁜 스레드 하나의 속도가 3분의 1까지 떨어질 수 있습니다. 이 설정은 일정한 타이밍이나 발열 감소가 필요할 때만 유용합니다.</translation>
    </message>
    <message>
        <source>NUMA balancing runs on a machine with one memory node</source>
        <translation>메모리 노드가 하나인 머신에서 NUMA balancing이 실행 중</translation>
    </message>
    <message>
        <source>It causes page faults to find a better node, and there is none.</source>
        <translation>더 나은 노드를 찾으려고 페이지 폴트를 일으키지만, 그런 노드는 없습니다.</translation>
    </message>
    <message>
        <source>Automatic task groups are disabled</source>
        <translation>자동 태스크 그룹이 비활성화됨</translation>
    </message>
    <message>
        <source>With them, a build with many jobs in a terminal counts as one task against the game.</source>
        <translation>이 기능이 켜져 있으면 터미널에서 작업 수가 많은 빌드도 게임에 대해 하나의 태스크로 계산됩니다.</translation>
    </message>
    <message>
        <source>The settings do not suit a compressed swap</source>
        <translation>압축 스왑에 맞지 않는 설정</translation>
    </message>
    <message>
        <source>Swapping to compressed memory is much faster than reading a file again, and reading several pages in advance has no benefit.</source>
        <translation>압축 메모리로 스왑하는 것은 파일을 다시 읽는 것보다 훨씬 빠르며, 여러 페이지를 미리 읽어도 이점이 없습니다.</translation>
    </message>
    <message>
        <source>The system has no swap</source>
        <translation>시스템에 스왑이 없음</translation>
    </message>
    <message>
        <source>Without swap, unused anonymous pages stay in memory, and the system freezes for a longer time before the OOM killer acts.</source>
        <translation>스왑이 없으면 사용되지 않는 익명 페이지가 메모리에 남고, OOM killer가 동작하기까지 시스템이 더 오래 멈춥니다.</translation>
    </message>
    <message>
        <source>Install zram-generator or zram-tools, or create a swap file.</source>
        <translation>zram-generator 또는 zram-tools를 설치하거나 스왑 파일을 만드세요.</translation>
    </message>
    <message>
        <source>Programs are read back from the swap</source>
        <translation>프로그램을 스왑에서 다시 읽어 옴</translation>
    </message>
    <message>
        <source>%1/s read from the swap, vm.swappiness = %2</source>
        <translation>스왑에서 %1/s 읽기, vm.swappiness = %2</translation>
    </message>
    <message>
        <source>Each access to a swapped page stops the program during a disk read. A lower value frees the file cache first.</source>
        <translation>스왑된 페이지에 접근할 때마다 디스크를 읽는 동안 프로그램이 멈춥니다. 값을 낮추면 파일 캐시를 먼저 해제합니다.</translation>
    </message>
    <message>
        <source>Programs have to free memory themselves</source>
        <translation>프로그램이 직접 메모리를 확보해야 함</translation>
    </message>
    <message>
        <source>%1 direct reclaims per hour since the boot</source>
        <translation>부팅 이후 시간당 직접 회수 %1회</translation>
    </message>
    <message>
        <source>kswapd starts too late. A higher watermark starts it earlier, and keeps about 1 % of the memory free.</source>
        <translation>kswapd가 너무 늦게 시작합니다. watermark를 높이면 더 일찍 시작하여 메모리의 약 1 %를 여유 상태로 유지합니다.</translation>
    </message>
    <message>
        <source>Up to %1 can wait to be written to the disk</source>
        <translation>최대 %1이(가) 디스크 기록을 기다릴 수 있음</translation>
    </message>
    <message>
        <source>When this amount is reached, every program that writes stops until the disk catches up. Smaller and more frequent writes avoid long pauses, and lose less data after a power failure.</source>
        <translation>이 양에 도달하면 디스크가 따라잡을 때까지 쓰기를 하는 모든 프로그램이 멈춥니다. 적은 양을 더 자주 쓰면 긴 멈춤을 피할 수 있고 정전 시 데이터 손실도 줄어듭니다.</translation>
    </message>
    <message>
        <source>Reserved huge pages are not used</source>
        <translation>예약된 huge page가 사용되지 않음</translation>
    </message>
    <message>
        <source>No other program can use this memory. Keep it if a database or a virtual machine will start later.</source>
        <translation>다른 프로그램은 이 메모리를 사용할 수 없습니다. 나중에 데이터베이스나 가상 머신을 시작할 경우에만 유지하세요.</translation>
    </message>
    <message>
        <source>The I/O scheduler of %1 can be improved</source>
        <translation>%1의 I/O 스케줄러를 개선할 수 있음</translation>
    </message>
    <message>
        <source>%1 instead of %2</source>
        <translation>%2 대신 %1</translation>
    </message>
    <message>
        <source>An NVMe disk has its own parallel queues: sorting the requests only costs processor time.</source>
        <translation>NVMe 디스크는 자체 병렬 큐를 갖고 있어 요청을 정렬해도 프로세서 시간만 소모합니다.</translation>
    </message>
    <message>
        <source>This choice suits most disks of this type. Confirm it with the comparison of the I/O schedulers.</source>
        <translation>이 유형의 디스크 대부분에 적합한 선택입니다. I/O 스케줄러 비교로 확인하세요.</translation>
    </message>
    <message>
        <source>The read-ahead of the hard disk %1 is short</source>
        <translation>하드 디스크 %1의 read-ahead가 짧음</translation>
    </message>
    <message>
        <source>A longer read-ahead reduces the head movements when large files are read.</source>
        <translation>read-ahead가 길면 큰 파일을 읽을 때 헤드 이동이 줄어듭니다.</translation>
    </message>
    <message>
        <source>Every read of a file in %1 causes a write</source>
        <translation>%1에서 파일을 읽을 때마다 쓰기가 발생함</translation>
    </message>
    <message>
        <source>The access time is updated at each read.</source>
        <translation>읽을 때마다 접근 시간이 갱신됩니다.</translation>
    </message>
    <message>
        <source>Add the option noatime to this file system in /etc/fstab.</source>
        <translation>/etc/fstab에서 이 파일 시스템에 noatime 옵션을 추가하세요.</translation>
    </message>
    <message>
        <source>The TCP buffers are too small for this link</source>
        <translation>이 링크에 비해 TCP 버퍼가 너무 작음</translation>
    </message>
    <message>
        <source>%1 Mbit/s needs %2 for a peer at 100 ms</source>
        <translation>%1 Mbit/s에서 100 ms 거리의 상대와 통신하려면 %2이(가) 필요합니다</translation>
    </message>
    <message>
        <source>One connection cannot use the whole link over a long distance. The kernel only allocates what a connection needs.</source>
        <translation>장거리에서는 연결 하나가 링크 전체를 사용할 수 없습니다. 커널은 연결에 필요한 만큼만 할당합니다.</translation>
    </message>
    <message>
        <source>BBR can replace the congestion control</source>
        <translation>BBR로 혼잡 제어를 대체할 수 있음</translation>
    </message>
    <message>
        <source>%1 of the segments are sent again</source>
        <translation>세그먼트의 %1이(가) 재전송됨</translation>
    </message>
    <message>
        <source>BBR measures the bandwidth instead of waiting for losses. It helps on long or lossy links, and takes more than its share from other algorithms.</source>
        <translation>BBR은 손실을 기다리지 않고 대역폭을 측정합니다. 지연이 길거나 손실이 많은 링크에서 도움이 되며, 다른 알고리즘보다 자기 몫 이상을 가져갑니다.</translation>
    </message>
    <message>
        <source>Load the module first: modprobe tcp_bbr, and add it to /etc/modules-load.d to keep it.</source>
        <translation>먼저 modprobe tcp_bbr로 모듈을 로드하고, 유지하려면 /etc/modules-load.d에 추가하세요.</translation>
    </message>
    <message>
        <source>The kernel dropped received packets</source>
        <translation>커널이 수신 패킷을 드롭함</translation>
    </message>
    <message>
        <source>%1 packets since the boot</source>
        <translation>부팅 이후 패킷 %1개</translation>
    </message>
    <message>
        <source>The queue between the network card and the protocols was full.</source>
        <translation>네트워크 카드와 프로토콜 사이의 큐가 가득 찼습니다.</translation>
    </message>
    <message>
        <source>The reception of packets runs out of time</source>
        <translation>패킷 수신 처리 시간이 부족함</translation>
    </message>
    <message>
        <source>%1 interruptions since the boot</source>
        <translation>부팅 이후 중단 %1회</translation>
    </message>
    <message>
        <source>The softirq stopped while packets were still waiting. A larger budget increases the throughput and the latency of the other tasks.</source>
        <translation>패킷이 아직 대기 중인데 softirq가 중지되었습니다. budget을 늘리면 처리량이 증가하지만 다른 태스크의 지연 시간도 늘어납니다.</translation>
    </message>
    <message>
        <source>A server refused connections</source>
        <translation>서버가 연결을 거부함</translation>
    </message>
    <message>
        <source>%1 since the boot</source>
        <translation>부팅 이후 %1건</translation>
    </message>
    <message>
        <source>The queue of accepted connections was full. The program must also ask for a longer queue in listen(2), and restart.</source>
        <translation>수락 대기 연결 큐가 가득 찼습니다. 프로그램도 listen(2)에서 더 긴 큐를 요청하고 다시 시작해야 합니다.</translation>
    </message>
    <message>
        <source>The connection tracking table is almost full</source>
        <translation>연결 추적 테이블이 거의 가득 참</translation>
    </message>
    <message>
        <source>New connections are dropped when it is full. Each entry uses about 320 bytes.</source>
        <translation>테이블이 가득 차면 새 연결이 드롭됩니다. 항목 하나는 약 320바이트를 사용합니다.</translation>
    </message>
    <message>
        <source>The system is close to its limit of open files</source>
        <translation>시스템의 열린 파일 수가 한도에 근접함</translation>
    </message>
    <message>
        <source>Every program fails to open files when the limit is reached.</source>
        <translation>한도에 도달하면 모든 프로그램이 파일을 열 수 없습니다.</translation>
    </message>
    <message>
        <source>The system is close to its limit of tasks</source>
        <translation>시스템의 태스크 수가 한도에 근접함</translation>
    </message>
    <message>
        <source>No program can start when the limit is reached. Look for a program that creates threads without end.</source>
        <translation>한도에 도달하면 어떤 프로그램도 시작할 수 없습니다. 스레드를 끝없이 생성하는 프로그램이 있는지 확인하세요.</translation>
    </message>
    <message>
        <source>Few files can be watched</source>
        <translation>감시할 수 있는 파일 수가 적음</translation>
    </message>
    <message>
        <source>Development environments and synchronization tools stop detecting changes. An unused watch costs nothing.</source>
        <translation>개발 환경과 동기화 도구가 변경 감지를 멈춥니다. 사용하지 않는 watch는 비용이 들지 않습니다.</translation>
    </message>
    <message>
        <source>The setting ends with the process. If it is a systemd service, keep it with: %1</source>
        <translation>이 설정은 프로세스가 끝나면 사라집니다. systemd 서비스라면 다음과 같이 유지하세요: %1</translation>
    </message>
    <message>
        <source>Related parameters: %1</source>
        <translation>관련 매개변수: %1</translation>
    </message>
    <message>
        <source>The system bus is not available.</source>
        <translation>시스템 버스를 사용할 수 없습니다.</translation>
    </message>
    <message>
        <source>The privileged helper is not available. Install the program, or run it as root.</source>
        <translation>권한 도우미를 사용할 수 없습니다. 프로그램을 설치하거나 root로 실행하세요.</translation>
    </message>
    <message>
        <source>System</source>
        <translation>시스템</translation>
    </message>
    <message>
        <source>Firmware</source>
        <translation>펌웨어</translation>
    </message>
    <message>
        <source>Graphics</source>
        <translation>그래픽</translation>
    </message>
    <message>
        <source>Display</source>
        <translation>디스플레이</translation>
    </message>
    <message>
        <source>Audio</source>
        <translation>오디오</translation>
    </message>
    <message>
        <source>USB</source>
        <translation>USB</translation>
    </message>
    <message>
        <source>Input</source>
        <translation>입력</translation>
    </message>
    <message>
        <source>Camera</source>
        <translation>카메라</translation>
    </message>
    <message>
        <source>Bridges and controllers</source>
        <translation>브리지 및 컨트롤러</translation>
    </message>
    <message>
        <source>Buses</source>
        <translation>버스</translation>
    </message>
    <message>
        <source>Power</source>
        <translation>전원</translation>
    </message>
    <message>
        <source>Sensors</source>
        <translation>센서</translation>
    </message>
    <message>
        <source>Other</source>
        <translation>기타</translation>
    </message>
    <message>
        <source>Date</source>
        <translation>날짜</translation>
    </message>
    <message>
        <source>Motherboard %1 %2</source>
        <translation>메인보드 %1 %2</translation>
    </message>
    <message>
        <source>Version</source>
        <translation>버전</translation>
    </message>
    <message>
        <source>Serial number</source>
        <translation>일련번호</translation>
    </message>
    <message>
        <source>Socket %1</source>
        <translation>소켓 %1</translation>
    </message>
    <message>
        <source>Model</source>
        <translation>모델</translation>
    </message>
    <message>
        <source>Maximum frequency</source>
        <translation>최대 주파수</translation>
    </message>
    <message>
        <source>Current frequency</source>
        <translation>현재 주파수</translation>
    </message>
    <message>
        <source>External clock</source>
        <translation>외부 클록</translation>
    </message>
    <message>
        <source>Memory array</source>
        <translation>메모리 어레이</translation>
    </message>
    <message>
        <source>Maximum capacity</source>
        <translation>최대 용량</translation>
    </message>
    <message>
        <source>Slots</source>
        <translation>슬롯</translation>
    </message>
    <message>
        <source>yes</source>
        <translation>예</translation>
    </message>
    <message>
        <source>no</source>
        <translation>아니요</translation>
    </message>
    <message>
        <source>Empty slot %1</source>
        <translation>빈 슬롯 %1</translation>
    </message>
    <message>
        <source>Manufacturer</source>
        <translation>제조사</translation>
    </message>
    <message>
        <source>Part number</source>
        <translation>부품 번호</translation>
    </message>
    <message>
        <source>Form factor</source>
        <translation>폼 팩터</translation>
    </message>
    <message>
        <source>Maximum speed</source>
        <translation>최대 속도</translation>
    </message>
    <message>
        <source>Configured speed</source>
        <translation>설정 속도</translation>
    </message>
    <message>
        <source>Voltage</source>
        <translation>전압</translation>
    </message>
    <message>
        <source>Bank</source>
        <translation>뱅크</translation>
    </message>
    <message>
        <source>Ranks</source>
        <translation>랭크</translation>
    </message>
    <message>
        <source>Slot %1</source>
        <translation>슬롯 %1</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>유형</translation>
    </message>
    <message>
        <source>State</source>
        <translation>상태</translation>
    </message>
    <message>
        <source>in use</source>
        <translation>사용 중</translation>
    </message>
    <message>
        <source>Architecture</source>
        <translation>아키텍처</translation>
    </message>
    <message>
        <source>Chassis</source>
        <translation>섀시</translation>
    </message>
    <message>
        <source>Family</source>
        <translation>제품군</translation>
    </message>
    <message>
        <source>Reference</source>
        <translation>제품 코드</translation>
    </message>
    <message>
        <source>Motherboard</source>
        <translation>메인보드</translation>
    </message>
    <message>
        <source>Release</source>
        <translation>릴리스</translation>
    </message>
    <message>
        <source>Controller firmware</source>
        <translation>컨트롤러 펌웨어</translation>
    </message>
    <message>
        <source>Boot mode</source>
        <translation>부팅 모드</translation>
    </message>
    <message>
        <source>ACPI tables</source>
        <translation>ACPI 테이블</translation>
    </message>
    <message>
        <source>Vendor</source>
        <translation>공급업체</translation>
    </message>
    <message>
        <source>Family, model, stepping</source>
        <translation>패밀리, 모델, 스테핑</translation>
    </message>
    <message>
        <source>Microcode</source>
        <translation>마이크로코드</translation>
    </message>
    <message>
        <source>Address sizes</source>
        <translation>주소 크기</translation>
    </message>
    <message>
        <source>Notable features</source>
        <translation>주요 기능</translation>
    </message>
    <message>
        <source>Hardware bugs</source>
        <translation>하드웨어 버그</translation>
    </message>
    <message>
        <source>All flags</source>
        <translation>전체 플래그</translation>
    </message>
    <message>
        <source>Cores, threads</source>
        <translation>코어, 스레드</translation>
    </message>
    <message>
        <source>%1 cores, %2 threads (%3)</source>
        <translation>코어 %1개, 스레드 %2개 (%3)</translation>
    </message>
    <message>
        <source>Performance cores</source>
        <translation>성능 코어</translation>
    </message>
    <message>
        <source>Efficient cores</source>
        <translation>효율 코어</translation>
    </message>
    <message>
        <source>Processors</source>
        <translation>프로세서</translation>
    </message>
    <message>
        <source>Cache L%1 %2, %3</source>
        <translation>L%1 캐시 %2, %3</translation>
    </message>
    <message>
        <source>Associativity</source>
        <translation>연관도</translation>
    </message>
    <message>
        <source>Sets</source>
        <translation>세트</translation>
    </message>
    <message>
        <source>Line</source>
        <translation>라인</translation>
    </message>
    <message>
        <source>NUMA node %1</source>
        <translation>NUMA 노드 %1</translation>
    </message>
    <message>
        <source>Capacity</source>
        <translation>용량</translation>
    </message>
    <message>
        <source>Distances</source>
        <translation>거리</translation>
    </message>
    <message>
        <source>Memory controller %1</source>
        <translation>메모리 컨트롤러 %1</translation>
    </message>
    <message>
        <source>Corrected errors</source>
        <translation>정정된 오류</translation>
    </message>
    <message>
        <source>Uncorrected errors</source>
        <translation>정정 불가 오류</translation>
    </message>
    <message>
        <source>Class</source>
        <translation>클래스</translation>
    </message>
    <message>
        <source>Identifier</source>
        <translation>식별자</translation>
    </message>
    <message>
        <source>Subsystem</source>
        <translation>서브시스템</translation>
    </message>
    <message>
        <source>PCI Express link</source>
        <translation>PCI Express 링크</translation>
    </message>
    <message>
        <source>%1 x%2 (maximum: %3 x%4)</source>
        <translation>%1 x%2 (최대: %3 x%4)</translation>
    </message>
    <message>
        <source>%1 vectors</source>
        <translation>벡터 %1개</translation>
    </message>
    <message>
        <source>IOMMU group</source>
        <translation>IOMMU 그룹</translation>
    </message>
    <message>
        <source>NUMA node</source>
        <translation>NUMA 노드</translation>
    </message>
    <message>
        <source>Power state</source>
        <translation>전원 상태</translation>
    </message>
    <message>
        <source>Memory regions</source>
        <translation>메모리 영역</translation>
    </message>
    <message>
        <source>Corrected PCIe errors</source>
        <translation>정정된 PCIe 오류</translation>
    </message>
    <message>
        <source>Declared name</source>
        <translation>선언된 이름</translation>
    </message>
    <message>
        <source>USB version</source>
        <translation>USB 버전</translation>
    </message>
    <message>
        <source>Speed</source>
        <translation>속도</translation>
    </message>
    <message>
        <source>Maximum power</source>
        <translation>최대 전력</translation>
    </message>
    <message>
        <source>Power management</source>
        <translation>전원 관리</translation>
    </message>
    <message>
        <source>Interface %1</source>
        <translation>인터페이스 %1</translation>
    </message>
    <message>
        <source>class %1, driver %2</source>
        <translation>클래스 %1, 드라이버 %2</translation>
    </message>
    <message>
        <source>Technology</source>
        <translation>기술</translation>
    </message>
    <message>
        <source>rotating disk</source>
        <translation>회전식 디스크</translation>
    </message>
    <message>
        <source>solid state</source>
        <translation>솔리드 스테이트</translation>
    </message>
    <message>
        <source>Removable</source>
        <translation>이동식</translation>
    </message>
    <message>
        <source>Sectors</source>
        <translation>섹터</translation>
    </message>
    <message>
        <source>%1 B logical, %2 B physical</source>
        <translation>논리 %1 B, 물리 %2 B</translation>
    </message>
    <message>
        <source>I/O scheduler</source>
        <translation>I/O 스케줄러</translation>
    </message>
    <message>
        <source>Hardware queues</source>
        <translation>하드웨어 큐</translation>
    </message>
    <message>
        <source>Queue depth</source>
        <translation>큐 깊이</translation>
    </message>
    <message>
        <source>Write cache</source>
        <translation>쓰기 캐시</translation>
    </message>
    <message>
        <source>Partitions</source>
        <translation>파티션</translation>
    </message>
    <message>
        <source>Built on</source>
        <translation>기반 장치</translation>
    </message>
    <message>
        <source>virtual</source>
        <translation>가상</translation>
    </message>
    <message>
        <source>wireless</source>
        <translation>무선</translation>
    </message>
    <message>
        <source>wired</source>
        <translation>유선</translation>
    </message>
    <message>
        <source>Address</source>
        <translation>주소</translation>
    </message>
    <message>
        <source>Queues</source>
        <translation>큐</translation>
    </message>
    <message>
        <source>Transmit queue length</source>
        <translation>전송 큐 길이</translation>
    </message>
    <message>
        <source>Preferred mode</source>
        <translation>기본 모드</translation>
    </message>
    <message>
        <source>Year</source>
        <translation>연도</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>크기</translation>
    </message>
    <message>
        <source>Sound card %1</source>
        <translation>사운드 카드 %1</translation>
    </message>
    <message>
        <source>Physical location</source>
        <translation>물리적 위치</translation>
    </message>
    <message>
        <source>Event nodes</source>
        <translation>이벤트 노드</translation>
    </message>
    <message>
        <source>Connected</source>
        <translation>연결됨</translation>
    </message>
    <message>
        <source>Charge</source>
        <translation>충전량</translation>
    </message>
    <message>
        <source>Cycles</source>
        <translation>사이클</translation>
    </message>
    <message>
        <source>Battery health</source>
        <translation>배터리 상태</translation>
    </message>
    <message>
        <source>Chemistry</source>
        <translation>화학 성분</translation>
    </message>
    <message>
        <source>Power limits %1</source>
        <translation>전력 제한 %1</translation>
    </message>
    <message>
        <source>Thermal zone %1</source>
        <translation>서멀 존 %1</translation>
    </message>
    <message>
        <source>Temperature</source>
        <translation>온도</translation>
    </message>
    <message>
        <source>Policy</source>
        <translation>정책</translation>
    </message>
    <message>
        <source>Description</source>
        <translation>설명</translation>
    </message>
    <message>
        <source>Random number generator</source>
        <translation>난수 생성기</translation>
    </message>
    <message>
        <source>Current source</source>
        <translation>현재 소스</translation>
    </message>
    <message>
        <source>Available sources</source>
        <translation>사용 가능한 소스</translation>
    </message>
    <message>
        <source>Groups</source>
        <translation>그룹</translation>
    </message>
    <message>
        <source>Bus</source>
        <translation>버스</translation>
    </message>
    <message>
        <source>Hardware inventory</source>
        <translation>하드웨어 목록</translation>
    </message>
    <message>
        <source>Driver</source>
        <translation>드라이버</translation>
    </message>
    <message>
        <source>Kernel panic</source>
        <translation>커널 패닉</translation>
    </message>
    <message>
        <source>Kernel oops</source>
        <translation>커널 oops</translation>
    </message>
    <message>
        <source>Kernel warning</source>
        <translation>커널 경고</translation>
    </message>
    <message>
        <source>Soft lockup</source>
        <translation>소프트 lockup</translation>
    </message>
    <message>
        <source>Hard lockup</source>
        <translation>하드 lockup</translation>
    </message>
    <message>
        <source>Hung task</source>
        <translation>hung task</translation>
    </message>
    <message>
        <source>RCU stall</source>
        <translation>RCU stall</translation>
    </message>
    <message>
        <source>Out of memory</source>
        <translation>메모리 부족</translation>
    </message>
    <message>
        <source>I/O error</source>
        <translation>I/O 오류</translation>
    </message>
    <message>
        <source>File system error</source>
        <translation>파일 시스템 오류</translation>
    </message>
    <message>
        <source>Hardware error</source>
        <translation>하드웨어 오류</translation>
    </message>
    <message>
        <source>Program crash</source>
        <translation>프로그램 비정상 종료</translation>
    </message>
    <message>
        <source>Thermal throttling</source>
        <translation>서멀 스로틀링</translation>
    </message>
    <message>
        <source>Firmware problem</source>
        <translation>펌웨어 문제</translation>
    </message>
    <message>
        <source>Network link down</source>
        <translation>네트워크 링크 끊김</translation>
    </message>
    <message>
        <source>USB error</source>
        <translation>USB 오류</translation>
    </message>
    <message>
        <source>Access denied by the LSM</source>
        <translation>LSM이 접근 거부</translation>
    </message>
    <message>
        <source>Invalid regular expression: %1</source>
        <translation>잘못된 정규 표현식: %1</translation>
    </message>
    <message>
        <source>Unknown level: %1</source>
        <translation>알 수 없는 레벨: %1</translation>
    </message>
    <message>
        <source>Unknown problem: %1</source>
        <translation>알 수 없는 문제: %1</translation>
    </message>
    <message>
        <source>A number of seconds is expected: %1</source>
        <translation>초 단위 숫자가 필요합니다: %1</translation>
    </message>
    <message>
        <source>journald is not used by this system</source>
        <translation>이 시스템은 journald를 사용하지 않습니다</translation>
    </message>
    <message>
        <source>Kernel messages of this boot (journald)</source>
        <translation>이번 부팅의 커널 메시지 (journald)</translation>
    </message>
    <message>
        <source>Kernel messages of the previous boot (journald)</source>
        <translation>이전 부팅의 커널 메시지 (journald)</translation>
    </message>
    <message>
        <source>Services started during this boot (journald)</source>
        <translation>이번 부팅에서 시작된 서비스 (journald)</translation>
    </message>
    <message>
        <source>Boot duration by service (systemd-analyze)</source>
        <translation>서비스별 부팅 소요 시간 (systemd-analyze)</translation>
    </message>
    <message>
        <source>systemd is not used by this system</source>
        <translation>이 시스템은 systemd를 사용하지 않습니다</translation>
    </message>
    <message>
        <source>Kernel messages saved at boot (Debian, Ubuntu, Mint, Gentoo)</source>
        <translation>부팅 시 저장된 커널 메시지 (Debian, Ubuntu, Mint, Gentoo)</translation>
    </message>
    <message>
        <source>Console messages of the boot (Fedora, Red Hat, Ubuntu)</source>
        <translation>부팅 콘솔 메시지 (Fedora, Red Hat, Ubuntu)</translation>
    </message>
    <message>
        <source>Services started by OpenRC (Gentoo)</source>
        <translation>OpenRC가 시작한 서비스 (Gentoo)</translation>
    </message>
    <message>
        <source>only root can read this file</source>
        <translation>root만 이 파일을 읽을 수 있습니다</translation>
    </message>
    <message>
        <source>the file is empty</source>
        <translation>파일이 비어 있습니다</translation>
    </message>
    <message>
        <source>the file does not exist</source>
        <translation>파일이 없습니다</translation>
    </message>
    <message>
        <source>The journal could not be read.</source>
        <translation>저널을 읽을 수 없습니다.</translation>
    </message>
    <message>
        <source>(root only)</source>
        <translation>(root 전용)</translation>
    </message>
    <message>
        <source>Heap</source>
        <translation>힙</translation>
    </message>
    <message>
        <source>Stack</source>
        <translation>스택</translation>
    </message>
    <message>
        <source>Anonymous</source>
        <translation>익명</translation>
    </message>
    <message>
        <source>Program</source>
        <translation>프로그램</translation>
    </message>
    <message>
        <source>Library</source>
        <translation>라이브러리</translation>
    </message>
    <message>
        <source>File</source>
        <translation>파일</translation>
    </message>
    <message>
        <source>Shared memory</source>
        <translation>공유 메모리</translation>
    </message>
    <message>
        <source>Device</source>
        <translation>장치</translation>
    </message>
    <message>
        <source>Kernel</source>
        <translation>커널</translation>
    </message>
    <message>
        <source>This file blocks, or reading it consumes its content.</source>
        <translation>이 파일은 읽기가 차단되거나, 읽으면 내용이 소비됩니다.</translation>
    </message>
    <message>
        <source>This file gives access to raw memory.</source>
        <translation>이 파일은 원시 메모리에 접근합니다.</translation>
    </message>
    <message>
        <source>voluntary or none</source>
        <translation>voluntary 또는 none</translation>
    </message>
    <message>
        <source>Mandatory access control with labels and a type enforcement policy</source>
        <translation>레이블과 타입 강제 정책을 사용하는 강제 접근 제어</translation>
    </message>
    <message>
        <source>Mode</source>
        <translation>모드</translation>
    </message>
    <message>
        <source>Policy version</source>
        <translation>정책 버전</translation>
    </message>
    <message>
        <source>Mandatory access control with one profile per program</source>
        <translation>프로그램별 프로필을 사용하는 강제 접근 제어</translation>
    </message>
    <message>
        <source>Profiles in enforce mode</source>
        <translation>enforce 모드 프로필</translation>
    </message>
    <message>
        <source>Profiles in complain mode</source>
        <translation>complain 모드 프로필</translation>
    </message>
    <message>
        <source>Profiles</source>
        <translation>프로필</translation>
    </message>
    <message>
        <source>Simplified mandatory access control with labels, used by embedded systems</source>
        <translation>임베디드 시스템에서 사용하는, 레이블 기반의 단순화된 강제 접근 제어</translation>
    </message>
    <message>
        <source>Rules</source>
        <translation>규칙</translation>
    </message>
    <message>
        <source>Ambient label</source>
        <translation>ambient 레이블</translation>
    </message>
    <message>
        <source>Mandatory access control based on the path of the programs</source>
        <translation>프로그램 경로에 기반한 강제 접근 제어</translation>
    </message>
    <message>
        <source>Out-of-tree hardening patch: RBAC, memory protections, restrictions of chroot</source>
        <translation>트리 외부 보안 강화 패치: RBAC, 메모리 보호, chroot 제한</translation>
    </message>
    <message>
        <source>Configuration locked</source>
        <translation>구성 잠김</translation>
    </message>
    <message>
        <source>Restricts ptrace between the processes of a user</source>
        <translation>한 사용자의 프로세스 간 ptrace를 제한합니다</translation>
    </message>
    <message>
        <source>Sandbox that a program without privilege applies to itself</source>
        <translation>권한 없는 프로그램이 스스로에게 적용하는 샌드박스</translation>
    </message>
    <message>
        <source>Prevents root from modifying the running kernel</source>
        <translation>root가 실행 중인 커널을 수정하지 못하게 합니다</translation>
    </message>
    <message>
        <source>Level</source>
        <translation>레벨</translation>
    </message>
    <message>
        <source>Security policies written as eBPF programs</source>
        <translation>eBPF 프로그램으로 작성한 보안 정책</translation>
    </message>
    <message>
        <source>Restricts the identity changes allowed by CAP_SETUID</source>
        <translation>CAP_SETUID가 허용하는 신원 변경을 제한합니다</translation>
    </message>
    <message>
        <source>Kernel files are only loaded from one trusted file system</source>
        <translation>커널 파일은 신뢰할 수 있는 하나의 파일 시스템에서만 로드됩니다</translation>
    </message>
    <message>
        <source>Integrity policy: only verified files can be executed</source>
        <translation>무결성 정책: 검증된 파일만 실행할 수 있습니다</translation>
    </message>
    <message>
        <source>Measures and verifies the integrity of files</source>
        <translation>파일 무결성을 측정하고 검증합니다</translation>
    </message>
    <message>
        <source>Capabilities</source>
        <translation>Capabilities</translation>
    </message>
    <message>
        <source>Splits the power of root in independent privileges</source>
        <translation>root 권한을 독립된 여러 권한으로 분할합니다</translation>
    </message>
    <message>
        <source>The firmware only starts signed boot loaders and kernels.</source>
        <translation>펌웨어는 서명된 부트 로더와 커널만 시작합니다.</translation>
    </message>
    <message>
        <source>Signed modules only</source>
        <translation>서명된 모듈만</translation>
    </message>
    <message>
        <source>An unsigned module cannot be loaded.</source>
        <translation>서명되지 않은 모듈은 로드할 수 없습니다.</translation>
    </message>
    <message>
        <source>Address space layout randomization of the processes.</source>
        <translation>프로세스의 주소 공간 배치 무작위화.</translation>
    </message>
    <message>
        <source>Hides the addresses of the kernel.</source>
        <translation>커널 주소를 숨깁니다.</translation>
    </message>
    <message>
        <source>Reserves the kernel log to administrators.</source>
        <translation>커널 로그를 관리자에게만 허용합니다.</translation>
    </message>
    <message>
        <source>Restricts performance counters for regular users.</source>
        <translation>일반 사용자의 성능 카운터 사용을 제한합니다.</translation>
    </message>
    <message>
        <source>Regular users cannot load eBPF programs.</source>
        <translation>일반 사용자는 eBPF 프로그램을 로드할 수 없습니다.</translation>
    </message>
    <message>
        <source>Protects the eBPF compiler against JIT spraying.</source>
        <translation>eBPF 컴파일러를 JIT spraying으로부터 보호합니다.</translation>
    </message>
    <message>
        <source>A process cannot read the memory of its siblings.</source>
        <translation>프로세스는 형제 프로세스의 메모리를 읽을 수 없습니다.</translation>
    </message>
    <message>
        <source>The running kernel cannot be replaced.</source>
        <translation>실행 중인 커널을 교체할 수 없습니다.</translation>
    </message>
    <message>
        <source>Blocks symbolic link attacks in shared directories.</source>
        <translation>공유 디렉터리의 심볼릭 링크 공격을 차단합니다.</translation>
    </message>
    <message>
        <source>Blocks hard link attacks.</source>
        <translation>하드 링크 공격을 차단합니다.</translation>
    </message>
    <message>
        <source>Blocks attacks on FIFOs in shared directories.</source>
        <translation>공유 디렉터리의 FIFO에 대한 공격을 차단합니다.</translation>
    </message>
    <message>
        <source>Blocks attacks on files in shared directories.</source>
        <translation>공유 디렉터리의 파일에 대한 공격을 차단합니다.</translation>
    </message>
    <message>
        <source>Memory of privileged programs is not dumped.</source>
        <translation>권한 있는 프로그램의 메모리는 덤프되지 않습니다.</translation>
    </message>
    <message>
        <source>Resists SYN flood attacks.</source>
        <translation>SYN flood 공격에 대응합니다.</translation>
    </message>
    <message>
        <source>Drops packets with a forged source address.</source>
        <translation>출발지 주소가 위조된 패킷을 드롭합니다.</translation>
    </message>
    <message>
        <source>not supported</source>
        <translation>지원되지 않음</translation>
    </message>
    <message numerus="yes">
        <source>%n device(s)</source>
        <translation>
            <numerusform>장치 %n개</numerusform>
        </translation>
    </message>
    <message>
        <source>%1 threads</source>
        <translation>스레드 %1개</translation>
    </message>
    <message>
        <source>%1 mounts</source>
        <translation>마운트 %1개</translation>
    </message>
    <message>
        <source>Threads</source>
        <translation>스레드</translation>
    </message>
    <message>
        <source>Running</source>
        <translation>실행 중</translation>
    </message>
    <message>
        <source>Blocked on I/O</source>
        <translation>I/O 대기로 블록됨</translation>
    </message>
    <message>
        <source>Created since the boot</source>
        <translation>부팅 이후 생성</translation>
    </message>
    <message>
        <source>CPU pressure</source>
        <translation>CPU 압박</translation>
    </message>
    <message>
        <source>Context switches</source>
        <translation>컨텍스트 스위치</translation>
    </message>
    <message>
        <source>Longest run queue delay</source>
        <translation>최장 런큐 지연</translation>
    </message>
    <message>
        <source>Load average</source>
        <translation>로드 평균</translation>
    </message>
    <message>
        <source>Tickless CPUs</source>
        <translation>tickless CPU</translation>
    </message>
    <message>
        <source>Page faults</source>
        <translation>페이지 폴트</translation>
    </message>
    <message>
        <source>Major faults</source>
        <translation>메이저 폴트</translation>
    </message>
    <message>
        <source>%1 open files</source>
        <translation>열린 파일 %1개</translation>
    </message>
    <message>
        <source>Open files</source>
        <translation>열린 파일</translation>
    </message>
    <message>
        <source>Cached directory entries</source>
        <translation>캐시된 디렉터리 항목</translation>
    </message>
    <message>
        <source>%1 segments</source>
        <translation>세그먼트 %1개</translation>
    </message>
    <message>
        <source>Shared memory segments</source>
        <translation>공유 메모리 세그먼트</translation>
    </message>
    <message>
        <source>Semaphore arrays</source>
        <translation>세마포어 배열</translation>
    </message>
    <message>
        <source>Message queues</source>
        <translation>메시지 큐</translation>
    </message>
    <message numerus="yes">
        <source>%n module(s)</source>
        <translation>
            <numerusform>모듈 %n개</numerusform>
        </translation>
    </message>
    <message>
        <source>Tainted</source>
        <translation>Tainted</translation>
    </message>
    <message>
        <source>%1 algorithms</source>
        <translation>알고리즘 %1개</translation>
    </message>
    <message>
        <source>Registered algorithms</source>
        <translation>등록된 알고리즘</translation>
    </message>
    <message>
        <source>Accelerated</source>
        <translation>가속</translation>
    </message>
    <message>
        <source>%1 used</source>
        <translation>%1 사용</translation>
    </message>
    <message>
        <source>Memory pressure</source>
        <translation>메모리 압박</translation>
    </message>
    <message>
        <source>Swap in</source>
        <translation>스왑 인</translation>
    </message>
    <message>
        <source>Swap out</source>
        <translation>스왑 아웃</translation>
    </message>
    <message>
        <source>Fragmentation of zone %1</source>
        <translation>%1 존 단편화</translation>
    </message>
    <message>
        <source>Share of the free memory that cannot provide a 2 MiB page.</source>
        <translation>2 MiB 페이지를 제공할 수 없는 여유 메모리의 비율.</translation>
    </message>
    <message>
        <source>Registered disk file systems</source>
        <translation>등록된 디스크 파일 시스템</translation>
    </message>
    <message>
        <source>%1 TCP connections</source>
        <translation>TCP 연결 %1개</translation>
    </message>
    <message>
        <source>Retransmissions</source>
        <translation>재전송</translation>
    </message>
    <message>
        <source>Listen queue overflows</source>
        <translation>listen 큐 오버플로</translation>
    </message>
    <message>
        <source>Congestion control</source>
        <translation>혼잡 제어</translation>
    </message>
    <message>
        <source>%1 flows</source>
        <translation>플로 %1개</translation>
    </message>
    <message>
        <source>Tracked connections</source>
        <translation>추적 중인 연결</translation>
    </message>
    <message>
        <source>Clock event device</source>
        <translation>클록 이벤트 장치</translation>
    </message>
    <message>
        <source>Uptime</source>
        <translation>가동 시간</translation>
    </message>
    <message>
        <source>Interrupts</source>
        <translation>인터럽트</translation>
    </message>
    <message>
        <source>Software interrupts</source>
        <translation>소프트웨어 인터럽트</translation>
    </message>
    <message>
        <source>CPU time in interrupts</source>
        <translation>인터럽트 CPU 시간</translation>
    </message>
    <message>
        <source>Default affinity</source>
        <translation>기본 affinity</translation>
    </message>
    <message>
        <source>%1 read, %2 written, %3 busy, %4 ms wait</source>
        <translation>읽기 %1, 쓰기 %2, 사용률 %3, 대기 %4 ms</translation>
    </message>
    <message>
        <source>I/O pressure</source>
        <translation>I/O 압박</translation>
    </message>
    <message>
        <source>Packets dropped by the backlog</source>
        <translation>backlog에서 드롭된 패킷</translation>
    </message>
    <message>
        <source>Exhausted budgets</source>
        <translation>budget 소진</translation>
    </message>
    <message>
        <source>%1 modules</source>
        <translation>모듈 %1개</translation>
    </message>
    <message>
        <source>Loaded modules</source>
        <translation>로드된 모듈</translation>
    </message>
    <message>
        <source>Classes</source>
        <translation>클래스</translation>
    </message>
    <message>
        <source>fixed</source>
        <translation>고정</translation>
    </message>
    <message>
        <source>Frequency driver</source>
        <translation>주파수 드라이버</translation>
    </message>
    <message>
        <source>Governor</source>
        <translation>거버너</translation>
    </message>
    <message>
        <source>Energy preference</source>
        <translation>에너지 선호도</translation>
    </message>
    <message>
        <source>Idle driver</source>
        <translation>유휴 드라이버</translation>
    </message>
    <message>
        <source>Thermal throttling events</source>
        <translation>서멀 스로틀링 이벤트</translation>
    </message>
    <message>
        <source>Sleep modes</source>
        <translation>절전 모드</translation>
    </message>
    <message>
        <source>Idle state %1</source>
        <translation>유휴 상태 %1</translation>
    </message>
    <message>
        <source>Pseudo terminals</source>
        <translation>의사 터미널</translation>
    </message>
    <message>
        <source>Consoles</source>
        <translation>콘솔</translation>
    </message>
    <message>
        <source>Line disciplines</source>
        <translation>라인 디시플린</translation>
    </message>
    <message>
        <source>User</source>
        <translation>사용자</translation>
    </message>
    <message>
        <source>I/O wait</source>
        <translation>I/O 대기</translation>
    </message>
    <message>
        <source>Stolen</source>
        <translation>스틸</translation>
    </message>
    <message>
        <source>Online</source>
        <translation>온라인</translation>
    </message>
    <message>
        <source>NUMA nodes</source>
        <translation>NUMA 노드</translation>
    </message>
    <message numerus="yes">
        <source>%n disk(s)</source>
        <translation>
            <numerusform>디스크 %n개</numerusform>
        </translation>
    </message>
    <message>
        <source>%1 received, %2 sent</source>
        <translation>수신 %1, 송신 %2</translation>
    </message>
    <message>
        <source>suspended</source>
        <translation>일시 중단됨</translation>
    </message>
    <message>
        <source>load unknown</source>
        <translation>부하 알 수 없음</translation>
    </message>
    <message>
        <source>PCI devices</source>
        <translation>PCI 장치</translation>
    </message>
    <message>
        <source>USB devices</source>
        <translation>USB 장치</translation>
    </message>
    <message>
        <source>IOMMU groups</source>
        <translation>IOMMU 그룹</translation>
    </message>
    <message>
        <source>User space interfaces</source>
        <translation>사용자 공간 인터페이스</translation>
    </message>
    <message>
        <source>Core subsystems</source>
        <translation>핵심 서브시스템</translation>
    </message>
    <message>
        <source>Internal services</source>
        <translation>내부 서비스</translation>
    </message>
    <message>
        <source>Hardware abstraction</source>
        <translation>하드웨어 추상화</translation>
    </message>
    <message>
        <source>Device drivers</source>
        <translation>장치 드라이버</translation>
    </message>
    <message>
        <source>Hardware</source>
        <translation>하드웨어</translation>
    </message>
    <message>
        <source>Processing</source>
        <translation>처리</translation>
    </message>
    <message>
        <source>Devices</source>
        <translation>장치</translation>
    </message>
    <message>
        <source>Pseudo file systems that expose the kernel to user space.</source>
        <translation>커널을 사용자 공간에 노출하는 의사 파일 시스템.</translation>
    </message>
    <message>
        <source>System calls</source>
        <translation>시스템 콜</translation>
    </message>
    <message>
        <source>Entry point of every request made by a program.</source>
        <translation>프로그램이 보내는 모든 요청의 진입점.</translation>
    </message>
    <message>
        <source>Virtual memory</source>
        <translation>가상 메모리</translation>
    </message>
    <message>
        <source>Address space of each process: mmap, page tables and page faults.</source>
        <translation>각 프로세스의 주소 공간: mmap, 페이지 테이블, 페이지 폴트.</translation>
    </message>
    <message>
        <source>Common interface of every file system: open, read, write and their caches.</source>
        <translation>모든 파일 시스템의 공통 인터페이스: open, read, write와 해당 캐시.</translation>
    </message>
    <message>
        <source>Programming interface of the network.</source>
        <translation>네트워크 프로그래밍 인터페이스.</translation>
    </message>
    <message>
        <source>Terminals</source>
        <translation>터미널</translation>
    </message>
    <message>
        <source>Consoles, serial lines, pseudo terminals and their line disciplines.</source>
        <translation>콘솔, 직렬 회선, 의사 터미널과 해당 라인 디시플린.</translation>
    </message>
    <message>
        <source>Linux Security Modules: every sensitive operation asks for their approval.</source>
        <translation>Linux Security Modules: 모든 민감한 작업은 이 모듈의 승인을 거칩니다.</translation>
    </message>
    <message>
        <source>Creation, signals and end of processes and threads.</source>
        <translation>프로세스와 스레드의 생성, 시그널, 종료.</translation>
    </message>
    <message>
        <source>Paging and reclaim</source>
        <translation>페이징 및 회수</translation>
    </message>
    <message>
        <source>Finds free memory: page replacement, swap, compaction and the OOM killer.</source>
        <translation>여유 메모리 확보: 페이지 교체, 스왑, 컴팩션, OOM killer.</translation>
    </message>
    <message>
        <source>File systems</source>
        <translation>파일 시스템</translation>
    </message>
    <message>
        <source>Organization of the files on the disks, or on the network.</source>
        <translation>디스크 또는 네트워크상의 파일 구성.</translation>
    </message>
    <message>
        <source>Protocols</source>
        <translation>프로토콜</translation>
    </message>
    <message>
        <source>TCP, UDP, IP and their congestion control.</source>
        <translation>TCP, UDP, IP와 혼잡 제어.</translation>
    </message>
    <message>
        <source>Communication between processes: shared memory, semaphores, queues, futexes.</source>
        <translation>프로세스 간 통신: 공유 메모리, 세마포어, 큐, futex.</translation>
    </message>
    <message>
        <source>Tracing and eBPF</source>
        <translation>트레이싱 및 eBPF</translation>
    </message>
    <message>
        <source>ftrace, perf events, kprobes and eBPF programs.</source>
        <translation>ftrace, perf events, kprobe, eBPF 프로그램.</translation>
    </message>
    <message>
        <source>Process scheduler</source>
        <translation>프로세스 스케줄러</translation>
    </message>
    <message>
        <source>Chooses the task of each CPU: EEVDF or CFS, real-time and deadline classes.</source>
        <translation>각 CPU의 태스크를 선택: EEVDF 또는 CFS, 실시간 및 데드라인 클래스.</translation>
    </message>
    <message>
        <source>Page cache</source>
        <translation>페이지 캐시</translation>
    </message>
    <message>
        <source>Keeps the content of files in memory and writes it back later.</source>
        <translation>파일 내용을 메모리에 보관하고 나중에 다시 기록합니다.</translation>
    </message>
    <message>
        <source>Cryptography</source>
        <translation>암호화</translation>
    </message>
    <message>
        <source>Algorithms used by dm-crypt, IPsec, WireGuard and module signatures.</source>
        <translation>dm-crypt, IPsec, WireGuard, 모듈 서명에 사용하는 알고리즘.</translation>
    </message>
    <message>
        <source>Packet filtering, address translation and connection tracking.</source>
        <translation>패킷 필터링, 주소 변환, 연결 추적.</translation>
    </message>
    <message>
        <source>Device model</source>
        <translation>장치 모델</translation>
    </message>
    <message>
        <source>Buses, classes, drivers and loadable modules.</source>
        <translation>버스, 클래스, 드라이버, 로드 가능한 모듈.</translation>
    </message>
    <message>
        <source>Time</source>
        <translation>시간</translation>
    </message>
    <message>
        <source>Clock sources, high resolution timers and the tick.</source>
        <translation>클록 소스, 고해상도 타이머, 틱.</translation>
    </message>
    <message>
        <source>Hardware interrupts, software interrupts and workqueues.</source>
        <translation>하드웨어 인터럽트, 소프트웨어 인터럽트, 워크큐.</translation>
    </message>
    <message>
        <source>Allocators</source>
        <translation>할당자</translation>
    </message>
    <message>
        <source>Buddy allocator of physical pages and SLUB allocator of objects.</source>
        <translation>물리 페이지의 버디 할당자와 객체의 SLUB 할당자.</translation>
    </message>
    <message>
        <source>Block layer</source>
        <translation>블록 계층</translation>
    </message>
    <message>
        <source>Merges and dispatches disk requests to the hardware queues.</source>
        <translation>디스크 요청을 병합하여 하드웨어 큐로 전달합니다.</translation>
    </message>
    <message>
        <source>Packet scheduler</source>
        <translation>패킷 스케줄러</translation>
    </message>
    <message>
        <source>Queues packets before the adapter, and processes the received ones.</source>
        <translation>패킷을 어댑터로 보내기 전에 큐에 넣고, 수신 패킷을 처리합니다.</translation>
    </message>
    <message>
        <source>Frequencies, idle states, sleep and temperature limits.</source>
        <translation>주파수, 유휴 상태, 절전, 온도 제한.</translation>
    </message>
    <message>
        <source>Universal Serial Bus stack and its class drivers.</source>
        <translation>Universal Serial Bus 스택과 클래스 드라이버.</translation>
    </message>
    <message>
        <source>Sound cards and codecs.</source>
        <translation>사운드 카드와 코덱.</translation>
    </message>
    <message>
        <source>Order of the disk requests: none, mq-deadline, kyber or bfq.</source>
        <translation>디스크 요청 순서: none, mq-deadline, kyber 또는 bfq.</translation>
    </message>
    <message>
        <source>Disk drivers</source>
        <translation>디스크 드라이버</translation>
    </message>
    <message>
        <source>NVMe, SATA, SCSI, MMC and virtio drivers.</source>
        <translation>NVMe, SATA, SCSI, MMC, virtio 드라이버.</translation>
    </message>
    <message>
        <source>Network drivers</source>
        <translation>네트워크 드라이버</translation>
    </message>
    <message>
        <source>Ethernet, Wi-Fi and virtual interfaces.</source>
        <translation>Ethernet, Wi-Fi, 가상 인터페이스.</translation>
    </message>
    <message>
        <source>Direct Rendering Manager: displays and graphics processors.</source>
        <translation>Direct Rendering Manager: 디스플레이와 그래픽 프로세서.</translation>
    </message>
    <message>
        <source>Buses and sensors</source>
        <translation>버스 및 센서</translation>
    </message>
    <message>
        <source>PCI Express, USB controllers, IOMMU and temperature sensors.</source>
        <translation>PCI Express, USB 컨트롤러, IOMMU, 온도 센서.</translation>
    </message>
    <message>
        <source>Cores, threads, registers and caches.</source>
        <translation>코어, 스레드, 레지스터, 캐시.</translation>
    </message>
    <message>
        <source>Physical memory, address translation and TLB.</source>
        <translation>물리 메모리, 주소 변환, TLB.</translation>
    </message>
    <message>
        <source>Disks</source>
        <translation>디스크</translation>
    </message>
    <message>
        <source>Physical storage devices.</source>
        <translation>물리 저장 장치.</translation>
    </message>
    <message>
        <source>Network adapters</source>
        <translation>네트워크 어댑터</translation>
    </message>
    <message>
        <source>Physical network devices and their traffic.</source>
        <translation>물리 네트워크 장치와 트래픽.</translation>
    </message>
    <message>
        <source>GPU and inputs</source>
        <translation>GPU 및 입력</translation>
    </message>
    <message>
        <source>Graphics processors and input devices.</source>
        <translation>그래픽 프로세서와 입력 장치.</translation>
    </message>
    <message>
        <source>modprobe refused the operation.</source>
        <translation>modprobe가 작업을 거부했습니다.</translation>
    </message>
    <message>
        <source>Invalid module name.</source>
        <translation>잘못된 모듈 이름입니다.</translation>
    </message>
    <message>
        <source>Invalid module parameter: %1</source>
        <translation>잘못된 모듈 매개변수: %1</translation>
    </message>
    <message>
        <source>Invalid parameter name: %1</source>
        <translation>잘못된 매개변수 이름: %1</translation>
    </message>
    <message>
        <source>The value of %1 must be a single line that is not empty.</source>
        <translation>%1의 값은 비어 있지 않은 한 줄이어야 합니다.</translation>
    </message>
    <message>
        <source>%1 expects a whole number, not &quot;%2&quot;.</source>
        <translation>%1에는 정수가 필요하며 &quot;%2&quot;은(는) 사용할 수 없습니다.</translation>
    </message>
    <message>
        <source>%1 must be between %2 and %3.</source>
        <translation>%1은(는) %2에서 %3 사이여야 합니다.</translation>
    </message>
    <message>
        <source>%1 only accepts 0 or 1.</source>
        <translation>%1은(는) 0 또는 1만 허용합니다.</translation>
    </message>
    <message>
        <source>%1 only accepts: %2.</source>
        <translation>%1은(는) 다음만 허용합니다: %2.</translation>
    </message>
    <message>
        <source>The process is not identified.</source>
        <translation>프로세스를 식별할 수 없습니다.</translation>
    </message>
    <message>
        <source>The nice value must be between -20 and 19.</source>
        <translation>nice 값은 -20에서 19 사이여야 합니다.</translation>
    </message>
    <message>
        <source>The real-time priority must be between 1 and 99.</source>
        <translation>실시간 우선순위는 1에서 99 사이여야 합니다.</translation>
    </message>
    <message>
        <source>SCHED_DEADLINE needs: 1024 ns ≤ runtime ≤ deadline ≤ period.</source>
        <translation>SCHED_DEADLINE의 조건: 1024 ns ≤ runtime ≤ deadline ≤ period.</translation>
    </message>
    <message>
        <source>SCHED_DEADLINE applies to a single thread.</source>
        <translation>SCHED_DEADLINE은 단일 스레드에 적용됩니다.</translation>
    </message>
    <message>
        <source>The kernel does not accept an affinity with SCHED_DEADLINE.</source>
        <translation>커널은 SCHED_DEADLINE에 affinity를 허용하지 않습니다.</translation>
    </message>
    <message>
        <source>This scheduling policy cannot be selected.</source>
        <translation>이 스케줄링 정책은 선택할 수 없습니다.</translation>
    </message>
    <message>
        <source>The process %1 does not exist anymore.</source>
        <translation>프로세스 %1이(가) 더 이상 존재하지 않습니다.</translation>
    </message>
    <message>
        <source>The processors of the task %1 could not be changed: %2</source>
        <translation>태스크 %1의 프로세서를 변경할 수 없습니다: %2</translation>
    </message>
    <message>
        <source>The policy of the task %1 could not be changed: %2</source>
        <translation>태스크 %1의 정책을 변경할 수 없습니다: %2</translation>
    </message>
    <message>
        <source>%1 is not in the list of the settings that can be changed.</source>
        <translation>%1은(는) 변경 가능한 설정 목록에 없습니다.</translation>
    </message>
    <message>
        <source>Unknown transaction: %1</source>
        <translation>알 수 없는 트랜잭션: %1</translation>
    </message>
    <message>
        <source>The transaction %1 is damaged.</source>
        <translation>트랜잭션 %1이(가) 손상되었습니다.</translation>
    </message>
    <message>
        <source>The number of changes is not valid.</source>
        <translation>변경 항목 수가 올바르지 않습니다.</translation>
    </message>
    <message>
        <source>%1 is protected, because it can run programs as root or has no lasting value.</source>
        <translation>%1은(는) root 권한으로 프로그램을 실행할 수 있거나 값이 유지되지 않으므로 보호됩니다.</translation>
    </message>
    <message>
        <source>%1 cannot be kept after a reboot, because its name can change.</source>
        <translation>%1은(는) 이름이 바뀔 수 있으므로 재부팅 후 유지할 수 없습니다.</translation>
    </message>
    <message>
        <source>%1 appears twice.</source>
        <translation>%1이(가) 두 번 나타납니다.</translation>
    </message>
    <message>
        <source>The kernel ignored the new value of %1.</source>
        <translation>커널이 %1의 새 값을 무시했습니다.</translation>
    </message>
    <message>
        <source>The previous values could not all be restored: %1</source>
        <translation>이전 값을 모두 복원하지 못했습니다: %1</translation>
    </message>
    <message>
        <source>This transaction was already undone.</source>
        <translation>이 트랜잭션은 이미 실행 취소되었습니다.</translation>
    </message>
</context>
<context>
    <name>QObject</name>
    <message>
        <source>Critical</source>
        <translation>심각</translation>
    </message>
    <message>
        <source>Warning</source>
        <translation>경고</translation>
    </message>
    <message>
        <source>Information</source>
        <translation>정보</translation>
    </message>
    <message>
        <source>Use of the computer</source>
        <translation>컴퓨터 용도</translation>
    </message>
    <message>
        <source>Apply the settings</source>
        <translation>설정 적용</translation>
    </message>
    <message>
        <source>The changes are applied together, verified and recorded. They can be undone in the history.</source>
        <translation>변경 사항은 함께 적용되고 검증되며 기록됩니다. 기록에서 실행 취소할 수 있습니다.</translation>
    </message>
    <message>
        <source>High</source>
        <translation>높음</translation>
    </message>
    <message>
        <source>Medium</source>
        <translation>중간</translation>
    </message>
    <message>
        <source>Low</source>
        <translation>낮음</translation>
    </message>
    <message>
        <source>yes</source>
        <translation>예</translation>
    </message>
    <message>
        <source>no: its name can change</source>
        <translation>불가: 이름이 바뀔 수 있음</translation>
    </message>
    <message>
        <source>no: ends with the process</source>
        <translation>불가: 프로세스 종료 시 사라짐</translation>
    </message>
    <message>
        <source>Setting</source>
        <translation>설정</translation>
    </message>
    <message>
        <source>Current</source>
        <translation>현재</translation>
    </message>
    <message>
        <source>New</source>
        <translation>새 값</translation>
    </message>
    <message>
        <source>Risk</source>
        <translation>위험</translation>
    </message>
    <message>
        <source>Can be kept</source>
        <translation>유지 가능</translation>
    </message>
    <message>
        <source>Attention: one of these settings cannot be undone before the next reboot.</source>
        <translation>주의: 이 설정 중 하나는 다음 재부팅 전까지 실행 취소할 수 없습니다.</translation>
    </message>
    <message>
        <source>Keep these settings after a reboot</source>
        <translation>재부팅 후에도 이 설정 유지</translation>
    </message>
    <message>
        <source>Writes them to /etc/sysctl.d and /etc/tmpfiles.d. Try them for some time first.</source>
        <translation>/etc/sysctl.d와 /etc/tmpfiles.d에 기록합니다. 먼저 얼마 동안 사용해 보세요.</translation>
    </message>
    <message>
        <source>Apply</source>
        <translation>적용</translation>
    </message>
    <message>
        <source>The settings were applied.</source>
        <translation>설정이 적용되었습니다.</translation>
    </message>
    <message>
        <source>Scheduling of %1</source>
        <translation>%1의 스케줄링</translation>
    </message>
    <message>
        <source>Every thread of the process</source>
        <translation>프로세스의 모든 스레드</translation>
    </message>
    <message>
        <source>Policy</source>
        <translation>정책</translation>
    </message>
    <message>
        <source>Nice value</source>
        <translation>nice 값</translation>
    </message>
    <message>
        <source>Real-time priority</source>
        <translation>실시간 우선순위</translation>
    </message>
    <message>
        <source>Runtime</source>
        <translation>런타임</translation>
    </message>
    <message>
        <source>Deadline</source>
        <translation>데드라인</translation>
    </message>
    <message>
        <source>Period</source>
        <translation>주기</translation>
    </message>
    <message>
        <source>Allowed CPUs</source>
        <translation>허용 CPU</translation>
    </message>
    <message>
        <source>Fair sharing between ordinary tasks.</source>
        <translation>일반 태스크 간의 공정한 분배.</translation>
    </message>
    <message>
        <source>For long computations: fewer preemptions, and slower reactions.</source>
        <translation>긴 연산용: 선점이 적고 반응이 느립니다.</translation>
    </message>
    <message>
        <source>Runs only when nothing else needs the processor.</source>
        <translation>다른 작업이 프로세서를 필요로 하지 않을 때만 실행됩니다.</translation>
    </message>
    <message>
        <source>Real time: runs until it sleeps. An endless loop freezes its processor.</source>
        <translation>실시간: 잠들 때까지 실행됩니다. 무한 루프는 해당 프로세서를 멈추게 합니다.</translation>
    </message>
    <message>
        <source>Real time: tasks of the same priority take turns.</source>
        <translation>실시간: 우선순위가 같은 태스크가 번갈아 실행됩니다.</translation>
    </message>
    <message>
        <source>Real time: the kernel guarantees the runtime in each period, and refuses an impossible load.</source>
        <translation>실시간: 커널이 주기마다 런타임을 보장하며, 불가능한 부하는 거부합니다.</translation>
    </message>
    <message>
        <source>The list of CPUs is not valid. Example: 0-3,8</source>
        <translation>CPU 목록이 올바르지 않습니다. 예: 0-3,8</translation>
    </message>
    <message>
        <source>The scheduling was changed until the process ends.</source>
        <translation>프로세스가 끝날 때까지 스케줄링이 변경되었습니다.</translation>
    </message>
    <message>
        <source>Linux Kernel Explorer</source>
        <translation>Linux Kernel Explorer</translation>
    </message>
</context>
<context>
    <name>lke::AboutDialog</name>
    <message>
        <source>About Linux Kernel Explorer</source>
        <translation>Linux Kernel Explorer 정보</translation>
    </message>
    <message>
        <source>Version %1</source>
        <translation>버전 %1</translation>
    </message>
    <message>
        <source>Observes, analyzes and tunes the Linux kernel.</source>
        <translation>Linux 커널을 관찰, 분석, 튜닝합니다.</translation>
    </message>
    <message>
        <source>Source code on GitHub</source>
        <translation>GitHub 소스 코드</translation>
    </message>
    <message>
        <source>MIT license</source>
        <translation>MIT 라이선스</translation>
    </message>
    <message>
        <source>Tux, the Linux mascot, was drawn by Larry Ewing with The GIMP.</source>
        <translation>Linux 마스코트 Tux는 Larry Ewing이 The GIMP로 그렸습니다.</translation>
    </message>
</context>
<context>
    <name>lke::AuditPage</name>
    <message>
        <source>System audit</source>
        <translation>시스템 감사</translation>
    </message>
    <message>
        <source>Looks at the processes, the memory, the disks and the network, then proposes settings adapted to this computer.</source>
        <translation>프로세스, 메모리, 디스크, 네트워크를 살펴본 뒤 이 컴퓨터에 맞는 설정을 제안합니다.</translation>
    </message>
    <message>
        <source>Setting</source>
        <translation>설정</translation>
    </message>
    <message>
        <source>Current</source>
        <translation>현재</translation>
    </message>
    <message>
        <source>Proposed</source>
        <translation>제안 값</translation>
    </message>
    <message>
        <source>Kept after a reboot</source>
        <translation>재부팅 후 유지</translation>
    </message>
    <message>
        <source>Apply the selection…</source>
        <translation>선택 항목 적용…</translation>
    </message>
    <message>
        <source>Audit again</source>
        <translation>다시 감사</translation>
    </message>
    <message>
        <source>Repeats the audit with the present activity</source>
        <translation>현재 활동 상태로 감사를 다시 실행합니다</translation>
    </message>
    <message>
        <source>Recommendation</source>
        <translation>권장 사항</translation>
    </message>
    <message>
        <source>Measured</source>
        <translation>측정값</translation>
    </message>
    <message>
        <source>Recommendations</source>
        <translation>권장 사항</translation>
    </message>
    <message>
        <source>Nothing is changed without your confirmation. You can choose to keep the settings after a reboot.</source>
        <translation>확인 없이는 아무것도 변경되지 않습니다. 재부팅 후에도 설정을 유지할지 선택할 수 있습니다.</translation>
    </message>
    <message>
        <source>Audit in progress…</source>
        <translation>감사 진행 중…</translation>
    </message>
    <message>
        <source>%1 recommendations, %2 of which can be applied here.</source>
        <translation>권장 사항 %1개, 그중 %2개를 여기에서 적용할 수 있습니다.</translation>
    </message>
    <message>
        <source>possible</source>
        <translation>가능</translation>
    </message>
    <message>
        <source>impossible: its name can change</source>
        <translation>불가: 이름이 바뀔 수 있음</translation>
    </message>
    <message>
        <source>Process %1</source>
        <translation>프로세스 %1</translation>
    </message>
    <message>
        <source>until the process ends</source>
        <translation>프로세스 종료 시까지</translation>
    </message>
</context>
<context>
    <name>lke::BottlenecksPage</name>
    <message>
        <source>Bottlenecks</source>
        <translation>병목 지점</translation>
    </message>
    <message>
        <source>What limits the computer now, for games, for real time and for servers.</source>
        <translation>게임, 실시간, 서버 용도에서 지금 컴퓨터를 제한하는 요소.</translation>
    </message>
    <message>
        <source>Resource</source>
        <translation>자원</translation>
    </message>
    <message>
        <source>Utilization</source>
        <translation>사용률</translation>
    </message>
    <message>
        <source>Saturation</source>
        <translation>포화도</translation>
    </message>
    <message>
        <source>Errors</source>
        <translation>오류</translation>
    </message>
    <message>
        <source>Check</source>
        <translation>점검 항목</translation>
    </message>
    <message>
        <source>State</source>
        <translation>상태</translation>
    </message>
    <message>
        <source>Advice</source>
        <translation>조언</translation>
    </message>
    <message>
        <source>Measure</source>
        <translation>측정</translation>
    </message>
    <message>
        <source>USE method</source>
        <translation>USE 방법론</translation>
    </message>
    <message>
        <source>Utilization, saturation and errors of every resource.</source>
        <translation>모든 자원의 사용률, 포화도, 오류.</translation>
    </message>
    <message>
        <source>Live analysis</source>
        <translation>실시간 분석</translation>
    </message>
    <message>
        <source>Correct…</source>
        <translation>수정…</translation>
    </message>
    <message>
        <source>Readiness</source>
        <translation>준비 상태</translation>
    </message>
    <message>
        <source>Measures the wake-up latency, the context switches, the memory and the processors for about six seconds. Close the other programs for a reliable result.</source>
        <translation>약 6초 동안 깨우기 지연 시간, 컨텍스트 스위치, 메모리, 프로세서를 측정합니다. 신뢰할 수 있는 결과를 위해 다른 프로그램을 종료하세요.</translation>
    </message>
    <message>
        <source>Measurements</source>
        <translation>측정 결과</translation>
    </message>
    <message>
        <source>Limiting factor: %1</source>
        <translation>제한 요소: %1</translation>
    </message>
    <message>
        <source>No bottleneck at the moment</source>
        <translation>현재 병목 없음</translation>
    </message>
    <message>
        <source>Open this parameter</source>
        <translation>이 매개변수 열기</translation>
    </message>
    <message>
        <source>%1 % of the checks are satisfied</source>
        <translation>점검 항목의 %1 % 충족</translation>
    </message>
    <message>
        <source>Wake-up latency, median</source>
        <translation>깨우기 지연 시간, 중앙값</translation>
    </message>
    <message>
        <source>Wake-up latency, 99 %</source>
        <translation>깨우기 지연 시간, 99 %</translation>
    </message>
    <message>
        <source>A frame lasts 16.7 ms at 60 Hz, and 6.9 ms at 144 Hz.</source>
        <translation>한 프레임은 60 Hz에서 16.7 ms, 144 Hz에서 6.9 ms입니다.</translation>
    </message>
    <message>
        <source>Wake-up latency, maximum</source>
        <translation>깨우기 지연 시간, 최댓값</translation>
    </message>
    <message>
        <source>Policy of the measurement</source>
        <translation>측정에 사용한 정책</translation>
    </message>
    <message>
        <source>Context switch</source>
        <translation>컨텍스트 스위치</translation>
    </message>
    <message>
        <source>Memory copy, one thread</source>
        <translation>메모리 복사, 스레드 1개</translation>
    </message>
    <message>
        <source>Speed with %1 threads</source>
        <translation>스레드 %1개 사용 시 속도</translation>
    </message>
    <message>
        <source>%1 times one thread</source>
        <translation>스레드 1개의 %1배</translation>
    </message>
</context>
<context>
    <name>lke::Chart</name>
    <message>
        <source>Waiting for data</source>
        <translation>데이터 대기</translation>
    </message>
</context>
<context>
    <name>lke::DevicesPage</name>
    <message>
        <source>Devices</source>
        <translation>장치</translation>
    </message>
    <message>
        <source>Nodes of /dev: the driver behind each one, and the udev rules that configure it.</source>
        <translation>/dev의 노드: 각 노드 뒤의 드라이버와 이를 구성하는 udev 규칙.</translation>
    </message>
    <message>
        <source>Device</source>
        <translation>장치</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>유형</translation>
    </message>
    <message>
        <source>Number</source>
        <translation>번호</translation>
    </message>
    <message>
        <source>Subsystem</source>
        <translation>서브시스템</translation>
    </message>
    <message>
        <source>Driver</source>
        <translation>드라이버</translation>
    </message>
    <message>
        <source>Module</source>
        <translation>모듈</translation>
    </message>
    <message>
        <source>Owner</source>
        <translation>소유자</translation>
    </message>
    <message>
        <source>Mode</source>
        <translation>모드</translation>
    </message>
    <message>
        <source>Rule</source>
        <translation>규칙</translation>
    </message>
    <message>
        <source>Applies</source>
        <translation>적용 여부</translation>
    </message>
    <message>
        <source>Content</source>
        <translation>내용</translation>
    </message>
    <message>
        <source>Open the module</source>
        <translation>모듈 열기</translation>
    </message>
    <message>
        <source>Refresh</source>
        <translation>새로 고침</translation>
    </message>
    <message>
        <source>udev rules</source>
        <translation>udev 규칙</translation>
    </message>
    <message>
        <source>udev properties</source>
        <translation>udev 속성</translation>
    </message>
    <message>
        <source>block</source>
        <translation>블록</translation>
    </message>
    <message>
        <source>character</source>
        <translation>문자</translation>
    </message>
    <message>
        <source>built in the kernel, or virtual device</source>
        <translation>커널 내장 또는 가상 장치</translation>
    </message>
    <message>
        <source>The major number selects the driver, and the minor number the device.</source>
        <translation>major 번호는 드라이버를, minor 번호는 장치를 선택합니다.</translation>
    </message>
    <message>
        <source>Links</source>
        <translation>링크</translation>
    </message>
    <message>
        <source>yes</source>
        <translation>예</translation>
    </message>
    <message>
        <source>perhaps</source>
        <translation>아마도</translation>
    </message>
    <message>
        <source>One condition runs a program or depends on the event: only udev can evaluate it.</source>
        <translation>한 조건이 프로그램을 실행하거나 이벤트에 따라 달라지므로 udev만 평가할 수 있습니다.</translation>
    </message>
</context>
<context>
    <name>lke::ExplorerPage</name>
    <message>
        <source>Explorer</source>
        <translation>탐색기</translation>
    </message>
    <message>
        <source>Walk through /proc and /sys: each file is explained, and its changes are highlighted.</source>
        <translation>/proc와 /sys를 둘러보세요. 파일마다 설명이 제공되고 변경 사항이 강조 표시됩니다.</translation>
    </message>
    <message>
        <source>Result</source>
        <translation>결과</translation>
    </message>
    <message>
        <source>Follow the changes</source>
        <translation>변경 추적</translation>
    </message>
    <message>
        <source>Change this parameter</source>
        <translation>이 매개변수 변경</translation>
    </message>
    <message>
        <source>Open this parameter</source>
        <translation>이 매개변수 열기</translation>
    </message>
    <message>
        <source>Surprise me</source>
        <translation>무작위 탐색</translation>
    </message>
    <message>
        <source>Shows a file that you may not know</source>
        <translation>잘 모를 만한 파일을 보여 줍니다</translation>
    </message>
    <message>
        <source>Path</source>
        <translation>경로</translation>
    </message>
    <message>
        <source>Find a name below the selected directory</source>
        <translation>선택한 디렉터리 아래에서 이름 찾기</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>검색</translation>
    </message>
    <message>
        <source>Directories</source>
        <translation>디렉터리</translation>
    </message>
    <message>
        <source>Processes and state of the kernel</source>
        <translation>프로세스와 커널 상태</translation>
    </message>
    <message>
        <source>Devices, drivers and modules</source>
        <translation>장치, 드라이버, 모듈</translation>
    </message>
    <message>
        <source>What is it?</source>
        <translation>이것은 무엇인가요?</translation>
    </message>
    <message>
        <source>%1 does not exist on this computer.</source>
        <translation>%1은(는) 이 컴퓨터에 없습니다.</translation>
    </message>
    <message>
        <source>No explanation is available for this file.</source>
        <translation>이 파일에 대한 설명이 없습니다.</translation>
    </message>
    <message>
        <source>Directory, %1 entries</source>
        <translation>디렉터리, 항목 %1개</translation>
    </message>
    <message>
        <source>%1 read, mode %2%3</source>
        <translation>%1 읽음, 모드 %2%3</translation>
    </message>
    <message>
        <source>, shortened</source>
        <translation>, 일부 생략</translation>
    </message>
    <message>
        <source>Search in %1…</source>
        <translation>%1에서 검색…</translation>
    </message>
    <message>
        <source>%1 results</source>
        <translation>결과 %1개</translation>
    </message>
</context>
<context>
    <name>lke::HardwarePage</name>
    <message>
        <source>Hardware</source>
        <translation>하드웨어</translation>
    </message>
    <message>
        <source>Every component that the kernel knows, with its driver and its module.</source>
        <translation>커널이 인식하는 모든 구성 요소와 해당 드라이버, 모듈.</translation>
    </message>
    <message>
        <source>Open the module</source>
        <translation>모듈 열기</translation>
    </message>
    <message>
        <source>Explore in /sys</source>
        <translation>/sys에서 탐색</translation>
    </message>
    <message>
        <source>By component</source>
        <translation>구성 요소별</translation>
    </message>
    <message>
        <source>By kernel module</source>
        <translation>커널 모듈별</translation>
    </message>
    <message>
        <source>Grouping</source>
        <translation>그룹 기준</translation>
    </message>
    <message>
        <source>Export</source>
        <translation>내보내기</translation>
    </message>
    <message>
        <source>Saves the complete inventory as Markdown</source>
        <translation>전체 목록을 Markdown으로 저장합니다</translation>
    </message>
    <message>
        <source>Read the firmware tables</source>
        <translation>펌웨어 테이블 읽기</translation>
    </message>
    <message>
        <source>The memory slots and serial numbers need administrator rights</source>
        <translation>메모리 슬롯과 일련번호를 보려면 관리자 권한이 필요합니다</translation>
    </message>
    <message>
        <source>Search in the names and properties</source>
        <translation>이름과 속성에서 검색</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>검색</translation>
    </message>
    <message>
        <source>Component</source>
        <translation>구성 요소</translation>
    </message>
    <message>
        <source>Driver</source>
        <translation>드라이버</translation>
    </message>
    <message>
        <source>Address</source>
        <translation>주소</translation>
    </message>
    <message>
        <source>The file could not be written.</source>
        <translation>파일을 쓸 수 없습니다.</translation>
    </message>
    <message>
        <source>Without driver</source>
        <translation>드라이버 없음</translation>
    </message>
    <message>
        <source>%1 (built in the kernel)</source>
        <translation>%1 (커널 내장)</translation>
    </message>
    <message>
        <source>Module</source>
        <translation>모듈</translation>
    </message>
</context>
<context>
    <name>lke::KernelMap</name>
    <message>
        <source>Map of the kernel</source>
        <translation>커널 지도</translation>
    </message>
</context>
<context>
    <name>lke::LogPage</name>
    <message>
        <source>Kernel log</source>
        <translation>커널 로그</translation>
    </message>
    <message>
        <source>Messages in real time, as dmesg -w, and messages of the boot.</source>
        <translation>dmesg -w처럼 보는 실시간 메시지와 부팅 메시지.</translation>
    </message>
    <message>
        <source>Pause</source>
        <translation>일시 정지</translation>
    </message>
    <message>
        <source>Stops the scrolling</source>
        <translation>스크롤을 멈춥니다</translation>
    </message>
    <message>
        <source>Time (s)</source>
        <translation>시간 (s)</translation>
    </message>
    <message>
        <source>Level</source>
        <translation>레벨</translation>
    </message>
    <message>
        <source>Source</source>
        <translation>출처</translation>
    </message>
    <message>
        <source>Recognized</source>
        <translation>인식 결과</translation>
    </message>
    <message>
        <source>Message</source>
        <translation>메시지</translation>
    </message>
    <message>
        <source>Live</source>
        <translation>실시간</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>검색</translation>
    </message>
    <message>
        <source>word, &quot;exact words&quot;, -excluded, /regular expression/, level&lt;=warn, source:usb, is:oom, after:12.5, before:60</source>
        <translation>word, &quot;exact words&quot;, -excluded, /regular expression/, level&lt;=warn, source:usb, is:oom, after:12.5, before:60</translation>
    </message>
    <message>
        <source>Errors</source>
        <translation>오류</translation>
    </message>
    <message>
        <source>Warnings</source>
        <translation>경고</translation>
    </message>
    <message>
        <source>Out of memory</source>
        <translation>메모리 부족</translation>
    </message>
    <message>
        <source>Firmware</source>
        <translation>펌웨어</translation>
    </message>
    <message>
        <source>Denied</source>
        <translation>거부</translation>
    </message>
    <message>
        <source>Everything</source>
        <translation>전체</translation>
    </message>
    <message>
        <source>The kernel log is reserved to the administrator on this computer. Add your account to the group adm or systemd-journal, or run this program as an administrator.</source>
        <translation>이 컴퓨터에서는 관리자만 커널 로그를 볼 수 있습니다. 계정을 adm 또는 systemd-journal 그룹에 추가하거나 이 프로그램을 관리자로 실행하세요.</translation>
    </message>
</context>
<context>
    <name>lke::MainWindow</name>
    <message>
        <source>Overview</source>
        <translation>개요</translation>
    </message>
    <message>
        <source>System audit</source>
        <translation>시스템 감사</translation>
    </message>
    <message>
        <source>Bottlenecks</source>
        <translation>병목 지점</translation>
    </message>
    <message>
        <source>Performance</source>
        <translation>성능</translation>
    </message>
    <message>
        <source>Processes</source>
        <translation>프로세스</translation>
    </message>
    <message>
        <source>Scheduler</source>
        <translation>스케줄러</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>메모리</translation>
    </message>
    <message>
        <source>Tuning</source>
        <translation>튜닝</translation>
    </message>
    <message>
        <source>Hardware</source>
        <translation>하드웨어</translation>
    </message>
    <message>
        <source>Devices</source>
        <translation>장치</translation>
    </message>
    <message>
        <source>Modules</source>
        <translation>모듈</translation>
    </message>
    <message>
        <source>Explorer</source>
        <translation>탐색기</translation>
    </message>
    <message>
        <source>Kernel log</source>
        <translation>커널 로그</translation>
    </message>
    <message>
        <source>Tracing</source>
        <translation>트레이싱</translation>
    </message>
    <message>
        <source>Security</source>
        <translation>보안</translation>
    </message>
    <message>
        <source>Settings</source>
        <translation>설정</translation>
    </message>
    <message>
        <source>Navigation</source>
        <translation>탐색</translation>
    </message>
    <message>
        <source>About</source>
        <translation>정보</translation>
    </message>
    <message>
        <source>Version, license and source code</source>
        <translation>버전, 라이선스, 소스 코드</translation>
    </message>
</context>
<context>
    <name>lke::MemoryPage</name>
    <message>
        <source>Memory</source>
        <translation>메모리</translation>
    </message>
    <message>
        <source>Physical memory, virtual memory, MMU and allocators of the kernel.</source>
        <translation>커널의 물리 메모리, 가상 메모리, MMU, 할당자.</translation>
    </message>
    <message>
        <source>Node</source>
        <translation>노드</translation>
    </message>
    <message>
        <source>Zone</source>
        <translation>존</translation>
    </message>
    <message>
        <source>Free</source>
        <translation>여유</translation>
    </message>
    <message>
        <source>Largest block</source>
        <translation>최대 블록</translation>
    </message>
    <message>
        <source>Fragmentation for 2 MiB</source>
        <translation>2 MiB 단편화</translation>
    </message>
    <message>
        <source>Free blocks by size (4 KiB, 8 KiB, …)</source>
        <translation>크기별 여유 블록 (4 KiB, 8 KiB, …)</translation>
    </message>
    <message>
        <source>PID</source>
        <translation>PID</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>이름</translation>
    </message>
    <message>
        <source>User</source>
        <translation>사용자</translation>
    </message>
    <message>
        <source>Swap</source>
        <translation>스왑</translation>
    </message>
    <message>
        <source>Cache</source>
        <translation>캐시</translation>
    </message>
    <message>
        <source>Active objects</source>
        <translation>활성 객체</translation>
    </message>
    <message>
        <source>Objects</source>
        <translation>객체</translation>
    </message>
    <message>
        <source>Object size</source>
        <translation>객체 크기</translation>
    </message>
    <message>
        <source>Read as administrator</source>
        <translation>관리자로 읽기</translation>
    </message>
    <message>
        <source>Use of the physical memory</source>
        <translation>물리 메모리 사용 현황</translation>
    </message>
    <message>
        <source>Activity</source>
        <translation>활동</translation>
    </message>
    <message>
        <source>Virtual memory and swap</source>
        <translation>가상 메모리 및 스왑</translation>
    </message>
    <message>
        <source>MMU and pages</source>
        <translation>MMU 및 페이지</translation>
    </message>
    <message>
        <source>Buddy allocator</source>
        <translation>버디 할당자</translation>
    </message>
    <message>
        <source>The kernel needs contiguous blocks. A high fragmentation prevents huge pages.</source>
        <translation>커널에는 연속된 블록이 필요합니다. 단편화가 심하면 huge page를 사용할 수 없습니다.</translation>
    </message>
    <message>
        <source>Synthesis</source>
        <translation>종합</translation>
    </message>
    <message>
        <source>Refresh</source>
        <translation>새로 고침</translation>
    </message>
    <message>
        <source>Processes</source>
        <translation>프로세스</translation>
    </message>
    <message>
        <source>Caches of the objects of the kernel: inodes, directory entries, sockets… Only the administrator can read them.</source>
        <translation>커널 객체 캐시: inode, 디렉터리 항목, 소켓… 관리자만 읽을 수 있습니다.</translation>
    </message>
    <message>
        <source>Kernel objects</source>
        <translation>커널 객체</translation>
    </message>
    <message>
        <source>Programs</source>
        <translation>프로그램</translation>
    </message>
    <message>
        <source>Files in cache</source>
        <translation>파일 캐시</translation>
    </message>
    <message>
        <source>Shared memory</source>
        <translation>공유 메모리</translation>
    </message>
    <message>
        <source>Buffers</source>
        <translation>버퍼</translation>
    </message>
    <message>
        <source>Page tables</source>
        <translation>페이지 테이블</translation>
    </message>
    <message>
        <source>Kernel stacks</source>
        <translation>커널 스택</translation>
    </message>
    <message>
        <source>Available</source>
        <translation>사용 가능</translation>
    </message>
    <message>
        <source>Total</source>
        <translation>전체</translation>
    </message>
    <message>
        <source>Page faults</source>
        <translation>페이지 폴트</translation>
    </message>
    <message>
        <source>Normal: the memory is given at the first access.</source>
        <translation>정상: 메모리는 처음 접근할 때 할당됩니다.</translation>
    </message>
    <message>
        <source>Major faults</source>
        <translation>메이저 폴트</translation>
    </message>
    <message>
        <source>The page had to be read from a disk.</source>
        <translation>페이지를 디스크에서 읽어야 했습니다.</translation>
    </message>
    <message>
        <source>Read from the swap</source>
        <translation>스왑에서 읽음</translation>
    </message>
    <message>
        <source>Written to the swap</source>
        <translation>스왑에 기록</translation>
    </message>
    <message>
        <source>Waiting to be written</source>
        <translation>기록 대기 중</translation>
    </message>
    <message>
        <source>Pressure, 10 s</source>
        <translation>압박, 10 s</translation>
    </message>
    <message>
        <source>not available</source>
        <translation>사용할 수 없음</translation>
    </message>
    <message>
        <source>Processes killed (OOM)</source>
        <translation>강제 종료 프로세스 (OOM)</translation>
    </message>
    <message>
        <source>Since the boot.</source>
        <translation>부팅 이후.</translation>
    </message>
    <message>
        <source>Swap used</source>
        <translation>스왑 사용량</translation>
    </message>
    <message>
        <source>Also in memory</source>
        <translation>메모리에도 있음</translation>
    </message>
    <message>
        <source>Promised memory</source>
        <translation>약정 메모리</translation>
    </message>
    <message>
        <source>Memory that the programs asked for, and the limit when vm.overcommit_memory is 2.</source>
        <translation>프로그램이 요청한 메모리와, vm.overcommit_memory가 2일 때의 한도.</translation>
    </message>
    <message>
        <source>vmalloc</source>
        <translation>vmalloc</translation>
    </message>
    <message>
        <source>Active / inactive programs</source>
        <translation>활성 / 비활성 프로그램</translation>
    </message>
    <message>
        <source>Active / inactive files</source>
        <translation>활성 / 비활성 파일</translation>
    </message>
    <message>
        <source>Locked</source>
        <translation>잠김</translation>
    </message>
    <message>
        <source>Address sizes</source>
        <translation>주소 크기</translation>
    </message>
    <message>
        <source>The virtual size gives the number of levels: 48 bits use 4 levels, and 57 bits use 5.</source>
        <translation>가상 주소 크기가 레벨 수를 결정합니다. 48비트는 4레벨, 57비트는 5레벨을 사용합니다.</translation>
    </message>
    <message>
        <source>TLB</source>
        <translation>TLB</translation>
    </message>
    <message>
        <source>Mapped with 4 KiB</source>
        <translation>4 KiB로 매핑</translation>
    </message>
    <message>
        <source>Linear mapping of the physical memory by the kernel. Larger pages need fewer TLB entries.</source>
        <translation>커널의 물리 메모리 선형 매핑. 페이지가 클수록 필요한 TLB 항목이 적습니다.</translation>
    </message>
    <message>
        <source>Mapped with 2 MiB</source>
        <translation>2 MiB로 매핑</translation>
    </message>
    <message>
        <source>Mapped with 1 GiB</source>
        <translation>1 GiB로 매핑</translation>
    </message>
    <message>
        <source>Transparent huge pages</source>
        <translation>Transparent huge pages</translation>
    </message>
    <message>
        <source>Reserved huge pages</source>
        <translation>예약된 huge page</translation>
    </message>
    <message>
        <source>%1, of which %2 free</source>
        <translation>%1, 그중 여유 %2</translation>
    </message>
    <message>
        <source>Reading…</source>
        <translation>읽는 중…</translation>
    </message>
    <message>
        <source>Real use of these processes (sum of the PSS): %1. %2 processes of other users are not readable.</source>
        <translation>이 프로세스들의 실제 사용량(PSS 합계): %1. 다른 사용자의 프로세스 %2개는 읽을 수 없습니다.</translation>
    </message>
</context>
<context>
    <name>lke::ModuleGraph</name>
    <message>
        <source>Dependency graph</source>
        <translation>의존성 그래프</translation>
    </message>
</context>
<context>
    <name>lke::ModulesPage</name>
    <message>
        <source>Modules</source>
        <translation>모듈</translation>
    </message>
    <message>
        <source>Loaded modules, with their parameters and their dependencies.</source>
        <translation>로드된 모듈과 매개변수, 의존 관계.</translation>
    </message>
    <message>
        <source>Module</source>
        <translation>모듈</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>크기</translation>
    </message>
    <message>
        <source>Uses</source>
        <translation>사용 횟수</translation>
    </message>
    <message>
        <source>Needs</source>
        <translation>필요 모듈</translation>
    </message>
    <message>
        <source>Used by</source>
        <translation>사용하는 모듈</translation>
    </message>
    <message>
        <source>State</source>
        <translation>상태</translation>
    </message>
    <message>
        <source>Parameter</source>
        <translation>매개변수</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>값</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>유형</translation>
    </message>
    <message>
        <source>Can be changed</source>
        <translation>변경 가능</translation>
    </message>
    <message>
        <source>Description</source>
        <translation>설명</translation>
    </message>
    <message>
        <source>Every module</source>
        <translation>모든 모듈</translation>
    </message>
    <message>
        <source>Refresh</source>
        <translation>새로 고침</translation>
    </message>
    <message>
        <source>Load a module…</source>
        <translation>모듈 로드…</translation>
    </message>
    <message>
        <source>Unload…</source>
        <translation>언로드…</translation>
    </message>
    <message>
        <source>An arrow goes from a module to the one it needs. Drag to move, use the wheel to zoom, and double-click to select.</source>
        <translation>화살표는 모듈에서 그 모듈이 필요로 하는 모듈로 향합니다. 드래그하여 이동하고, 휠로 확대/축소하며, 두 번 클릭하여 선택하세요.</translation>
    </message>
    <message>
        <source>Dependency graph</source>
        <translation>의존성 그래프</translation>
    </message>
    <message>
        <source>Parameters</source>
        <translation>매개변수</translation>
    </message>
    <message>
        <source>Information</source>
        <translation>정보</translation>
    </message>
    <message>
        <source>O: outside of the kernel tree, P: proprietary, E: not signed</source>
        <translation>O: 커널 트리 외부, P: 독점, E: 서명 없음</translation>
    </message>
    <message>
        <source>while loaded</source>
        <translation>로드된 상태에서</translation>
    </message>
    <message>
        <source>at the load</source>
        <translation>로드 시</translation>
    </message>
    <message>
        <source>File</source>
        <translation>파일</translation>
    </message>
    <message>
        <source>Version</source>
        <translation>버전</translation>
    </message>
    <message>
        <source>License</source>
        <translation>라이선스</translation>
    </message>
    <message>
        <source>Author</source>
        <translation>작성자</translation>
    </message>
    <message>
        <source>Signed by</source>
        <translation>서명자</translation>
    </message>
    <message>
        <source>Firmware</source>
        <translation>펌웨어</translation>
    </message>
    <message>
        <source>Load options</source>
        <translation>로드 옵션</translation>
    </message>
    <message>
        <source>Devices</source>
        <translation>장치</translation>
    </message>
    <message>
        <source>Load a module</source>
        <translation>모듈 로드</translation>
    </message>
    <message>
        <source>Name of the module, then its parameters if necessary:</source>
        <translation>모듈 이름과, 필요한 경우 매개변수:</translation>
    </message>
    <message>
        <source>%1 is in use, so the kernel would refuse.</source>
        <translation>%1이(가) 사용 중이므로 커널이 거부합니다.</translation>
    </message>
    <message>
        <source>Unload a module</source>
        <translation>모듈 언로드</translation>
    </message>
    <message>
        <source>The devices driven by %1 will stop working until the module is loaded again.</source>
        <translation>%1이(가) 구동하는 장치는 모듈을 다시 로드할 때까지 작동하지 않습니다.</translation>
    </message>
</context>
<context>
    <name>lke::OverviewPage</name>
    <message>
        <source>Overview</source>
        <translation>개요</translation>
    </message>
    <message>
        <source>Map of the running kernel. Select a brick to inspect it, and double-click to open its page.</source>
        <translation>실행 중인 커널의 지도. 블록을 선택해 살펴보고, 두 번 클릭하면 해당 페이지가 열립니다.</translation>
    </message>
    <message>
        <source>Processor</source>
        <translation>프로세서</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>메모리</translation>
    </message>
    <message>
        <source>Busiest disk</source>
        <translation>가장 바쁜 디스크</translation>
    </message>
    <message>
        <source>Graphics</source>
        <translation>그래픽</translation>
    </message>
    <message>
        <source>Context switches</source>
        <translation>컨텍스트 스위치</translation>
    </message>
    <message>
        <source>Limiting factor</source>
        <translation>제한 요소</translation>
    </message>
    <message>
        <source>Kernel sources: %1</source>
        <translation>커널 소스: %1</translation>
    </message>
    <message>
        <source>Details</source>
        <translation>세부 정보</translation>
    </message>
    <message>
        <source>Parameters</source>
        <translation>매개변수</translation>
    </message>
    <message>
        <source>load %1</source>
        <translation>부하 %1</translation>
    </message>
    <message>
        <source>of %1</source>
        <translation>/ %1</translation>
    </message>
    <message>
        <source>not detected</source>
        <translation>감지되지 않음</translation>
    </message>
    <message>
        <source>%1 running</source>
        <translation>실행 중 %1개</translation>
    </message>
    <message>
        <source>no bottleneck</source>
        <translation>병목 없음</translation>
    </message>
    <message>
        <source>%1 bottleneck(s)</source>
        <translation>병목 %1개</translation>
    </message>
</context>
<context>
    <name>lke::PerformancePage</name>
    <message>
        <source>Performance</source>
        <translation>성능</translation>
    </message>
    <message>
        <source>Live activity of the processors, the memory, the disks, the network and the graphics.</source>
        <translation>프로세서, 메모리, 디스크, 네트워크, 그래픽의 실시간 활동.</translation>
    </message>
    <message>
        <source>Processor</source>
        <translation>프로세서</translation>
    </message>
    <message>
        <source>User</source>
        <translation>사용자</translation>
    </message>
    <message>
        <source>System</source>
        <translation>시스템</translation>
    </message>
    <message>
        <source>I/O wait</source>
        <translation>I/O 대기</translation>
    </message>
    <message>
        <source>Pressure: time lost waiting</source>
        <translation>압박: 대기로 잃은 시간</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>메모리</translation>
    </message>
    <message>
        <source>Disk</source>
        <translation>디스크</translation>
    </message>
    <message>
        <source>Used</source>
        <translation>사용됨</translation>
    </message>
    <message>
        <source>Swap</source>
        <translation>스왑</translation>
    </message>
    <message>
        <source>Scheduler and interrupts</source>
        <translation>스케줄러 및 인터럽트</translation>
    </message>
    <message>
        <source>Context switches</source>
        <translation>컨텍스트 스위치</translation>
    </message>
    <message>
        <source>Interrupts</source>
        <translation>인터럽트</translation>
    </message>
    <message>
        <source>Disk throughput</source>
        <translation>디스크 처리량</translation>
    </message>
    <message>
        <source>Read</source>
        <translation>읽기</translation>
    </message>
    <message>
        <source>Write</source>
        <translation>쓰기</translation>
    </message>
    <message>
        <source>Disk latency</source>
        <translation>디스크 지연 시간</translation>
    </message>
    <message>
        <source>Slowest disk</source>
        <translation>가장 느린 디스크</translation>
    </message>
    <message>
        <source>Network throughput</source>
        <translation>네트워크 처리량</translation>
    </message>
    <message>
        <source>Received</source>
        <translation>수신</translation>
    </message>
    <message>
        <source>Sent</source>
        <translation>송신</translation>
    </message>
    <message>
        <source>Graphics</source>
        <translation>그래픽</translation>
    </message>
    <message>
        <source>Load of each processor</source>
        <translation>프로세서별 부하</translation>
    </message>
    <message>
        <source>Temperatures</source>
        <translation>온도</translation>
    </message>
    <message>
        <source>Live</source>
        <translation>실시간</translation>
    </message>
    <message>
        <source>Last hour</source>
        <translation>최근 1시간</translation>
    </message>
    <message>
        <source>Last 6 hours</source>
        <translation>최근 6시간</translation>
    </message>
    <message>
        <source>Last day</source>
        <translation>최근 1일</translation>
    </message>
    <message>
        <source>Last week</source>
        <translation>최근 1주</translation>
    </message>
    <message>
        <source>Period</source>
        <translation>주기</translation>
    </message>
    <message>
        <source>Load</source>
        <translation>부하</translation>
    </message>
    <message>
        <source>Throughput</source>
        <translation>처리량</translation>
    </message>
    <message>
        <source>Network</source>
        <translation>네트워크</translation>
    </message>
    <message>
        <source>History</source>
        <translation>기록</translation>
    </message>
</context>
<context>
    <name>lke::ProcessesPage</name>
    <message>
        <source>Processes</source>
        <translation>프로세스</translation>
    </message>
    <message>
        <source>Activity, scheduling and memory of every process.</source>
        <translation>모든 프로세스의 활동, 스케줄링, 메모리.</translation>
    </message>
    <message>
        <source>PID</source>
        <translation>PID</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>이름</translation>
    </message>
    <message>
        <source>User</source>
        <translation>사용자</translation>
    </message>
    <message>
        <source>CPU %</source>
        <translation>CPU %</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>메모리</translation>
    </message>
    <message>
        <source>Swap</source>
        <translation>스왑</translation>
    </message>
    <message>
        <source>Threads</source>
        <translation>스레드</translation>
    </message>
    <message>
        <source>State</source>
        <translation>상태</translation>
    </message>
    <message>
        <source>Policy</source>
        <translation>정책</translation>
    </message>
    <message>
        <source>Priority</source>
        <translation>우선순위</translation>
    </message>
    <message>
        <source>Switches/s</source>
        <translation>스위치/s</translation>
    </message>
    <message>
        <source>Wait ms/s</source>
        <translation>대기 ms/s</translation>
    </message>
    <message>
        <source>Command</source>
        <translation>명령</translation>
    </message>
    <message>
        <source>Address</source>
        <translation>주소</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>크기</translation>
    </message>
    <message>
        <source>Shared clean</source>
        <translation>공유 클린</translation>
    </message>
    <message>
        <source>Shared dirty</source>
        <translation>공유 더티</translation>
    </message>
    <message>
        <source>Private clean</source>
        <translation>전용 클린</translation>
    </message>
    <message>
        <source>Private dirty</source>
        <translation>전용 더티</translation>
    </message>
    <message>
        <source>Anonymous</source>
        <translation>익명</translation>
    </message>
    <message>
        <source>Huge pages</source>
        <translation>Huge page</translation>
    </message>
    <message>
        <source>Locked</source>
        <translation>잠김</translation>
    </message>
    <message>
        <source>Rights</source>
        <translation>권한</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>유형</translation>
    </message>
    <message>
        <source>Mapping</source>
        <translation>매핑</translation>
    </message>
    <message>
        <source>Voluntary switches</source>
        <translation>자발적 스위치</translation>
    </message>
    <message>
        <source>Forced switches</source>
        <translation>강제 스위치</translation>
    </message>
    <message>
        <source>Allowed CPUs</source>
        <translation>허용 CPU</translation>
    </message>
    <message>
        <source>Kernel threads</source>
        <translation>커널 스레드</translation>
    </message>
    <message>
        <source>Read as administrator</source>
        <translation>관리자로 읽기</translation>
    </message>
    <message>
        <source>Scheduling…</source>
        <translation>스케줄링…</translation>
    </message>
    <message>
        <source>Memory summary</source>
        <translation>메모리 요약</translation>
    </message>
    <message>
        <source>Memory areas</source>
        <translation>메모리 영역</translation>
    </message>
    <message>
        <source>Scheduling</source>
        <translation>스케줄링</translation>
    </message>
    <message>
        <source>The MMU walks one table for each level, then adds the offset. Select a memory area, or type an address.</source>
        <translation>MMU는 레벨마다 테이블 하나를 탐색한 뒤 오프셋을 더합니다. 메모리 영역을 선택하거나 주소를 입력하세요.</translation>
    </message>
    <message>
        <source>Virtual address</source>
        <translation>가상 주소</translation>
    </message>
    <message>
        <source>Address translation</source>
        <translation>주소 변환</translation>
    </message>
    <message>
        <source>Nice value</source>
        <translation>nice 값</translation>
    </message>
    <message>
        <source>From -20, the most favorable, to 19.</source>
        <translation>가장 유리한 -20부터 19까지.</translation>
    </message>
    <message>
        <source>Real-time priority</source>
        <translation>실시간 우선순위</translation>
    </message>
    <message>
        <source>none</source>
        <translation>없음</translation>
    </message>
    <message>
        <source>Last CPU</source>
        <translation>마지막 CPU</translation>
    </message>
    <message>
        <source>The process waited for something.</source>
        <translation>프로세스가 무언가를 기다렸습니다.</translation>
    </message>
    <message>
        <source>The scheduler took the processor away.</source>
        <translation>스케줄러가 프로세서를 회수했습니다.</translation>
    </message>
    <message>
        <source>Total time spent waiting</source>
        <translation>총 대기 시간</translation>
    </message>
    <message>
        <source>Page faults</source>
        <translation>페이지 폴트</translation>
    </message>
    <message>
        <source>%1 minor, %2 major</source>
        <translation>마이너 %1, 메이저 %2</translation>
    </message>
    <message>
        <source>A kernel thread has no memory of its own.</source>
        <translation>커널 스레드는 자체 메모리가 없습니다.</translation>
    </message>
    <message>
        <source>VSS: virtual size</source>
        <translation>VSS: 가상 크기</translation>
    </message>
    <message>
        <source>Reserved addresses. Most of them may have no memory.</source>
        <translation>예약된 주소. 대부분은 메모리가 없을 수 있습니다.</translation>
    </message>
    <message>
        <source>RSS: resident size</source>
        <translation>RSS: 상주 크기</translation>
    </message>
    <message>
        <source>Physical memory, with the shared pages counted in full.</source>
        <translation>공유 페이지를 전부 포함한 물리 메모리.</translation>
    </message>
    <message>
        <source>PSS: proportional size</source>
        <translation>PSS: 비례 크기</translation>
    </message>
    <message>
        <source>Shared pages are divided by the number of processes. The sum over the processes is the real use.</source>
        <translation>공유 페이지는 프로세스 수로 나눕니다. 프로세스 전체의 합이 실제 사용량입니다.</translation>
    </message>
    <message>
        <source>USS: unique size</source>
        <translation>USS: 고유 크기</translation>
    </message>
    <message>
        <source>Memory that would be freed if the process ended.</source>
        <translation>프로세스가 종료되면 해제될 메모리.</translation>
    </message>
    <message>
        <source>Shared clean / dirty</source>
        <translation>공유 클린 / 더티</translation>
    </message>
    <message>
        <source>Private clean / dirty</source>
        <translation>전용 클린 / 더티</translation>
    </message>
    <message>
        <source>Not backed by a file.</source>
        <translation>파일 기반이 아닙니다.</translation>
    </message>
    <message>
        <source>mlock(2): never sent to the swap.</source>
        <translation>mlock(2): 스왑으로 내보내지 않습니다.</translation>
    </message>
    <message>
        <source>Peak resident size</source>
        <translation>최대 상주 크기</translation>
    </message>
    <message>
        <source>Heap and data</source>
        <translation>힙 및 데이터</translation>
    </message>
    <message>
        <source>Stack</source>
        <translation>스택</translation>
    </message>
    <message>
        <source>Program code</source>
        <translation>프로그램 코드</translation>
    </message>
    <message>
        <source>Libraries</source>
        <translation>라이브러리</translation>
    </message>
    <message>
        <source>Page tables</source>
        <translation>페이지 테이블</translation>
    </message>
    <message>
        <source>Memory used by the MMU for this process.</source>
        <translation>이 프로세스를 위해 MMU가 사용하는 메모리.</translation>
    </message>
    <message>
        <source>entry %1 (bits %2 to %3)</source>
        <translation>항목 %1 (비트 %2~%3)</translation>
    </message>
    <message>
        <source>Offset in the page</source>
        <translation>페이지 내 오프셋</translation>
    </message>
    <message>
        <source>State of the page</source>
        <translation>페이지 상태</translation>
    </message>
    <message>
        <source>in memory</source>
        <translation>메모리에 있음</translation>
    </message>
    <message>
        <source>in the swap</source>
        <translation>스왑에 있음</translation>
    </message>
    <message>
        <source>not allocated</source>
        <translation>할당되지 않음</translation>
    </message>
    <message>
        <source>Physical frame</source>
        <translation>물리 프레임</translation>
    </message>
    <message>
        <source>hidden without administrator rights</source>
        <translation>관리자 권한이 없어 숨겨짐</translation>
    </message>
</context>
<context>
    <name>lke::SchedulerPage</name>
    <message>
        <source>Scheduler</source>
        <translation>스케줄러</translation>
    </message>
    <message>
        <source>Run queues, policies and interrupts, with advice and comparisons to choose the best configuration.</source>
        <translation>런큐, 정책, 인터럽트와 함께 최적의 구성을 고르기 위한 조언과 비교 기능.</translation>
    </message>
    <message>
        <source>State</source>
        <translation>상태</translation>
    </message>
    <message>
        <source>Advice</source>
        <translation>조언</translation>
    </message>
    <message>
        <source>Compare process schedulers</source>
        <translation>프로세스 스케줄러 비교</translation>
    </message>
    <message>
        <source>Compare I/O schedulers</source>
        <translation>I/O 스케줄러 비교</translation>
    </message>
    <message>
        <source>Tasks</source>
        <translation>태스크</translation>
    </message>
    <message>
        <source>Configuration</source>
        <translation>구성</translation>
    </message>
    <message>
        <source>Change the parameters</source>
        <translation>매개변수 변경</translation>
    </message>
    <message>
        <source>Busy</source>
        <translation>사용률</translation>
    </message>
    <message>
        <source>Wait ms/s</source>
        <translation>대기 ms/s</translation>
    </message>
    <message>
        <source>Slices/s</source>
        <translation>슬라이스/s</translation>
    </message>
    <message>
        <source>Mean slice</source>
        <translation>평균 슬라이스</translation>
    </message>
    <message>
        <source>Interrupt</source>
        <translation>인터럽트</translation>
    </message>
    <message>
        <source>Total</source>
        <translation>전체</translation>
    </message>
    <message>
        <source>Main CPU</source>
        <translation>주 CPU</translation>
    </message>
    <message>
        <source>Description</source>
        <translation>설명</translation>
    </message>
    <message>
        <source>Choose the use of the computer, and the program that must be fast: a game, an audio engine or a control loop.</source>
        <translation>컴퓨터 용도와 빨라야 하는 프로그램(게임, 오디오 엔진 또는 제어 루프)을 선택하세요.</translation>
    </message>
    <message>
        <source>Program</source>
        <translation>프로그램</translation>
    </message>
    <message>
        <source>Correct…</source>
        <translation>수정…</translation>
    </message>
    <message>
        <source>Importance</source>
        <translation>중요도</translation>
    </message>
    <message>
        <source>Measured</source>
        <translation>측정값</translation>
    </message>
    <message>
        <source>Tries each I/O scheduler of the disk with direct reads and writes on a temporary file of 256 MiB, then restores the present one.</source>
        <translation>256 MiB 임시 파일에 직접 읽기와 쓰기를 수행해 디스크의 각 I/O 스케줄러를 시험한 뒤 현재 스케줄러를 복원합니다.</translation>
    </message>
    <message>
        <source>Loads every processor, and measures how late a task wakes up with each policy, preemption model, time slice and governor. The present settings are restored after each trial.</source>
        <translation>모든 프로세서에 부하를 걸고 정책, 선점 모델, 타임 슬라이스, 거버너별로 태스크가 얼마나 늦게 깨어나는지 측정합니다. 시험할 때마다 현재 설정을 복원합니다.</translation>
    </message>
    <message>
        <source>Directory on the disk to test</source>
        <translation>시험할 디스크의 디렉터리</translation>
    </message>
    <message>
        <source>Compare</source>
        <translation>비교</translation>
    </message>
    <message>
        <source>Score</source>
        <translation>점수</translation>
    </message>
    <message>
        <source>Remark</source>
        <translation>비고</translation>
    </message>
    <message>
        <source>Use the best one…</source>
        <translation>최적 항목 사용…</translation>
    </message>
    <message>
        <source>not available</source>
        <translation>사용할 수 없음</translation>
    </message>
    <message>
        <source>Real-time bandwidth</source>
        <translation>실시간 대역폭</translation>
    </message>
    <message>
        <source>unlimited</source>
        <translation>무제한</translation>
    </message>
    <message>
        <source>Time that the real-time tasks can use in each period.</source>
        <translation>각 주기에서 실시간 태스크가 사용할 수 있는 시간.</translation>
    </message>
    <message>
        <source>Round-robin slice</source>
        <translation>라운드 로빈 슬라이스</translation>
    </message>
    <message>
        <source>Automatic groups</source>
        <translation>자동 그룹</translation>
    </message>
    <message>
        <source>NUMA balancing</source>
        <translation>NUMA balancing</translation>
    </message>
    <message>
        <source>Scheduler statistics</source>
        <translation>스케줄러 통계</translation>
    </message>
    <message>
        <source>eBPF scheduler (sched_ext)</source>
        <translation>eBPF 스케줄러 (sched_ext)</translation>
    </message>
    <message>
        <source>supported, not used</source>
        <translation>지원됨, 사용 안 함</translation>
    </message>
    <message>
        <source>not supported by this kernel</source>
        <translation>이 커널에서 지원하지 않음</translation>
    </message>
    <message>
        <source>Isolated CPUs</source>
        <translation>격리된 CPU</translation>
    </message>
    <message>
        <source>none</source>
        <translation>없음</translation>
    </message>
    <message>
        <source>Performance / efficient cores</source>
        <translation>성능 / 효율 코어</translation>
    </message>
    <message>
        <source>Context switches</source>
        <translation>컨텍스트 스위치</translation>
    </message>
    <message>
        <source>Since the boot</source>
        <translation>부팅 이후</translation>
    </message>
    <message>
        <source>Processes and threads</source>
        <translation>프로세스 및 스레드</translation>
    </message>
    <message>
        <source>%1 processes, %2 threads</source>
        <translation>프로세스 %1개, 스레드 %2개</translation>
    </message>
    <message>
        <source>Kernel threads</source>
        <translation>커널 스레드</translation>
    </message>
    <message>
        <source>Running / waiting for a disk</source>
        <translation>실행 중 / 디스크 대기</translation>
    </message>
    <message>
        <source>Zombies</source>
        <translation>좀비</translation>
    </message>
    <message>
        <source>Ended, but not yet acknowledged by their parent.</source>
        <translation>종료되었지만 아직 부모가 회수하지 않았습니다.</translation>
    </message>
    <message>
        <source>New processes</source>
        <translation>새 프로세스</translation>
    </message>
    <message>
        <source>Policies</source>
        <translation>정책</translation>
    </message>
    <message>
        <source>No program in particular</source>
        <translation>특정 프로그램 없음</translation>
    </message>
    <message>
        <source>No problem was found for this use.</source>
        <translation>이 용도에서 발견된 문제가 없습니다.</translation>
    </message>
    <message>
        <source>This directory is not on a physical disk of this computer.</source>
        <translation>이 디렉터리는 이 컴퓨터의 물리 디스크에 있지 않습니다.</translation>
    </message>
    <message>
        <source>Measurement in progress…</source>
        <translation>측정 진행 중…</translation>
    </message>
    <message>
        <source>current configuration</source>
        <translation>현재 구성</translation>
    </message>
</context>
<context>
    <name>lke::SecurityPage</name>
    <message>
        <source>Security</source>
        <translation>보안</translation>
    </message>
    <message>
        <source>Security modules in action, protections, and how the kernel was built and started.</source>
        <translation>동작 중인 보안 모듈, 보호 기능, 커널의 빌드 및 시작 방식.</translation>
    </message>
    <message>
        <source>Option</source>
        <translation>옵션</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>값</translation>
    </message>
    <message>
        <source>Security modules</source>
        <translation>보안 모듈</translation>
    </message>
    <message>
        <source>Hardening</source>
        <translation>보안 강화</translation>
    </message>
    <message>
        <source>Vulnerabilities of the processor</source>
        <translation>프로세서 취약점</translation>
    </message>
    <message>
        <source>Protections</source>
        <translation>보호 기능</translation>
    </message>
    <message>
        <source>Kernel</source>
        <translation>커널</translation>
    </message>
    <message>
        <source>Kernel and command line</source>
        <translation>커널 및 명령줄</translation>
    </message>
    <message>
        <source>Build options</source>
        <translation>빌드 옵션</translation>
    </message>
    <message>
        <source>Active</source>
        <translation>활성</translation>
    </message>
    <message>
        <source>Not active</source>
        <translation>비활성</translation>
    </message>
    <message>
        <source>Release</source>
        <translation>릴리스</translation>
    </message>
    <message>
        <source>Distribution</source>
        <translation>배포판</translation>
    </message>
    <message>
        <source>Preemption</source>
        <translation>선점</translation>
    </message>
    <message>
        <source>Version</source>
        <translation>버전</translation>
    </message>
    <message>
        <source>Taint</source>
        <translation>Taint</translation>
    </message>
    <message>
        <source>none</source>
        <translation>없음</translation>
    </message>
    <message>
        <source>The kernel developers do not accept the bug reports of a tainted kernel.</source>
        <translation>커널 개발자는 tainted 커널의 버그 보고를 받지 않습니다.</translation>
    </message>
</context>
<context>
    <name>lke::SettingsPage</name>
    <message>
        <source>Settings</source>
        <translation>설정</translation>
    </message>
    <message>
        <source>Preferences of this program. The settings of the kernel are in the Tuning page.</source>
        <translation>이 프로그램의 환경 설정. 커널 설정은 튜닝 페이지에 있습니다.</translation>
    </message>
    <message>
        <source>Preferences</source>
        <translation>환경 설정</translation>
    </message>
    <message>
        <source>As the desktop</source>
        <translation>데스크톱 설정 따름</translation>
    </message>
    <message>
        <source>Light</source>
        <translation>밝게</translation>
    </message>
    <message>
        <source>Dark</source>
        <translation>어둡게</translation>
    </message>
    <message>
        <source>%1 s</source>
        <translation>%1 s</translation>
    </message>
    <message>
        <source>Language</source>
        <translation>언어</translation>
    </message>
    <message>
        <source>Appearance</source>
        <translation>모양</translation>
    </message>
    <message>
        <source>Sampling</source>
        <translation>샘플링</translation>
    </message>
    <message>
        <source>A short interval gives precise curves, and uses a little more processor time.</source>
        <translation>간격이 짧으면 곡선이 정밀해지지만 프로세서 시간을 조금 더 사용합니다.</translation>
    </message>
    <message>
        <source>Observes, analyzes and tunes the Linux kernel. MIT license.</source>
        <translation>Linux 커널을 관찰, 분석, 튜닝합니다. MIT 라이선스.</translation>
    </message>
    <message>
        <source>The interface runs without privileges. A separate helper, started on demand, asks for a password to change a setting. Nothing is sent over the network.</source>
        <translation>인터페이스는 권한 없이 실행됩니다. 필요할 때 시작되는 별도의 도우미가 설정 변경 시 암호를 요청합니다. 네트워크로 전송되는 것은 없습니다.</translation>
    </message>
</context>
<context>
    <name>lke::Table</name>
    <message>
        <source>Search</source>
        <translation>검색</translation>
    </message>
</context>
<context>
    <name>lke::TracingPage</name>
    <message>
        <source>Tracing</source>
        <translation>트레이싱</translation>
    </message>
    <message>
        <source>eBPF programs that run in the kernel, and function tracer. The administrator must authorize the access.</source>
        <translation>커널에서 실행되는 eBPF 프로그램과 함수 트레이서. 관리자가 접근을 승인해야 합니다.</translation>
    </message>
    <message>
        <source>List the programs</source>
        <translation>프로그램 목록 보기</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>이름</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>유형</translation>
    </message>
    <message>
        <source>Attached to</source>
        <translation>연결 위치</translation>
    </message>
    <message>
        <source>Runs</source>
        <translation>실행 횟수</translation>
    </message>
    <message>
        <source>Mean time</source>
        <translation>평균 시간</translation>
    </message>
    <message>
        <source>Instructions</source>
        <translation>명령어</translation>
    </message>
    <message>
        <source>Held by</source>
        <translation>보유 프로세스</translation>
    </message>
    <message>
        <source>What it can do</source>
        <translation>가능한 작업</translation>
    </message>
    <message>
        <source>Key</source>
        <translation>키</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>값</translation>
    </message>
    <message>
        <source>Entries</source>
        <translation>항목 수</translation>
    </message>
    <message>
        <source>Maps: data shared with the programs</source>
        <translation>맵: 프로그램과 공유하는 데이터</translation>
    </message>
    <message>
        <source>The number of runs and the time need kernel.bpf_stats_enabled = 1.</source>
        <translation>실행 횟수와 시간을 보려면 kernel.bpf_stats_enabled = 1이 필요합니다.</translation>
    </message>
    <message>
        <source>Read the state</source>
        <translation>상태 읽기</translation>
    </message>
    <message>
        <source>State</source>
        <translation>상태</translation>
    </message>
    <message>
        <source>Record</source>
        <translation>기록</translation>
    </message>
    <message>
        <source>Tracer</source>
        <translation>트레이서</translation>
    </message>
    <message>
        <source>Functions, for example: vfs_* schedule</source>
        <translation>함수, 예: vfs_* schedule</translation>
    </message>
    <message>
        <source>Functions</source>
        <translation>함수</translation>
    </message>
    <message>
        <source>Find an event</source>
        <translation>이벤트 찾기</translation>
    </message>
    <message>
        <source>Events</source>
        <translation>이벤트</translation>
    </message>
    <message>
        <source>Start</source>
        <translation>시작</translation>
    </message>
    <message>
        <source>Stop</source>
        <translation>중지</translation>
    </message>
    <message>
        <source>Reset everything</source>
        <translation>모두 초기화</translation>
    </message>
    <message>
        <source>Also stops the traces started by other tools</source>
        <translation>다른 도구가 시작한 트레이스도 중지합니다</translation>
    </message>
    <message>
        <source>Trace</source>
        <translation>트레이스</translation>
    </message>
    <message>
        <source>Read the trace</source>
        <translation>트레이스 읽기</translation>
    </message>
    <message>
        <source>none</source>
        <translation>없음</translation>
    </message>
    <message>
        <source>Recording</source>
        <translation>기록 상태</translation>
    </message>
    <message>
        <source>yes</source>
        <translation>예</translation>
    </message>
    <message>
        <source>no</source>
        <translation>아니요</translation>
    </message>
    <message>
        <source>Clock</source>
        <translation>클록</translation>
    </message>
    <message>
        <source>Buffer of each CPU</source>
        <translation>CPU별 버퍼</translation>
    </message>
    <message>
        <source>Active events</source>
        <translation>활성 이벤트</translation>
    </message>
    <message>
        <source>Function filter</source>
        <translation>함수 필터</translation>
    </message>
    <message>
        <source>Dynamic probes</source>
        <translation>동적 프로브</translation>
    </message>
    <message>
        <source>kprobe and uprobe points.</source>
        <translation>kprobe 및 uprobe 지점.</translation>
    </message>
    <message>
        <source>Instances</source>
        <translation>인스턴스</translation>
    </message>
    <message>
        <source>Separate buffers created by other tools.</source>
        <translation>다른 도구가 만든 별도의 버퍼.</translation>
    </message>
    <message>
        <source>Traced functions</source>
        <translation>추적 중인 함수</translation>
    </message>
    <message>
        <source>Functions of the kernel that call ftrace, live patching or eBPF now.</source>
        <translation>현재 ftrace, 라이브 패칭 또는 eBPF를 호출하는 커널 함수.</translation>
    </message>
</context>
<context>
    <name>lke::TuningPage</name>
    <message>
        <source>Tuning</source>
        <translation>튜닝</translation>
    </message>
    <message>
        <source>Changes the behavior of the kernel. Each change is checked, recorded and reversible.</source>
        <translation>커널의 동작을 변경합니다. 모든 변경은 검사되고 기록되며 되돌릴 수 있습니다.</translation>
    </message>
    <message>
        <source>Parameters</source>
        <translation>매개변수</translation>
    </message>
    <message>
        <source>Profiles</source>
        <translation>프로필</translation>
    </message>
    <message>
        <source>History</source>
        <translation>기록</translation>
    </message>
    <message>
        <source>Parameter</source>
        <translation>매개변수</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>값</translation>
    </message>
    <message>
        <source>Default</source>
        <translation>기본값</translation>
    </message>
    <message>
        <source>Group</source>
        <translation>그룹</translation>
    </message>
    <message>
        <source>Summary</source>
        <translation>요약</translation>
    </message>
    <message>
        <source>New value</source>
        <translation>새 값</translation>
    </message>
    <message>
        <source>Add to the changes</source>
        <translation>변경 목록에 추가</translation>
    </message>
    <message>
        <source>Setting</source>
        <translation>설정</translation>
    </message>
    <message>
        <source>Current</source>
        <translation>현재</translation>
    </message>
    <message>
        <source>New</source>
        <translation>새 값</translation>
    </message>
    <message>
        <source>Apply…</source>
        <translation>적용…</translation>
    </message>
    <message>
        <source>Remove</source>
        <translation>제거</translation>
    </message>
    <message>
        <source>Changes to apply</source>
        <translation>적용할 변경 사항</translation>
    </message>
    <message>
        <source>A profile is a starting point for one use. Only the values that differ from the present ones are listed.</source>
        <translation>프로필은 특정 용도를 위한 출발점입니다. 현재 값과 다른 값만 표시됩니다.</translation>
    </message>
    <message>
        <source>Profile</source>
        <translation>프로필</translation>
    </message>
    <message>
        <source>Proposed</source>
        <translation>제안 값</translation>
    </message>
    <message>
        <source>Reason</source>
        <translation>이유</translation>
    </message>
    <message>
        <source>The profile was added to the changes. Nothing is applied yet.</source>
        <translation>프로필이 변경 목록에 추가되었습니다. 아직 적용된 것은 없습니다.</translation>
    </message>
    <message>
        <source>Date</source>
        <translation>날짜</translation>
    </message>
    <message>
        <source>State</source>
        <translation>상태</translation>
    </message>
    <message>
        <source>Changes</source>
        <translation>변경 사항</translation>
    </message>
    <message>
        <source>Undo this change</source>
        <translation>이 변경 실행 취소</translation>
    </message>
    <message>
        <source>(administrator)</source>
        <translation>(관리자)</translation>
    </message>
    <message>
        <source>Disk</source>
        <translation>디스크</translation>
    </message>
    <message>
        <source>Interrupt</source>
        <translation>인터럽트</translation>
    </message>
    <message>
        <source>Processor</source>
        <translation>프로세서</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>메모리</translation>
    </message>
    <message>
        <source>Current value</source>
        <translation>현재 값</translation>
    </message>
    <message>
        <source>Usual default</source>
        <translation>일반적인 기본값</translation>
    </message>
    <message>
        <source>Range</source>
        <translation>범위</translation>
    </message>
    <message>
        <source>Risk</source>
        <translation>위험</translation>
    </message>
    <message>
        <source>High</source>
        <translation>높음</translation>
    </message>
    <message>
        <source>Medium</source>
        <translation>중간</translation>
    </message>
    <message>
        <source>Low</source>
        <translation>낮음</translation>
    </message>
    <message>
        <source>Attention</source>
        <translation>주의</translation>
    </message>
    <message>
        <source>Cannot be undone before a reboot</source>
        <translation>재부팅 전까지 실행 취소 불가</translation>
    </message>
    <message>
        <source>disabled</source>
        <translation>비활성화됨</translation>
    </message>
    <message>
        <source>enabled</source>
        <translation>활성화됨</translation>
    </message>
    <message>
        <source>Protected</source>
        <translation>보호됨</translation>
    </message>
    <message>
        <source>This program never changes this parameter</source>
        <translation>이 프로그램은 이 매개변수를 변경하지 않습니다</translation>
    </message>
    <message>
        <source>undone</source>
        <translation>실행 취소됨</translation>
    </message>
    <message>
        <source>kept after a reboot</source>
        <translation>재부팅 후 유지됨</translation>
    </message>
    <message>
        <source>until the next reboot</source>
        <translation>다음 재부팅까지</translation>
    </message>
</context>
</TS>
