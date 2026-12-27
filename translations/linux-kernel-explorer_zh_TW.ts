<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="zh_TW">
<context>
    <name>Core</name>
    <message>
        <source>The processors are saturated</source>
        <translation>處理器已飽和</translation>
    </message>
    <message>
        <source>%1 busy, tasks waited for a CPU %2 of the time, load average %3 for %4 CPUs</source>
        <translation>忙碌 %1，工作有 %2 的時間在等待 CPU，%4 個 CPU 的平均負載為 %3</translation>
    </message>
    <message>
        <source>More tasks are ready to run than there are processors. Find the largest consumers in Processes, lower their priority or limit them with a cgroup.</source>
        <translation>可執行的工作多於處理器數量。請在「行程」中找出耗用最多者，降低其優先權或以 cgroup 限制。</translation>
    </message>
    <message>
        <source>One processor is saturated while the others are idle</source>
        <translation>一個處理器已飽和，其他處理器閒置</translation>
    </message>
    <message>
        <source>busiest CPU: %1, average: %2</source>
        <translation>最忙碌的 CPU：%1，平均：%2</translation>
    </message>
    <message>
        <source>A single thread limits the speed. More cores would not help: a higher frequency, a performance governor or a better parallel program would.</source>
        <translation>速度受限於單一執行緒。增加核心並無幫助；提高時脈、使用 performance 調速器或改善程式的平行化才有效。</translation>
    </message>
    <message>
        <source>The hypervisor takes processor time from this machine</source>
        <translation>虛擬機器監視器佔走了本機的處理器時間</translation>
    </message>
    <message>
        <source>%1 stolen</source>
        <translation>被竊取 %1</translation>
    </message>
    <message>
        <source>The physical host is overloaded. Only its administrator can solve this.</source>
        <translation>實體主機超載。只有其管理員能解決。</translation>
    </message>
    <message>
        <source>The processor slows down because it is too hot</source>
        <translation>處理器因過熱而降速</translation>
    </message>
    <message>
        <source>%1 throttling events in the window</source>
        <translation>期間內發生 %1 次降頻事件</translation>
    </message>
    <message>
        <source>Clean the fans, renew the thermal paste or lower the power limits. No software setting replaces a working cooling system.</source>
        <translation>請清潔風扇、更換散熱膏或調低功耗限制。任何軟體設定都無法取代正常運作的散熱系統。</translation>
    </message>
    <message>
        <source>Interrupts saturate one processor</source>
        <translation>中斷使一個處理器飽和</translation>
    </message>
    <message>
        <source>CPU %1 spends %2 of its time in interrupts</source>
        <translation>CPU %1 有 %2 的時間在處理中斷</translation>
    </message>
    <message>
        <source>Spread the interrupts with irqbalance, with their affinity, or with RPS for a network adapter that has a single queue.</source>
        <translation>請透過 irqbalance、中斷親和性分散中斷，單一佇列的網路卡則可使用 RPS。</translation>
    </message>
    <message>
        <source>The rate of context switches is very high</source>
        <translation>內容切換頻率非常高</translation>
    </message>
    <message>
        <source>%1 per second and per CPU</source>
        <translation>每個 CPU 每秒 %1 次</translation>
    </message>
    <message>
        <source>Threads wake each other up too often: lock contention, small messages or timers. Sort the processes by context switches to find them.</source>
        <translation>執行緒彼此喚醒過於頻繁：鎖競爭、小型訊息或計時器。請依內容切換次數排序行程以找出它們。</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>記憶體</translation>
    </message>
    <message>
        <source>The memory is nearly exhausted</source>
        <translation>記憶體即將耗盡</translation>
    </message>
    <message>
        <source>%1 used, tasks waited for memory %2 of the time</source>
        <translation>已使用 %1，工作有 %2 的時間在等待記憶體</translation>
    </message>
    <message>
        <source>The kernel spends time to free memory. Close programs or add memory. Compare the PSS of the processes, not their RSS.</source>
        <translation>核心花費時間釋放記憶體。請關閉程式或增加記憶體。比較行程時請看 PSS，而非 RSS。</translation>
    </message>
    <message>
        <source>The system swaps continuously</source>
        <translation>系統持續在置換</translation>
    </message>
    <message>
        <source>%1/s read, %2/s written</source>
        <translation>讀取 %1/s，寫入 %2/s</translation>
    </message>
    <message>
        <source>The working set does not fit in memory. Swap in is the most harmful part, because a program waits for each page.</source>
        <translation>工作集放不進記憶體。置換讀入危害最大，因為程式必須逐頁等待。</translation>
    </message>
    <message>
        <source>The kernel killed a process to recover memory</source>
        <translation>核心終止了行程以回收記憶體</translation>
    </message>
    <message>
        <source>%1 processes killed in the window</source>
        <translation>期間內終止了 %1 個行程</translation>
    </message>
    <message>
        <source>Search is:oom in the kernel log to know which one, and which memory cgroup or zone was full.</source>
        <translation>在核心日誌中搜尋 is:oom，即可得知是哪個行程，以及哪個記憶體 cgroup 或區域已滿。</translation>
    </message>
    <message>
        <source>Programs wait for the defragmentation of the memory</source>
        <translation>程式在等待記憶體重組</translation>
    </message>
    <message>
        <source>%1 direct compactions per second</source>
        <translation>每秒 %1 次直接記憶體壓實</translation>
    </message>
    <message>
        <source>Huge pages are requested, but the free memory is fragmented. Use the madvise mode of transparent huge pages, or reserve huge pages at boot.</source>
        <translation>有大型分頁的需求，但可用記憶體已破碎化。請將透明大型分頁設為 madvise 模式，或在開機時預留大型分頁。</translation>
    </message>
    <message>
        <source>Disk</source>
        <translation>磁碟</translation>
    </message>
    <message>
        <source>The disk %1 limits the system</source>
        <translation>磁碟 %1 限制了系統效能</translation>
    </message>
    <message>
        <source>%1 busy, %2 ms per request, %3 requests queued, tasks waited for I/O %4 of the time</source>
        <translation>忙碌 %1，每個請求 %2 ms，佇列中 %3 個請求，工作有 %4 的時間在等待 I/O</translation>
    </message>
    <message>
        <source>Reduce the simultaneous accesses, use an I/O scheduler such as bfq or mq-deadline for a slow disk, or write dirty pages earlier.</source>
        <translation>請減少同時存取、為慢速磁碟使用 bfq 或 mq-deadline 等 I/O 排程器，或提早寫回髒分頁。</translation>
    </message>
    <message>
        <source>Network</source>
        <translation>網路</translation>
    </message>
    <message>
        <source>The link %1 is saturated</source>
        <translation>連結 %1 已飽和</translation>
    </message>
    <message>
        <source>%1 of the capacity</source>
        <translation>容量的 %1</translation>
    </message>
    <message>
        <source>The link speed is the limit. The fq and bbr pair keeps the latency low while it is full.</source>
        <translation>連結速度即為上限。fq 搭配 bbr 可在頻寬滿載時維持低延遲。</translation>
    </message>
    <message>
        <source>Network packets are lost by this machine</source>
        <translation>本機遺失網路封包</translation>
    </message>
    <message>
        <source>%1 dropped and %2 in error per second</source>
        <translation>每秒丟棄 %1 個、錯誤 %2 個</translation>
    </message>
    <message>
        <source>The processors do not empty the receive queues fast enough, or the cable is faulty. Raise the backlog and the budget, and spread the interrupts.</source>
        <translation>處理器清空接收佇列的速度不夠快，或網路線故障。請調高 backlog 與 budget，並分散中斷。</translation>
    </message>
    <message>
        <source>TCP sends many segments again</source>
        <translation>TCP 重新傳送許多區段</translation>
    </message>
    <message>
        <source>%1 of the segments</source>
        <translation>區段的 %1</translation>
    </message>
    <message>
        <source>The path is congested or loses packets. Check the Wi-Fi signal and the cable first.</source>
        <translation>路徑壅塞或遺失封包。請先檢查 Wi-Fi 訊號與網路線。</translation>
    </message>
    <message>
        <source>A server refuses connections because its queue is full</source>
        <translation>伺服器因佇列已滿而拒絕連線</translation>
    </message>
    <message>
        <source>%1 connections per second</source>
        <translation>每秒 %1 個連線</translation>
    </message>
    <message>
        <source>The program accepts connections too slowly, or its queue is too short. Raise somaxconn and the backlog of the program.</source>
        <translation>程式接受連線的速度太慢，或佇列太短。請調高 somaxconn 與程式的 backlog。</translation>
    </message>
    <message>
        <source>The connection tracking table is nearly full</source>
        <translation>連線追蹤表即將全滿</translation>
    </message>
    <message>
        <source>New connections will be dropped. Raise the limit, or shorten the timeouts.</source>
        <translation>新連線將被丟棄。請提高上限或縮短逾時時間。</translation>
    </message>
    <message>
        <source>Files</source>
        <translation>檔案</translation>
    </message>
    <message>
        <source>The limit of open files is nearly reached</source>
        <translation>即將達到開啟檔案數上限</translation>
    </message>
    <message>
        <source>Programs will fail to open files. Look for a program that leaks descriptors before you raise the limit.</source>
        <translation>程式將無法開啟檔案。提高上限前，請先找出洩漏檔案描述符的程式。</translation>
    </message>
    <message>
        <source>The graphics processor is the limit</source>
        <translation>圖形處理器為效能上限</translation>
    </message>
    <message>
        <source>%1 busy</source>
        <translation>忙碌 %1</translation>
    </message>
    <message>
        <source>This is the normal state of a game or of a computation. To raise the frame rate, lower the resolution or the quality.</source>
        <translation>這是遊戲或運算時的正常狀態。若要提高畫面更新率，請降低解析度或畫質。</translation>
    </message>
    <message>
        <source>The memory of the graphics processor is full</source>
        <translation>圖形處理器的記憶體已滿</translation>
    </message>
    <message>
        <source>Data moves through PCI Express, which is much slower. Lower the texture quality or the size of the model.</source>
        <translation>資料改經速度慢得多的 PCI Express 傳輸。請降低材質品質或模型大小。</translation>
    </message>
    <message>
        <source>%1, %2 running</source>
        <translation>%1，%2 個執行中</translation>
    </message>
    <message>
        <source>%1 throttling events</source>
        <translation>%1 次降頻事件</translation>
    </message>
    <message>
        <source>%1, swap %2/s</source>
        <translation>%1，置換 %2/s</translation>
    </message>
    <message>
        <source>%1 OOM kills</source>
        <translation>%1 次 OOM 終止</translation>
    </message>
    <message>
        <source>Disk %1</source>
        <translation>磁碟 %1</translation>
    </message>
    <message>
        <source>%1 queued, %2 ms</source>
        <translation>%1 個排隊中，%2 ms</translation>
    </message>
    <message>
        <source>Network %1</source>
        <translation>網路 %1</translation>
    </message>
    <message>
        <source>%1 drops/s</source>
        <translation>丟棄 %1/s</translation>
    </message>
    <message>
        <source>%1 errors/s</source>
        <translation>錯誤 %1/s</translation>
    </message>
    <message>
        <source>memory %1</source>
        <translation>記憶體 %1</translation>
    </message>
    <message>
        <source>Nothing limits the machine</source>
        <translation>沒有任何項目限制本機</translation>
    </message>
    <message>
        <source>Limited by the GPU</source>
        <translation>受限於 GPU</translation>
    </message>
    <message>
        <source>Limited by one thread</source>
        <translation>受限於單一執行緒</translation>
    </message>
    <message>
        <source>Limited by the CPU</source>
        <translation>受限於 CPU</translation>
    </message>
    <message>
        <source>Limited by the memory</source>
        <translation>受限於記憶體</translation>
    </message>
    <message>
        <source>Limited by the disk</source>
        <translation>受限於磁碟</translation>
    </message>
    <message>
        <source>Limited by the temperature</source>
        <translation>受限於溫度</translation>
    </message>
    <message>
        <source>Frequency governor</source>
        <translation>時脈調速器</translation>
    </message>
    <message>
        <source>The performance governor avoids the delay of the frequency changes. It uses more energy: apply it only while it is useful, as GameMode does.</source>
        <translation>performance 調速器可避免切換時脈的延遲。它較耗電：請僅在需要時套用，就像 GameMode 的做法。</translation>
    </message>
    <message>
        <source>not managed by the kernel</source>
        <translation>非由核心管理</translation>
    </message>
    <message>
        <source>not supported by this kernel</source>
        <translation>此核心不支援</translation>
    </message>
    <message>
        <source>installed</source>
        <translation>已安裝</translation>
    </message>
    <message>
        <source>not installed</source>
        <translation>未安裝</translation>
    </message>
    <message>
        <source>PCI Express link of %1</source>
        <translation>%1 的 PCI Express 連結</translation>
    </message>
    <message>
        <source>A card that uses fewer lanes than it supports is in the wrong slot, or badly inserted.</source>
        <translation>介面卡使用的通道數少於其支援數，代表插錯插槽或未插妥。</translation>
    </message>
    <message>
        <source>Clock source</source>
        <translation>時鐘來源</translation>
    </message>
    <message>
        <source>The TSC is read in a few nanoseconds. hpet and acpi_pm need more than one microsecond, and slow down every program that measures time.</source>
        <translation>讀取 TSC 只需數奈秒。hpet 與 acpi_pm 需超過一微秒，會拖慢所有量測時間的程式。</translation>
    </message>
    <message>
        <source>Memory maps</source>
        <translation>記憶體對映</translation>
    </message>
    <message>
        <source>Several Windows games crash under Proton with the old limit of 65530.</source>
        <translation>在舊有的 65530 上限下，數款 Windows 遊戲於 Proton 中會當掉。</translation>
    </message>
    <message>
        <source>Split lock penalty</source>
        <translation>分割鎖定懲罰</translation>
    </message>
    <message>
        <source>The penalty slows down games that lock two cache lines at once.</source>
        <translation>此懲罰會拖慢同時鎖定兩條快取線的遊戲。</translation>
    </message>
    <message>
        <source>Transparent huge pages</source>
        <translation>透明大型分頁</translation>
    </message>
    <message>
        <source>The madvise mode lets each program choose, and avoids pauses.</source>
        <translation>madvise 模式讓各程式自行選擇，並可避免停頓。</translation>
    </message>
    <message>
        <source>GameMode (Feral Interactive) applies the performance settings only while a game runs.</source>
        <translation>GameMode (Feral Interactive) 僅在遊戲執行時套用效能設定。</translation>
    </message>
    <message>
        <source>MangoHud displays the frame times and what limits them inside the game.</source>
        <translation>MangoHud 在遊戲畫面中顯示影格時間及其限制因素。</translation>
    </message>
    <message>
        <source>Gamescope (Valve) isolates the game in its own compositor and scales the image.</source>
        <translation>Gamescope (Valve) 將遊戲隔離在專屬的合成器中並縮放影像。</translation>
    </message>
    <message>
        <source>Preemptible kernel</source>
        <translation>可搶占核心</translation>
    </message>
    <message>
        <source>standard kernel</source>
        <translation>標準核心</translation>
    </message>
    <message>
        <source>PREEMPT_RT bounds the latency. A standard kernel only improves the average.</source>
        <translation>PREEMPT_RT 可限定延遲上限。標準核心只能改善平均值。</translation>
    </message>
    <message>
        <source>Isolated CPUs</source>
        <translation>隔離的 CPU</translation>
    </message>
    <message>
        <source>none</source>
        <translation>無</translation>
    </message>
    <message>
        <source>Reserve CPUs with isolcpus, nohz_full and rcu_nocbs on the kernel command line.</source>
        <translation>在核心命令列以 isolcpus、nohz_full 與 rcu_nocbs 預留 CPU。</translation>
    </message>
    <message>
        <source>Timer migration</source>
        <translation>計時器遷移</translation>
    </message>
    <message>
        <source>Timers stay on the CPU that armed them.</source>
        <translation>計時器停留在啟動它的 CPU 上。</translation>
    </message>
    <message>
        <source>NUMA balancing</source>
        <translation>NUMA 平衡</translation>
    </message>
    <message>
        <source>The sampling page faults add latency.</source>
        <translation>取樣用的分頁錯誤會增加延遲。</translation>
    </message>
    <message>
        <source>Hard lockup detector</source>
        <translation>硬鎖死偵測器</translation>
    </message>
    <message>
        <source>It interrupts every CPU periodically.</source>
        <translation>它會定期中斷每個 CPU。</translation>
    </message>
    <message>
        <source>Their background defragmentation causes unexpected page faults.</source>
        <translation>它的背景重組會造成非預期的分頁錯誤。</translation>
    </message>
    <message>
        <source>Background compaction</source>
        <translation>背景記憶體壓實</translation>
    </message>
    <message>
        <source>It moves pages, and their next access causes a fault.</source>
        <translation>它會搬移分頁，下次存取時便引發錯誤。</translation>
    </message>
    <message>
        <source>Simultaneous multithreading</source>
        <translation>同步多執行緒</translation>
    </message>
    <message>
        <source>active</source>
        <translation>啟用</translation>
    </message>
    <message>
        <source>inactive</source>
        <translation>停用</translation>
    </message>
    <message>
        <source>Two threads of one core disturb each other. Leave the sibling of a real-time CPU empty.</source>
        <translation>同一核心的兩個執行緒會互相干擾。請讓即時用 CPU 的同層執行緒保持空閒。</translation>
    </message>
    <message>
        <source>Deepest idle state</source>
        <translation>最深閒置狀態</translation>
    </message>
    <message>
        <source>exit latency %1 µs</source>
        <translation>退出延遲 %1 µs</translation>
    </message>
    <message>
        <source>Deep idle states wake up slowly. The application can hold /dev/cpu_dma_latency open to avoid them.</source>
        <translation>深度閒置狀態喚醒緩慢。應用程式可保持開啟 /dev/cpu_dma_latency 以避免進入。</translation>
    </message>
    <message>
        <source>cyclictest (rt-tests) is the reference to measure the latency for hours under load.</source>
        <translation>cyclictest (rt-tests) 是在負載下長時間量測延遲的基準工具。</translation>
    </message>
    <message>
        <source>rtla finds which kernel function caused a latency.</source>
        <translation>rtla 可找出是哪個核心函式造成延遲。</translation>
    </message>
    <message>
        <source>Connection queue</source>
        <translation>連線佇列</translation>
    </message>
    <message>
        <source>A short queue refuses connections during peaks.</source>
        <translation>佇列太短會在尖峰時拒絕連線。</translation>
    </message>
    <message>
        <source>Receive buffer</source>
        <translation>接收緩衝區</translation>
    </message>
    <message>
        <source>Needed for one fast connection over a long distance.</source>
        <translation>長距離的單一高速連線所需。</translation>
    </message>
    <message>
        <source>Send buffer</source>
        <translation>傳送緩衝區</translation>
    </message>
    <message>
        <source>Automatic groups</source>
        <translation>自動群組</translation>
    </message>
    <message>
        <source>They are designed for desktops, and distort the priorities of services.</source>
        <translation>此功能為桌面環境設計，會扭曲服務的優先權。</translation>
    </message>
    <message>
        <source>SYN flood protection</source>
        <translation>SYN 洪水攻擊防護</translation>
    </message>
    <message>
        <source>Keeps a public server reachable during an attack.</source>
        <translation>讓公開伺服器在遭受攻擊時仍可連線。</translation>
    </message>
    <message>
        <source>Pressure stall information</source>
        <translation>壓力停滯資訊 (PSI)</translation>
    </message>
    <message>
        <source>available</source>
        <translation>可用</translation>
    </message>
    <message>
        <source>missing</source>
        <translation>缺少</translation>
    </message>
    <message>
        <source>Add psi=1 to the kernel command line to measure the saturation.</source>
        <translation>在核心命令列加入 psi=1 以量測飽和度。</translation>
    </message>
    <message>
        <source>TuneD applies complete profiles, and changes them according to the load.</source>
        <translation>TuneD 套用完整的設定組合，並依負載切換。</translation>
    </message>
    <message>
        <source>irqbalance spreads the interrupts over the processors.</source>
        <translation>irqbalance 將中斷分散到各處理器。</translation>
    </message>
    <message>
        <source>Gaming</source>
        <translation>遊戲</translation>
    </message>
    <message>
        <source>Low latency</source>
        <translation>低延遲</translation>
    </message>
    <message>
        <source>Real time</source>
        <translation>即時</translation>
    </message>
    <message>
        <source>Server</source>
        <translation>伺服器</translation>
    </message>
    <message>
        <source>%1 uses the highest real-time priority</source>
        <translation>%1 使用了最高的即時優先權</translation>
    </message>
    <message>
        <source>The priority 99 belongs to the kernel threads that migrate tasks and detect lockups. An application should stay below.</source>
        <translation>優先權 99 屬於負責遷移工作與偵測鎖死的核心執行緒。應用程式應低於此值。</translation>
    </message>
    <message>
        <source>The real-time task %1 waits for a processor</source>
        <translation>即時工作 %1 正在等待處理器</translation>
    </message>
    <message>
        <source>%1 ms of delay per second</source>
        <translation>每秒延遲 %1 ms</translation>
    </message>
    <message>
        <source>A task of equal or higher priority occupies its processor. Raise its priority, or give it a processor of its own.</source>
        <translation>優先權相同或更高的工作佔用了其處理器。請提高其優先權，或給它專屬的處理器。</translation>
    </message>
    <message>
        <source>The real-time task %1 does not use the isolated processors</source>
        <translation>即時工作 %1 未使用隔離的處理器</translation>
    </message>
    <message>
        <source>processors allowed: %1, isolated: %2</source>
        <translation>允許的處理器：%1，隔離的：%2</translation>
    </message>
    <message>
        <source>The scheduler never moves a task to an isolated processor: the affinity must be set explicitly.</source>
        <translation>排程器絕不會將工作移到隔離的處理器：必須明確設定親和性。</translation>
    </message>
    <message>
        <source>Several SCHED_FIFO tasks share the processor %1</source>
        <translation>多個 SCHED_FIFO 工作共用處理器 %1</translation>
    </message>
    <message>
        <source>With SCHED_FIFO, a task keeps the processor until it sleeps. Separate them, or order their priorities by period (rate monotonic).</source>
        <translation>在 SCHED_FIFO 下，工作會持續佔用處理器直到休眠。請將它們分開，或依週期排定優先權（速率單調）。</translation>
    </message>
    <message>
        <source>No processor is reserved for the real-time tasks</source>
        <translation>沒有為即時工作預留處理器</translation>
    </message>
    <message>
        <source>Any task or interrupt can delay a control loop. Reserve processors on the kernel command line, for example: isolcpus=managed_irq,domain,2-3 nohz_full=2-3 rcu_nocbs=2-3.</source>
        <translation>任何工作或中斷都可能延遲控制迴路。請在核心命令列預留處理器，例如：isolcpus=managed_irq,domain,2-3 nohz_full=2-3 rcu_nocbs=2-3。</translation>
    </message>
    <message>
        <source>Interrupts reach the isolated processors</source>
        <translation>中斷送達隔離的處理器</translation>
    </message>
    <message>
        <source>%1 interrupt lines</source>
        <translation>%1 條中斷線</translation>
    </message>
    <message>
        <source>Each interrupt delays the real-time task. Move them to the other processors. Interrupts managed by the driver, such as those of NVMe queues, refuse the change.</source>
        <translation>每次中斷都會延遲即時工作。請將其移到其他處理器。由驅動程式管理的中斷（例如 NVMe 佇列的中斷）會拒絕變更。</translation>
    </message>
    <message>
        <source>Ordinary tasks run on the isolated processors</source>
        <translation>一般工作在隔離的處理器上執行</translation>
    </message>
    <message>
        <source>Their affinity contains an isolated processor. Restrict it to: %1.</source>
        <translation>其親和性包含隔離的處理器。請限制為：%1。</translation>
    </message>
    <message>
        <source>%1 waits for a processor</source>
        <translation>%1 正在等待處理器</translation>
    </message>
    <message>
        <source>The process is ready, but other tasks run instead: this is what causes irregular frame times and audio dropouts. A higher priority shortens the wait.</source>
        <translation>行程已就緒，但執行的是其他工作：這正是影格時間不穩與音訊斷續的原因。提高優先權可縮短等待。</translation>
    </message>
    <message>
        <source>The thread %1 of %2 saturates a processor</source>
        <translation>%2 的執行緒 %1 使一個處理器飽和</translation>
    </message>
    <message>
        <source>%1 of CPU %2</source>
        <translation>CPU %2 的 %1</translation>
    </message>
    <message>
        <source>The speed depends on this thread only. Give it the fastest cores and the highest frequency. In a game, reduce the settings that load the CPU: view distance, simulation, number of characters.</source>
        <translation>速度僅取決於此執行緒。請給它最快的核心與最高時脈。在遊戲中，請調低耗用 CPU 的設定：視野距離、模擬、角色數量。</translation>
    </message>
    <message>
        <source>%1 runs partly on the efficient cores</source>
        <translation>%1 部分在節能核心上執行</translation>
    </message>
    <message>
        <source>%1 busy threads</source>
        <translation>%1 個忙碌的執行緒</translation>
    </message>
    <message>
        <source>This processor has two types of cores. Keeping a latency-sensitive process on the performance cores (%1) avoids slow frames.</source>
        <translation>此處理器有兩種核心。將對延遲敏感的行程固定在效能核心 (%1) 上，可避免影格變慢。</translation>
    </message>
    <message>
        <source>%1 is often interrupted by other tasks</source>
        <translation>%1 經常被其他工作中斷</translation>
    </message>
    <message>
        <source>%1 of its context switches are involuntary</source>
        <translation>其內容切換有 %1 為非自願</translation>
    </message>
    <message>
        <source>The process uses its whole time slice, or a task of higher priority takes its place. A longer slice (base_slice_ns) or SCHED_BATCH improves computations; a higher priority improves latency.</source>
        <translation>行程用完整個時間片段，或被更高優先權的工作取代。較長的時間片段 (base_slice_ns) 或 SCHED_BATCH 有利於運算；提高優先權則改善延遲。</translation>
    </message>
    <message>
        <source>Background tasks compete with the interactive ones</source>
        <translation>背景工作與互動工作競爭</translation>
    </message>
    <message>
        <source>SCHED_BATCH and a nice value of 10 leave the processor to the interactive tasks, without stopping the others.</source>
        <translation>SCHED_BATCH 加上 nice 值 10，可在不停止其他工作的情況下，把處理器讓給互動工作。</translation>
    </message>
    <message>
        <source>The eBPF scheduler %1 is active</source>
        <translation>eBPF 排程器 %1 正在運作</translation>
    </message>
    <message>
        <source>It replaces the default policy for ordinary tasks. Real-time and deadline tasks keep their classes.</source>
        <translation>它取代一般工作的預設排程政策。即時與 deadline 工作維持原類別。</translation>
    </message>
    <message>
        <source>This kernel accepts an eBPF scheduler</source>
        <translation>此核心可使用 eBPF 排程器</translation>
    </message>
    <message>
        <source>The scx project provides schedulers for this use: scx_lavd was designed for games, and scx_bpfland for interactive tasks under load. Compare them with the measurements of this program.</source>
        <translation>scx 專案提供適合此用途的排程器：scx_lavd 為遊戲設計，scx_bpfland 則適合負載下的互動工作。請以本程式的量測結果比較。</translation>
    </message>
    <message>
        <source>The real-time bandwidth safeguard is disabled</source>
        <translation>即時頻寬保護機制已停用</translation>
    </message>
    <message>
        <source>A real-time task that loops freezes its processor. This is acceptable only for a proven application on isolated processors.</source>
        <translation>陷入迴圈的即時工作會使其處理器凍結。僅在隔離處理器上執行經驗證的應用程式時才可接受。</translation>
    </message>
    <message>
        <source>The frequency of the processors follows the load with a delay</source>
        <translation>處理器時脈跟隨負載的變化有延遲</translation>
    </message>
    <message>
        <source>Median latency</source>
        <translation>延遲中位數</translation>
    </message>
    <message>
        <source>Latency (99 %)</source>
        <translation>延遲 (99 %)</translation>
    </message>
    <message>
        <source>Latency under load (99 %)</source>
        <translation>負載下延遲 (99 %)</translation>
    </message>
    <message>
        <source>Operations</source>
        <translation>操作</translation>
    </message>
    <message>
        <source>Bandwidth</source>
        <translation>頻寬</translation>
    </message>
    <message>
        <source>The original settings could not be restored after the trial %1. Undo the last change in the history.</source>
        <translation>試驗 %1 之後無法還原原本的設定。請在歷史記錄中復原最後一次變更。</translation>
    </message>
    <message>
        <source>Nothing can be compared: only %1 configuration could be measured.</source>
        <translation>無法比較：僅能量測 %1 個組態。</translation>
    </message>
    <message>
        <source>Keep the current configuration: %1 has the best result.</source>
        <translation>保留目前組態：%1 的結果最佳。</translation>
    </message>
    <message>
        <source>%1 is %2 % better than the current configuration.</source>
        <translation>%1 比目前組態好 %2 %。</translation>
    </message>
    <message>
        <source>Keep the current configuration: the difference with %1 is within the noise.</source>
        <translation>保留目前組態：與 %1 的差異在雜訊範圍內。</translation>
    </message>
    <message>
        <source>Governor performance</source>
        <translation>performance 調速器</translation>
    </message>
    <message>
        <source>Preemption %1</source>
        <translation>搶占 %1</translation>
    </message>
    <message>
        <source>Time slice %1</source>
        <translation>時間片段 %1</translation>
    </message>
    <message>
        <source>The test needs 1 GiB of free space.</source>
        <translation>此測試需要 1 GiB 可用空間。</translation>
    </message>
    <message>
        <source>Direct I/O is not possible in %1: %2</source>
        <translation>無法在 %1 中使用直接 I/O：%2</translation>
    </message>
    <message>
        <source>The test file could not be written.</source>
        <translation>無法寫入測試檔案。</translation>
    </message>
    <message>
        <source>The measurement was interrupted.</source>
        <translation>量測已中斷。</translation>
    </message>
    <message>
        <source>Real-time policies need a privilege. Run: sudo lke-cli bench-process</source>
        <translation>即時排程政策需要特殊權限。請執行：sudo lke-cli bench-process</translation>
    </message>
    <message>
        <source>Processor</source>
        <translation>處理器</translation>
    </message>
    <message>
        <source>Processes</source>
        <translation>行程</translation>
    </message>
    <message>
        <source>Storage</source>
        <translation>儲存裝置</translation>
    </message>
    <message>
        <source>Limits</source>
        <translation>限制</translation>
    </message>
    <message>
        <source>Security</source>
        <translation>安全性</translation>
    </message>
    <message>
        <source>The turbo frequencies are disabled</source>
        <translation>超頻（turbo）時脈已停用</translation>
    </message>
    <message>
        <source>One busy thread can lose a third of its speed. The setting is useful only for constant timings or less heat.</source>
        <translation>單一忙碌執行緒可能損失三分之一的速度。此設定僅在需要穩定時序或降低發熱時有用。</translation>
    </message>
    <message>
        <source>NUMA balancing runs on a machine with one memory node</source>
        <translation>NUMA 平衡在只有一個記憶體節點的機器上執行</translation>
    </message>
    <message>
        <source>It causes page faults to find a better node, and there is none.</source>
        <translation>它引發分頁錯誤以尋找更好的節點，但根本沒有。</translation>
    </message>
    <message>
        <source>Automatic task groups are disabled</source>
        <translation>自動工作群組已停用</translation>
    </message>
    <message>
        <source>With them, a build with many jobs in a terminal counts as one task against the game.</source>
        <translation>啟用時，終端機中多工作的建置在與遊戲競爭時只算作一個工作。</translation>
    </message>
    <message>
        <source>The settings do not suit a compressed swap</source>
        <translation>設定不適合壓縮置換空間</translation>
    </message>
    <message>
        <source>Swapping to compressed memory is much faster than reading a file again, and reading several pages in advance has no benefit.</source>
        <translation>置換到壓縮記憶體遠比重新讀取檔案快，預先讀取多個分頁並無益處。</translation>
    </message>
    <message>
        <source>The system has no swap</source>
        <translation>系統沒有置換空間</translation>
    </message>
    <message>
        <source>Without swap, unused anonymous pages stay in memory, and the system freezes for a longer time before the OOM killer acts.</source>
        <translation>沒有置換空間時，未使用的匿名分頁會留在記憶體中，OOM killer 動作前系統會凍結更久。</translation>
    </message>
    <message>
        <source>Install zram-generator or zram-tools, or create a swap file.</source>
        <translation>請安裝 zram-generator 或 zram-tools，或建立置換檔。</translation>
    </message>
    <message>
        <source>Programs are read back from the swap</source>
        <translation>程式正從置換空間讀回</translation>
    </message>
    <message>
        <source>%1/s read from the swap, vm.swappiness = %2</source>
        <translation>從置換空間讀取 %1/s，vm.swappiness = %2</translation>
    </message>
    <message>
        <source>Each access to a swapped page stops the program during a disk read. A lower value frees the file cache first.</source>
        <translation>每次存取已置換的分頁，程式都要停下等待磁碟讀取。較低的值會先釋放檔案快取。</translation>
    </message>
    <message>
        <source>Programs have to free memory themselves</source>
        <translation>程式必須自行釋放記憶體</translation>
    </message>
    <message>
        <source>%1 direct reclaims per hour since the boot</source>
        <translation>開機以來每小時 %1 次直接回收</translation>
    </message>
    <message>
        <source>kswapd starts too late. A higher watermark starts it earlier, and keeps about 1 % of the memory free.</source>
        <translation>kswapd 啟動太晚。提高水位線可讓它更早啟動，並保持約 1 % 的記憶體可用。</translation>
    </message>
    <message>
        <source>Up to %1 can wait to be written to the disk</source>
        <translation>最多有 %1 可能在等待寫入磁碟</translation>
    </message>
    <message>
        <source>When this amount is reached, every program that writes stops until the disk catches up. Smaller and more frequent writes avoid long pauses, and lose less data after a power failure.</source>
        <translation>達到此量時，所有寫入的程式都會停下直到磁碟追上。較小且頻繁的寫入可避免長時間停頓，斷電後遺失的資料也較少。</translation>
    </message>
    <message>
        <source>Reserved huge pages are not used</source>
        <translation>預留的大型分頁未被使用</translation>
    </message>
    <message>
        <source>No other program can use this memory. Keep it if a database or a virtual machine will start later.</source>
        <translation>其他程式無法使用這些記憶體。若之後要啟動資料庫或虛擬機器，請保留。</translation>
    </message>
    <message>
        <source>The I/O scheduler of %1 can be improved</source>
        <translation>%1 的 I/O 排程器可以改善</translation>
    </message>
    <message>
        <source>%1 instead of %2</source>
        <translation>應使用 %1 而非 %2</translation>
    </message>
    <message>
        <source>An NVMe disk has its own parallel queues: sorting the requests only costs processor time.</source>
        <translation>NVMe 磁碟有自己的平行佇列：排序請求只會耗費處理器時間。</translation>
    </message>
    <message>
        <source>This choice suits most disks of this type. Confirm it with the comparison of the I/O schedulers.</source>
        <translation>此選擇適合大多數同類型磁碟。請以 I/O 排程器比較功能確認。</translation>
    </message>
    <message>
        <source>The read-ahead of the hard disk %1 is short</source>
        <translation>硬碟 %1 的預讀量過小</translation>
    </message>
    <message>
        <source>A longer read-ahead reduces the head movements when large files are read.</source>
        <translation>較長的預讀可在讀取大型檔案時減少磁頭移動。</translation>
    </message>
    <message>
        <source>Every read of a file in %1 causes a write</source>
        <translation>每次讀取 %1 中的檔案都會造成寫入</translation>
    </message>
    <message>
        <source>The access time is updated at each read.</source>
        <translation>每次讀取都會更新存取時間。</translation>
    </message>
    <message>
        <source>Add the option noatime to this file system in /etc/fstab.</source>
        <translation>請在 /etc/fstab 中為此檔案系統加入 noatime 選項。</translation>
    </message>
    <message>
        <source>The TCP buffers are too small for this link</source>
        <translation>此連結的 TCP 緩衝區太小</translation>
    </message>
    <message>
        <source>%1 Mbit/s needs %2 for a peer at 100 ms</source>
        <translation>%1 Mbit/s 對 100 ms 的對端需要 %2</translation>
    </message>
    <message>
        <source>One connection cannot use the whole link over a long distance. The kernel only allocates what a connection needs.</source>
        <translation>單一連線在長距離下無法用滿整個連結。核心只會配置連線所需的量。</translation>
    </message>
    <message>
        <source>BBR can replace the congestion control</source>
        <translation>可改用 BBR 壅塞控制</translation>
    </message>
    <message>
        <source>%1 of the segments are sent again</source>
        <translation>%1 的區段被重新傳送</translation>
    </message>
    <message>
        <source>BBR measures the bandwidth instead of waiting for losses. It helps on long or lossy links, and takes more than its share from other algorithms.</source>
        <translation>BBR 量測頻寬，而非等待封包遺失。它在長距離或易遺失的連結上有幫助，但會佔用比其他演算法更多的頻寬。</translation>
    </message>
    <message>
        <source>Load the module first: modprobe tcp_bbr, and add it to /etc/modules-load.d to keep it.</source>
        <translation>請先載入模組：modprobe tcp_bbr，並加入 /etc/modules-load.d 以持續保留。</translation>
    </message>
    <message>
        <source>The kernel dropped received packets</source>
        <translation>核心丟棄了接收的封包</translation>
    </message>
    <message>
        <source>%1 packets since the boot</source>
        <translation>開機以來 %1 個封包</translation>
    </message>
    <message>
        <source>The queue between the network card and the protocols was full.</source>
        <translation>網路卡與通訊協定之間的佇列已滿。</translation>
    </message>
    <message>
        <source>The reception of packets runs out of time</source>
        <translation>封包接收的時間額度用盡</translation>
    </message>
    <message>
        <source>%1 interruptions since the boot</source>
        <translation>開機以來 %1 次中止</translation>
    </message>
    <message>
        <source>The softirq stopped while packets were still waiting. A larger budget increases the throughput and the latency of the other tasks.</source>
        <translation>softirq 在仍有封包等待時停止。較大的 budget 可提高傳輸量，但也增加其他工作的延遲。</translation>
    </message>
    <message>
        <source>A server refused connections</source>
        <translation>伺服器拒絕了連線</translation>
    </message>
    <message>
        <source>%1 since the boot</source>
        <translation>開機以來 %1 次</translation>
    </message>
    <message>
        <source>The queue of accepted connections was full. The program must also ask for a longer queue in listen(2), and restart.</source>
        <translation>已接受連線的佇列已滿。程式也必須在 listen(2) 中要求更長的佇列並重新啟動。</translation>
    </message>
    <message>
        <source>The connection tracking table is almost full</source>
        <translation>連線追蹤表幾乎全滿</translation>
    </message>
    <message>
        <source>New connections are dropped when it is full. Each entry uses about 320 bytes.</source>
        <translation>全滿時新連線會被丟棄。每個項目約佔 320 位元組。</translation>
    </message>
    <message>
        <source>The system is close to its limit of open files</source>
        <translation>系統接近開啟檔案數上限</translation>
    </message>
    <message>
        <source>Every program fails to open files when the limit is reached.</source>
        <translation>達到上限時，所有程式都無法開啟檔案。</translation>
    </message>
    <message>
        <source>The system is close to its limit of tasks</source>
        <translation>系統接近工作數上限</translation>
    </message>
    <message>
        <source>No program can start when the limit is reached. Look for a program that creates threads without end.</source>
        <translation>達到上限時，任何程式都無法啟動。請找出不斷建立執行緒的程式。</translation>
    </message>
    <message>
        <source>Few files can be watched</source>
        <translation>可監看的檔案太少</translation>
    </message>
    <message>
        <source>Development environments and synchronization tools stop detecting changes. An unused watch costs nothing.</source>
        <translation>開發環境與同步工具將停止偵測變更。未使用的監看項目不耗任何資源。</translation>
    </message>
    <message>
        <source>The setting ends with the process. If it is a systemd service, keep it with: %1</source>
        <translation>此設定隨行程結束而失效。若為 systemd 服務，可用以下方式保留：%1</translation>
    </message>
    <message>
        <source>Related parameters: %1</source>
        <translation>相關參數：%1</translation>
    </message>
    <message>
        <source>The system bus is not available.</source>
        <translation>系統匯流排無法使用。</translation>
    </message>
    <message>
        <source>The privileged helper is not available. Install the program, or run it as root.</source>
        <translation>特權輔助程式無法使用。請安裝本程式，或以 root 執行。</translation>
    </message>
    <message>
        <source>System</source>
        <translation>系統</translation>
    </message>
    <message>
        <source>Firmware</source>
        <translation>韌體</translation>
    </message>
    <message>
        <source>Graphics</source>
        <translation>繪圖</translation>
    </message>
    <message>
        <source>Display</source>
        <translation>顯示器</translation>
    </message>
    <message>
        <source>Audio</source>
        <translation>音訊</translation>
    </message>
    <message>
        <source>USB</source>
        <translation>USB</translation>
    </message>
    <message>
        <source>Input</source>
        <translation>輸入</translation>
    </message>
    <message>
        <source>Camera</source>
        <translation>攝影機</translation>
    </message>
    <message>
        <source>Bridges and controllers</source>
        <translation>橋接器與控制器</translation>
    </message>
    <message>
        <source>Buses</source>
        <translation>匯流排</translation>
    </message>
    <message>
        <source>Power</source>
        <translation>電源</translation>
    </message>
    <message>
        <source>Sensors</source>
        <translation>感測器</translation>
    </message>
    <message>
        <source>Other</source>
        <translation>其他</translation>
    </message>
    <message>
        <source>Date</source>
        <translation>日期</translation>
    </message>
    <message>
        <source>Motherboard %1 %2</source>
        <translation>主機板 %1 %2</translation>
    </message>
    <message>
        <source>Version</source>
        <translation>版本</translation>
    </message>
    <message>
        <source>Serial number</source>
        <translation>序號</translation>
    </message>
    <message>
        <source>Socket %1</source>
        <translation>插座 %1</translation>
    </message>
    <message>
        <source>Model</source>
        <translation>型號</translation>
    </message>
    <message>
        <source>Maximum frequency</source>
        <translation>最高時脈</translation>
    </message>
    <message>
        <source>Current frequency</source>
        <translation>目前時脈</translation>
    </message>
    <message>
        <source>External clock</source>
        <translation>外部時脈</translation>
    </message>
    <message>
        <source>Memory array</source>
        <translation>記憶體陣列</translation>
    </message>
    <message>
        <source>Maximum capacity</source>
        <translation>最大容量</translation>
    </message>
    <message>
        <source>Slots</source>
        <translation>插槽數</translation>
    </message>
    <message>
        <source>yes</source>
        <translation>是</translation>
    </message>
    <message>
        <source>no</source>
        <translation>否</translation>
    </message>
    <message>
        <source>Empty slot %1</source>
        <translation>空插槽 %1</translation>
    </message>
    <message>
        <source>Manufacturer</source>
        <translation>製造商</translation>
    </message>
    <message>
        <source>Part number</source>
        <translation>料號</translation>
    </message>
    <message>
        <source>Form factor</source>
        <translation>外形規格</translation>
    </message>
    <message>
        <source>Maximum speed</source>
        <translation>最高速度</translation>
    </message>
    <message>
        <source>Configured speed</source>
        <translation>設定速度</translation>
    </message>
    <message>
        <source>Voltage</source>
        <translation>電壓</translation>
    </message>
    <message>
        <source>Bank</source>
        <translation>記憶庫</translation>
    </message>
    <message>
        <source>Ranks</source>
        <translation>Rank 數</translation>
    </message>
    <message>
        <source>Slot %1</source>
        <translation>插槽 %1</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>類型</translation>
    </message>
    <message>
        <source>State</source>
        <translation>狀態</translation>
    </message>
    <message>
        <source>in use</source>
        <translation>使用中</translation>
    </message>
    <message>
        <source>Architecture</source>
        <translation>架構</translation>
    </message>
    <message>
        <source>Chassis</source>
        <translation>機殼</translation>
    </message>
    <message>
        <source>Family</source>
        <translation>系列</translation>
    </message>
    <message>
        <source>Reference</source>
        <translation>參考編號</translation>
    </message>
    <message>
        <source>Motherboard</source>
        <translation>主機板</translation>
    </message>
    <message>
        <source>Release</source>
        <translation>發行版次</translation>
    </message>
    <message>
        <source>Controller firmware</source>
        <translation>控制器韌體</translation>
    </message>
    <message>
        <source>Boot mode</source>
        <translation>開機模式</translation>
    </message>
    <message>
        <source>ACPI tables</source>
        <translation>ACPI 表格</translation>
    </message>
    <message>
        <source>Vendor</source>
        <translation>廠商</translation>
    </message>
    <message>
        <source>Family, model, stepping</source>
        <translation>系列、型號、步進</translation>
    </message>
    <message>
        <source>Microcode</source>
        <translation>微碼</translation>
    </message>
    <message>
        <source>Address sizes</source>
        <translation>位址大小</translation>
    </message>
    <message>
        <source>Notable features</source>
        <translation>主要功能</translation>
    </message>
    <message>
        <source>Hardware bugs</source>
        <translation>硬體缺陷</translation>
    </message>
    <message>
        <source>All flags</source>
        <translation>所有旗標</translation>
    </message>
    <message>
        <source>Cores, threads</source>
        <translation>核心、執行緒</translation>
    </message>
    <message>
        <source>%1 cores, %2 threads (%3)</source>
        <translation>%1 個核心，%2 個執行緒 (%3)</translation>
    </message>
    <message>
        <source>Performance cores</source>
        <translation>效能核心</translation>
    </message>
    <message>
        <source>Efficient cores</source>
        <translation>節能核心</translation>
    </message>
    <message>
        <source>Processors</source>
        <translation>處理器</translation>
    </message>
    <message>
        <source>Cache L%1 %2, %3</source>
        <translation>快取 L%1 %2，%3</translation>
    </message>
    <message>
        <source>Associativity</source>
        <translation>關聯度</translation>
    </message>
    <message>
        <source>Sets</source>
        <translation>集合數</translation>
    </message>
    <message>
        <source>Line</source>
        <translation>快取線</translation>
    </message>
    <message>
        <source>NUMA node %1</source>
        <translation>NUMA 節點 %1</translation>
    </message>
    <message>
        <source>Capacity</source>
        <translation>容量</translation>
    </message>
    <message>
        <source>Distances</source>
        <translation>距離</translation>
    </message>
    <message>
        <source>Memory controller %1</source>
        <translation>記憶體控制器 %1</translation>
    </message>
    <message>
        <source>Corrected errors</source>
        <translation>已更正錯誤</translation>
    </message>
    <message>
        <source>Uncorrected errors</source>
        <translation>無法更正錯誤</translation>
    </message>
    <message>
        <source>Class</source>
        <translation>類別</translation>
    </message>
    <message>
        <source>Identifier</source>
        <translation>識別碼</translation>
    </message>
    <message>
        <source>Subsystem</source>
        <translation>子系統</translation>
    </message>
    <message>
        <source>PCI Express link</source>
        <translation>PCI Express 連結</translation>
    </message>
    <message>
        <source>%1 x%2 (maximum: %3 x%4)</source>
        <translation>%1 x%2（最大：%3 x%4）</translation>
    </message>
    <message>
        <source>%1 vectors</source>
        <translation>%1 個向量</translation>
    </message>
    <message>
        <source>IOMMU group</source>
        <translation>IOMMU 群組</translation>
    </message>
    <message>
        <source>NUMA node</source>
        <translation>NUMA 節點</translation>
    </message>
    <message>
        <source>Power state</source>
        <translation>電源狀態</translation>
    </message>
    <message>
        <source>Memory regions</source>
        <translation>記憶體區域</translation>
    </message>
    <message>
        <source>Corrected PCIe errors</source>
        <translation>已更正的 PCIe 錯誤</translation>
    </message>
    <message>
        <source>Declared name</source>
        <translation>宣告名稱</translation>
    </message>
    <message>
        <source>USB version</source>
        <translation>USB 版本</translation>
    </message>
    <message>
        <source>Speed</source>
        <translation>速度</translation>
    </message>
    <message>
        <source>Maximum power</source>
        <translation>最大功率</translation>
    </message>
    <message>
        <source>Power management</source>
        <translation>電源管理</translation>
    </message>
    <message>
        <source>Interface %1</source>
        <translation>介面 %1</translation>
    </message>
    <message>
        <source>class %1, driver %2</source>
        <translation>類別 %1，驅動程式 %2</translation>
    </message>
    <message>
        <source>Technology</source>
        <translation>技術</translation>
    </message>
    <message>
        <source>rotating disk</source>
        <translation>旋轉式磁碟</translation>
    </message>
    <message>
        <source>solid state</source>
        <translation>固態</translation>
    </message>
    <message>
        <source>Removable</source>
        <translation>可卸除</translation>
    </message>
    <message>
        <source>Sectors</source>
        <translation>磁區</translation>
    </message>
    <message>
        <source>%1 B logical, %2 B physical</source>
        <translation>邏輯 %1 B，實體 %2 B</translation>
    </message>
    <message>
        <source>I/O scheduler</source>
        <translation>I/O 排程器</translation>
    </message>
    <message>
        <source>Hardware queues</source>
        <translation>硬體佇列</translation>
    </message>
    <message>
        <source>Queue depth</source>
        <translation>佇列深度</translation>
    </message>
    <message>
        <source>Write cache</source>
        <translation>寫入快取</translation>
    </message>
    <message>
        <source>Partitions</source>
        <translation>分割區</translation>
    </message>
    <message>
        <source>Built on</source>
        <translation>建構於</translation>
    </message>
    <message>
        <source>virtual</source>
        <translation>虛擬</translation>
    </message>
    <message>
        <source>wireless</source>
        <translation>無線</translation>
    </message>
    <message>
        <source>wired</source>
        <translation>有線</translation>
    </message>
    <message>
        <source>Address</source>
        <translation>位址</translation>
    </message>
    <message>
        <source>Queues</source>
        <translation>佇列</translation>
    </message>
    <message>
        <source>Transmit queue length</source>
        <translation>傳送佇列長度</translation>
    </message>
    <message>
        <source>Preferred mode</source>
        <translation>偏好模式</translation>
    </message>
    <message>
        <source>Year</source>
        <translation>年份</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>大小</translation>
    </message>
    <message>
        <source>Sound card %1</source>
        <translation>音效卡 %1</translation>
    </message>
    <message>
        <source>Physical location</source>
        <translation>實體位置</translation>
    </message>
    <message>
        <source>Event nodes</source>
        <translation>事件節點</translation>
    </message>
    <message>
        <source>Connected</source>
        <translation>已連接</translation>
    </message>
    <message>
        <source>Charge</source>
        <translation>電量</translation>
    </message>
    <message>
        <source>Cycles</source>
        <translation>充電循環次數</translation>
    </message>
    <message>
        <source>Battery health</source>
        <translation>電池健康度</translation>
    </message>
    <message>
        <source>Chemistry</source>
        <translation>化學成分</translation>
    </message>
    <message>
        <source>Power limits %1</source>
        <translation>功耗限制 %1</translation>
    </message>
    <message>
        <source>Thermal zone %1</source>
        <translation>熱區 %1</translation>
    </message>
    <message>
        <source>Temperature</source>
        <translation>溫度</translation>
    </message>
    <message>
        <source>Policy</source>
        <translation>政策</translation>
    </message>
    <message>
        <source>Description</source>
        <translation>說明</translation>
    </message>
    <message>
        <source>Random number generator</source>
        <translation>亂數產生器</translation>
    </message>
    <message>
        <source>Current source</source>
        <translation>目前來源</translation>
    </message>
    <message>
        <source>Available sources</source>
        <translation>可用來源</translation>
    </message>
    <message>
        <source>Groups</source>
        <translation>群組</translation>
    </message>
    <message>
        <source>Bus</source>
        <translation>匯流排</translation>
    </message>
    <message>
        <source>Hardware inventory</source>
        <translation>硬體清單</translation>
    </message>
    <message>
        <source>Driver</source>
        <translation>驅動程式</translation>
    </message>
    <message>
        <source>Kernel panic</source>
        <translation>核心恐慌 (panic)</translation>
    </message>
    <message>
        <source>Kernel oops</source>
        <translation>核心 oops</translation>
    </message>
    <message>
        <source>Kernel warning</source>
        <translation>核心警告</translation>
    </message>
    <message>
        <source>Soft lockup</source>
        <translation>軟鎖死</translation>
    </message>
    <message>
        <source>Hard lockup</source>
        <translation>硬鎖死</translation>
    </message>
    <message>
        <source>Hung task</source>
        <translation>工作停滯</translation>
    </message>
    <message>
        <source>RCU stall</source>
        <translation>RCU 停滯</translation>
    </message>
    <message>
        <source>Out of memory</source>
        <translation>記憶體不足</translation>
    </message>
    <message>
        <source>I/O error</source>
        <translation>I/O 錯誤</translation>
    </message>
    <message>
        <source>File system error</source>
        <translation>檔案系統錯誤</translation>
    </message>
    <message>
        <source>Hardware error</source>
        <translation>硬體錯誤</translation>
    </message>
    <message>
        <source>Program crash</source>
        <translation>程式當掉</translation>
    </message>
    <message>
        <source>Thermal throttling</source>
        <translation>過熱降頻</translation>
    </message>
    <message>
        <source>Firmware problem</source>
        <translation>韌體問題</translation>
    </message>
    <message>
        <source>Network link down</source>
        <translation>網路連結中斷</translation>
    </message>
    <message>
        <source>USB error</source>
        <translation>USB 錯誤</translation>
    </message>
    <message>
        <source>Access denied by the LSM</source>
        <translation>遭 LSM 拒絕存取</translation>
    </message>
    <message>
        <source>Invalid regular expression: %1</source>
        <translation>無效的正規表示式：%1</translation>
    </message>
    <message>
        <source>Unknown level: %1</source>
        <translation>未知的層級：%1</translation>
    </message>
    <message>
        <source>Unknown problem: %1</source>
        <translation>未知的問題：%1</translation>
    </message>
    <message>
        <source>A number of seconds is expected: %1</source>
        <translation>應輸入秒數：%1</translation>
    </message>
    <message>
        <source>journald is not used by this system</source>
        <translation>此系統未使用 journald</translation>
    </message>
    <message>
        <source>Kernel messages of this boot (journald)</source>
        <translation>本次開機的核心訊息 (journald)</translation>
    </message>
    <message>
        <source>Kernel messages of the previous boot (journald)</source>
        <translation>上次開機的核心訊息 (journald)</translation>
    </message>
    <message>
        <source>Services started during this boot (journald)</source>
        <translation>本次開機期間啟動的服務 (journald)</translation>
    </message>
    <message>
        <source>Boot duration by service (systemd-analyze)</source>
        <translation>各服務的開機耗時 (systemd-analyze)</translation>
    </message>
    <message>
        <source>systemd is not used by this system</source>
        <translation>此系統未使用 systemd</translation>
    </message>
    <message>
        <source>Kernel messages saved at boot (Debian, Ubuntu, Mint, Gentoo)</source>
        <translation>開機時儲存的核心訊息 (Debian, Ubuntu, Mint, Gentoo)</translation>
    </message>
    <message>
        <source>Console messages of the boot (Fedora, Red Hat, Ubuntu)</source>
        <translation>開機時的主控台訊息 (Fedora, Red Hat, Ubuntu)</translation>
    </message>
    <message>
        <source>Services started by OpenRC (Gentoo)</source>
        <translation>由 OpenRC 啟動的服務 (Gentoo)</translation>
    </message>
    <message>
        <source>only root can read this file</source>
        <translation>只有 root 能讀取此檔案</translation>
    </message>
    <message>
        <source>the file is empty</source>
        <translation>檔案是空的</translation>
    </message>
    <message>
        <source>the file does not exist</source>
        <translation>檔案不存在</translation>
    </message>
    <message>
        <source>The journal could not be read.</source>
        <translation>無法讀取日誌。</translation>
    </message>
    <message>
        <source>(root only)</source>
        <translation>（僅限 root）</translation>
    </message>
    <message>
        <source>Heap</source>
        <translation>堆積</translation>
    </message>
    <message>
        <source>Stack</source>
        <translation>堆疊</translation>
    </message>
    <message>
        <source>Anonymous</source>
        <translation>匿名</translation>
    </message>
    <message>
        <source>Program</source>
        <translation>程式</translation>
    </message>
    <message>
        <source>Library</source>
        <translation>函式庫</translation>
    </message>
    <message>
        <source>File</source>
        <translation>檔案</translation>
    </message>
    <message>
        <source>Shared memory</source>
        <translation>共享記憶體</translation>
    </message>
    <message>
        <source>Device</source>
        <translation>裝置</translation>
    </message>
    <message>
        <source>Kernel</source>
        <translation>核心</translation>
    </message>
    <message>
        <source>This file blocks, or reading it consumes its content.</source>
        <translation>此檔案會阻塞，或讀取時會消耗其內容。</translation>
    </message>
    <message>
        <source>This file gives access to raw memory.</source>
        <translation>此檔案可存取原始記憶體。</translation>
    </message>
    <message>
        <source>voluntary or none</source>
        <translation>voluntary 或 none</translation>
    </message>
    <message>
        <source>Mandatory access control with labels and a type enforcement policy</source>
        <translation>以標籤與型別強制政策實施的強制存取控制</translation>
    </message>
    <message>
        <source>Mode</source>
        <translation>模式</translation>
    </message>
    <message>
        <source>Policy version</source>
        <translation>政策版本</translation>
    </message>
    <message>
        <source>Mandatory access control with one profile per program</source>
        <translation>每個程式一個設定檔的強制存取控制</translation>
    </message>
    <message>
        <source>Profiles in enforce mode</source>
        <translation>enforce 模式的設定檔</translation>
    </message>
    <message>
        <source>Profiles in complain mode</source>
        <translation>complain 模式的設定檔</translation>
    </message>
    <message>
        <source>Profiles</source>
        <translation>設定檔</translation>
    </message>
    <message>
        <source>Simplified mandatory access control with labels, used by embedded systems</source>
        <translation>以標籤實施的簡化版強制存取控制，用於嵌入式系統</translation>
    </message>
    <message>
        <source>Rules</source>
        <translation>規則</translation>
    </message>
    <message>
        <source>Ambient label</source>
        <translation>環境標籤</translation>
    </message>
    <message>
        <source>Mandatory access control based on the path of the programs</source>
        <translation>依程式路徑實施的強制存取控制</translation>
    </message>
    <message>
        <source>Out-of-tree hardening patch: RBAC, memory protections, restrictions of chroot</source>
        <translation>樹外強化修補：RBAC、記憶體保護、chroot 限制</translation>
    </message>
    <message>
        <source>Configuration locked</source>
        <translation>組態已鎖定</translation>
    </message>
    <message>
        <source>Restricts ptrace between the processes of a user</source>
        <translation>限制同一使用者的行程之間使用 ptrace</translation>
    </message>
    <message>
        <source>Sandbox that a program without privilege applies to itself</source>
        <translation>無特權程式套用於自身的沙箱</translation>
    </message>
    <message>
        <source>Prevents root from modifying the running kernel</source>
        <translation>防止 root 修改執行中的核心</translation>
    </message>
    <message>
        <source>Level</source>
        <translation>層級</translation>
    </message>
    <message>
        <source>Security policies written as eBPF programs</source>
        <translation>以 eBPF 程式撰寫的安全政策</translation>
    </message>
    <message>
        <source>Restricts the identity changes allowed by CAP_SETUID</source>
        <translation>限制 CAP_SETUID 允許的身分變更</translation>
    </message>
    <message>
        <source>Kernel files are only loaded from one trusted file system</source>
        <translation>核心相關檔案僅從單一受信任的檔案系統載入</translation>
    </message>
    <message>
        <source>Integrity policy: only verified files can be executed</source>
        <translation>完整性政策：僅能執行經驗證的檔案</translation>
    </message>
    <message>
        <source>Measures and verifies the integrity of files</source>
        <translation>量測並驗證檔案完整性</translation>
    </message>
    <message>
        <source>Capabilities</source>
        <translation>能力 (capabilities)</translation>
    </message>
    <message>
        <source>Splits the power of root in independent privileges</source>
        <translation>將 root 的權力分割為獨立的特權</translation>
    </message>
    <message>
        <source>The firmware only starts signed boot loaders and kernels.</source>
        <translation>韌體僅啟動已簽署的開機載入程式與核心。</translation>
    </message>
    <message>
        <source>Signed modules only</source>
        <translation>僅限已簽署模組</translation>
    </message>
    <message>
        <source>An unsigned module cannot be loaded.</source>
        <translation>無法載入未簽署的模組。</translation>
    </message>
    <message>
        <source>Address space layout randomization of the processes.</source>
        <translation>行程的位址空間配置隨機化。</translation>
    </message>
    <message>
        <source>Hides the addresses of the kernel.</source>
        <translation>隱藏核心位址。</translation>
    </message>
    <message>
        <source>Reserves the kernel log to administrators.</source>
        <translation>核心日誌僅供管理員讀取。</translation>
    </message>
    <message>
        <source>Restricts performance counters for regular users.</source>
        <translation>限制一般使用者使用效能計數器。</translation>
    </message>
    <message>
        <source>Regular users cannot load eBPF programs.</source>
        <translation>一般使用者無法載入 eBPF 程式。</translation>
    </message>
    <message>
        <source>Protects the eBPF compiler against JIT spraying.</source>
        <translation>保護 eBPF 編譯器免受 JIT spraying 攻擊。</translation>
    </message>
    <message>
        <source>A process cannot read the memory of its siblings.</source>
        <translation>行程無法讀取其同層行程的記憶體。</translation>
    </message>
    <message>
        <source>The running kernel cannot be replaced.</source>
        <translation>執行中的核心無法被替換。</translation>
    </message>
    <message>
        <source>Blocks symbolic link attacks in shared directories.</source>
        <translation>阻擋共用目錄中的符號連結攻擊。</translation>
    </message>
    <message>
        <source>Blocks hard link attacks.</source>
        <translation>阻擋硬連結攻擊。</translation>
    </message>
    <message>
        <source>Blocks attacks on FIFOs in shared directories.</source>
        <translation>阻擋共用目錄中針對 FIFO 的攻擊。</translation>
    </message>
    <message>
        <source>Blocks attacks on files in shared directories.</source>
        <translation>阻擋共用目錄中針對檔案的攻擊。</translation>
    </message>
    <message>
        <source>Memory of privileged programs is not dumped.</source>
        <translation>特權程式的記憶體不會被傾印。</translation>
    </message>
    <message>
        <source>Resists SYN flood attacks.</source>
        <translation>抵禦 SYN 洪水攻擊。</translation>
    </message>
    <message>
        <source>Drops packets with a forged source address.</source>
        <translation>丟棄偽造來源位址的封包。</translation>
    </message>
    <message>
        <source>not supported</source>
        <translation>不支援</translation>
    </message>
    <message numerus="yes">
        <source>%n device(s)</source>
        <translation>
            <numerusform>%n 個裝置</numerusform>
        </translation>
    </message>
    <message>
        <source>%1 threads</source>
        <translation>%1 個執行緒</translation>
    </message>
    <message>
        <source>%1 mounts</source>
        <translation>%1 個掛載</translation>
    </message>
    <message>
        <source>Threads</source>
        <translation>執行緒</translation>
    </message>
    <message>
        <source>Running</source>
        <translation>執行中</translation>
    </message>
    <message>
        <source>Blocked on I/O</source>
        <translation>受 I/O 阻塞</translation>
    </message>
    <message>
        <source>Created since the boot</source>
        <translation>開機以來建立數</translation>
    </message>
    <message>
        <source>CPU pressure</source>
        <translation>CPU 壓力</translation>
    </message>
    <message>
        <source>Context switches</source>
        <translation>內容切換</translation>
    </message>
    <message>
        <source>Longest run queue delay</source>
        <translation>最長執行佇列延遲</translation>
    </message>
    <message>
        <source>Load average</source>
        <translation>平均負載</translation>
    </message>
    <message>
        <source>Tickless CPUs</source>
        <translation>無時鐘滴答 CPU</translation>
    </message>
    <message>
        <source>Page faults</source>
        <translation>分頁錯誤</translation>
    </message>
    <message>
        <source>Major faults</source>
        <translation>主要分頁錯誤</translation>
    </message>
    <message>
        <source>%1 open files</source>
        <translation>%1 個開啟的檔案</translation>
    </message>
    <message>
        <source>Open files</source>
        <translation>開啟的檔案</translation>
    </message>
    <message>
        <source>Cached directory entries</source>
        <translation>快取的目錄項目</translation>
    </message>
    <message>
        <source>%1 segments</source>
        <translation>%1 個區段</translation>
    </message>
    <message>
        <source>Shared memory segments</source>
        <translation>共享記憶體區段</translation>
    </message>
    <message>
        <source>Semaphore arrays</source>
        <translation>號誌陣列</translation>
    </message>
    <message>
        <source>Message queues</source>
        <translation>訊息佇列</translation>
    </message>
    <message numerus="yes">
        <source>%n module(s)</source>
        <translation>
            <numerusform>%n 個模組</numerusform>
        </translation>
    </message>
    <message>
        <source>Tainted</source>
        <translation>受汙染 (tainted)</translation>
    </message>
    <message>
        <source>%1 algorithms</source>
        <translation>%1 個演算法</translation>
    </message>
    <message>
        <source>Registered algorithms</source>
        <translation>已註冊的演算法</translation>
    </message>
    <message>
        <source>Accelerated</source>
        <translation>硬體加速</translation>
    </message>
    <message>
        <source>%1 used</source>
        <translation>已使用 %1</translation>
    </message>
    <message>
        <source>Memory pressure</source>
        <translation>記憶體壓力</translation>
    </message>
    <message>
        <source>Swap in</source>
        <translation>置換讀入</translation>
    </message>
    <message>
        <source>Swap out</source>
        <translation>置換寫出</translation>
    </message>
    <message>
        <source>Fragmentation of zone %1</source>
        <translation>區域 %1 的破碎化</translation>
    </message>
    <message>
        <source>Share of the free memory that cannot provide a 2 MiB page.</source>
        <translation>無法提供 2 MiB 分頁的可用記憶體比例。</translation>
    </message>
    <message>
        <source>Registered disk file systems</source>
        <translation>已註冊的磁碟檔案系統</translation>
    </message>
    <message>
        <source>%1 TCP connections</source>
        <translation>%1 個 TCP 連線</translation>
    </message>
    <message>
        <source>Retransmissions</source>
        <translation>重新傳輸</translation>
    </message>
    <message>
        <source>Listen queue overflows</source>
        <translation>監聽佇列溢位</translation>
    </message>
    <message>
        <source>Congestion control</source>
        <translation>壅塞控制</translation>
    </message>
    <message>
        <source>%1 flows</source>
        <translation>%1 個流</translation>
    </message>
    <message>
        <source>Tracked connections</source>
        <translation>追蹤中的連線</translation>
    </message>
    <message>
        <source>Clock event device</source>
        <translation>時鐘事件裝置</translation>
    </message>
    <message>
        <source>Uptime</source>
        <translation>運作時間</translation>
    </message>
    <message>
        <source>Interrupts</source>
        <translation>中斷</translation>
    </message>
    <message>
        <source>Software interrupts</source>
        <translation>軟體中斷</translation>
    </message>
    <message>
        <source>CPU time in interrupts</source>
        <translation>中斷耗用的 CPU 時間</translation>
    </message>
    <message>
        <source>Default affinity</source>
        <translation>預設親和性</translation>
    </message>
    <message>
        <source>%1 read, %2 written, %3 busy, %4 ms wait</source>
        <translation>讀取 %1，寫入 %2，忙碌 %3，等待 %4 ms</translation>
    </message>
    <message>
        <source>I/O pressure</source>
        <translation>I/O 壓力</translation>
    </message>
    <message>
        <source>Packets dropped by the backlog</source>
        <translation>backlog 丟棄的封包</translation>
    </message>
    <message>
        <source>Exhausted budgets</source>
        <translation>budget 耗盡次數</translation>
    </message>
    <message>
        <source>%1 modules</source>
        <translation>%1 個模組</translation>
    </message>
    <message>
        <source>Loaded modules</source>
        <translation>已載入模組</translation>
    </message>
    <message>
        <source>Classes</source>
        <translation>類別</translation>
    </message>
    <message>
        <source>fixed</source>
        <translation>固定</translation>
    </message>
    <message>
        <source>Frequency driver</source>
        <translation>時脈驅動程式</translation>
    </message>
    <message>
        <source>Governor</source>
        <translation>調速器</translation>
    </message>
    <message>
        <source>Energy preference</source>
        <translation>能源偏好</translation>
    </message>
    <message>
        <source>Idle driver</source>
        <translation>閒置驅動程式</translation>
    </message>
    <message>
        <source>Thermal throttling events</source>
        <translation>過熱降頻事件</translation>
    </message>
    <message>
        <source>Sleep modes</source>
        <translation>睡眠模式</translation>
    </message>
    <message>
        <source>Idle state %1</source>
        <translation>閒置狀態 %1</translation>
    </message>
    <message>
        <source>Pseudo terminals</source>
        <translation>虛擬終端機</translation>
    </message>
    <message>
        <source>Consoles</source>
        <translation>主控台</translation>
    </message>
    <message>
        <source>Line disciplines</source>
        <translation>線路規程</translation>
    </message>
    <message>
        <source>User</source>
        <translation>使用者</translation>
    </message>
    <message>
        <source>I/O wait</source>
        <translation>I/O 等待</translation>
    </message>
    <message>
        <source>Stolen</source>
        <translation>被竊取</translation>
    </message>
    <message>
        <source>Online</source>
        <translation>上線</translation>
    </message>
    <message>
        <source>NUMA nodes</source>
        <translation>NUMA 節點數</translation>
    </message>
    <message numerus="yes">
        <source>%n disk(s)</source>
        <translation>
            <numerusform>%n 個磁碟</numerusform>
        </translation>
    </message>
    <message>
        <source>%1 received, %2 sent</source>
        <translation>接收 %1，傳送 %2</translation>
    </message>
    <message>
        <source>suspended</source>
        <translation>已暫停</translation>
    </message>
    <message>
        <source>load unknown</source>
        <translation>負載未知</translation>
    </message>
    <message>
        <source>PCI devices</source>
        <translation>PCI 裝置</translation>
    </message>
    <message>
        <source>USB devices</source>
        <translation>USB 裝置</translation>
    </message>
    <message>
        <source>IOMMU groups</source>
        <translation>IOMMU 群組</translation>
    </message>
    <message>
        <source>User space interfaces</source>
        <translation>使用者空間介面</translation>
    </message>
    <message>
        <source>Core subsystems</source>
        <translation>核心子系統</translation>
    </message>
    <message>
        <source>Internal services</source>
        <translation>內部服務</translation>
    </message>
    <message>
        <source>Hardware abstraction</source>
        <translation>硬體抽象層</translation>
    </message>
    <message>
        <source>Device drivers</source>
        <translation>裝置驅動程式</translation>
    </message>
    <message>
        <source>Hardware</source>
        <translation>硬體</translation>
    </message>
    <message>
        <source>Processing</source>
        <translation>處理</translation>
    </message>
    <message>
        <source>Devices</source>
        <translation>裝置</translation>
    </message>
    <message>
        <source>Pseudo file systems that expose the kernel to user space.</source>
        <translation>將核心資訊公開給使用者空間的虛擬檔案系統。</translation>
    </message>
    <message>
        <source>System calls</source>
        <translation>系統呼叫</translation>
    </message>
    <message>
        <source>Entry point of every request made by a program.</source>
        <translation>程式所有請求的進入點。</translation>
    </message>
    <message>
        <source>Virtual memory</source>
        <translation>虛擬記憶體</translation>
    </message>
    <message>
        <source>Address space of each process: mmap, page tables and page faults.</source>
        <translation>各行程的位址空間：mmap、分頁表與分頁錯誤。</translation>
    </message>
    <message>
        <source>Common interface of every file system: open, read, write and their caches.</source>
        <translation>所有檔案系統的共通介面：open、read、write 及其快取。</translation>
    </message>
    <message>
        <source>Programming interface of the network.</source>
        <translation>網路程式設計介面。</translation>
    </message>
    <message>
        <source>Terminals</source>
        <translation>終端機</translation>
    </message>
    <message>
        <source>Consoles, serial lines, pseudo terminals and their line disciplines.</source>
        <translation>主控台、序列線路、虛擬終端機及其線路規程。</translation>
    </message>
    <message>
        <source>Linux Security Modules: every sensitive operation asks for their approval.</source>
        <translation>Linux Security Modules：每項敏感操作都須經其核可。</translation>
    </message>
    <message>
        <source>Creation, signals and end of processes and threads.</source>
        <translation>行程與執行緒的建立、訊號與結束。</translation>
    </message>
    <message>
        <source>Paging and reclaim</source>
        <translation>分頁與回收</translation>
    </message>
    <message>
        <source>Finds free memory: page replacement, swap, compaction and the OOM killer.</source>
        <translation>尋找可用記憶體：分頁置換、置換空間、記憶體壓實與 OOM killer。</translation>
    </message>
    <message>
        <source>File systems</source>
        <translation>檔案系統</translation>
    </message>
    <message>
        <source>Organization of the files on the disks, or on the network.</source>
        <translation>磁碟或網路上檔案的組織方式。</translation>
    </message>
    <message>
        <source>Protocols</source>
        <translation>通訊協定</translation>
    </message>
    <message>
        <source>TCP, UDP, IP and their congestion control.</source>
        <translation>TCP、UDP、IP 及其壅塞控制。</translation>
    </message>
    <message>
        <source>Communication between processes: shared memory, semaphores, queues, futexes.</source>
        <translation>行程間通訊：共享記憶體、號誌、佇列、futex。</translation>
    </message>
    <message>
        <source>Tracing and eBPF</source>
        <translation>追蹤與 eBPF</translation>
    </message>
    <message>
        <source>ftrace, perf events, kprobes and eBPF programs.</source>
        <translation>ftrace、perf events、kprobes 與 eBPF 程式。</translation>
    </message>
    <message>
        <source>Process scheduler</source>
        <translation>行程排程器</translation>
    </message>
    <message>
        <source>Chooses the task of each CPU: EEVDF or CFS, real-time and deadline classes.</source>
        <translation>為各 CPU 挑選工作：EEVDF 或 CFS、即時與 deadline 類別。</translation>
    </message>
    <message>
        <source>Page cache</source>
        <translation>分頁快取</translation>
    </message>
    <message>
        <source>Keeps the content of files in memory and writes it back later.</source>
        <translation>將檔案內容保留在記憶體中，稍後寫回。</translation>
    </message>
    <message>
        <source>Cryptography</source>
        <translation>密碼學</translation>
    </message>
    <message>
        <source>Algorithms used by dm-crypt, IPsec, WireGuard and module signatures.</source>
        <translation>dm-crypt、IPsec、WireGuard 與模組簽章使用的演算法。</translation>
    </message>
    <message>
        <source>Packet filtering, address translation and connection tracking.</source>
        <translation>封包過濾、位址轉換與連線追蹤。</translation>
    </message>
    <message>
        <source>Device model</source>
        <translation>裝置模型</translation>
    </message>
    <message>
        <source>Buses, classes, drivers and loadable modules.</source>
        <translation>匯流排、類別、驅動程式與可載入模組。</translation>
    </message>
    <message>
        <source>Time</source>
        <translation>時間</translation>
    </message>
    <message>
        <source>Clock sources, high resolution timers and the tick.</source>
        <translation>時鐘來源、高解析度計時器與時鐘滴答。</translation>
    </message>
    <message>
        <source>Hardware interrupts, software interrupts and workqueues.</source>
        <translation>硬體中斷、軟體中斷與工作佇列。</translation>
    </message>
    <message>
        <source>Allocators</source>
        <translation>配置器</translation>
    </message>
    <message>
        <source>Buddy allocator of physical pages and SLUB allocator of objects.</source>
        <translation>實體分頁的夥伴配置器與物件的 SLUB 配置器。</translation>
    </message>
    <message>
        <source>Block layer</source>
        <translation>區塊層</translation>
    </message>
    <message>
        <source>Merges and dispatches disk requests to the hardware queues.</source>
        <translation>合併磁碟請求並派送至硬體佇列。</translation>
    </message>
    <message>
        <source>Packet scheduler</source>
        <translation>封包排程器</translation>
    </message>
    <message>
        <source>Queues packets before the adapter, and processes the received ones.</source>
        <translation>在網路卡之前將封包排入佇列，並處理接收的封包。</translation>
    </message>
    <message>
        <source>Frequencies, idle states, sleep and temperature limits.</source>
        <translation>時脈、閒置狀態、睡眠與溫度限制。</translation>
    </message>
    <message>
        <source>Universal Serial Bus stack and its class drivers.</source>
        <translation>USB 堆疊及其類別驅動程式。</translation>
    </message>
    <message>
        <source>Sound cards and codecs.</source>
        <translation>音效卡與編解碼器。</translation>
    </message>
    <message>
        <source>Order of the disk requests: none, mq-deadline, kyber or bfq.</source>
        <translation>磁碟請求的順序：none、mq-deadline、kyber 或 bfq。</translation>
    </message>
    <message>
        <source>Disk drivers</source>
        <translation>磁碟驅動程式</translation>
    </message>
    <message>
        <source>NVMe, SATA, SCSI, MMC and virtio drivers.</source>
        <translation>NVMe、SATA、SCSI、MMC 與 virtio 驅動程式。</translation>
    </message>
    <message>
        <source>Network drivers</source>
        <translation>網路驅動程式</translation>
    </message>
    <message>
        <source>Ethernet, Wi-Fi and virtual interfaces.</source>
        <translation>Ethernet、Wi-Fi 與虛擬介面。</translation>
    </message>
    <message>
        <source>Direct Rendering Manager: displays and graphics processors.</source>
        <translation>Direct Rendering Manager：顯示器與圖形處理器。</translation>
    </message>
    <message>
        <source>Buses and sensors</source>
        <translation>匯流排與感測器</translation>
    </message>
    <message>
        <source>PCI Express, USB controllers, IOMMU and temperature sensors.</source>
        <translation>PCI Express、USB 控制器、IOMMU 與溫度感測器。</translation>
    </message>
    <message>
        <source>Cores, threads, registers and caches.</source>
        <translation>核心、執行緒、暫存器與快取。</translation>
    </message>
    <message>
        <source>Physical memory, address translation and TLB.</source>
        <translation>實體記憶體、位址轉譯與 TLB。</translation>
    </message>
    <message>
        <source>Disks</source>
        <translation>磁碟</translation>
    </message>
    <message>
        <source>Physical storage devices.</source>
        <translation>實體儲存裝置。</translation>
    </message>
    <message>
        <source>Network adapters</source>
        <translation>網路卡</translation>
    </message>
    <message>
        <source>Physical network devices and their traffic.</source>
        <translation>實體網路裝置及其流量。</translation>
    </message>
    <message>
        <source>GPU and inputs</source>
        <translation>GPU 與輸入</translation>
    </message>
    <message>
        <source>Graphics processors and input devices.</source>
        <translation>圖形處理器與輸入裝置。</translation>
    </message>
    <message>
        <source>modprobe refused the operation.</source>
        <translation>modprobe 拒絕了此操作。</translation>
    </message>
    <message>
        <source>Invalid module name.</source>
        <translation>無效的模組名稱。</translation>
    </message>
    <message>
        <source>Invalid module parameter: %1</source>
        <translation>無效的模組參數：%1</translation>
    </message>
    <message>
        <source>Invalid parameter name: %1</source>
        <translation>無效的參數名稱：%1</translation>
    </message>
    <message>
        <source>The value of %1 must be a single line that is not empty.</source>
        <translation>%1 的值必須是非空白的單一行。</translation>
    </message>
    <message>
        <source>%1 expects a whole number, not &quot;%2&quot;.</source>
        <translation>%1 應為整數，而非 &quot;%2&quot;。</translation>
    </message>
    <message>
        <source>%1 must be between %2 and %3.</source>
        <translation>%1 必須介於 %2 與 %3 之間。</translation>
    </message>
    <message>
        <source>%1 only accepts 0 or 1.</source>
        <translation>%1 只接受 0 或 1。</translation>
    </message>
    <message>
        <source>%1 only accepts: %2.</source>
        <translation>%1 只接受：%2。</translation>
    </message>
    <message>
        <source>The process is not identified.</source>
        <translation>無法識別該行程。</translation>
    </message>
    <message>
        <source>The nice value must be between -20 and 19.</source>
        <translation>nice 值必須介於 -20 與 19 之間。</translation>
    </message>
    <message>
        <source>The real-time priority must be between 1 and 99.</source>
        <translation>即時優先權必須介於 1 與 99 之間。</translation>
    </message>
    <message>
        <source>SCHED_DEADLINE needs: 1024 ns ≤ runtime ≤ deadline ≤ period.</source>
        <translation>SCHED_DEADLINE 需要：1024 ns ≤ runtime ≤ deadline ≤ period。</translation>
    </message>
    <message>
        <source>SCHED_DEADLINE applies to a single thread.</source>
        <translation>SCHED_DEADLINE 僅適用於單一執行緒。</translation>
    </message>
    <message>
        <source>The kernel does not accept an affinity with SCHED_DEADLINE.</source>
        <translation>核心不接受在 SCHED_DEADLINE 下設定親和性。</translation>
    </message>
    <message>
        <source>This scheduling policy cannot be selected.</source>
        <translation>無法選擇此排程政策。</translation>
    </message>
    <message>
        <source>The process %1 does not exist anymore.</source>
        <translation>行程 %1 已不存在。</translation>
    </message>
    <message>
        <source>The processors of the task %1 could not be changed: %2</source>
        <translation>無法變更工作 %1 的處理器：%2</translation>
    </message>
    <message>
        <source>The policy of the task %1 could not be changed: %2</source>
        <translation>無法變更工作 %1 的政策：%2</translation>
    </message>
    <message>
        <source>%1 is not in the list of the settings that can be changed.</source>
        <translation>%1 不在可變更設定的清單中。</translation>
    </message>
    <message>
        <source>Unknown transaction: %1</source>
        <translation>未知的交易：%1</translation>
    </message>
    <message>
        <source>The transaction %1 is damaged.</source>
        <translation>交易 %1 已損毀。</translation>
    </message>
    <message>
        <source>The number of changes is not valid.</source>
        <translation>變更數量無效。</translation>
    </message>
    <message>
        <source>%1 is protected, because it can run programs as root or has no lasting value.</source>
        <translation>%1 受到保護，因為它能以 root 身分執行程式，或沒有可持續的值。</translation>
    </message>
    <message>
        <source>%1 cannot be kept after a reboot, because its name can change.</source>
        <translation>%1 無法在重新開機後保留，因為其名稱可能改變。</translation>
    </message>
    <message>
        <source>%1 appears twice.</source>
        <translation>%1 出現了兩次。</translation>
    </message>
    <message>
        <source>The kernel ignored the new value of %1.</source>
        <translation>核心忽略了 %1 的新值。</translation>
    </message>
    <message>
        <source>The previous values could not all be restored: %1</source>
        <translation>先前的值未能全部還原：%1</translation>
    </message>
    <message>
        <source>This transaction was already undone.</source>
        <translation>此交易已復原過。</translation>
    </message>
</context>
<context>
    <name>QObject</name>
    <message>
        <source>Critical</source>
        <translation>嚴重</translation>
    </message>
    <message>
        <source>Warning</source>
        <translation>警告</translation>
    </message>
    <message>
        <source>Information</source>
        <translation>資訊</translation>
    </message>
    <message>
        <source>Use of the computer</source>
        <translation>電腦用途</translation>
    </message>
    <message>
        <source>Apply the settings</source>
        <translation>套用設定</translation>
    </message>
    <message>
        <source>The changes are applied together, verified and recorded. They can be undone in the history.</source>
        <translation>變更會一併套用、驗證並記錄，可在歷史記錄中復原。</translation>
    </message>
    <message>
        <source>High</source>
        <translation>高</translation>
    </message>
    <message>
        <source>Medium</source>
        <translation>中</translation>
    </message>
    <message>
        <source>Low</source>
        <translation>低</translation>
    </message>
    <message>
        <source>yes</source>
        <translation>是</translation>
    </message>
    <message>
        <source>no: its name can change</source>
        <translation>否：名稱可能改變</translation>
    </message>
    <message>
        <source>no: ends with the process</source>
        <translation>否：隨行程結束</translation>
    </message>
    <message>
        <source>Setting</source>
        <translation>設定</translation>
    </message>
    <message>
        <source>Current</source>
        <translation>目前</translation>
    </message>
    <message>
        <source>New</source>
        <translation>新值</translation>
    </message>
    <message>
        <source>Risk</source>
        <translation>風險</translation>
    </message>
    <message>
        <source>Can be kept</source>
        <translation>可保留</translation>
    </message>
    <message>
        <source>Attention: one of these settings cannot be undone before the next reboot.</source>
        <translation>注意：其中一項設定在下次重新開機前無法復原。</translation>
    </message>
    <message>
        <source>Keep these settings after a reboot</source>
        <translation>重新開機後保留這些設定</translation>
    </message>
    <message>
        <source>Writes them to /etc/sysctl.d and /etc/tmpfiles.d. Try them for some time first.</source>
        <translation>寫入至 /etc/sysctl.d 與 /etc/tmpfiles.d。請先試用一段時間。</translation>
    </message>
    <message>
        <source>Apply</source>
        <translation>套用</translation>
    </message>
    <message>
        <source>The settings were applied.</source>
        <translation>設定已套用。</translation>
    </message>
    <message>
        <source>Scheduling of %1</source>
        <translation>%1 的排程</translation>
    </message>
    <message>
        <source>Every thread of the process</source>
        <translation>行程的所有執行緒</translation>
    </message>
    <message>
        <source>Policy</source>
        <translation>政策</translation>
    </message>
    <message>
        <source>Nice value</source>
        <translation>nice 值</translation>
    </message>
    <message>
        <source>Real-time priority</source>
        <translation>即時優先權</translation>
    </message>
    <message>
        <source>Runtime</source>
        <translation>執行時間</translation>
    </message>
    <message>
        <source>Deadline</source>
        <translation>截止期限</translation>
    </message>
    <message>
        <source>Period</source>
        <translation>週期</translation>
    </message>
    <message>
        <source>Allowed CPUs</source>
        <translation>允許的 CPU</translation>
    </message>
    <message>
        <source>Fair sharing between ordinary tasks.</source>
        <translation>一般工作之間公平分享。</translation>
    </message>
    <message>
        <source>For long computations: fewer preemptions, and slower reactions.</source>
        <translation>適合長時間運算：搶占較少，反應較慢。</translation>
    </message>
    <message>
        <source>Runs only when nothing else needs the processor.</source>
        <translation>僅在沒有其他工作需要處理器時執行。</translation>
    </message>
    <message>
        <source>Real time: runs until it sleeps. An endless loop freezes its processor.</source>
        <translation>即時：持續執行直到休眠。無窮迴圈會使其處理器凍結。</translation>
    </message>
    <message>
        <source>Real time: tasks of the same priority take turns.</source>
        <translation>即時：相同優先權的工作輪流執行。</translation>
    </message>
    <message>
        <source>Real time: the kernel guarantees the runtime in each period, and refuses an impossible load.</source>
        <translation>即時：核心保證每個週期的執行時間，並拒絕無法達成的負載。</translation>
    </message>
    <message>
        <source>The list of CPUs is not valid. Example: 0-3,8</source>
        <translation>CPU 清單無效。範例：0-3,8</translation>
    </message>
    <message>
        <source>The scheduling was changed until the process ends.</source>
        <translation>排程已變更，持續到行程結束。</translation>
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
        <translation>關於 Linux Kernel Explorer</translation>
    </message>
    <message>
        <source>Version %1</source>
        <translation>版本 %1</translation>
    </message>
    <message>
        <source>Observes, analyzes and tunes the Linux kernel.</source>
        <translation>觀察、分析與調校 Linux 核心。</translation>
    </message>
    <message>
        <source>Source code on GitHub</source>
        <translation>GitHub 上的原始碼</translation>
    </message>
    <message>
        <source>MIT license</source>
        <translation>MIT 授權</translation>
    </message>
    <message>
        <source>Tux, the Linux mascot, was drawn by Larry Ewing with The GIMP.</source>
        <translation>Linux 吉祥物 Tux 由 Larry Ewing 使用 The GIMP 繪製。</translation>
    </message>
</context>
<context>
    <name>lke::AuditPage</name>
    <message>
        <source>System audit</source>
        <translation>系統稽核</translation>
    </message>
    <message>
        <source>Looks at the processes, the memory, the disks and the network, then proposes settings adapted to this computer.</source>
        <translation>檢視行程、記憶體、磁碟與網路，再提出適合此電腦的設定。</translation>
    </message>
    <message>
        <source>Setting</source>
        <translation>設定</translation>
    </message>
    <message>
        <source>Current</source>
        <translation>目前</translation>
    </message>
    <message>
        <source>Proposed</source>
        <translation>建議值</translation>
    </message>
    <message>
        <source>Kept after a reboot</source>
        <translation>重新開機後保留</translation>
    </message>
    <message>
        <source>Apply the selection…</source>
        <translation>套用所選項目…</translation>
    </message>
    <message>
        <source>Audit again</source>
        <translation>重新稽核</translation>
    </message>
    <message>
        <source>Repeats the audit with the present activity</source>
        <translation>依目前的活動狀況重新稽核</translation>
    </message>
    <message>
        <source>Recommendation</source>
        <translation>建議</translation>
    </message>
    <message>
        <source>Measured</source>
        <translation>量測值</translation>
    </message>
    <message>
        <source>Recommendations</source>
        <translation>建議事項</translation>
    </message>
    <message>
        <source>Nothing is changed without your confirmation. You can choose to keep the settings after a reboot.</source>
        <translation>未經您確認不會變更任何項目。您可選擇重新開機後保留設定。</translation>
    </message>
    <message>
        <source>Audit in progress…</source>
        <translation>稽核進行中…</translation>
    </message>
    <message>
        <source>%1 recommendations, %2 of which can be applied here.</source>
        <translation>%1 項建議，其中 %2 項可在此套用。</translation>
    </message>
    <message>
        <source>possible</source>
        <translation>可行</translation>
    </message>
    <message>
        <source>impossible: its name can change</source>
        <translation>不可行：名稱可能改變</translation>
    </message>
    <message>
        <source>Process %1</source>
        <translation>行程 %1</translation>
    </message>
    <message>
        <source>until the process ends</source>
        <translation>直到行程結束</translation>
    </message>
</context>
<context>
    <name>lke::BottlenecksPage</name>
    <message>
        <source>Bottlenecks</source>
        <translation>瓶頸</translation>
    </message>
    <message>
        <source>What limits the computer now, for games, for real time and for servers.</source>
        <translation>目前限制電腦效能的因素（遊戲、即時與伺服器用途）。</translation>
    </message>
    <message>
        <source>Resource</source>
        <translation>資源</translation>
    </message>
    <message>
        <source>Utilization</source>
        <translation>使用率</translation>
    </message>
    <message>
        <source>Saturation</source>
        <translation>飽和度</translation>
    </message>
    <message>
        <source>Errors</source>
        <translation>錯誤</translation>
    </message>
    <message>
        <source>Check</source>
        <translation>檢查</translation>
    </message>
    <message>
        <source>State</source>
        <translation>狀態</translation>
    </message>
    <message>
        <source>Advice</source>
        <translation>建議</translation>
    </message>
    <message>
        <source>Measure</source>
        <translation>量測</translation>
    </message>
    <message>
        <source>USE method</source>
        <translation>USE 方法</translation>
    </message>
    <message>
        <source>Utilization, saturation and errors of every resource.</source>
        <translation>每項資源的使用率、飽和度與錯誤。</translation>
    </message>
    <message>
        <source>Live analysis</source>
        <translation>即時分析</translation>
    </message>
    <message>
        <source>Correct…</source>
        <translation>修正…</translation>
    </message>
    <message>
        <source>Readiness</source>
        <translation>就緒程度</translation>
    </message>
    <message>
        <source>Measures the wake-up latency, the context switches, the memory and the processors for about six seconds. Close the other programs for a reliable result.</source>
        <translation>以約六秒量測喚醒延遲、內容切換、記憶體與處理器。請關閉其他程式以獲得可靠結果。</translation>
    </message>
    <message>
        <source>Measurements</source>
        <translation>量測結果</translation>
    </message>
    <message>
        <source>Limiting factor: %1</source>
        <translation>限制因素：%1</translation>
    </message>
    <message>
        <source>No bottleneck at the moment</source>
        <translation>目前沒有瓶頸</translation>
    </message>
    <message>
        <source>Open this parameter</source>
        <translation>開啟此參數</translation>
    </message>
    <message>
        <source>%1 % of the checks are satisfied</source>
        <translation>符合 %1 % 的檢查項目</translation>
    </message>
    <message>
        <source>Wake-up latency, median</source>
        <translation>喚醒延遲（中位數）</translation>
    </message>
    <message>
        <source>Wake-up latency, 99 %</source>
        <translation>喚醒延遲（99 %）</translation>
    </message>
    <message>
        <source>A frame lasts 16.7 ms at 60 Hz, and 6.9 ms at 144 Hz.</source>
        <translation>一個影格在 60 Hz 時為 16.7 ms，144 Hz 時為 6.9 ms。</translation>
    </message>
    <message>
        <source>Wake-up latency, maximum</source>
        <translation>喚醒延遲（最大值）</translation>
    </message>
    <message>
        <source>Policy of the measurement</source>
        <translation>量測使用的政策</translation>
    </message>
    <message>
        <source>Context switch</source>
        <translation>內容切換</translation>
    </message>
    <message>
        <source>Memory copy, one thread</source>
        <translation>記憶體複製（單執行緒）</translation>
    </message>
    <message>
        <source>Speed with %1 threads</source>
        <translation>%1 個執行緒的速度</translation>
    </message>
    <message>
        <source>%1 times one thread</source>
        <translation>單執行緒的 %1 倍</translation>
    </message>
</context>
<context>
    <name>lke::Chart</name>
    <message>
        <source>Waiting for data</source>
        <translation>等待資料</translation>
    </message>
</context>
<context>
    <name>lke::DevicesPage</name>
    <message>
        <source>Devices</source>
        <translation>裝置</translation>
    </message>
    <message>
        <source>Nodes of /dev: the driver behind each one, and the udev rules that configure it.</source>
        <translation>/dev 的節點：各節點背後的驅動程式，以及設定它的 udev 規則。</translation>
    </message>
    <message>
        <source>Device</source>
        <translation>裝置</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>類型</translation>
    </message>
    <message>
        <source>Number</source>
        <translation>編號</translation>
    </message>
    <message>
        <source>Subsystem</source>
        <translation>子系統</translation>
    </message>
    <message>
        <source>Driver</source>
        <translation>驅動程式</translation>
    </message>
    <message>
        <source>Module</source>
        <translation>模組</translation>
    </message>
    <message>
        <source>Owner</source>
        <translation>擁有者</translation>
    </message>
    <message>
        <source>Mode</source>
        <translation>模式</translation>
    </message>
    <message>
        <source>Rule</source>
        <translation>規則</translation>
    </message>
    <message>
        <source>Applies</source>
        <translation>適用</translation>
    </message>
    <message>
        <source>Content</source>
        <translation>內容</translation>
    </message>
    <message>
        <source>Open the module</source>
        <translation>開啟模組</translation>
    </message>
    <message>
        <source>Refresh</source>
        <translation>重新整理</translation>
    </message>
    <message>
        <source>udev rules</source>
        <translation>udev 規則</translation>
    </message>
    <message>
        <source>udev properties</source>
        <translation>udev 屬性</translation>
    </message>
    <message>
        <source>block</source>
        <translation>區塊</translation>
    </message>
    <message>
        <source>character</source>
        <translation>字元</translation>
    </message>
    <message>
        <source>built in the kernel, or virtual device</source>
        <translation>內建於核心，或虛擬裝置</translation>
    </message>
    <message>
        <source>The major number selects the driver, and the minor number the device.</source>
        <translation>主編號選擇驅動程式，次編號選擇裝置。</translation>
    </message>
    <message>
        <source>Links</source>
        <translation>連結</translation>
    </message>
    <message>
        <source>yes</source>
        <translation>是</translation>
    </message>
    <message>
        <source>perhaps</source>
        <translation>可能</translation>
    </message>
    <message>
        <source>One condition runs a program or depends on the event: only udev can evaluate it.</source>
        <translation>某項條件會執行程式或取決於事件：只有 udev 能判定。</translation>
    </message>
</context>
<context>
    <name>lke::ExplorerPage</name>
    <message>
        <source>Explorer</source>
        <translation>瀏覽器</translation>
    </message>
    <message>
        <source>Walk through /proc and /sys: each file is explained, and its changes are highlighted.</source>
        <translation>走訪 /proc 與 /sys：每個檔案都有說明，變動處會醒目標示。</translation>
    </message>
    <message>
        <source>Result</source>
        <translation>結果</translation>
    </message>
    <message>
        <source>Follow the changes</source>
        <translation>追蹤變動</translation>
    </message>
    <message>
        <source>Change this parameter</source>
        <translation>變更此參數</translation>
    </message>
    <message>
        <source>Open this parameter</source>
        <translation>開啟此參數</translation>
    </message>
    <message>
        <source>Surprise me</source>
        <translation>給我驚喜</translation>
    </message>
    <message>
        <source>Shows a file that you may not know</source>
        <translation>顯示一個您可能不知道的檔案</translation>
    </message>
    <message>
        <source>Path</source>
        <translation>路徑</translation>
    </message>
    <message>
        <source>Find a name below the selected directory</source>
        <translation>在所選目錄下尋找名稱</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>搜尋</translation>
    </message>
    <message>
        <source>Directories</source>
        <translation>目錄</translation>
    </message>
    <message>
        <source>Processes and state of the kernel</source>
        <translation>行程與核心狀態</translation>
    </message>
    <message>
        <source>Devices, drivers and modules</source>
        <translation>裝置、驅動程式與模組</translation>
    </message>
    <message>
        <source>What is it?</source>
        <translation>這是什麼？</translation>
    </message>
    <message>
        <source>%1 does not exist on this computer.</source>
        <translation>此電腦上不存在 %1。</translation>
    </message>
    <message>
        <source>No explanation is available for this file.</source>
        <translation>此檔案沒有可用的說明。</translation>
    </message>
    <message>
        <source>Directory, %1 entries</source>
        <translation>目錄，%1 個項目</translation>
    </message>
    <message>
        <source>%1 read, mode %2%3</source>
        <translation>讀取 %1，模式 %2%3</translation>
    </message>
    <message>
        <source>, shortened</source>
        <translation>，已截短</translation>
    </message>
    <message>
        <source>Search in %1…</source>
        <translation>在 %1 中搜尋…</translation>
    </message>
    <message>
        <source>%1 results</source>
        <translation>%1 筆結果</translation>
    </message>
</context>
<context>
    <name>lke::HardwarePage</name>
    <message>
        <source>Hardware</source>
        <translation>硬體</translation>
    </message>
    <message>
        <source>Every component that the kernel knows, with its driver and its module.</source>
        <translation>核心認得的所有元件，及其驅動程式與模組。</translation>
    </message>
    <message>
        <source>Open the module</source>
        <translation>開啟模組</translation>
    </message>
    <message>
        <source>Explore in /sys</source>
        <translation>在 /sys 中檢視</translation>
    </message>
    <message>
        <source>By component</source>
        <translation>依元件</translation>
    </message>
    <message>
        <source>By kernel module</source>
        <translation>依核心模組</translation>
    </message>
    <message>
        <source>Grouping</source>
        <translation>分組方式</translation>
    </message>
    <message>
        <source>Export</source>
        <translation>匯出</translation>
    </message>
    <message>
        <source>Saves the complete inventory as Markdown</source>
        <translation>將完整清單儲存為 Markdown</translation>
    </message>
    <message>
        <source>Read the firmware tables</source>
        <translation>讀取韌體表格</translation>
    </message>
    <message>
        <source>The memory slots and serial numbers need administrator rights</source>
        <translation>記憶體插槽與序號需要管理員權限</translation>
    </message>
    <message>
        <source>Search in the names and properties</source>
        <translation>搜尋名稱與屬性</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>搜尋</translation>
    </message>
    <message>
        <source>Component</source>
        <translation>元件</translation>
    </message>
    <message>
        <source>Driver</source>
        <translation>驅動程式</translation>
    </message>
    <message>
        <source>Address</source>
        <translation>位址</translation>
    </message>
    <message>
        <source>The file could not be written.</source>
        <translation>無法寫入檔案。</translation>
    </message>
    <message>
        <source>Without driver</source>
        <translation>無驅動程式</translation>
    </message>
    <message>
        <source>%1 (built in the kernel)</source>
        <translation>%1（內建於核心）</translation>
    </message>
    <message>
        <source>Module</source>
        <translation>模組</translation>
    </message>
</context>
<context>
    <name>lke::KernelMap</name>
    <message>
        <source>Map of the kernel</source>
        <translation>核心地圖</translation>
    </message>
</context>
<context>
    <name>lke::LogPage</name>
    <message>
        <source>Kernel log</source>
        <translation>核心日誌</translation>
    </message>
    <message>
        <source>Messages in real time, as dmesg -w, and messages of the boot.</source>
        <translation>如 dmesg -w 的即時訊息，以及開機訊息。</translation>
    </message>
    <message>
        <source>Pause</source>
        <translation>暫停</translation>
    </message>
    <message>
        <source>Stops the scrolling</source>
        <translation>停止捲動</translation>
    </message>
    <message>
        <source>Time (s)</source>
        <translation>時間 (s)</translation>
    </message>
    <message>
        <source>Level</source>
        <translation>層級</translation>
    </message>
    <message>
        <source>Source</source>
        <translation>來源</translation>
    </message>
    <message>
        <source>Recognized</source>
        <translation>辨識結果</translation>
    </message>
    <message>
        <source>Message</source>
        <translation>訊息</translation>
    </message>
    <message>
        <source>Live</source>
        <translation>即時</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>搜尋</translation>
    </message>
    <message>
        <source>word, &quot;exact words&quot;, -excluded, /regular expression/, level&lt;=warn, source:usb, is:oom, after:12.5, before:60</source>
        <translation>word, &quot;exact words&quot;, -excluded, /regular expression/, level&lt;=warn, source:usb, is:oom, after:12.5, before:60</translation>
    </message>
    <message>
        <source>Errors</source>
        <translation>錯誤</translation>
    </message>
    <message>
        <source>Warnings</source>
        <translation>警告</translation>
    </message>
    <message>
        <source>Out of memory</source>
        <translation>記憶體不足</translation>
    </message>
    <message>
        <source>Firmware</source>
        <translation>韌體</translation>
    </message>
    <message>
        <source>Denied</source>
        <translation>遭拒</translation>
    </message>
    <message>
        <source>Everything</source>
        <translation>全部</translation>
    </message>
    <message>
        <source>The kernel log is reserved to the administrator on this computer. Add your account to the group adm or systemd-journal, or run this program as an administrator.</source>
        <translation>此電腦的核心日誌僅供管理員讀取。請將您的帳號加入 adm 或 systemd-journal 群組，或以管理員身分執行本程式。</translation>
    </message>
</context>
<context>
    <name>lke::MainWindow</name>
    <message>
        <source>Overview</source>
        <translation>總覽</translation>
    </message>
    <message>
        <source>System audit</source>
        <translation>系統稽核</translation>
    </message>
    <message>
        <source>Bottlenecks</source>
        <translation>瓶頸</translation>
    </message>
    <message>
        <source>Performance</source>
        <translation>效能</translation>
    </message>
    <message>
        <source>Processes</source>
        <translation>行程</translation>
    </message>
    <message>
        <source>Scheduler</source>
        <translation>排程器</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>記憶體</translation>
    </message>
    <message>
        <source>Tuning</source>
        <translation>調校</translation>
    </message>
    <message>
        <source>Hardware</source>
        <translation>硬體</translation>
    </message>
    <message>
        <source>Devices</source>
        <translation>裝置</translation>
    </message>
    <message>
        <source>Modules</source>
        <translation>模組</translation>
    </message>
    <message>
        <source>Explorer</source>
        <translation>瀏覽器</translation>
    </message>
    <message>
        <source>Kernel log</source>
        <translation>核心日誌</translation>
    </message>
    <message>
        <source>Tracing</source>
        <translation>追蹤</translation>
    </message>
    <message>
        <source>Security</source>
        <translation>安全性</translation>
    </message>
    <message>
        <source>Settings</source>
        <translation>設定</translation>
    </message>
    <message>
        <source>Navigation</source>
        <translation>導覽</translation>
    </message>
    <message>
        <source>About</source>
        <translation>關於</translation>
    </message>
    <message>
        <source>Version, license and source code</source>
        <translation>版本、授權與原始碼</translation>
    </message>
</context>
<context>
    <name>lke::MemoryPage</name>
    <message>
        <source>Memory</source>
        <translation>記憶體</translation>
    </message>
    <message>
        <source>Physical memory, virtual memory, MMU and allocators of the kernel.</source>
        <translation>核心的實體記憶體、虛擬記憶體、MMU 與配置器。</translation>
    </message>
    <message>
        <source>Node</source>
        <translation>節點</translation>
    </message>
    <message>
        <source>Zone</source>
        <translation>區域</translation>
    </message>
    <message>
        <source>Free</source>
        <translation>空閒</translation>
    </message>
    <message>
        <source>Largest block</source>
        <translation>最大區塊</translation>
    </message>
    <message>
        <source>Fragmentation for 2 MiB</source>
        <translation>2 MiB 破碎化</translation>
    </message>
    <message>
        <source>Free blocks by size (4 KiB, 8 KiB, …)</source>
        <translation>各大小的空閒區塊 (4 KiB、8 KiB、…)</translation>
    </message>
    <message>
        <source>PID</source>
        <translation>PID</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>名稱</translation>
    </message>
    <message>
        <source>User</source>
        <translation>使用者</translation>
    </message>
    <message>
        <source>Swap</source>
        <translation>置換</translation>
    </message>
    <message>
        <source>Cache</source>
        <translation>快取</translation>
    </message>
    <message>
        <source>Active objects</source>
        <translation>使用中物件</translation>
    </message>
    <message>
        <source>Objects</source>
        <translation>物件</translation>
    </message>
    <message>
        <source>Object size</source>
        <translation>物件大小</translation>
    </message>
    <message>
        <source>Read as administrator</source>
        <translation>以管理員身分讀取</translation>
    </message>
    <message>
        <source>Use of the physical memory</source>
        <translation>實體記憶體使用情形</translation>
    </message>
    <message>
        <source>Activity</source>
        <translation>活動</translation>
    </message>
    <message>
        <source>Virtual memory and swap</source>
        <translation>虛擬記憶體與置換空間</translation>
    </message>
    <message>
        <source>MMU and pages</source>
        <translation>MMU 與分頁</translation>
    </message>
    <message>
        <source>Buddy allocator</source>
        <translation>夥伴配置器</translation>
    </message>
    <message>
        <source>The kernel needs contiguous blocks. A high fragmentation prevents huge pages.</source>
        <translation>核心需要連續的區塊。破碎化嚴重會妨礙大型分頁。</translation>
    </message>
    <message>
        <source>Synthesis</source>
        <translation>綜合摘要</translation>
    </message>
    <message>
        <source>Refresh</source>
        <translation>重新整理</translation>
    </message>
    <message>
        <source>Processes</source>
        <translation>行程</translation>
    </message>
    <message>
        <source>Caches of the objects of the kernel: inodes, directory entries, sockets… Only the administrator can read them.</source>
        <translation>核心物件的快取：inode、目錄項目、socket 等。僅管理員能讀取。</translation>
    </message>
    <message>
        <source>Kernel objects</source>
        <translation>核心物件</translation>
    </message>
    <message>
        <source>Programs</source>
        <translation>程式</translation>
    </message>
    <message>
        <source>Files in cache</source>
        <translation>快取中的檔案</translation>
    </message>
    <message>
        <source>Shared memory</source>
        <translation>共享記憶體</translation>
    </message>
    <message>
        <source>Buffers</source>
        <translation>緩衝區</translation>
    </message>
    <message>
        <source>Page tables</source>
        <translation>分頁表</translation>
    </message>
    <message>
        <source>Kernel stacks</source>
        <translation>核心堆疊</translation>
    </message>
    <message>
        <source>Available</source>
        <translation>可用</translation>
    </message>
    <message>
        <source>Total</source>
        <translation>總計</translation>
    </message>
    <message>
        <source>Page faults</source>
        <translation>分頁錯誤</translation>
    </message>
    <message>
        <source>Normal: the memory is given at the first access.</source>
        <translation>正常：記憶體在首次存取時才配給。</translation>
    </message>
    <message>
        <source>Major faults</source>
        <translation>主要分頁錯誤</translation>
    </message>
    <message>
        <source>The page had to be read from a disk.</source>
        <translation>分頁必須從磁碟讀取。</translation>
    </message>
    <message>
        <source>Read from the swap</source>
        <translation>從置換空間讀取</translation>
    </message>
    <message>
        <source>Written to the swap</source>
        <translation>寫入置換空間</translation>
    </message>
    <message>
        <source>Waiting to be written</source>
        <translation>等待寫入</translation>
    </message>
    <message>
        <source>Pressure, 10 s</source>
        <translation>壓力（10 s）</translation>
    </message>
    <message>
        <source>not available</source>
        <translation>無法取得</translation>
    </message>
    <message>
        <source>Processes killed (OOM)</source>
        <translation>遭終止的行程 (OOM)</translation>
    </message>
    <message>
        <source>Since the boot.</source>
        <translation>開機以來。</translation>
    </message>
    <message>
        <source>Swap used</source>
        <translation>已用置換空間</translation>
    </message>
    <message>
        <source>Also in memory</source>
        <translation>同時在記憶體中</translation>
    </message>
    <message>
        <source>Promised memory</source>
        <translation>已承諾記憶體</translation>
    </message>
    <message>
        <source>Memory that the programs asked for, and the limit when vm.overcommit_memory is 2.</source>
        <translation>程式要求的記憶體，以及 vm.overcommit_memory 為 2 時的上限。</translation>
    </message>
    <message>
        <source>vmalloc</source>
        <translation>vmalloc</translation>
    </message>
    <message>
        <source>Active / inactive programs</source>
        <translation>作用中 / 非作用中程式</translation>
    </message>
    <message>
        <source>Active / inactive files</source>
        <translation>作用中 / 非作用中檔案</translation>
    </message>
    <message>
        <source>Locked</source>
        <translation>已鎖定</translation>
    </message>
    <message>
        <source>Address sizes</source>
        <translation>位址大小</translation>
    </message>
    <message>
        <source>The virtual size gives the number of levels: 48 bits use 4 levels, and 57 bits use 5.</source>
        <translation>虛擬位址大小決定階層數：48 位元使用 4 層，57 位元使用 5 層。</translation>
    </message>
    <message>
        <source>TLB</source>
        <translation>TLB</translation>
    </message>
    <message>
        <source>Mapped with 4 KiB</source>
        <translation>以 4 KiB 對映</translation>
    </message>
    <message>
        <source>Linear mapping of the physical memory by the kernel. Larger pages need fewer TLB entries.</source>
        <translation>核心對實體記憶體的線性對映。分頁越大，所需的 TLB 項目越少。</translation>
    </message>
    <message>
        <source>Mapped with 2 MiB</source>
        <translation>以 2 MiB 對映</translation>
    </message>
    <message>
        <source>Mapped with 1 GiB</source>
        <translation>以 1 GiB 對映</translation>
    </message>
    <message>
        <source>Transparent huge pages</source>
        <translation>透明大型分頁</translation>
    </message>
    <message>
        <source>Reserved huge pages</source>
        <translation>預留大型分頁</translation>
    </message>
    <message>
        <source>%1, of which %2 free</source>
        <translation>%1，其中 %2 空閒</translation>
    </message>
    <message>
        <source>Reading…</source>
        <translation>讀取中…</translation>
    </message>
    <message>
        <source>Real use of these processes (sum of the PSS): %1. %2 processes of other users are not readable.</source>
        <translation>這些行程的實際用量（PSS 總和）：%1。其他使用者的 %2 個行程無法讀取。</translation>
    </message>
</context>
<context>
    <name>lke::ModuleGraph</name>
    <message>
        <source>Dependency graph</source>
        <translation>相依關係圖</translation>
    </message>
</context>
<context>
    <name>lke::ModulesPage</name>
    <message>
        <source>Modules</source>
        <translation>模組</translation>
    </message>
    <message>
        <source>Loaded modules, with their parameters and their dependencies.</source>
        <translation>已載入的模組及其參數與相依關係。</translation>
    </message>
    <message>
        <source>Module</source>
        <translation>模組</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>大小</translation>
    </message>
    <message>
        <source>Uses</source>
        <translation>使用數</translation>
    </message>
    <message>
        <source>Needs</source>
        <translation>依賴</translation>
    </message>
    <message>
        <source>Used by</source>
        <translation>使用方</translation>
    </message>
    <message>
        <source>State</source>
        <translation>狀態</translation>
    </message>
    <message>
        <source>Parameter</source>
        <translation>參數</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>值</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>類型</translation>
    </message>
    <message>
        <source>Can be changed</source>
        <translation>可變更</translation>
    </message>
    <message>
        <source>Description</source>
        <translation>說明</translation>
    </message>
    <message>
        <source>Every module</source>
        <translation>所有模組</translation>
    </message>
    <message>
        <source>Refresh</source>
        <translation>重新整理</translation>
    </message>
    <message>
        <source>Load a module…</source>
        <translation>載入模組…</translation>
    </message>
    <message>
        <source>Unload…</source>
        <translation>卸載…</translation>
    </message>
    <message>
        <source>An arrow goes from a module to the one it needs. Drag to move, use the wheel to zoom, and double-click to select.</source>
        <translation>箭頭由模組指向其所需的模組。拖曳可移動，滾輪可縮放，按兩下可選取。</translation>
    </message>
    <message>
        <source>Dependency graph</source>
        <translation>相依關係圖</translation>
    </message>
    <message>
        <source>Parameters</source>
        <translation>參數</translation>
    </message>
    <message>
        <source>Information</source>
        <translation>資訊</translation>
    </message>
    <message>
        <source>O: outside of the kernel tree, P: proprietary, E: not signed</source>
        <translation>O：核心原始碼樹外，P：專有，E：未簽署</translation>
    </message>
    <message>
        <source>while loaded</source>
        <translation>載入後</translation>
    </message>
    <message>
        <source>at the load</source>
        <translation>載入時</translation>
    </message>
    <message>
        <source>File</source>
        <translation>檔案</translation>
    </message>
    <message>
        <source>Version</source>
        <translation>版本</translation>
    </message>
    <message>
        <source>License</source>
        <translation>授權條款</translation>
    </message>
    <message>
        <source>Author</source>
        <translation>作者</translation>
    </message>
    <message>
        <source>Signed by</source>
        <translation>簽署者</translation>
    </message>
    <message>
        <source>Firmware</source>
        <translation>韌體</translation>
    </message>
    <message>
        <source>Load options</source>
        <translation>載入選項</translation>
    </message>
    <message>
        <source>Devices</source>
        <translation>裝置</translation>
    </message>
    <message>
        <source>Load a module</source>
        <translation>載入模組</translation>
    </message>
    <message>
        <source>Name of the module, then its parameters if necessary:</source>
        <translation>模組名稱，必要時加上參數：</translation>
    </message>
    <message>
        <source>%1 is in use, so the kernel would refuse.</source>
        <translation>%1 正在使用中，因此核心會拒絕。</translation>
    </message>
    <message>
        <source>Unload a module</source>
        <translation>卸載模組</translation>
    </message>
    <message>
        <source>The devices driven by %1 will stop working until the module is loaded again.</source>
        <translation>由 %1 驅動的裝置將停止運作，直到重新載入該模組。</translation>
    </message>
</context>
<context>
    <name>lke::OverviewPage</name>
    <message>
        <source>Overview</source>
        <translation>總覽</translation>
    </message>
    <message>
        <source>Map of the running kernel. Select a brick to inspect it, and double-click to open its page.</source>
        <translation>執行中核心的地圖。選取區塊以檢視，按兩下可開啟其頁面。</translation>
    </message>
    <message>
        <source>Processor</source>
        <translation>處理器</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>記憶體</translation>
    </message>
    <message>
        <source>Busiest disk</source>
        <translation>最忙碌的磁碟</translation>
    </message>
    <message>
        <source>Graphics</source>
        <translation>繪圖</translation>
    </message>
    <message>
        <source>Context switches</source>
        <translation>內容切換</translation>
    </message>
    <message>
        <source>Limiting factor</source>
        <translation>限制因素</translation>
    </message>
    <message>
        <source>Kernel sources: %1</source>
        <translation>核心原始碼：%1</translation>
    </message>
    <message>
        <source>Details</source>
        <translation>詳細資料</translation>
    </message>
    <message>
        <source>Parameters</source>
        <translation>參數</translation>
    </message>
    <message>
        <source>load %1</source>
        <translation>負載 %1</translation>
    </message>
    <message>
        <source>of %1</source>
        <translation>／%1</translation>
    </message>
    <message>
        <source>not detected</source>
        <translation>未偵測到</translation>
    </message>
    <message>
        <source>%1 running</source>
        <translation>%1 個執行中</translation>
    </message>
    <message>
        <source>no bottleneck</source>
        <translation>沒有瓶頸</translation>
    </message>
    <message>
        <source>%1 bottleneck(s)</source>
        <translation>%1 個瓶頸</translation>
    </message>
</context>
<context>
    <name>lke::PerformancePage</name>
    <message>
        <source>Performance</source>
        <translation>效能</translation>
    </message>
    <message>
        <source>Live activity of the processors, the memory, the disks, the network and the graphics.</source>
        <translation>處理器、記憶體、磁碟、網路與繪圖的即時活動。</translation>
    </message>
    <message>
        <source>Processor</source>
        <translation>處理器</translation>
    </message>
    <message>
        <source>User</source>
        <translation>使用者</translation>
    </message>
    <message>
        <source>System</source>
        <translation>系統</translation>
    </message>
    <message>
        <source>I/O wait</source>
        <translation>I/O 等待</translation>
    </message>
    <message>
        <source>Pressure: time lost waiting</source>
        <translation>壓力：等待所損失的時間</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>記憶體</translation>
    </message>
    <message>
        <source>Disk</source>
        <translation>磁碟</translation>
    </message>
    <message>
        <source>Used</source>
        <translation>已使用</translation>
    </message>
    <message>
        <source>Swap</source>
        <translation>置換</translation>
    </message>
    <message>
        <source>Scheduler and interrupts</source>
        <translation>排程器與中斷</translation>
    </message>
    <message>
        <source>Context switches</source>
        <translation>內容切換</translation>
    </message>
    <message>
        <source>Interrupts</source>
        <translation>中斷</translation>
    </message>
    <message>
        <source>Disk throughput</source>
        <translation>磁碟傳輸量</translation>
    </message>
    <message>
        <source>Read</source>
        <translation>讀取</translation>
    </message>
    <message>
        <source>Write</source>
        <translation>寫入</translation>
    </message>
    <message>
        <source>Disk latency</source>
        <translation>磁碟延遲</translation>
    </message>
    <message>
        <source>Slowest disk</source>
        <translation>最慢的磁碟</translation>
    </message>
    <message>
        <source>Network throughput</source>
        <translation>網路傳輸量</translation>
    </message>
    <message>
        <source>Received</source>
        <translation>接收</translation>
    </message>
    <message>
        <source>Sent</source>
        <translation>傳送</translation>
    </message>
    <message>
        <source>Graphics</source>
        <translation>繪圖</translation>
    </message>
    <message>
        <source>Load of each processor</source>
        <translation>各處理器負載</translation>
    </message>
    <message>
        <source>Temperatures</source>
        <translation>溫度</translation>
    </message>
    <message>
        <source>Live</source>
        <translation>即時</translation>
    </message>
    <message>
        <source>Last hour</source>
        <translation>過去 1 小時</translation>
    </message>
    <message>
        <source>Last 6 hours</source>
        <translation>過去 6 小時</translation>
    </message>
    <message>
        <source>Last day</source>
        <translation>過去一天</translation>
    </message>
    <message>
        <source>Last week</source>
        <translation>過去一週</translation>
    </message>
    <message>
        <source>Period</source>
        <translation>週期</translation>
    </message>
    <message>
        <source>Load</source>
        <translation>負載</translation>
    </message>
    <message>
        <source>Throughput</source>
        <translation>傳輸量</translation>
    </message>
    <message>
        <source>Network</source>
        <translation>網路</translation>
    </message>
    <message>
        <source>History</source>
        <translation>歷史記錄</translation>
    </message>
</context>
<context>
    <name>lke::ProcessesPage</name>
    <message>
        <source>Processes</source>
        <translation>行程</translation>
    </message>
    <message>
        <source>Activity, scheduling and memory of every process.</source>
        <translation>所有行程的活動、排程與記憶體。</translation>
    </message>
    <message>
        <source>PID</source>
        <translation>PID</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>名稱</translation>
    </message>
    <message>
        <source>User</source>
        <translation>使用者</translation>
    </message>
    <message>
        <source>CPU %</source>
        <translation>CPU %</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>記憶體</translation>
    </message>
    <message>
        <source>Swap</source>
        <translation>置換</translation>
    </message>
    <message>
        <source>Threads</source>
        <translation>執行緒</translation>
    </message>
    <message>
        <source>State</source>
        <translation>狀態</translation>
    </message>
    <message>
        <source>Policy</source>
        <translation>政策</translation>
    </message>
    <message>
        <source>Priority</source>
        <translation>優先權</translation>
    </message>
    <message>
        <source>Switches/s</source>
        <translation>切換/s</translation>
    </message>
    <message>
        <source>Wait ms/s</source>
        <translation>等待 ms/s</translation>
    </message>
    <message>
        <source>Command</source>
        <translation>命令</translation>
    </message>
    <message>
        <source>Address</source>
        <translation>位址</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>大小</translation>
    </message>
    <message>
        <source>Shared clean</source>
        <translation>共享乾淨</translation>
    </message>
    <message>
        <source>Shared dirty</source>
        <translation>共享髒</translation>
    </message>
    <message>
        <source>Private clean</source>
        <translation>私有乾淨</translation>
    </message>
    <message>
        <source>Private dirty</source>
        <translation>私有髒</translation>
    </message>
    <message>
        <source>Anonymous</source>
        <translation>匿名</translation>
    </message>
    <message>
        <source>Huge pages</source>
        <translation>大型分頁</translation>
    </message>
    <message>
        <source>Locked</source>
        <translation>已鎖定</translation>
    </message>
    <message>
        <source>Rights</source>
        <translation>權限</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>類型</translation>
    </message>
    <message>
        <source>Mapping</source>
        <translation>對映</translation>
    </message>
    <message>
        <source>Voluntary switches</source>
        <translation>自願切換</translation>
    </message>
    <message>
        <source>Forced switches</source>
        <translation>強制切換</translation>
    </message>
    <message>
        <source>Allowed CPUs</source>
        <translation>允許的 CPU</translation>
    </message>
    <message>
        <source>Kernel threads</source>
        <translation>核心執行緒</translation>
    </message>
    <message>
        <source>Read as administrator</source>
        <translation>以管理員身分讀取</translation>
    </message>
    <message>
        <source>Scheduling…</source>
        <translation>排程…</translation>
    </message>
    <message>
        <source>Memory summary</source>
        <translation>記憶體摘要</translation>
    </message>
    <message>
        <source>Memory areas</source>
        <translation>記憶體區域</translation>
    </message>
    <message>
        <source>Scheduling</source>
        <translation>排程</translation>
    </message>
    <message>
        <source>The MMU walks one table for each level, then adds the offset. Select a memory area, or type an address.</source>
        <translation>MMU 逐層查一個表格，最後加上偏移量。請選取記憶體區域，或輸入位址。</translation>
    </message>
    <message>
        <source>Virtual address</source>
        <translation>虛擬位址</translation>
    </message>
    <message>
        <source>Address translation</source>
        <translation>位址轉譯</translation>
    </message>
    <message>
        <source>Nice value</source>
        <translation>nice 值</translation>
    </message>
    <message>
        <source>From -20, the most favorable, to 19.</source>
        <translation>從最有利的 -20 到 19。</translation>
    </message>
    <message>
        <source>Real-time priority</source>
        <translation>即時優先權</translation>
    </message>
    <message>
        <source>none</source>
        <translation>無</translation>
    </message>
    <message>
        <source>Last CPU</source>
        <translation>最後使用的 CPU</translation>
    </message>
    <message>
        <source>The process waited for something.</source>
        <translation>行程在等待某事。</translation>
    </message>
    <message>
        <source>The scheduler took the processor away.</source>
        <translation>排程器收回了處理器。</translation>
    </message>
    <message>
        <source>Total time spent waiting</source>
        <translation>總等待時間</translation>
    </message>
    <message>
        <source>Page faults</source>
        <translation>分頁錯誤</translation>
    </message>
    <message>
        <source>%1 minor, %2 major</source>
        <translation>次要 %1，主要 %2</translation>
    </message>
    <message>
        <source>A kernel thread has no memory of its own.</source>
        <translation>核心執行緒沒有自己的記憶體。</translation>
    </message>
    <message>
        <source>VSS: virtual size</source>
        <translation>VSS：虛擬大小</translation>
    </message>
    <message>
        <source>Reserved addresses. Most of them may have no memory.</source>
        <translation>保留的位址。其中大部分可能沒有實際記憶體。</translation>
    </message>
    <message>
        <source>RSS: resident size</source>
        <translation>RSS：常駐大小</translation>
    </message>
    <message>
        <source>Physical memory, with the shared pages counted in full.</source>
        <translation>實體記憶體，共享分頁全額計入。</translation>
    </message>
    <message>
        <source>PSS: proportional size</source>
        <translation>PSS：比例大小</translation>
    </message>
    <message>
        <source>Shared pages are divided by the number of processes. The sum over the processes is the real use.</source>
        <translation>共享分頁除以行程數。所有行程的總和即實際用量。</translation>
    </message>
    <message>
        <source>USS: unique size</source>
        <translation>USS：獨占大小</translation>
    </message>
    <message>
        <source>Memory that would be freed if the process ended.</source>
        <translation>行程結束時會釋放的記憶體。</translation>
    </message>
    <message>
        <source>Shared clean / dirty</source>
        <translation>共享乾淨 / 髒</translation>
    </message>
    <message>
        <source>Private clean / dirty</source>
        <translation>私有乾淨 / 髒</translation>
    </message>
    <message>
        <source>Not backed by a file.</source>
        <translation>沒有對應的檔案。</translation>
    </message>
    <message>
        <source>mlock(2): never sent to the swap.</source>
        <translation>mlock(2)：永不送往置換空間。</translation>
    </message>
    <message>
        <source>Peak resident size</source>
        <translation>常駐大小峰值</translation>
    </message>
    <message>
        <source>Heap and data</source>
        <translation>堆積與資料</translation>
    </message>
    <message>
        <source>Stack</source>
        <translation>堆疊</translation>
    </message>
    <message>
        <source>Program code</source>
        <translation>程式碼</translation>
    </message>
    <message>
        <source>Libraries</source>
        <translation>函式庫</translation>
    </message>
    <message>
        <source>Page tables</source>
        <translation>分頁表</translation>
    </message>
    <message>
        <source>Memory used by the MMU for this process.</source>
        <translation>MMU 為此行程使用的記憶體。</translation>
    </message>
    <message>
        <source>entry %1 (bits %2 to %3)</source>
        <translation>項目 %1（位元 %2 至 %3）</translation>
    </message>
    <message>
        <source>Offset in the page</source>
        <translation>分頁內偏移量</translation>
    </message>
    <message>
        <source>State of the page</source>
        <translation>分頁狀態</translation>
    </message>
    <message>
        <source>in memory</source>
        <translation>在記憶體中</translation>
    </message>
    <message>
        <source>in the swap</source>
        <translation>在置換空間中</translation>
    </message>
    <message>
        <source>not allocated</source>
        <translation>未配置</translation>
    </message>
    <message>
        <source>Physical frame</source>
        <translation>實體頁框</translation>
    </message>
    <message>
        <source>hidden without administrator rights</source>
        <translation>無管理員權限，已隱藏</translation>
    </message>
</context>
<context>
    <name>lke::SchedulerPage</name>
    <message>
        <source>Scheduler</source>
        <translation>排程器</translation>
    </message>
    <message>
        <source>Run queues, policies and interrupts, with advice and comparisons to choose the best configuration.</source>
        <translation>執行佇列、政策與中斷，並提供建議與比較以選出最佳組態。</translation>
    </message>
    <message>
        <source>State</source>
        <translation>狀態</translation>
    </message>
    <message>
        <source>Advice</source>
        <translation>建議</translation>
    </message>
    <message>
        <source>Compare process schedulers</source>
        <translation>比較行程排程器</translation>
    </message>
    <message>
        <source>Compare I/O schedulers</source>
        <translation>比較 I/O 排程器</translation>
    </message>
    <message>
        <source>Tasks</source>
        <translation>工作</translation>
    </message>
    <message>
        <source>Configuration</source>
        <translation>組態</translation>
    </message>
    <message>
        <source>Change the parameters</source>
        <translation>變更參數</translation>
    </message>
    <message>
        <source>Busy</source>
        <translation>忙碌</translation>
    </message>
    <message>
        <source>Wait ms/s</source>
        <translation>等待 ms/s</translation>
    </message>
    <message>
        <source>Slices/s</source>
        <translation>片段/s</translation>
    </message>
    <message>
        <source>Mean slice</source>
        <translation>平均片段</translation>
    </message>
    <message>
        <source>Interrupt</source>
        <translation>中斷</translation>
    </message>
    <message>
        <source>Total</source>
        <translation>總計</translation>
    </message>
    <message>
        <source>Main CPU</source>
        <translation>主要 CPU</translation>
    </message>
    <message>
        <source>Description</source>
        <translation>說明</translation>
    </message>
    <message>
        <source>Choose the use of the computer, and the program that must be fast: a game, an audio engine or a control loop.</source>
        <translation>選擇電腦的用途，以及必須快速執行的程式：遊戲、音訊引擎或控制迴路。</translation>
    </message>
    <message>
        <source>Program</source>
        <translation>程式</translation>
    </message>
    <message>
        <source>Correct…</source>
        <translation>修正…</translation>
    </message>
    <message>
        <source>Importance</source>
        <translation>重要性</translation>
    </message>
    <message>
        <source>Measured</source>
        <translation>量測值</translation>
    </message>
    <message>
        <source>Tries each I/O scheduler of the disk with direct reads and writes on a temporary file of 256 MiB, then restores the present one.</source>
        <translation>以 256 MiB 暫存檔的直接讀寫逐一試驗磁碟的各個 I/O 排程器，再還原目前的排程器。</translation>
    </message>
    <message>
        <source>Loads every processor, and measures how late a task wakes up with each policy, preemption model, time slice and governor. The present settings are restored after each trial.</source>
        <translation>讓所有處理器滿載，量測各政策、搶占模型、時間片段與調速器下工作被喚醒的遲滯。每次試驗後還原目前設定。</translation>
    </message>
    <message>
        <source>Directory on the disk to test</source>
        <translation>要測試的磁碟上目錄</translation>
    </message>
    <message>
        <source>Compare</source>
        <translation>比較</translation>
    </message>
    <message>
        <source>Score</source>
        <translation>分數</translation>
    </message>
    <message>
        <source>Remark</source>
        <translation>備註</translation>
    </message>
    <message>
        <source>Use the best one…</source>
        <translation>使用最佳者…</translation>
    </message>
    <message>
        <source>not available</source>
        <translation>無法取得</translation>
    </message>
    <message>
        <source>Real-time bandwidth</source>
        <translation>即時頻寬</translation>
    </message>
    <message>
        <source>unlimited</source>
        <translation>無限制</translation>
    </message>
    <message>
        <source>Time that the real-time tasks can use in each period.</source>
        <translation>每個週期中即時工作可使用的時間。</translation>
    </message>
    <message>
        <source>Round-robin slice</source>
        <translation>輪詢時間片段</translation>
    </message>
    <message>
        <source>Automatic groups</source>
        <translation>自動群組</translation>
    </message>
    <message>
        <source>NUMA balancing</source>
        <translation>NUMA 平衡</translation>
    </message>
    <message>
        <source>Scheduler statistics</source>
        <translation>排程器統計</translation>
    </message>
    <message>
        <source>eBPF scheduler (sched_ext)</source>
        <translation>eBPF 排程器 (sched_ext)</translation>
    </message>
    <message>
        <source>supported, not used</source>
        <translation>支援，未使用</translation>
    </message>
    <message>
        <source>not supported by this kernel</source>
        <translation>此核心不支援</translation>
    </message>
    <message>
        <source>Isolated CPUs</source>
        <translation>隔離的 CPU</translation>
    </message>
    <message>
        <source>none</source>
        <translation>無</translation>
    </message>
    <message>
        <source>Performance / efficient cores</source>
        <translation>效能 / 節能核心</translation>
    </message>
    <message>
        <source>Context switches</source>
        <translation>內容切換</translation>
    </message>
    <message>
        <source>Since the boot</source>
        <translation>開機以來</translation>
    </message>
    <message>
        <source>Processes and threads</source>
        <translation>行程與執行緒</translation>
    </message>
    <message>
        <source>%1 processes, %2 threads</source>
        <translation>%1 個行程，%2 個執行緒</translation>
    </message>
    <message>
        <source>Kernel threads</source>
        <translation>核心執行緒</translation>
    </message>
    <message>
        <source>Running / waiting for a disk</source>
        <translation>執行中 / 等待磁碟</translation>
    </message>
    <message>
        <source>Zombies</source>
        <translation>殭屍行程</translation>
    </message>
    <message>
        <source>Ended, but not yet acknowledged by their parent.</source>
        <translation>已結束，但父行程尚未回收。</translation>
    </message>
    <message>
        <source>New processes</source>
        <translation>新行程</translation>
    </message>
    <message>
        <source>Policies</source>
        <translation>政策</translation>
    </message>
    <message>
        <source>No program in particular</source>
        <translation>不指定程式</translation>
    </message>
    <message>
        <source>No problem was found for this use.</source>
        <translation>未發現此用途的問題。</translation>
    </message>
    <message>
        <source>This directory is not on a physical disk of this computer.</source>
        <translation>此目錄不在本電腦的實體磁碟上。</translation>
    </message>
    <message>
        <source>Measurement in progress…</source>
        <translation>量測進行中…</translation>
    </message>
    <message>
        <source>current configuration</source>
        <translation>目前組態</translation>
    </message>
</context>
<context>
    <name>lke::SecurityPage</name>
    <message>
        <source>Security</source>
        <translation>安全性</translation>
    </message>
    <message>
        <source>Security modules in action, protections, and how the kernel was built and started.</source>
        <translation>運作中的安全模組、防護措施，以及核心的建置與啟動方式。</translation>
    </message>
    <message>
        <source>Option</source>
        <translation>選項</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>值</translation>
    </message>
    <message>
        <source>Security modules</source>
        <translation>安全模組</translation>
    </message>
    <message>
        <source>Hardening</source>
        <translation>強化</translation>
    </message>
    <message>
        <source>Vulnerabilities of the processor</source>
        <translation>處理器漏洞</translation>
    </message>
    <message>
        <source>Protections</source>
        <translation>防護措施</translation>
    </message>
    <message>
        <source>Kernel</source>
        <translation>核心</translation>
    </message>
    <message>
        <source>Kernel and command line</source>
        <translation>核心與命令列</translation>
    </message>
    <message>
        <source>Build options</source>
        <translation>建置選項</translation>
    </message>
    <message>
        <source>Active</source>
        <translation>啟用</translation>
    </message>
    <message>
        <source>Not active</source>
        <translation>未啟用</translation>
    </message>
    <message>
        <source>Release</source>
        <translation>發行版次</translation>
    </message>
    <message>
        <source>Distribution</source>
        <translation>發行版</translation>
    </message>
    <message>
        <source>Preemption</source>
        <translation>搶占</translation>
    </message>
    <message>
        <source>Version</source>
        <translation>版本</translation>
    </message>
    <message>
        <source>Taint</source>
        <translation>汙染 (taint)</translation>
    </message>
    <message>
        <source>none</source>
        <translation>無</translation>
    </message>
    <message>
        <source>The kernel developers do not accept the bug reports of a tainted kernel.</source>
        <translation>核心開發者不接受受汙染核心的錯誤回報。</translation>
    </message>
</context>
<context>
    <name>lke::SettingsPage</name>
    <message>
        <source>Settings</source>
        <translation>設定</translation>
    </message>
    <message>
        <source>Preferences of this program. The settings of the kernel are in the Tuning page.</source>
        <translation>本程式的偏好設定。核心的設定位於「調校」頁面。</translation>
    </message>
    <message>
        <source>Preferences</source>
        <translation>偏好設定</translation>
    </message>
    <message>
        <source>As the desktop</source>
        <translation>跟隨桌面</translation>
    </message>
    <message>
        <source>Light</source>
        <translation>淺色</translation>
    </message>
    <message>
        <source>Dark</source>
        <translation>深色</translation>
    </message>
    <message>
        <source>%1 s</source>
        <translation>%1 s</translation>
    </message>
    <message>
        <source>Language</source>
        <translation>語言</translation>
    </message>
    <message>
        <source>Appearance</source>
        <translation>外觀</translation>
    </message>
    <message>
        <source>Sampling</source>
        <translation>取樣</translation>
    </message>
    <message>
        <source>A short interval gives precise curves, and uses a little more processor time.</source>
        <translation>間隔短可得到精確的曲線，但會多用一些處理器時間。</translation>
    </message>
    <message>
        <source>Observes, analyzes and tunes the Linux kernel. MIT license.</source>
        <translation>觀察、分析並調校 Linux 核心。MIT 授權。</translation>
    </message>
    <message>
        <source>The interface runs without privileges. A separate helper, started on demand, asks for a password to change a setting. Nothing is sent over the network.</source>
        <translation>介面以無特權方式執行。需要時才啟動的獨立輔助程式，會要求密碼以變更設定。不會透過網路傳送任何資料。</translation>
    </message>
</context>
<context>
    <name>lke::Table</name>
    <message>
        <source>Search</source>
        <translation>搜尋</translation>
    </message>
</context>
<context>
    <name>lke::TracingPage</name>
    <message>
        <source>Tracing</source>
        <translation>追蹤</translation>
    </message>
    <message>
        <source>eBPF programs that run in the kernel, and function tracer. The administrator must authorize the access.</source>
        <translation>在核心中執行的 eBPF 程式與函式追蹤器。必須由管理員授權存取。</translation>
    </message>
    <message>
        <source>List the programs</source>
        <translation>列出程式</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>名稱</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>類型</translation>
    </message>
    <message>
        <source>Attached to</source>
        <translation>附加於</translation>
    </message>
    <message>
        <source>Runs</source>
        <translation>執行次數</translation>
    </message>
    <message>
        <source>Mean time</source>
        <translation>平均時間</translation>
    </message>
    <message>
        <source>Instructions</source>
        <translation>指令數</translation>
    </message>
    <message>
        <source>Held by</source>
        <translation>持有者</translation>
    </message>
    <message>
        <source>What it can do</source>
        <translation>可執行的操作</translation>
    </message>
    <message>
        <source>Key</source>
        <translation>鍵</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>值</translation>
    </message>
    <message>
        <source>Entries</source>
        <translation>項目</translation>
    </message>
    <message>
        <source>Maps: data shared with the programs</source>
        <translation>Map：與程式共享的資料</translation>
    </message>
    <message>
        <source>The number of runs and the time need kernel.bpf_stats_enabled = 1.</source>
        <translation>執行次數與時間需要 kernel.bpf_stats_enabled = 1。</translation>
    </message>
    <message>
        <source>Read the state</source>
        <translation>讀取狀態</translation>
    </message>
    <message>
        <source>State</source>
        <translation>狀態</translation>
    </message>
    <message>
        <source>Record</source>
        <translation>記錄</translation>
    </message>
    <message>
        <source>Tracer</source>
        <translation>追蹤器</translation>
    </message>
    <message>
        <source>Functions, for example: vfs_* schedule</source>
        <translation>函式，例如：vfs_* schedule</translation>
    </message>
    <message>
        <source>Functions</source>
        <translation>函式</translation>
    </message>
    <message>
        <source>Find an event</source>
        <translation>尋找事件</translation>
    </message>
    <message>
        <source>Events</source>
        <translation>事件</translation>
    </message>
    <message>
        <source>Start</source>
        <translation>開始</translation>
    </message>
    <message>
        <source>Stop</source>
        <translation>停止</translation>
    </message>
    <message>
        <source>Reset everything</source>
        <translation>全部重設</translation>
    </message>
    <message>
        <source>Also stops the traces started by other tools</source>
        <translation>同時停止其他工具啟動的追蹤</translation>
    </message>
    <message>
        <source>Trace</source>
        <translation>追蹤</translation>
    </message>
    <message>
        <source>Read the trace</source>
        <translation>讀取追蹤</translation>
    </message>
    <message>
        <source>none</source>
        <translation>無</translation>
    </message>
    <message>
        <source>Recording</source>
        <translation>記錄中</translation>
    </message>
    <message>
        <source>yes</source>
        <translation>是</translation>
    </message>
    <message>
        <source>no</source>
        <translation>否</translation>
    </message>
    <message>
        <source>Clock</source>
        <translation>時鐘</translation>
    </message>
    <message>
        <source>Buffer of each CPU</source>
        <translation>各 CPU 的緩衝區</translation>
    </message>
    <message>
        <source>Active events</source>
        <translation>啟用的事件</translation>
    </message>
    <message>
        <source>Function filter</source>
        <translation>函式過濾器</translation>
    </message>
    <message>
        <source>Dynamic probes</source>
        <translation>動態探針</translation>
    </message>
    <message>
        <source>kprobe and uprobe points.</source>
        <translation>kprobe 與 uprobe 點。</translation>
    </message>
    <message>
        <source>Instances</source>
        <translation>實例</translation>
    </message>
    <message>
        <source>Separate buffers created by other tools.</source>
        <translation>由其他工具建立的獨立緩衝區。</translation>
    </message>
    <message>
        <source>Traced functions</source>
        <translation>追蹤中的函式</translation>
    </message>
    <message>
        <source>Functions of the kernel that call ftrace, live patching or eBPF now.</source>
        <translation>目前呼叫 ftrace、即時修補或 eBPF 的核心函式。</translation>
    </message>
</context>
<context>
    <name>lke::TuningPage</name>
    <message>
        <source>Tuning</source>
        <translation>調校</translation>
    </message>
    <message>
        <source>Changes the behavior of the kernel. Each change is checked, recorded and reversible.</source>
        <translation>變更核心的行為。每項變更都經檢查、記錄且可復原。</translation>
    </message>
    <message>
        <source>Parameters</source>
        <translation>參數</translation>
    </message>
    <message>
        <source>Profiles</source>
        <translation>設定檔</translation>
    </message>
    <message>
        <source>History</source>
        <translation>歷史記錄</translation>
    </message>
    <message>
        <source>Parameter</source>
        <translation>參數</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>值</translation>
    </message>
    <message>
        <source>Default</source>
        <translation>預設</translation>
    </message>
    <message>
        <source>Group</source>
        <translation>群組</translation>
    </message>
    <message>
        <source>Summary</source>
        <translation>摘要</translation>
    </message>
    <message>
        <source>New value</source>
        <translation>新值</translation>
    </message>
    <message>
        <source>Add to the changes</source>
        <translation>加入變更</translation>
    </message>
    <message>
        <source>Setting</source>
        <translation>設定</translation>
    </message>
    <message>
        <source>Current</source>
        <translation>目前</translation>
    </message>
    <message>
        <source>New</source>
        <translation>新值</translation>
    </message>
    <message>
        <source>Apply…</source>
        <translation>套用…</translation>
    </message>
    <message>
        <source>Remove</source>
        <translation>移除</translation>
    </message>
    <message>
        <source>Changes to apply</source>
        <translation>待套用的變更</translation>
    </message>
    <message>
        <source>A profile is a starting point for one use. Only the values that differ from the present ones are listed.</source>
        <translation>設定檔是針對某一用途的起點。僅列出與目前值不同的項目。</translation>
    </message>
    <message>
        <source>Profile</source>
        <translation>設定檔</translation>
    </message>
    <message>
        <source>Proposed</source>
        <translation>建議值</translation>
    </message>
    <message>
        <source>Reason</source>
        <translation>原因</translation>
    </message>
    <message>
        <source>The profile was added to the changes. Nothing is applied yet.</source>
        <translation>設定檔已加入變更。尚未套用任何項目。</translation>
    </message>
    <message>
        <source>Date</source>
        <translation>日期</translation>
    </message>
    <message>
        <source>State</source>
        <translation>狀態</translation>
    </message>
    <message>
        <source>Changes</source>
        <translation>變更</translation>
    </message>
    <message>
        <source>Undo this change</source>
        <translation>復原此變更</translation>
    </message>
    <message>
        <source>(administrator)</source>
        <translation>（管理員）</translation>
    </message>
    <message>
        <source>Disk</source>
        <translation>磁碟</translation>
    </message>
    <message>
        <source>Interrupt</source>
        <translation>中斷</translation>
    </message>
    <message>
        <source>Processor</source>
        <translation>處理器</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>記憶體</translation>
    </message>
    <message>
        <source>Current value</source>
        <translation>目前值</translation>
    </message>
    <message>
        <source>Usual default</source>
        <translation>常見預設值</translation>
    </message>
    <message>
        <source>Range</source>
        <translation>範圍</translation>
    </message>
    <message>
        <source>Risk</source>
        <translation>風險</translation>
    </message>
    <message>
        <source>High</source>
        <translation>高</translation>
    </message>
    <message>
        <source>Medium</source>
        <translation>中</translation>
    </message>
    <message>
        <source>Low</source>
        <translation>低</translation>
    </message>
    <message>
        <source>Attention</source>
        <translation>注意</translation>
    </message>
    <message>
        <source>Cannot be undone before a reboot</source>
        <translation>重新開機前無法復原</translation>
    </message>
    <message>
        <source>disabled</source>
        <translation>已停用</translation>
    </message>
    <message>
        <source>enabled</source>
        <translation>已啟用</translation>
    </message>
    <message>
        <source>Protected</source>
        <translation>受保護</translation>
    </message>
    <message>
        <source>This program never changes this parameter</source>
        <translation>本程式絕不變更此參數</translation>
    </message>
    <message>
        <source>undone</source>
        <translation>已復原</translation>
    </message>
    <message>
        <source>kept after a reboot</source>
        <translation>重新開機後保留</translation>
    </message>
    <message>
        <source>until the next reboot</source>
        <translation>直到下次重新開機</translation>
    </message>
</context>
</TS>
