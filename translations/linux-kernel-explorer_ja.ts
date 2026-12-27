<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="ja_JP">
<context>
    <name>Core</name>
    <message>
        <source>The processors are saturated</source>
        <translation>プロセッサーが飽和しています</translation>
    </message>
    <message>
        <source>%1 busy, tasks waited for a CPU %2 of the time, load average %3 for %4 CPUs</source>
        <translation>使用率 %1、タスクは時間の %2 で CPU を待機、ロードアベレージ %3（CPU %4 基）</translation>
    </message>
    <message>
        <source>More tasks are ready to run than there are processors. Find the largest consumers in Processes, lower their priority or limit them with a cgroup.</source>
        <translation>実行可能なタスクがプロセッサー数を超えています。「プロセス」で消費の大きいものを特定し、優先度を下げるか cgroup で制限してください。</translation>
    </message>
    <message>
        <source>One processor is saturated while the others are idle</source>
        <translation>1 つのプロセッサーが飽和し、他はアイドルです</translation>
    </message>
    <message>
        <source>busiest CPU: %1, average: %2</source>
        <translation>最もビジーな CPU: %1、平均: %2</translation>
    </message>
    <message>
        <source>A single thread limits the speed. More cores would not help: a higher frequency, a performance governor or a better parallel program would.</source>
        <translation>速度は 1 本のスレッドで制限されています。コアを増やしても効果はありません。より高い周波数、performance ガバナー、または並列化を改善したプログラムが有効です。</translation>
    </message>
    <message>
        <source>The hypervisor takes processor time from this machine</source>
        <translation>ハイパーバイザーがこのマシンのプロセッサー時間を奪っています</translation>
    </message>
    <message>
        <source>%1 stolen</source>
        <translation>スチール %1</translation>
    </message>
    <message>
        <source>The physical host is overloaded. Only its administrator can solve this.</source>
        <translation>物理ホストが過負荷です。解決できるのはその管理者だけです。</translation>
    </message>
    <message>
        <source>The processor slows down because it is too hot</source>
        <translation>高温のためプロセッサーが減速しています</translation>
    </message>
    <message>
        <source>%1 throttling events in the window</source>
        <translation>期間内のスロットリング %1 回</translation>
    </message>
    <message>
        <source>Clean the fans, renew the thermal paste or lower the power limits. No software setting replaces a working cooling system.</source>
        <translation>ファンを清掃し、熱伝導グリスを塗り直すか、電力制限を下げてください。正常に動作する冷却機構の代わりになるソフトウェア設定はありません。</translation>
    </message>
    <message>
        <source>Interrupts saturate one processor</source>
        <translation>割り込みが 1 つのプロセッサーを飽和させています</translation>
    </message>
    <message>
        <source>CPU %1 spends %2 of its time in interrupts</source>
        <translation>CPU %1 は時間の %2 を割り込み処理に費やしています</translation>
    </message>
    <message>
        <source>Spread the interrupts with irqbalance, with their affinity, or with RPS for a network adapter that has a single queue.</source>
        <translation>irqbalance、割り込みアフィニティ、またはキューが 1 つのネットワークアダプターでは RPS を使って、割り込みを分散してください。</translation>
    </message>
    <message>
        <source>The rate of context switches is very high</source>
        <translation>コンテキストスイッチの頻度が非常に高くなっています</translation>
    </message>
    <message>
        <source>%1 per second and per CPU</source>
        <translation>CPU あたり毎秒 %1 回</translation>
    </message>
    <message>
        <source>Threads wake each other up too often: lock contention, small messages or timers. Sort the processes by context switches to find them.</source>
        <translation>スレッド同士の起床が頻繁すぎます（ロック競合、小さなメッセージ、タイマー）。プロセスをコンテキストスイッチ数で並べ替えて特定してください。</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>メモリー</translation>
    </message>
    <message>
        <source>The memory is nearly exhausted</source>
        <translation>メモリーがほぼ枯渇しています</translation>
    </message>
    <message>
        <source>%1 used, tasks waited for memory %2 of the time</source>
        <translation>使用率 %1、タスクは時間の %2 でメモリーを待機</translation>
    </message>
    <message>
        <source>The kernel spends time to free memory. Close programs or add memory. Compare the PSS of the processes, not their RSS.</source>
        <translation>カーネルはメモリーの解放に時間を費やしています。プログラムを終了するか、メモリーを増設してください。プロセスの比較には RSS ではなく PSS を使ってください。</translation>
    </message>
    <message>
        <source>The system swaps continuously</source>
        <translation>システムがスワップし続けています</translation>
    </message>
    <message>
        <source>%1/s read, %2/s written</source>
        <translation>読み込み %1/s、書き込み %2/s</translation>
    </message>
    <message>
        <source>The working set does not fit in memory. Swap in is the most harmful part, because a program waits for each page.</source>
        <translation>ワーキングセットがメモリーに収まっていません。プログラムがページごとに待たされるため、スワップインが最も有害です。</translation>
    </message>
    <message>
        <source>The kernel killed a process to recover memory</source>
        <translation>メモリー回収のためにカーネルがプロセスを強制終了しました</translation>
    </message>
    <message>
        <source>%1 processes killed in the window</source>
        <translation>期間内に %1 個のプロセスを強制終了</translation>
    </message>
    <message>
        <source>Search is:oom in the kernel log to know which one, and which memory cgroup or zone was full.</source>
        <translation>カーネルログで is:oom を検索すると、どのプロセスか、どのメモリー cgroup やゾーンが満杯だったかが分かります。</translation>
    </message>
    <message>
        <source>Programs wait for the defragmentation of the memory</source>
        <translation>プログラムがメモリーのデフラグを待たされています</translation>
    </message>
    <message>
        <source>%1 direct compactions per second</source>
        <translation>毎秒 %1 回のダイレクトコンパクション</translation>
    </message>
    <message>
        <source>Huge pages are requested, but the free memory is fragmented. Use the madvise mode of transparent huge pages, or reserve huge pages at boot.</source>
        <translation>ヒュージページが要求されていますが、空きメモリーが断片化しています。Transparent Huge Page を madvise モードにするか、起動時にヒュージページを予約してください。</translation>
    </message>
    <message>
        <source>Disk</source>
        <translation>ディスク</translation>
    </message>
    <message>
        <source>The disk %1 limits the system</source>
        <translation>ディスク %1 がシステムの制約になっています</translation>
    </message>
    <message>
        <source>%1 busy, %2 ms per request, %3 requests queued, tasks waited for I/O %4 of the time</source>
        <translation>使用率 %1、リクエストあたり %2 ms、キュー内 %3 件、タスクは時間の %4 で I/O を待機</translation>
    </message>
    <message>
        <source>Reduce the simultaneous accesses, use an I/O scheduler such as bfq or mq-deadline for a slow disk, or write dirty pages earlier.</source>
        <translation>同時アクセスを減らすか、低速なディスクには bfq や mq-deadline などの I/O スケジューラーを使うか、ダーティページをより早く書き出してください。</translation>
    </message>
    <message>
        <source>Network</source>
        <translation>ネットワーク</translation>
    </message>
    <message>
        <source>The link %1 is saturated</source>
        <translation>リンク %1 が飽和しています</translation>
    </message>
    <message>
        <source>%1 of the capacity</source>
        <translation>容量の %1</translation>
    </message>
    <message>
        <source>The link speed is the limit. The fq and bbr pair keeps the latency low while it is full.</source>
        <translation>リンク速度が上限です。fq と bbr の組み合わせは、帯域が埋まっていても遅延を低く保ちます。</translation>
    </message>
    <message>
        <source>Network packets are lost by this machine</source>
        <translation>このマシンでネットワークパケットが失われています</translation>
    </message>
    <message>
        <source>%1 dropped and %2 in error per second</source>
        <translation>毎秒 %1 件を破棄、%2 件がエラー</translation>
    </message>
    <message>
        <source>The processors do not empty the receive queues fast enough, or the cable is faulty. Raise the backlog and the budget, and spread the interrupts.</source>
        <translation>プロセッサーが受信キューを十分な速さで処理できていないか、ケーブルが不良です。backlog と budget を増やし、割り込みを分散してください。</translation>
    </message>
    <message>
        <source>TCP sends many segments again</source>
        <translation>TCP が多くのセグメントを再送しています</translation>
    </message>
    <message>
        <source>%1 of the segments</source>
        <translation>セグメントの %1</translation>
    </message>
    <message>
        <source>The path is congested or loses packets. Check the Wi-Fi signal and the cable first.</source>
        <translation>経路が輻輳しているか、パケットを失っています。まず Wi-Fi の電波とケーブルを確認してください。</translation>
    </message>
    <message>
        <source>A server refuses connections because its queue is full</source>
        <translation>キューが満杯のため、サーバーが接続を拒否しています</translation>
    </message>
    <message>
        <source>%1 connections per second</source>
        <translation>毎秒 %1 件の接続</translation>
    </message>
    <message>
        <source>The program accepts connections too slowly, or its queue is too short. Raise somaxconn and the backlog of the program.</source>
        <translation>プログラムの接続受け付けが遅すぎるか、キューが短すぎます。somaxconn とプログラムの backlog を増やしてください。</translation>
    </message>
    <message>
        <source>The connection tracking table is nearly full</source>
        <translation>コネクション追跡テーブルがほぼ満杯です</translation>
    </message>
    <message>
        <source>New connections will be dropped. Raise the limit, or shorten the timeouts.</source>
        <translation>新しい接続は破棄されます。上限を上げるか、タイムアウトを短くしてください。</translation>
    </message>
    <message>
        <source>Files</source>
        <translation>ファイル</translation>
    </message>
    <message>
        <source>The limit of open files is nearly reached</source>
        <translation>オープンファイル数の上限に近づいています</translation>
    </message>
    <message>
        <source>Programs will fail to open files. Look for a program that leaks descriptors before you raise the limit.</source>
        <translation>プログラムがファイルを開けなくなります。上限を上げる前に、ディスクリプターをリークしているプログラムを探してください。</translation>
    </message>
    <message>
        <source>The graphics processor is the limit</source>
        <translation>グラフィックプロセッサーが上限になっています</translation>
    </message>
    <message>
        <source>%1 busy</source>
        <translation>使用率 %1</translation>
    </message>
    <message>
        <source>This is the normal state of a game or of a computation. To raise the frame rate, lower the resolution or the quality.</source>
        <translation>ゲームや計算処理では正常な状態です。フレームレートを上げるには、解像度か画質を下げてください。</translation>
    </message>
    <message>
        <source>The memory of the graphics processor is full</source>
        <translation>グラフィックプロセッサーのメモリーが満杯です</translation>
    </message>
    <message>
        <source>Data moves through PCI Express, which is much slower. Lower the texture quality or the size of the model.</source>
        <translation>データがはるかに低速な PCI Express 経由で移動しています。テクスチャ品質かモデルのサイズを下げてください。</translation>
    </message>
    <message>
        <source>%1, %2 running</source>
        <translation>%1、%2 個が実行中</translation>
    </message>
    <message>
        <source>%1 throttling events</source>
        <translation>スロットリング %1 回</translation>
    </message>
    <message>
        <source>%1, swap %2/s</source>
        <translation>%1、スワップ %2/s</translation>
    </message>
    <message>
        <source>%1 OOM kills</source>
        <translation>OOM kill %1 回</translation>
    </message>
    <message>
        <source>Disk %1</source>
        <translation>ディスク %1</translation>
    </message>
    <message>
        <source>%1 queued, %2 ms</source>
        <translation>キュー %1 件、%2 ms</translation>
    </message>
    <message>
        <source>Network %1</source>
        <translation>ネットワーク %1</translation>
    </message>
    <message>
        <source>%1 drops/s</source>
        <translation>破棄 %1/s</translation>
    </message>
    <message>
        <source>%1 errors/s</source>
        <translation>エラー %1/s</translation>
    </message>
    <message>
        <source>memory %1</source>
        <translation>メモリー %1</translation>
    </message>
    <message>
        <source>Nothing limits the machine</source>
        <translation>マシンを制約しているものはありません</translation>
    </message>
    <message>
        <source>Limited by the GPU</source>
        <translation>GPU が律速</translation>
    </message>
    <message>
        <source>Limited by one thread</source>
        <translation>1 スレッドが律速</translation>
    </message>
    <message>
        <source>Limited by the CPU</source>
        <translation>CPU が律速</translation>
    </message>
    <message>
        <source>Limited by the memory</source>
        <translation>メモリーが律速</translation>
    </message>
    <message>
        <source>Limited by the disk</source>
        <translation>ディスクが律速</translation>
    </message>
    <message>
        <source>Limited by the temperature</source>
        <translation>温度が律速</translation>
    </message>
    <message>
        <source>Frequency governor</source>
        <translation>周波数ガバナー</translation>
    </message>
    <message>
        <source>The performance governor avoids the delay of the frequency changes. It uses more energy: apply it only while it is useful, as GameMode does.</source>
        <translation>performance ガバナーは周波数変更の遅延を避けます。消費電力が増えるため、GameMode のように必要な間だけ適用してください。</translation>
    </message>
    <message>
        <source>not managed by the kernel</source>
        <translation>カーネルは管理していません</translation>
    </message>
    <message>
        <source>not supported by this kernel</source>
        <translation>このカーネルは非対応です</translation>
    </message>
    <message>
        <source>installed</source>
        <translation>インストール済み</translation>
    </message>
    <message>
        <source>not installed</source>
        <translation>未インストール</translation>
    </message>
    <message>
        <source>PCI Express link of %1</source>
        <translation>%1 の PCI Express リンク</translation>
    </message>
    <message>
        <source>A card that uses fewer lanes than it supports is in the wrong slot, or badly inserted.</source>
        <translation>対応数より少ないレーンで動作しているカードは、スロットが誤っているか、挿し込みが不完全です。</translation>
    </message>
    <message>
        <source>Clock source</source>
        <translation>クロックソース</translation>
    </message>
    <message>
        <source>The TSC is read in a few nanoseconds. hpet and acpi_pm need more than one microsecond, and slow down every program that measures time.</source>
        <translation>TSC は数ナノ秒で読み取れます。hpet や acpi_pm は 1 マイクロ秒以上かかり、時間を計測するすべてのプログラムを遅くします。</translation>
    </message>
    <message>
        <source>Memory maps</source>
        <translation>メモリーマップ</translation>
    </message>
    <message>
        <source>Several Windows games crash under Proton with the old limit of 65530.</source>
        <translation>旧来の上限 65530 では、Proton 上でいくつかの Windows ゲームがクラッシュします。</translation>
    </message>
    <message>
        <source>Split lock penalty</source>
        <translation>スプリットロックのペナルティ</translation>
    </message>
    <message>
        <source>The penalty slows down games that lock two cache lines at once.</source>
        <translation>このペナルティは、2 つのキャッシュラインを同時にロックするゲームを遅くします。</translation>
    </message>
    <message>
        <source>Transparent huge pages</source>
        <translation>Transparent Huge Page</translation>
    </message>
    <message>
        <source>The madvise mode lets each program choose, and avoids pauses.</source>
        <translation>madvise モードではプログラムごとに選択でき、一時停止を避けられます。</translation>
    </message>
    <message>
        <source>GameMode (Feral Interactive) applies the performance settings only while a game runs.</source>
        <translation>GameMode (Feral Interactive) は、ゲームの実行中だけパフォーマンス設定を適用します。</translation>
    </message>
    <message>
        <source>MangoHud displays the frame times and what limits them inside the game.</source>
        <translation>MangoHud は、フレーム時間とその制約要因をゲーム画面内に表示します。</translation>
    </message>
    <message>
        <source>Gamescope (Valve) isolates the game in its own compositor and scales the image.</source>
        <translation>Gamescope (Valve) は、ゲームを専用のコンポジターに隔離し、画像を拡大縮小します。</translation>
    </message>
    <message>
        <source>Preemptible kernel</source>
        <translation>プリエンプティブカーネル</translation>
    </message>
    <message>
        <source>standard kernel</source>
        <translation>標準カーネル</translation>
    </message>
    <message>
        <source>PREEMPT_RT bounds the latency. A standard kernel only improves the average.</source>
        <translation>PREEMPT_RT は遅延の上限を保証します。標準カーネルは平均を改善するだけです。</translation>
    </message>
    <message>
        <source>Isolated CPUs</source>
        <translation>隔離 CPU</translation>
    </message>
    <message>
        <source>none</source>
        <translation>なし</translation>
    </message>
    <message>
        <source>Reserve CPUs with isolcpus, nohz_full and rcu_nocbs on the kernel command line.</source>
        <translation>カーネルコマンドラインの isolcpus、nohz_full、rcu_nocbs で CPU を予約します。</translation>
    </message>
    <message>
        <source>Timer migration</source>
        <translation>タイマー移行</translation>
    </message>
    <message>
        <source>Timers stay on the CPU that armed them.</source>
        <translation>タイマーは設定した CPU にとどまります。</translation>
    </message>
    <message>
        <source>NUMA balancing</source>
        <translation>NUMA バランシング</translation>
    </message>
    <message>
        <source>The sampling page faults add latency.</source>
        <translation>サンプリング用のページフォールトが遅延を増やします。</translation>
    </message>
    <message>
        <source>Hard lockup detector</source>
        <translation>ハードロックアップ検出器</translation>
    </message>
    <message>
        <source>It interrupts every CPU periodically.</source>
        <translation>すべての CPU を定期的に中断させます。</translation>
    </message>
    <message>
        <source>Their background defragmentation causes unexpected page faults.</source>
        <translation>バックグラウンドのデフラグが、予期しないページフォールトを引き起こします。</translation>
    </message>
    <message>
        <source>Background compaction</source>
        <translation>バックグラウンドコンパクション</translation>
    </message>
    <message>
        <source>It moves pages, and their next access causes a fault.</source>
        <translation>ページを移動するため、次のアクセスでフォールトが発生します。</translation>
    </message>
    <message>
        <source>Simultaneous multithreading</source>
        <translation>同時マルチスレッディング</translation>
    </message>
    <message>
        <source>active</source>
        <translation>有効</translation>
    </message>
    <message>
        <source>inactive</source>
        <translation>無効</translation>
    </message>
    <message>
        <source>Two threads of one core disturb each other. Leave the sibling of a real-time CPU empty.</source>
        <translation>1 つのコアの 2 スレッドは互いに干渉します。リアルタイム用 CPU の兄弟スレッドは空けておいてください。</translation>
    </message>
    <message>
        <source>Deepest idle state</source>
        <translation>最も深いアイドル状態</translation>
    </message>
    <message>
        <source>exit latency %1 µs</source>
        <translation>復帰レイテンシー %1 µs</translation>
    </message>
    <message>
        <source>Deep idle states wake up slowly. The application can hold /dev/cpu_dma_latency open to avoid them.</source>
        <translation>深いアイドル状態は復帰に時間がかかります。アプリケーションは /dev/cpu_dma_latency を開いたままにすることで回避できます。</translation>
    </message>
    <message>
        <source>cyclictest (rt-tests) is the reference to measure the latency for hours under load.</source>
        <translation>cyclictest (rt-tests) は、負荷をかけた状態で何時間も遅延を測定する際の基準ツールです。</translation>
    </message>
    <message>
        <source>rtla finds which kernel function caused a latency.</source>
        <translation>rtla は、どのカーネル関数が遅延を引き起こしたかを特定します。</translation>
    </message>
    <message>
        <source>Connection queue</source>
        <translation>接続キュー</translation>
    </message>
    <message>
        <source>A short queue refuses connections during peaks.</source>
        <translation>キューが短いと、ピーク時に接続を拒否します。</translation>
    </message>
    <message>
        <source>Receive buffer</source>
        <translation>受信バッファー</translation>
    </message>
    <message>
        <source>Needed for one fast connection over a long distance.</source>
        <translation>長距離の高速な単一接続に必要です。</translation>
    </message>
    <message>
        <source>Send buffer</source>
        <translation>送信バッファー</translation>
    </message>
    <message>
        <source>Automatic groups</source>
        <translation>自動グループ化</translation>
    </message>
    <message>
        <source>They are designed for desktops, and distort the priorities of services.</source>
        <translation>デスクトップ向けに設計されており、サービスの優先度を歪めます。</translation>
    </message>
    <message>
        <source>SYN flood protection</source>
        <translation>SYN フラッド対策</translation>
    </message>
    <message>
        <source>Keeps a public server reachable during an attack.</source>
        <translation>攻撃を受けても公開サーバーに到達できる状態を保ちます。</translation>
    </message>
    <message>
        <source>Pressure stall information</source>
        <translation>Pressure Stall Information</translation>
    </message>
    <message>
        <source>available</source>
        <translation>利用可能</translation>
    </message>
    <message>
        <source>missing</source>
        <translation>なし</translation>
    </message>
    <message>
        <source>Add psi=1 to the kernel command line to measure the saturation.</source>
        <translation>飽和を測定するには、カーネルコマンドラインに psi=1 を追加してください。</translation>
    </message>
    <message>
        <source>TuneD applies complete profiles, and changes them according to the load.</source>
        <translation>TuneD は一式のプロファイルを適用し、負荷に応じて切り替えます。</translation>
    </message>
    <message>
        <source>irqbalance spreads the interrupts over the processors.</source>
        <translation>irqbalance は割り込みを各プロセッサーに分散します。</translation>
    </message>
    <message>
        <source>Gaming</source>
        <translation>ゲーム</translation>
    </message>
    <message>
        <source>Low latency</source>
        <translation>低遅延</translation>
    </message>
    <message>
        <source>Real time</source>
        <translation>リアルタイム</translation>
    </message>
    <message>
        <source>Server</source>
        <translation>サーバー</translation>
    </message>
    <message>
        <source>%1 uses the highest real-time priority</source>
        <translation>%1 が最高のリアルタイム優先度を使っています</translation>
    </message>
    <message>
        <source>The priority 99 belongs to the kernel threads that migrate tasks and detect lockups. An application should stay below.</source>
        <translation>優先度 99 は、タスクの移行やロックアップ検出を行うカーネルスレッド用です。アプリケーションはそれより低くしてください。</translation>
    </message>
    <message>
        <source>The real-time task %1 waits for a processor</source>
        <translation>リアルタイムタスク %1 がプロセッサーを待っています</translation>
    </message>
    <message>
        <source>%1 ms of delay per second</source>
        <translation>毎秒 %1 ms の遅延</translation>
    </message>
    <message>
        <source>A task of equal or higher priority occupies its processor. Raise its priority, or give it a processor of its own.</source>
        <translation>同じか高い優先度のタスクがプロセッサーを占有しています。優先度を上げるか、専用のプロセッサーを割り当ててください。</translation>
    </message>
    <message>
        <source>The real-time task %1 does not use the isolated processors</source>
        <translation>リアルタイムタスク %1 が隔離プロセッサーを使っていません</translation>
    </message>
    <message>
        <source>processors allowed: %1, isolated: %2</source>
        <translation>許可されたプロセッサー: %1、隔離: %2</translation>
    </message>
    <message>
        <source>The scheduler never moves a task to an isolated processor: the affinity must be set explicitly.</source>
        <translation>スケジューラーがタスクを隔離プロセッサーへ移すことはありません。アフィニティを明示的に設定する必要があります。</translation>
    </message>
    <message>
        <source>Several SCHED_FIFO tasks share the processor %1</source>
        <translation>複数の SCHED_FIFO タスクがプロセッサー %1 を共有しています</translation>
    </message>
    <message>
        <source>With SCHED_FIFO, a task keeps the processor until it sleeps. Separate them, or order their priorities by period (rate monotonic).</source>
        <translation>SCHED_FIFO のタスクは、スリープするまでプロセッサーを保持します。分離するか、周期順に優先度を設定してください（レートモノトニック）。</translation>
    </message>
    <message>
        <source>No processor is reserved for the real-time tasks</source>
        <translation>リアルタイムタスク用に予約されたプロセッサーがありません</translation>
    </message>
    <message>
        <source>Any task or interrupt can delay a control loop. Reserve processors on the kernel command line, for example: isolcpus=managed_irq,domain,2-3 nohz_full=2-3 rcu_nocbs=2-3.</source>
        <translation>どのタスクや割り込みも制御ループを遅らせる可能性があります。カーネルコマンドラインでプロセッサーを予約してください。例: isolcpus=managed_irq,domain,2-3 nohz_full=2-3 rcu_nocbs=2-3。</translation>
    </message>
    <message>
        <source>Interrupts reach the isolated processors</source>
        <translation>割り込みが隔離プロセッサーに届いています</translation>
    </message>
    <message>
        <source>%1 interrupt lines</source>
        <translation>割り込みライン %1 本</translation>
    </message>
    <message>
        <source>Each interrupt delays the real-time task. Move them to the other processors. Interrupts managed by the driver, such as those of NVMe queues, refuse the change.</source>
        <translation>割り込みのたびにリアルタイムタスクが遅れます。他のプロセッサーに移してください。NVMe キューなど、ドライバーが管理する割り込みは変更を受け付けません。</translation>
    </message>
    <message>
        <source>Ordinary tasks run on the isolated processors</source>
        <translation>通常のタスクが隔離プロセッサーで実行されています</translation>
    </message>
    <message>
        <source>Their affinity contains an isolated processor. Restrict it to: %1.</source>
        <translation>アフィニティに隔離プロセッサーが含まれています。次に制限してください: %1。</translation>
    </message>
    <message>
        <source>%1 waits for a processor</source>
        <translation>%1 がプロセッサーを待っています</translation>
    </message>
    <message>
        <source>The process is ready, but other tasks run instead: this is what causes irregular frame times and audio dropouts. A higher priority shortens the wait.</source>
        <translation>プロセスは実行可能ですが、他のタスクが実行されています。これがフレーム時間の乱れや音切れの原因です。優先度を上げると待ち時間が短くなります。</translation>
    </message>
    <message>
        <source>The thread %1 of %2 saturates a processor</source>
        <translation>%2 のスレッド %1 がプロセッサーを飽和させています</translation>
    </message>
    <message>
        <source>%1 of CPU %2</source>
        <translation>CPU %2 の %1</translation>
    </message>
    <message>
        <source>The speed depends on this thread only. Give it the fastest cores and the highest frequency. In a game, reduce the settings that load the CPU: view distance, simulation, number of characters.</source>
        <translation>速度はこのスレッドだけで決まります。最速のコアと最高の周波数を割り当ててください。ゲームでは、視界距離、シミュレーション、キャラクター数など CPU 負荷の高い設定を下げてください。</translation>
    </message>
    <message>
        <source>%1 runs partly on the efficient cores</source>
        <translation>%1 の一部が高効率コアで実行されています</translation>
    </message>
    <message>
        <source>%1 busy threads</source>
        <translation>ビジーなスレッド %1 本</translation>
    </message>
    <message>
        <source>This processor has two types of cores. Keeping a latency-sensitive process on the performance cores (%1) avoids slow frames.</source>
        <translation>このプロセッサーには 2 種類のコアがあります。遅延に敏感なプロセスを高性能コア (%1) に固定すると、遅いフレームを避けられます。</translation>
    </message>
    <message>
        <source>%1 is often interrupted by other tasks</source>
        <translation>%1 は他のタスクに頻繁に中断されています</translation>
    </message>
    <message>
        <source>%1 of its context switches are involuntary</source>
        <translation>コンテキストスイッチの %1 が非自発的</translation>
    </message>
    <message>
        <source>The process uses its whole time slice, or a task of higher priority takes its place. A longer slice (base_slice_ns) or SCHED_BATCH improves computations; a higher priority improves latency.</source>
        <translation>プロセスがタイムスライスを使い切るか、高優先度のタスクに取って代わられています。スライスを長くする (base_slice_ns) か SCHED_BATCH にすると計算が速くなり、優先度を上げると遅延が改善します。</translation>
    </message>
    <message>
        <source>Background tasks compete with the interactive ones</source>
        <translation>バックグラウンドタスクが対話型タスクと競合しています</translation>
    </message>
    <message>
        <source>SCHED_BATCH and a nice value of 10 leave the processor to the interactive tasks, without stopping the others.</source>
        <translation>SCHED_BATCH と nice 値 10 にすると、他を止めずに対話型タスクへプロセッサーを譲れます。</translation>
    </message>
    <message>
        <source>The eBPF scheduler %1 is active</source>
        <translation>eBPF スケジューラー %1 が有効です</translation>
    </message>
    <message>
        <source>It replaces the default policy for ordinary tasks. Real-time and deadline tasks keep their classes.</source>
        <translation>通常のタスクの既定ポリシーを置き換えます。リアルタイムと deadline のタスクは元のクラスのままです。</translation>
    </message>
    <message>
        <source>This kernel accepts an eBPF scheduler</source>
        <translation>このカーネルは eBPF スケジューラーを使用できます</translation>
    </message>
    <message>
        <source>The scx project provides schedulers for this use: scx_lavd was designed for games, and scx_bpfland for interactive tasks under load. Compare them with the measurements of this program.</source>
        <translation>scx プロジェクトは、この用途向けのスケジューラーを提供しています。scx_lavd はゲーム向け、scx_bpfland は負荷時の対話型タスク向けに設計されています。このプログラムの測定で比較してください。</translation>
    </message>
    <message>
        <source>The real-time bandwidth safeguard is disabled</source>
        <translation>リアルタイム帯域幅の保護機構が無効です</translation>
    </message>
    <message>
        <source>A real-time task that loops freezes its processor. This is acceptable only for a proven application on isolated processors.</source>
        <translation>ループするリアルタイムタスクはプロセッサーを固まらせます。隔離プロセッサー上の実績あるアプリケーションに限り許容できます。</translation>
    </message>
    <message>
        <source>The frequency of the processors follows the load with a delay</source>
        <translation>プロセッサーの周波数は、遅れて負荷に追従します</translation>
    </message>
    <message>
        <source>Median latency</source>
        <translation>レイテンシー中央値</translation>
    </message>
    <message>
        <source>Latency (99 %)</source>
        <translation>レイテンシー (99 %)</translation>
    </message>
    <message>
        <source>Latency under load (99 %)</source>
        <translation>負荷時のレイテンシー (99 %)</translation>
    </message>
    <message>
        <source>Operations</source>
        <translation>操作</translation>
    </message>
    <message>
        <source>Bandwidth</source>
        <translation>帯域幅</translation>
    </message>
    <message>
        <source>The original settings could not be restored after the trial %1. Undo the last change in the history.</source>
        <translation>試行 %1 の後、元の設定を復元できませんでした。履歴で最後の変更を元に戻してください。</translation>
    </message>
    <message>
        <source>Nothing can be compared: only %1 configuration could be measured.</source>
        <translation>比較できません。測定できた構成は %1 個だけです。</translation>
    </message>
    <message>
        <source>Keep the current configuration: %1 has the best result.</source>
        <translation>現在の構成を維持してください。%1 が最良の結果です。</translation>
    </message>
    <message>
        <source>%1 is %2 % better than the current configuration.</source>
        <translation>%1 は現在の構成より %2 % 優れています。</translation>
    </message>
    <message>
        <source>Keep the current configuration: the difference with %1 is within the noise.</source>
        <translation>現在の構成を維持してください。%1 との差は誤差の範囲内です。</translation>
    </message>
    <message>
        <source>Governor performance</source>
        <translation>performance ガバナー</translation>
    </message>
    <message>
        <source>Preemption %1</source>
        <translation>プリエンプション %1</translation>
    </message>
    <message>
        <source>Time slice %1</source>
        <translation>タイムスライス %1</translation>
    </message>
    <message>
        <source>The test needs 1 GiB of free space.</source>
        <translation>このテストには 1 GiB の空き容量が必要です。</translation>
    </message>
    <message>
        <source>Direct I/O is not possible in %1: %2</source>
        <translation>%1 ではダイレクト I/O を使用できません: %2</translation>
    </message>
    <message>
        <source>The test file could not be written.</source>
        <translation>テストファイルを書き込めませんでした。</translation>
    </message>
    <message>
        <source>The measurement was interrupted.</source>
        <translation>測定が中断されました。</translation>
    </message>
    <message>
        <source>Real-time policies need a privilege. Run: sudo lke-cli bench-process</source>
        <translation>リアルタイムポリシーには特権が必要です。次を実行してください: sudo lke-cli bench-process</translation>
    </message>
    <message>
        <source>Processor</source>
        <translation>プロセッサー</translation>
    </message>
    <message>
        <source>Processes</source>
        <translation>プロセス</translation>
    </message>
    <message>
        <source>Storage</source>
        <translation>ストレージ</translation>
    </message>
    <message>
        <source>Limits</source>
        <translation>制限</translation>
    </message>
    <message>
        <source>Security</source>
        <translation>セキュリティ</translation>
    </message>
    <message>
        <source>The turbo frequencies are disabled</source>
        <translation>ターボ周波数が無効です</translation>
    </message>
    <message>
        <source>One busy thread can lose a third of its speed. The setting is useful only for constant timings or less heat.</source>
        <translation>ビジーなスレッド 1 本では速度が 3 分の 1 失われることがあります。この設定が有用なのは、タイミングの一定性や発熱低減が必要な場合だけです。</translation>
    </message>
    <message>
        <source>NUMA balancing runs on a machine with one memory node</source>
        <translation>メモリーノードが 1 つのマシンで NUMA バランシングが動作しています</translation>
    </message>
    <message>
        <source>It causes page faults to find a better node, and there is none.</source>
        <translation>より良いノードを探すためにページフォールトを起こしますが、そのようなノードはありません。</translation>
    </message>
    <message>
        <source>Automatic task groups are disabled</source>
        <translation>自動タスクグループ化が無効です</translation>
    </message>
    <message>
        <source>With them, a build with many jobs in a terminal counts as one task against the game.</source>
        <translation>有効なら、端末で多数のジョブを走らせるビルドは、ゲームに対して 1 つのタスクとして扱われます。</translation>
    </message>
    <message>
        <source>The settings do not suit a compressed swap</source>
        <translation>圧縮スワップに適さない設定です</translation>
    </message>
    <message>
        <source>Swapping to compressed memory is much faster than reading a file again, and reading several pages in advance has no benefit.</source>
        <translation>圧縮メモリーへのスワップはファイルの再読み込みよりはるかに高速で、複数ページの先読みに利点はありません。</translation>
    </message>
    <message>
        <source>The system has no swap</source>
        <translation>システムにスワップがありません</translation>
    </message>
    <message>
        <source>Without swap, unused anonymous pages stay in memory, and the system freezes for a longer time before the OOM killer acts.</source>
        <translation>スワップがないと、使われていない匿名ページがメモリーに残り、OOM killer が動くまでシステムが長時間固まります。</translation>
    </message>
    <message>
        <source>Install zram-generator or zram-tools, or create a swap file.</source>
        <translation>zram-generator か zram-tools をインストールするか、スワップファイルを作成してください。</translation>
    </message>
    <message>
        <source>Programs are read back from the swap</source>
        <translation>プログラムがスワップから読み戻されています</translation>
    </message>
    <message>
        <source>%1/s read from the swap, vm.swappiness = %2</source>
        <translation>スワップからの読み込み %1/s、vm.swappiness = %2</translation>
    </message>
    <message>
        <source>Each access to a swapped page stops the program during a disk read. A lower value frees the file cache first.</source>
        <translation>スワップアウトされたページへのアクセスのたびに、ディスク読み込みの間プログラムが停止します。値を下げると、先にファイルキャッシュが解放されます。</translation>
    </message>
    <message>
        <source>Programs have to free memory themselves</source>
        <translation>プログラム自身がメモリーを解放させられています</translation>
    </message>
    <message>
        <source>%1 direct reclaims per hour since the boot</source>
        <translation>起動後、毎時 %1 回のダイレクトリクレイム</translation>
    </message>
    <message>
        <source>kswapd starts too late. A higher watermark starts it earlier, and keeps about 1 % of the memory free.</source>
        <translation>kswapd の開始が遅すぎます。ウォーターマークを上げると早く開始し、メモリーの約 1 % を空きに保ちます。</translation>
    </message>
    <message>
        <source>Up to %1 can wait to be written to the disk</source>
        <translation>最大 %1 がディスクへの書き込み待ちになり得ます</translation>
    </message>
    <message>
        <source>When this amount is reached, every program that writes stops until the disk catches up. Smaller and more frequent writes avoid long pauses, and lose less data after a power failure.</source>
        <translation>この量に達すると、ディスクが追いつくまで書き込みを行う全プログラムが停止します。小さく頻繁な書き込みは長い停止を防ぎ、停電時に失うデータも減らします。</translation>
    </message>
    <message>
        <source>Reserved huge pages are not used</source>
        <translation>予約済みヒュージページが使われていません</translation>
    </message>
    <message>
        <source>No other program can use this memory. Keep it if a database or a virtual machine will start later.</source>
        <translation>このメモリーは他のプログラムが使用できません。後でデータベースや仮想マシンを起動する場合は残してください。</translation>
    </message>
    <message>
        <source>The I/O scheduler of %1 can be improved</source>
        <translation>%1 の I/O スケジューラーは改善できます</translation>
    </message>
    <message>
        <source>%1 instead of %2</source>
        <translation>%2 ではなく %1</translation>
    </message>
    <message>
        <source>An NVMe disk has its own parallel queues: sorting the requests only costs processor time.</source>
        <translation>NVMe ディスクは独自の並列キューを持つため、リクエストの並べ替えはプロセッサー時間を浪費するだけです。</translation>
    </message>
    <message>
        <source>This choice suits most disks of this type. Confirm it with the comparison of the I/O schedulers.</source>
        <translation>この種類のディスクの多くに適した選択です。I/O スケジューラーの比較で確認してください。</translation>
    </message>
    <message>
        <source>The read-ahead of the hard disk %1 is short</source>
        <translation>ハードディスク %1 の先読みが短くなっています</translation>
    </message>
    <message>
        <source>A longer read-ahead reduces the head movements when large files are read.</source>
        <translation>先読みを長くすると、大きなファイルの読み込み時のヘッド移動が減ります。</translation>
    </message>
    <message>
        <source>Every read of a file in %1 causes a write</source>
        <translation>%1 内のファイルを読むたびに書き込みが発生します</translation>
    </message>
    <message>
        <source>The access time is updated at each read.</source>
        <translation>読み込みのたびにアクセス時刻が更新されます。</translation>
    </message>
    <message>
        <source>Add the option noatime to this file system in /etc/fstab.</source>
        <translation>/etc/fstab でこのファイルシステムに noatime オプションを追加してください。</translation>
    </message>
    <message>
        <source>The TCP buffers are too small for this link</source>
        <translation>このリンクに対して TCP バッファーが小さすぎます</translation>
    </message>
    <message>
        <source>%1 Mbit/s needs %2 for a peer at 100 ms</source>
        <translation>%1 Mbit/s では、100 ms の相手に対して %2 が必要です</translation>
    </message>
    <message>
        <source>One connection cannot use the whole link over a long distance. The kernel only allocates what a connection needs.</source>
        <translation>長距離では 1 つの接続がリンク全体を使えません。カーネルは接続に必要な分だけを割り当てます。</translation>
    </message>
    <message>
        <source>BBR can replace the congestion control</source>
        <translation>輻輳制御を BBR に置き換えられます</translation>
    </message>
    <message>
        <source>%1 of the segments are sent again</source>
        <translation>セグメントの %1 が再送されています</translation>
    </message>
    <message>
        <source>BBR measures the bandwidth instead of waiting for losses. It helps on long or lossy links, and takes more than its share from other algorithms.</source>
        <translation>BBR は損失を待たずに帯域幅を測定します。長距離や損失の多いリンクで有効ですが、他のアルゴリズムより多くの帯域を取ります。</translation>
    </message>
    <message>
        <source>Load the module first: modprobe tcp_bbr, and add it to /etc/modules-load.d to keep it.</source>
        <translation>先にモジュールを読み込んでください: modprobe tcp_bbr。保持するには /etc/modules-load.d に追加してください。</translation>
    </message>
    <message>
        <source>The kernel dropped received packets</source>
        <translation>カーネルが受信パケットを破棄しました</translation>
    </message>
    <message>
        <source>%1 packets since the boot</source>
        <translation>起動後 %1 パケット</translation>
    </message>
    <message>
        <source>The queue between the network card and the protocols was full.</source>
        <translation>ネットワークカードとプロトコル層の間のキューが満杯でした。</translation>
    </message>
    <message>
        <source>The reception of packets runs out of time</source>
        <translation>パケット受信処理の時間が不足しています</translation>
    </message>
    <message>
        <source>%1 interruptions since the boot</source>
        <translation>起動後 %1 回の中断</translation>
    </message>
    <message>
        <source>The softirq stopped while packets were still waiting. A larger budget increases the throughput and the latency of the other tasks.</source>
        <translation>パケットが残っている状態で softirq が停止しました。budget を増やすとスループットが上がりますが、他のタスクの遅延も増えます。</translation>
    </message>
    <message>
        <source>A server refused connections</source>
        <translation>サーバーが接続を拒否しました</translation>
    </message>
    <message>
        <source>%1 since the boot</source>
        <translation>起動後 %1 件</translation>
    </message>
    <message>
        <source>The queue of accepted connections was full. The program must also ask for a longer queue in listen(2), and restart.</source>
        <translation>受け付けた接続のキューが満杯でした。プログラム側も listen(2) でより長いキューを指定し、再起動する必要があります。</translation>
    </message>
    <message>
        <source>The connection tracking table is almost full</source>
        <translation>コネクション追跡テーブルがほぼ満杯です</translation>
    </message>
    <message>
        <source>New connections are dropped when it is full. Each entry uses about 320 bytes.</source>
        <translation>満杯になると新しい接続は破棄されます。各エントリは約 320 バイトを使います。</translation>
    </message>
    <message>
        <source>The system is close to its limit of open files</source>
        <translation>システムがオープンファイル数の上限に近づいています</translation>
    </message>
    <message>
        <source>Every program fails to open files when the limit is reached.</source>
        <translation>上限に達すると、すべてのプログラムがファイルを開けなくなります。</translation>
    </message>
    <message>
        <source>The system is close to its limit of tasks</source>
        <translation>システムがタスク数の上限に近づいています</translation>
    </message>
    <message>
        <source>No program can start when the limit is reached. Look for a program that creates threads without end.</source>
        <translation>上限に達すると、どのプログラムも起動できません。スレッドを際限なく生成するプログラムを探してください。</translation>
    </message>
    <message>
        <source>Few files can be watched</source>
        <translation>監視できるファイル数が少なすぎます</translation>
    </message>
    <message>
        <source>Development environments and synchronization tools stop detecting changes. An unused watch costs nothing.</source>
        <translation>開発環境や同期ツールが変更を検出できなくなります。使われない watch にコストはかかりません。</translation>
    </message>
    <message>
        <source>The setting ends with the process. If it is a systemd service, keep it with: %1</source>
        <translation>この設定はプロセス終了とともに失われます。systemd サービスの場合は次で保持できます: %1</translation>
    </message>
    <message>
        <source>Related parameters: %1</source>
        <translation>関連パラメーター: %1</translation>
    </message>
    <message>
        <source>The system bus is not available.</source>
        <translation>システムバスを利用できません。</translation>
    </message>
    <message>
        <source>The privileged helper is not available. Install the program, or run it as root.</source>
        <translation>特権ヘルパーを利用できません。プログラムをインストールするか、root で実行してください。</translation>
    </message>
    <message>
        <source>System</source>
        <translation>システム</translation>
    </message>
    <message>
        <source>Firmware</source>
        <translation>ファームウェア</translation>
    </message>
    <message>
        <source>Graphics</source>
        <translation>グラフィックス</translation>
    </message>
    <message>
        <source>Display</source>
        <translation>ディスプレイ</translation>
    </message>
    <message>
        <source>Audio</source>
        <translation>オーディオ</translation>
    </message>
    <message>
        <source>USB</source>
        <translation>USB</translation>
    </message>
    <message>
        <source>Input</source>
        <translation>入力</translation>
    </message>
    <message>
        <source>Camera</source>
        <translation>カメラ</translation>
    </message>
    <message>
        <source>Bridges and controllers</source>
        <translation>ブリッジとコントローラー</translation>
    </message>
    <message>
        <source>Buses</source>
        <translation>バス</translation>
    </message>
    <message>
        <source>Power</source>
        <translation>電源</translation>
    </message>
    <message>
        <source>Sensors</source>
        <translation>センサー</translation>
    </message>
    <message>
        <source>Other</source>
        <translation>その他</translation>
    </message>
    <message>
        <source>Date</source>
        <translation>日付</translation>
    </message>
    <message>
        <source>Motherboard %1 %2</source>
        <translation>マザーボード %1 %2</translation>
    </message>
    <message>
        <source>Version</source>
        <translation>バージョン</translation>
    </message>
    <message>
        <source>Serial number</source>
        <translation>シリアル番号</translation>
    </message>
    <message>
        <source>Socket %1</source>
        <translation>ソケット %1</translation>
    </message>
    <message>
        <source>Model</source>
        <translation>モデル</translation>
    </message>
    <message>
        <source>Maximum frequency</source>
        <translation>最大周波数</translation>
    </message>
    <message>
        <source>Current frequency</source>
        <translation>現在の周波数</translation>
    </message>
    <message>
        <source>External clock</source>
        <translation>外部クロック</translation>
    </message>
    <message>
        <source>Memory array</source>
        <translation>メモリーアレイ</translation>
    </message>
    <message>
        <source>Maximum capacity</source>
        <translation>最大容量</translation>
    </message>
    <message>
        <source>Slots</source>
        <translation>スロット数</translation>
    </message>
    <message>
        <source>yes</source>
        <translation>はい</translation>
    </message>
    <message>
        <source>no</source>
        <translation>いいえ</translation>
    </message>
    <message>
        <source>Empty slot %1</source>
        <translation>空きスロット %1</translation>
    </message>
    <message>
        <source>Manufacturer</source>
        <translation>製造元</translation>
    </message>
    <message>
        <source>Part number</source>
        <translation>部品番号</translation>
    </message>
    <message>
        <source>Form factor</source>
        <translation>フォームファクター</translation>
    </message>
    <message>
        <source>Maximum speed</source>
        <translation>最大速度</translation>
    </message>
    <message>
        <source>Configured speed</source>
        <translation>設定速度</translation>
    </message>
    <message>
        <source>Voltage</source>
        <translation>電圧</translation>
    </message>
    <message>
        <source>Bank</source>
        <translation>バンク</translation>
    </message>
    <message>
        <source>Ranks</source>
        <translation>ランク数</translation>
    </message>
    <message>
        <source>Slot %1</source>
        <translation>スロット %1</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>種類</translation>
    </message>
    <message>
        <source>State</source>
        <translation>状態</translation>
    </message>
    <message>
        <source>in use</source>
        <translation>使用中</translation>
    </message>
    <message>
        <source>Architecture</source>
        <translation>アーキテクチャ</translation>
    </message>
    <message>
        <source>Chassis</source>
        <translation>筐体</translation>
    </message>
    <message>
        <source>Family</source>
        <translation>ファミリー</translation>
    </message>
    <message>
        <source>Reference</source>
        <translation>リファレンス</translation>
    </message>
    <message>
        <source>Motherboard</source>
        <translation>マザーボード</translation>
    </message>
    <message>
        <source>Release</source>
        <translation>リリース</translation>
    </message>
    <message>
        <source>Controller firmware</source>
        <translation>コントローラーのファームウェア</translation>
    </message>
    <message>
        <source>Boot mode</source>
        <translation>起動モード</translation>
    </message>
    <message>
        <source>ACPI tables</source>
        <translation>ACPI テーブル</translation>
    </message>
    <message>
        <source>Vendor</source>
        <translation>ベンダー</translation>
    </message>
    <message>
        <source>Family, model, stepping</source>
        <translation>ファミリー、モデル、ステッピング</translation>
    </message>
    <message>
        <source>Microcode</source>
        <translation>マイクロコード</translation>
    </message>
    <message>
        <source>Address sizes</source>
        <translation>アドレスサイズ</translation>
    </message>
    <message>
        <source>Notable features</source>
        <translation>主な機能</translation>
    </message>
    <message>
        <source>Hardware bugs</source>
        <translation>ハードウェアのバグ</translation>
    </message>
    <message>
        <source>All flags</source>
        <translation>全フラグ</translation>
    </message>
    <message>
        <source>Cores, threads</source>
        <translation>コア、スレッド</translation>
    </message>
    <message>
        <source>%1 cores, %2 threads (%3)</source>
        <translation>%1 コア、%2 スレッド (%3)</translation>
    </message>
    <message>
        <source>Performance cores</source>
        <translation>高性能コア</translation>
    </message>
    <message>
        <source>Efficient cores</source>
        <translation>高効率コア</translation>
    </message>
    <message>
        <source>Processors</source>
        <translation>プロセッサー</translation>
    </message>
    <message>
        <source>Cache L%1 %2, %3</source>
        <translation>キャッシュ L%1 %2、%3</translation>
    </message>
    <message>
        <source>Associativity</source>
        <translation>連想度</translation>
    </message>
    <message>
        <source>Sets</source>
        <translation>セット数</translation>
    </message>
    <message>
        <source>Line</source>
        <translation>ライン</translation>
    </message>
    <message>
        <source>NUMA node %1</source>
        <translation>NUMA ノード %1</translation>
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
        <translation>メモリーコントローラー %1</translation>
    </message>
    <message>
        <source>Corrected errors</source>
        <translation>訂正済みエラー</translation>
    </message>
    <message>
        <source>Uncorrected errors</source>
        <translation>訂正不能エラー</translation>
    </message>
    <message>
        <source>Class</source>
        <translation>クラス</translation>
    </message>
    <message>
        <source>Identifier</source>
        <translation>識別子</translation>
    </message>
    <message>
        <source>Subsystem</source>
        <translation>サブシステム</translation>
    </message>
    <message>
        <source>PCI Express link</source>
        <translation>PCI Express リンク</translation>
    </message>
    <message>
        <source>%1 x%2 (maximum: %3 x%4)</source>
        <translation>%1 x%2（最大: %3 x%4）</translation>
    </message>
    <message>
        <source>%1 vectors</source>
        <translation>ベクター %1 個</translation>
    </message>
    <message>
        <source>IOMMU group</source>
        <translation>IOMMU グループ</translation>
    </message>
    <message>
        <source>NUMA node</source>
        <translation>NUMA ノード</translation>
    </message>
    <message>
        <source>Power state</source>
        <translation>電源状態</translation>
    </message>
    <message>
        <source>Memory regions</source>
        <translation>メモリー領域</translation>
    </message>
    <message>
        <source>Corrected PCIe errors</source>
        <translation>訂正済み PCIe エラー</translation>
    </message>
    <message>
        <source>Declared name</source>
        <translation>宣言された名前</translation>
    </message>
    <message>
        <source>USB version</source>
        <translation>USB バージョン</translation>
    </message>
    <message>
        <source>Speed</source>
        <translation>速度</translation>
    </message>
    <message>
        <source>Maximum power</source>
        <translation>最大電力</translation>
    </message>
    <message>
        <source>Power management</source>
        <translation>電源管理</translation>
    </message>
    <message>
        <source>Interface %1</source>
        <translation>インターフェース %1</translation>
    </message>
    <message>
        <source>class %1, driver %2</source>
        <translation>クラス %1、ドライバー %2</translation>
    </message>
    <message>
        <source>Technology</source>
        <translation>テクノロジー</translation>
    </message>
    <message>
        <source>rotating disk</source>
        <translation>回転ディスク</translation>
    </message>
    <message>
        <source>solid state</source>
        <translation>ソリッドステート</translation>
    </message>
    <message>
        <source>Removable</source>
        <translation>リムーバブル</translation>
    </message>
    <message>
        <source>Sectors</source>
        <translation>セクター</translation>
    </message>
    <message>
        <source>%1 B logical, %2 B physical</source>
        <translation>論理 %1 B、物理 %2 B</translation>
    </message>
    <message>
        <source>I/O scheduler</source>
        <translation>I/O スケジューラー</translation>
    </message>
    <message>
        <source>Hardware queues</source>
        <translation>ハードウェアキュー</translation>
    </message>
    <message>
        <source>Queue depth</source>
        <translation>キュー深度</translation>
    </message>
    <message>
        <source>Write cache</source>
        <translation>ライトキャッシュ</translation>
    </message>
    <message>
        <source>Partitions</source>
        <translation>パーティション</translation>
    </message>
    <message>
        <source>Built on</source>
        <translation>構成元</translation>
    </message>
    <message>
        <source>virtual</source>
        <translation>仮想</translation>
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
        <translation>アドレス</translation>
    </message>
    <message>
        <source>Queues</source>
        <translation>キュー</translation>
    </message>
    <message>
        <source>Transmit queue length</source>
        <translation>送信キュー長</translation>
    </message>
    <message>
        <source>Preferred mode</source>
        <translation>優先モード</translation>
    </message>
    <message>
        <source>Year</source>
        <translation>年</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>サイズ</translation>
    </message>
    <message>
        <source>Sound card %1</source>
        <translation>サウンドカード %1</translation>
    </message>
    <message>
        <source>Physical location</source>
        <translation>物理的な場所</translation>
    </message>
    <message>
        <source>Event nodes</source>
        <translation>イベントノード</translation>
    </message>
    <message>
        <source>Connected</source>
        <translation>接続済み</translation>
    </message>
    <message>
        <source>Charge</source>
        <translation>充電残量</translation>
    </message>
    <message>
        <source>Cycles</source>
        <translation>充放電サイクル</translation>
    </message>
    <message>
        <source>Battery health</source>
        <translation>バッテリーの劣化状態</translation>
    </message>
    <message>
        <source>Chemistry</source>
        <translation>化学組成</translation>
    </message>
    <message>
        <source>Power limits %1</source>
        <translation>電力制限 %1</translation>
    </message>
    <message>
        <source>Thermal zone %1</source>
        <translation>サーマルゾーン %1</translation>
    </message>
    <message>
        <source>Temperature</source>
        <translation>温度</translation>
    </message>
    <message>
        <source>Policy</source>
        <translation>ポリシー</translation>
    </message>
    <message>
        <source>Description</source>
        <translation>説明</translation>
    </message>
    <message>
        <source>Random number generator</source>
        <translation>乱数生成器</translation>
    </message>
    <message>
        <source>Current source</source>
        <translation>現在のソース</translation>
    </message>
    <message>
        <source>Available sources</source>
        <translation>利用可能なソース</translation>
    </message>
    <message>
        <source>Groups</source>
        <translation>グループ</translation>
    </message>
    <message>
        <source>Bus</source>
        <translation>バス</translation>
    </message>
    <message>
        <source>Hardware inventory</source>
        <translation>ハードウェア一覧</translation>
    </message>
    <message>
        <source>Driver</source>
        <translation>ドライバー</translation>
    </message>
    <message>
        <source>Kernel panic</source>
        <translation>カーネルパニック</translation>
    </message>
    <message>
        <source>Kernel oops</source>
        <translation>カーネル oops</translation>
    </message>
    <message>
        <source>Kernel warning</source>
        <translation>カーネル警告</translation>
    </message>
    <message>
        <source>Soft lockup</source>
        <translation>ソフトロックアップ</translation>
    </message>
    <message>
        <source>Hard lockup</source>
        <translation>ハードロックアップ</translation>
    </message>
    <message>
        <source>Hung task</source>
        <translation>ハングタスク</translation>
    </message>
    <message>
        <source>RCU stall</source>
        <translation>RCU ストール</translation>
    </message>
    <message>
        <source>Out of memory</source>
        <translation>メモリー不足</translation>
    </message>
    <message>
        <source>I/O error</source>
        <translation>I/O エラー</translation>
    </message>
    <message>
        <source>File system error</source>
        <translation>ファイルシステムエラー</translation>
    </message>
    <message>
        <source>Hardware error</source>
        <translation>ハードウェアエラー</translation>
    </message>
    <message>
        <source>Program crash</source>
        <translation>プログラムのクラッシュ</translation>
    </message>
    <message>
        <source>Thermal throttling</source>
        <translation>サーマルスロットリング</translation>
    </message>
    <message>
        <source>Firmware problem</source>
        <translation>ファームウェアの問題</translation>
    </message>
    <message>
        <source>Network link down</source>
        <translation>ネットワークリンク切断</translation>
    </message>
    <message>
        <source>USB error</source>
        <translation>USB エラー</translation>
    </message>
    <message>
        <source>Access denied by the LSM</source>
        <translation>LSM によるアクセス拒否</translation>
    </message>
    <message>
        <source>Invalid regular expression: %1</source>
        <translation>無効な正規表現: %1</translation>
    </message>
    <message>
        <source>Unknown level: %1</source>
        <translation>不明なレベル: %1</translation>
    </message>
    <message>
        <source>Unknown problem: %1</source>
        <translation>不明な問題: %1</translation>
    </message>
    <message>
        <source>A number of seconds is expected: %1</source>
        <translation>秒数を指定してください: %1</translation>
    </message>
    <message>
        <source>journald is not used by this system</source>
        <translation>このシステムは journald を使用していません</translation>
    </message>
    <message>
        <source>Kernel messages of this boot (journald)</source>
        <translation>今回の起動のカーネルメッセージ (journald)</translation>
    </message>
    <message>
        <source>Kernel messages of the previous boot (journald)</source>
        <translation>前回の起動のカーネルメッセージ (journald)</translation>
    </message>
    <message>
        <source>Services started during this boot (journald)</source>
        <translation>今回の起動中に開始されたサービス (journald)</translation>
    </message>
    <message>
        <source>Boot duration by service (systemd-analyze)</source>
        <translation>サービス別の起動時間 (systemd-analyze)</translation>
    </message>
    <message>
        <source>systemd is not used by this system</source>
        <translation>このシステムは systemd を使用していません</translation>
    </message>
    <message>
        <source>Kernel messages saved at boot (Debian, Ubuntu, Mint, Gentoo)</source>
        <translation>起動時に保存されたカーネルメッセージ (Debian, Ubuntu, Mint, Gentoo)</translation>
    </message>
    <message>
        <source>Console messages of the boot (Fedora, Red Hat, Ubuntu)</source>
        <translation>起動時のコンソールメッセージ (Fedora, Red Hat, Ubuntu)</translation>
    </message>
    <message>
        <source>Services started by OpenRC (Gentoo)</source>
        <translation>OpenRC が開始したサービス (Gentoo)</translation>
    </message>
    <message>
        <source>only root can read this file</source>
        <translation>このファイルは root だけが読み取れます</translation>
    </message>
    <message>
        <source>the file is empty</source>
        <translation>ファイルは空です</translation>
    </message>
    <message>
        <source>the file does not exist</source>
        <translation>ファイルが存在しません</translation>
    </message>
    <message>
        <source>The journal could not be read.</source>
        <translation>ジャーナルを読み取れませんでした。</translation>
    </message>
    <message>
        <source>(root only)</source>
        <translation>（root のみ）</translation>
    </message>
    <message>
        <source>Heap</source>
        <translation>ヒープ</translation>
    </message>
    <message>
        <source>Stack</source>
        <translation>スタック</translation>
    </message>
    <message>
        <source>Anonymous</source>
        <translation>匿名</translation>
    </message>
    <message>
        <source>Program</source>
        <translation>プログラム</translation>
    </message>
    <message>
        <source>Library</source>
        <translation>ライブラリ</translation>
    </message>
    <message>
        <source>File</source>
        <translation>ファイル</translation>
    </message>
    <message>
        <source>Shared memory</source>
        <translation>共有メモリー</translation>
    </message>
    <message>
        <source>Device</source>
        <translation>デバイス</translation>
    </message>
    <message>
        <source>Kernel</source>
        <translation>カーネル</translation>
    </message>
    <message>
        <source>This file blocks, or reading it consumes its content.</source>
        <translation>このファイルは読み取りがブロックされるか、読むと内容が消費されます。</translation>
    </message>
    <message>
        <source>This file gives access to raw memory.</source>
        <translation>このファイルは物理メモリーへの直接アクセスを許可します。</translation>
    </message>
    <message>
        <source>voluntary or none</source>
        <translation>voluntary または none</translation>
    </message>
    <message>
        <source>Mandatory access control with labels and a type enforcement policy</source>
        <translation>ラベルと型強制ポリシーによる強制アクセス制御</translation>
    </message>
    <message>
        <source>Mode</source>
        <translation>モード</translation>
    </message>
    <message>
        <source>Policy version</source>
        <translation>ポリシーバージョン</translation>
    </message>
    <message>
        <source>Mandatory access control with one profile per program</source>
        <translation>プログラムごとのプロファイルによる強制アクセス制御</translation>
    </message>
    <message>
        <source>Profiles in enforce mode</source>
        <translation>enforce モードのプロファイル</translation>
    </message>
    <message>
        <source>Profiles in complain mode</source>
        <translation>complain モードのプロファイル</translation>
    </message>
    <message>
        <source>Profiles</source>
        <translation>プロファイル</translation>
    </message>
    <message>
        <source>Simplified mandatory access control with labels, used by embedded systems</source>
        <translation>組み込みシステムで使われる、ラベルによる簡易な強制アクセス制御</translation>
    </message>
    <message>
        <source>Rules</source>
        <translation>ルール</translation>
    </message>
    <message>
        <source>Ambient label</source>
        <translation>アンビエントラベル</translation>
    </message>
    <message>
        <source>Mandatory access control based on the path of the programs</source>
        <translation>プログラムのパスに基づく強制アクセス制御</translation>
    </message>
    <message>
        <source>Out-of-tree hardening patch: RBAC, memory protections, restrictions of chroot</source>
        <translation>ツリー外の堅牢化パッチ: RBAC、メモリー保護、chroot の制限</translation>
    </message>
    <message>
        <source>Configuration locked</source>
        <translation>設定はロック済み</translation>
    </message>
    <message>
        <source>Restricts ptrace between the processes of a user</source>
        <translation>同一ユーザーのプロセス間の ptrace を制限します</translation>
    </message>
    <message>
        <source>Sandbox that a program without privilege applies to itself</source>
        <translation>特権のないプログラムが自身に適用するサンドボックス</translation>
    </message>
    <message>
        <source>Prevents root from modifying the running kernel</source>
        <translation>root による実行中カーネルの改変を防ぎます</translation>
    </message>
    <message>
        <source>Level</source>
        <translation>レベル</translation>
    </message>
    <message>
        <source>Security policies written as eBPF programs</source>
        <translation>eBPF プログラムとして記述するセキュリティポリシー</translation>
    </message>
    <message>
        <source>Restricts the identity changes allowed by CAP_SETUID</source>
        <translation>CAP_SETUID で許可される ID 変更を制限します</translation>
    </message>
    <message>
        <source>Kernel files are only loaded from one trusted file system</source>
        <translation>カーネル関連ファイルは信頼できる 1 つのファイルシステムからのみ読み込まれます</translation>
    </message>
    <message>
        <source>Integrity policy: only verified files can be executed</source>
        <translation>整合性ポリシー: 検証済みのファイルのみ実行できます</translation>
    </message>
    <message>
        <source>Measures and verifies the integrity of files</source>
        <translation>ファイルの整合性を測定・検証します</translation>
    </message>
    <message>
        <source>Capabilities</source>
        <translation>ケーパビリティ</translation>
    </message>
    <message>
        <source>Splits the power of root in independent privileges</source>
        <translation>root の権限を独立した特権に分割します</translation>
    </message>
    <message>
        <source>The firmware only starts signed boot loaders and kernels.</source>
        <translation>ファームウェアは署名されたブートローダーとカーネルだけを起動します。</translation>
    </message>
    <message>
        <source>Signed modules only</source>
        <translation>署名済みモジュールのみ</translation>
    </message>
    <message>
        <source>An unsigned module cannot be loaded.</source>
        <translation>未署名のモジュールは読み込めません。</translation>
    </message>
    <message>
        <source>Address space layout randomization of the processes.</source>
        <translation>プロセスのアドレス空間配置のランダム化。</translation>
    </message>
    <message>
        <source>Hides the addresses of the kernel.</source>
        <translation>カーネルのアドレスを隠します。</translation>
    </message>
    <message>
        <source>Reserves the kernel log to administrators.</source>
        <translation>カーネルログを管理者専用にします。</translation>
    </message>
    <message>
        <source>Restricts performance counters for regular users.</source>
        <translation>一般ユーザーのパフォーマンスカウンター使用を制限します。</translation>
    </message>
    <message>
        <source>Regular users cannot load eBPF programs.</source>
        <translation>一般ユーザーは eBPF プログラムを読み込めません。</translation>
    </message>
    <message>
        <source>Protects the eBPF compiler against JIT spraying.</source>
        <translation>eBPF コンパイラーを JIT スプレー攻撃から保護します。</translation>
    </message>
    <message>
        <source>A process cannot read the memory of its siblings.</source>
        <translation>プロセスは兄弟プロセスのメモリーを読み取れません。</translation>
    </message>
    <message>
        <source>The running kernel cannot be replaced.</source>
        <translation>実行中のカーネルは置き換えられません。</translation>
    </message>
    <message>
        <source>Blocks symbolic link attacks in shared directories.</source>
        <translation>共有ディレクトリでのシンボリックリンク攻撃を防ぎます。</translation>
    </message>
    <message>
        <source>Blocks hard link attacks.</source>
        <translation>ハードリンク攻撃を防ぎます。</translation>
    </message>
    <message>
        <source>Blocks attacks on FIFOs in shared directories.</source>
        <translation>共有ディレクトリでの FIFO への攻撃を防ぎます。</translation>
    </message>
    <message>
        <source>Blocks attacks on files in shared directories.</source>
        <translation>共有ディレクトリでのファイルへの攻撃を防ぎます。</translation>
    </message>
    <message>
        <source>Memory of privileged programs is not dumped.</source>
        <translation>特権プログラムのメモリーはダンプされません。</translation>
    </message>
    <message>
        <source>Resists SYN flood attacks.</source>
        <translation>SYN フラッド攻撃に耐えます。</translation>
    </message>
    <message>
        <source>Drops packets with a forged source address.</source>
        <translation>送信元アドレスを偽装したパケットを破棄します。</translation>
    </message>
    <message>
        <source>not supported</source>
        <translation>非対応</translation>
    </message>
    <message numerus="yes">
        <source>%n device(s)</source>
        <translation>
            <numerusform>デバイス %n 個</numerusform>
        </translation>
    </message>
    <message>
        <source>%1 threads</source>
        <translation>%1 スレッド</translation>
    </message>
    <message>
        <source>%1 mounts</source>
        <translation>マウント %1 個</translation>
    </message>
    <message>
        <source>Threads</source>
        <translation>スレッド</translation>
    </message>
    <message>
        <source>Running</source>
        <translation>実行中</translation>
    </message>
    <message>
        <source>Blocked on I/O</source>
        <translation>I/O 待ちでブロック中</translation>
    </message>
    <message>
        <source>Created since the boot</source>
        <translation>起動後の生成数</translation>
    </message>
    <message>
        <source>CPU pressure</source>
        <translation>CPU プレッシャー</translation>
    </message>
    <message>
        <source>Context switches</source>
        <translation>コンテキストスイッチ</translation>
    </message>
    <message>
        <source>Longest run queue delay</source>
        <translation>ランキュー最長遅延</translation>
    </message>
    <message>
        <source>Load average</source>
        <translation>ロードアベレージ</translation>
    </message>
    <message>
        <source>Tickless CPUs</source>
        <translation>ティックレス CPU</translation>
    </message>
    <message>
        <source>Page faults</source>
        <translation>ページフォールト</translation>
    </message>
    <message>
        <source>Major faults</source>
        <translation>メジャーフォールト</translation>
    </message>
    <message>
        <source>%1 open files</source>
        <translation>オープンファイル %1 個</translation>
    </message>
    <message>
        <source>Open files</source>
        <translation>オープンファイル</translation>
    </message>
    <message>
        <source>Cached directory entries</source>
        <translation>キャッシュ済みディレクトリエントリ</translation>
    </message>
    <message>
        <source>%1 segments</source>
        <translation>%1 セグメント</translation>
    </message>
    <message>
        <source>Shared memory segments</source>
        <translation>共有メモリーセグメント</translation>
    </message>
    <message>
        <source>Semaphore arrays</source>
        <translation>セマフォ配列</translation>
    </message>
    <message>
        <source>Message queues</source>
        <translation>メッセージキュー</translation>
    </message>
    <message numerus="yes">
        <source>%n module(s)</source>
        <translation>
            <numerusform>モジュール %n 個</numerusform>
        </translation>
    </message>
    <message>
        <source>Tainted</source>
        <translation>汚染 (tainted)</translation>
    </message>
    <message>
        <source>%1 algorithms</source>
        <translation>アルゴリズム %1 個</translation>
    </message>
    <message>
        <source>Registered algorithms</source>
        <translation>登録済みアルゴリズム</translation>
    </message>
    <message>
        <source>Accelerated</source>
        <translation>アクセラレーション対応</translation>
    </message>
    <message>
        <source>%1 used</source>
        <translation>%1 使用中</translation>
    </message>
    <message>
        <source>Memory pressure</source>
        <translation>メモリープレッシャー</translation>
    </message>
    <message>
        <source>Swap in</source>
        <translation>スワップイン</translation>
    </message>
    <message>
        <source>Swap out</source>
        <translation>スワップアウト</translation>
    </message>
    <message>
        <source>Fragmentation of zone %1</source>
        <translation>ゾーン %1 の断片化</translation>
    </message>
    <message>
        <source>Share of the free memory that cannot provide a 2 MiB page.</source>
        <translation>空きメモリーのうち、2 MiB ページを提供できない割合。</translation>
    </message>
    <message>
        <source>Registered disk file systems</source>
        <translation>登録済みディスクファイルシステム</translation>
    </message>
    <message>
        <source>%1 TCP connections</source>
        <translation>TCP 接続 %1 件</translation>
    </message>
    <message>
        <source>Retransmissions</source>
        <translation>再送</translation>
    </message>
    <message>
        <source>Listen queue overflows</source>
        <translation>listen キューのオーバーフロー</translation>
    </message>
    <message>
        <source>Congestion control</source>
        <translation>輻輳制御</translation>
    </message>
    <message>
        <source>%1 flows</source>
        <translation>%1 フロー</translation>
    </message>
    <message>
        <source>Tracked connections</source>
        <translation>追跡中の接続</translation>
    </message>
    <message>
        <source>Clock event device</source>
        <translation>クロックイベントデバイス</translation>
    </message>
    <message>
        <source>Uptime</source>
        <translation>稼働時間</translation>
    </message>
    <message>
        <source>Interrupts</source>
        <translation>割り込み</translation>
    </message>
    <message>
        <source>Software interrupts</source>
        <translation>ソフトウェア割り込み</translation>
    </message>
    <message>
        <source>CPU time in interrupts</source>
        <translation>割り込み処理の CPU 時間</translation>
    </message>
    <message>
        <source>Default affinity</source>
        <translation>既定のアフィニティ</translation>
    </message>
    <message>
        <source>%1 read, %2 written, %3 busy, %4 ms wait</source>
        <translation>読み込み %1、書き込み %2、ビジー %3、待ち %4 ms</translation>
    </message>
    <message>
        <source>I/O pressure</source>
        <translation>I/O プレッシャー</translation>
    </message>
    <message>
        <source>Packets dropped by the backlog</source>
        <translation>backlog で破棄されたパケット</translation>
    </message>
    <message>
        <source>Exhausted budgets</source>
        <translation>budget の枯渇</translation>
    </message>
    <message>
        <source>%1 modules</source>
        <translation>モジュール %1 個</translation>
    </message>
    <message>
        <source>Loaded modules</source>
        <translation>読み込み済みモジュール</translation>
    </message>
    <message>
        <source>Classes</source>
        <translation>クラス</translation>
    </message>
    <message>
        <source>fixed</source>
        <translation>固定</translation>
    </message>
    <message>
        <source>Frequency driver</source>
        <translation>周波数ドライバー</translation>
    </message>
    <message>
        <source>Governor</source>
        <translation>ガバナー</translation>
    </message>
    <message>
        <source>Energy preference</source>
        <translation>省電力の優先設定</translation>
    </message>
    <message>
        <source>Idle driver</source>
        <translation>アイドルドライバー</translation>
    </message>
    <message>
        <source>Thermal throttling events</source>
        <translation>サーマルスロットリング回数</translation>
    </message>
    <message>
        <source>Sleep modes</source>
        <translation>スリープモード</translation>
    </message>
    <message>
        <source>Idle state %1</source>
        <translation>アイドル状態 %1</translation>
    </message>
    <message>
        <source>Pseudo terminals</source>
        <translation>疑似端末</translation>
    </message>
    <message>
        <source>Consoles</source>
        <translation>コンソール</translation>
    </message>
    <message>
        <source>Line disciplines</source>
        <translation>回線規律 (line discipline)</translation>
    </message>
    <message>
        <source>User</source>
        <translation>ユーザー</translation>
    </message>
    <message>
        <source>I/O wait</source>
        <translation>I/O 待ち</translation>
    </message>
    <message>
        <source>Stolen</source>
        <translation>スチール</translation>
    </message>
    <message>
        <source>Online</source>
        <translation>オンライン</translation>
    </message>
    <message>
        <source>NUMA nodes</source>
        <translation>NUMA ノード数</translation>
    </message>
    <message numerus="yes">
        <source>%n disk(s)</source>
        <translation>
            <numerusform>ディスク %n 台</numerusform>
        </translation>
    </message>
    <message>
        <source>%1 received, %2 sent</source>
        <translation>受信 %1、送信 %2</translation>
    </message>
    <message>
        <source>suspended</source>
        <translation>サスペンド中</translation>
    </message>
    <message>
        <source>load unknown</source>
        <translation>負荷不明</translation>
    </message>
    <message>
        <source>PCI devices</source>
        <translation>PCI デバイス</translation>
    </message>
    <message>
        <source>USB devices</source>
        <translation>USB デバイス</translation>
    </message>
    <message>
        <source>IOMMU groups</source>
        <translation>IOMMU グループ</translation>
    </message>
    <message>
        <source>User space interfaces</source>
        <translation>ユーザー空間インターフェース</translation>
    </message>
    <message>
        <source>Core subsystems</source>
        <translation>コアサブシステム</translation>
    </message>
    <message>
        <source>Internal services</source>
        <translation>内部サービス</translation>
    </message>
    <message>
        <source>Hardware abstraction</source>
        <translation>ハードウェア抽象化</translation>
    </message>
    <message>
        <source>Device drivers</source>
        <translation>デバイスドライバー</translation>
    </message>
    <message>
        <source>Hardware</source>
        <translation>ハードウェア</translation>
    </message>
    <message>
        <source>Processing</source>
        <translation>処理</translation>
    </message>
    <message>
        <source>Devices</source>
        <translation>デバイス</translation>
    </message>
    <message>
        <source>Pseudo file systems that expose the kernel to user space.</source>
        <translation>カーネルをユーザー空間に公開する疑似ファイルシステム。</translation>
    </message>
    <message>
        <source>System calls</source>
        <translation>システムコール</translation>
    </message>
    <message>
        <source>Entry point of every request made by a program.</source>
        <translation>プログラムからのすべての要求の入口。</translation>
    </message>
    <message>
        <source>Virtual memory</source>
        <translation>仮想メモリー</translation>
    </message>
    <message>
        <source>Address space of each process: mmap, page tables and page faults.</source>
        <translation>各プロセスのアドレス空間: mmap、ページテーブル、ページフォールト。</translation>
    </message>
    <message>
        <source>Common interface of every file system: open, read, write and their caches.</source>
        <translation>すべてのファイルシステム共通のインターフェース: open、read、write とそのキャッシュ。</translation>
    </message>
    <message>
        <source>Programming interface of the network.</source>
        <translation>ネットワークのプログラミングインターフェース。</translation>
    </message>
    <message>
        <source>Terminals</source>
        <translation>端末</translation>
    </message>
    <message>
        <source>Consoles, serial lines, pseudo terminals and their line disciplines.</source>
        <translation>コンソール、シリアル回線、疑似端末とその回線規律。</translation>
    </message>
    <message>
        <source>Linux Security Modules: every sensitive operation asks for their approval.</source>
        <translation>Linux Security Modules: 機密性の高い操作はすべて承認を求めます。</translation>
    </message>
    <message>
        <source>Creation, signals and end of processes and threads.</source>
        <translation>プロセスとスレッドの生成、シグナル、終了。</translation>
    </message>
    <message>
        <source>Paging and reclaim</source>
        <translation>ページングと回収</translation>
    </message>
    <message>
        <source>Finds free memory: page replacement, swap, compaction and the OOM killer.</source>
        <translation>空きメモリーを確保: ページ置換、スワップ、コンパクション、OOM killer。</translation>
    </message>
    <message>
        <source>File systems</source>
        <translation>ファイルシステム</translation>
    </message>
    <message>
        <source>Organization of the files on the disks, or on the network.</source>
        <translation>ディスク上またはネットワーク上のファイルの編成。</translation>
    </message>
    <message>
        <source>Protocols</source>
        <translation>プロトコル</translation>
    </message>
    <message>
        <source>TCP, UDP, IP and their congestion control.</source>
        <translation>TCP、UDP、IP とその輻輳制御。</translation>
    </message>
    <message>
        <source>Communication between processes: shared memory, semaphores, queues, futexes.</source>
        <translation>プロセス間通信: 共有メモリー、セマフォ、キュー、futex。</translation>
    </message>
    <message>
        <source>Tracing and eBPF</source>
        <translation>トレースと eBPF</translation>
    </message>
    <message>
        <source>ftrace, perf events, kprobes and eBPF programs.</source>
        <translation>ftrace、perf events、kprobes、eBPF プログラム。</translation>
    </message>
    <message>
        <source>Process scheduler</source>
        <translation>プロセススケジューラー</translation>
    </message>
    <message>
        <source>Chooses the task of each CPU: EEVDF or CFS, real-time and deadline classes.</source>
        <translation>各 CPU のタスクを選択: EEVDF または CFS、リアルタイムと deadline クラス。</translation>
    </message>
    <message>
        <source>Page cache</source>
        <translation>ページキャッシュ</translation>
    </message>
    <message>
        <source>Keeps the content of files in memory and writes it back later.</source>
        <translation>ファイル内容をメモリーに保持し、後で書き戻します。</translation>
    </message>
    <message>
        <source>Cryptography</source>
        <translation>暗号</translation>
    </message>
    <message>
        <source>Algorithms used by dm-crypt, IPsec, WireGuard and module signatures.</source>
        <translation>dm-crypt、IPsec、WireGuard、モジュール署名で使うアルゴリズム。</translation>
    </message>
    <message>
        <source>Packet filtering, address translation and connection tracking.</source>
        <translation>パケットフィルタリング、アドレス変換、コネクション追跡。</translation>
    </message>
    <message>
        <source>Device model</source>
        <translation>デバイスモデル</translation>
    </message>
    <message>
        <source>Buses, classes, drivers and loadable modules.</source>
        <translation>バス、クラス、ドライバー、ローダブルモジュール。</translation>
    </message>
    <message>
        <source>Time</source>
        <translation>時間</translation>
    </message>
    <message>
        <source>Clock sources, high resolution timers and the tick.</source>
        <translation>クロックソース、高分解能タイマー、ティック。</translation>
    </message>
    <message>
        <source>Hardware interrupts, software interrupts and workqueues.</source>
        <translation>ハードウェア割り込み、ソフトウェア割り込み、ワークキュー。</translation>
    </message>
    <message>
        <source>Allocators</source>
        <translation>アロケーター</translation>
    </message>
    <message>
        <source>Buddy allocator of physical pages and SLUB allocator of objects.</source>
        <translation>物理ページのバディアロケーターと、オブジェクトの SLUB アロケーター。</translation>
    </message>
    <message>
        <source>Block layer</source>
        <translation>ブロック層</translation>
    </message>
    <message>
        <source>Merges and dispatches disk requests to the hardware queues.</source>
        <translation>ディスクリクエストをマージし、ハードウェアキューに送ります。</translation>
    </message>
    <message>
        <source>Packet scheduler</source>
        <translation>パケットスケジューラー</translation>
    </message>
    <message>
        <source>Queues packets before the adapter, and processes the received ones.</source>
        <translation>アダプターの手前でパケットをキューに入れ、受信パケットを処理します。</translation>
    </message>
    <message>
        <source>Frequencies, idle states, sleep and temperature limits.</source>
        <translation>周波数、アイドル状態、スリープ、温度制限。</translation>
    </message>
    <message>
        <source>Universal Serial Bus stack and its class drivers.</source>
        <translation>USB スタックとそのクラスドライバー。</translation>
    </message>
    <message>
        <source>Sound cards and codecs.</source>
        <translation>サウンドカードとコーデック。</translation>
    </message>
    <message>
        <source>Order of the disk requests: none, mq-deadline, kyber or bfq.</source>
        <translation>ディスクリクエストの順序: none、mq-deadline、kyber、bfq。</translation>
    </message>
    <message>
        <source>Disk drivers</source>
        <translation>ディスクドライバー</translation>
    </message>
    <message>
        <source>NVMe, SATA, SCSI, MMC and virtio drivers.</source>
        <translation>NVMe、SATA、SCSI、MMC、virtio のドライバー。</translation>
    </message>
    <message>
        <source>Network drivers</source>
        <translation>ネットワークドライバー</translation>
    </message>
    <message>
        <source>Ethernet, Wi-Fi and virtual interfaces.</source>
        <translation>Ethernet、Wi-Fi、仮想インターフェース。</translation>
    </message>
    <message>
        <source>Direct Rendering Manager: displays and graphics processors.</source>
        <translation>Direct Rendering Manager: ディスプレイとグラフィックプロセッサー。</translation>
    </message>
    <message>
        <source>Buses and sensors</source>
        <translation>バスとセンサー</translation>
    </message>
    <message>
        <source>PCI Express, USB controllers, IOMMU and temperature sensors.</source>
        <translation>PCI Express、USB コントローラー、IOMMU、温度センサー。</translation>
    </message>
    <message>
        <source>Cores, threads, registers and caches.</source>
        <translation>コア、スレッド、レジスター、キャッシュ。</translation>
    </message>
    <message>
        <source>Physical memory, address translation and TLB.</source>
        <translation>物理メモリー、アドレス変換、TLB。</translation>
    </message>
    <message>
        <source>Disks</source>
        <translation>ディスク</translation>
    </message>
    <message>
        <source>Physical storage devices.</source>
        <translation>物理ストレージデバイス。</translation>
    </message>
    <message>
        <source>Network adapters</source>
        <translation>ネットワークアダプター</translation>
    </message>
    <message>
        <source>Physical network devices and their traffic.</source>
        <translation>物理ネットワークデバイスとそのトラフィック。</translation>
    </message>
    <message>
        <source>GPU and inputs</source>
        <translation>GPU と入力</translation>
    </message>
    <message>
        <source>Graphics processors and input devices.</source>
        <translation>グラフィックプロセッサーと入力デバイス。</translation>
    </message>
    <message>
        <source>modprobe refused the operation.</source>
        <translation>modprobe が操作を拒否しました。</translation>
    </message>
    <message>
        <source>Invalid module name.</source>
        <translation>無効なモジュール名です。</translation>
    </message>
    <message>
        <source>Invalid module parameter: %1</source>
        <translation>無効なモジュールパラメーター: %1</translation>
    </message>
    <message>
        <source>Invalid parameter name: %1</source>
        <translation>無効なパラメーター名: %1</translation>
    </message>
    <message>
        <source>The value of %1 must be a single line that is not empty.</source>
        <translation>%1 の値は、空でない 1 行にしてください。</translation>
    </message>
    <message>
        <source>%1 expects a whole number, not &quot;%2&quot;.</source>
        <translation>%1 には整数が必要です。&quot;%2&quot; は指定できません。</translation>
    </message>
    <message>
        <source>%1 must be between %2 and %3.</source>
        <translation>%1 は %2 から %3 の範囲にしてください。</translation>
    </message>
    <message>
        <source>%1 only accepts 0 or 1.</source>
        <translation>%1 に指定できるのは 0 か 1 だけです。</translation>
    </message>
    <message>
        <source>%1 only accepts: %2.</source>
        <translation>%1 に指定できるのは次の値だけです: %2。</translation>
    </message>
    <message>
        <source>The process is not identified.</source>
        <translation>プロセスが特定できません。</translation>
    </message>
    <message>
        <source>The nice value must be between -20 and 19.</source>
        <translation>nice 値は -20 から 19 の範囲にしてください。</translation>
    </message>
    <message>
        <source>The real-time priority must be between 1 and 99.</source>
        <translation>リアルタイム優先度は 1 から 99 の範囲にしてください。</translation>
    </message>
    <message>
        <source>SCHED_DEADLINE needs: 1024 ns ≤ runtime ≤ deadline ≤ period.</source>
        <translation>SCHED_DEADLINE の条件: 1024 ns ≤ runtime ≤ deadline ≤ period。</translation>
    </message>
    <message>
        <source>SCHED_DEADLINE applies to a single thread.</source>
        <translation>SCHED_DEADLINE は単一のスレッドに適用します。</translation>
    </message>
    <message>
        <source>The kernel does not accept an affinity with SCHED_DEADLINE.</source>
        <translation>カーネルは SCHED_DEADLINE でのアフィニティ指定を受け付けません。</translation>
    </message>
    <message>
        <source>This scheduling policy cannot be selected.</source>
        <translation>このスケジューリングポリシーは選択できません。</translation>
    </message>
    <message>
        <source>The process %1 does not exist anymore.</source>
        <translation>プロセス %1 はもう存在しません。</translation>
    </message>
    <message>
        <source>The processors of the task %1 could not be changed: %2</source>
        <translation>タスク %1 のプロセッサーを変更できませんでした: %2</translation>
    </message>
    <message>
        <source>The policy of the task %1 could not be changed: %2</source>
        <translation>タスク %1 のポリシーを変更できませんでした: %2</translation>
    </message>
    <message>
        <source>%1 is not in the list of the settings that can be changed.</source>
        <translation>%1 は変更可能な設定の一覧にありません。</translation>
    </message>
    <message>
        <source>Unknown transaction: %1</source>
        <translation>不明なトランザクション: %1</translation>
    </message>
    <message>
        <source>The transaction %1 is damaged.</source>
        <translation>トランザクション %1 は破損しています。</translation>
    </message>
    <message>
        <source>The number of changes is not valid.</source>
        <translation>変更の数が正しくありません。</translation>
    </message>
    <message>
        <source>%1 is protected, because it can run programs as root or has no lasting value.</source>
        <translation>%1 は保護されています。root としてプログラムを実行できるか、持続する値を持たないためです。</translation>
    </message>
    <message>
        <source>%1 cannot be kept after a reboot, because its name can change.</source>
        <translation>%1 は名前が変わる可能性があるため、再起動後も保持することはできません。</translation>
    </message>
    <message>
        <source>%1 appears twice.</source>
        <translation>%1 が 2 回指定されています。</translation>
    </message>
    <message>
        <source>The kernel ignored the new value of %1.</source>
        <translation>カーネルは %1 の新しい値を無視しました。</translation>
    </message>
    <message>
        <source>The previous values could not all be restored: %1</source>
        <translation>以前の値をすべては復元できませんでした: %1</translation>
    </message>
    <message>
        <source>This transaction was already undone.</source>
        <translation>このトランザクションはすでに取り消されています。</translation>
    </message>
</context>
<context>
    <name>QObject</name>
    <message>
        <source>Critical</source>
        <translation>重大</translation>
    </message>
    <message>
        <source>Warning</source>
        <translation>警告</translation>
    </message>
    <message>
        <source>Information</source>
        <translation>情報</translation>
    </message>
    <message>
        <source>Use of the computer</source>
        <translation>コンピューターの用途</translation>
    </message>
    <message>
        <source>Apply the settings</source>
        <translation>設定を適用</translation>
    </message>
    <message>
        <source>The changes are applied together, verified and recorded. They can be undone in the history.</source>
        <translation>変更はまとめて適用され、検証・記録されます。履歴から取り消せます。</translation>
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
        <translation>はい</translation>
    </message>
    <message>
        <source>no: its name can change</source>
        <translation>不可: 名前が変わる可能性</translation>
    </message>
    <message>
        <source>no: ends with the process</source>
        <translation>不可: プロセス終了で失効</translation>
    </message>
    <message>
        <source>Setting</source>
        <translation>設定</translation>
    </message>
    <message>
        <source>Current</source>
        <translation>現在</translation>
    </message>
    <message>
        <source>New</source>
        <translation>新規</translation>
    </message>
    <message>
        <source>Risk</source>
        <translation>リスク</translation>
    </message>
    <message>
        <source>Can be kept</source>
        <translation>保持可能</translation>
    </message>
    <message>
        <source>Attention: one of these settings cannot be undone before the next reboot.</source>
        <translation>注意: これらの設定のうち 1 つは、次の再起動まで元に戻せません。</translation>
    </message>
    <message>
        <source>Keep these settings after a reboot</source>
        <translation>再起動後もこの設定を保持する</translation>
    </message>
    <message>
        <source>Writes them to /etc/sysctl.d and /etc/tmpfiles.d. Try them for some time first.</source>
        <translation>/etc/sysctl.d と /etc/tmpfiles.d に書き込みます。まずしばらく試してください。</translation>
    </message>
    <message>
        <source>Apply</source>
        <translation>適用</translation>
    </message>
    <message>
        <source>The settings were applied.</source>
        <translation>設定を適用しました。</translation>
    </message>
    <message>
        <source>Scheduling of %1</source>
        <translation>%1 のスケジューリング</translation>
    </message>
    <message>
        <source>Every thread of the process</source>
        <translation>プロセスの全スレッド</translation>
    </message>
    <message>
        <source>Policy</source>
        <translation>ポリシー</translation>
    </message>
    <message>
        <source>Nice value</source>
        <translation>nice 値</translation>
    </message>
    <message>
        <source>Real-time priority</source>
        <translation>リアルタイム優先度</translation>
    </message>
    <message>
        <source>Runtime</source>
        <translation>ランタイム</translation>
    </message>
    <message>
        <source>Deadline</source>
        <translation>デッドライン</translation>
    </message>
    <message>
        <source>Period</source>
        <translation>周期</translation>
    </message>
    <message>
        <source>Allowed CPUs</source>
        <translation>許可する CPU</translation>
    </message>
    <message>
        <source>Fair sharing between ordinary tasks.</source>
        <translation>通常のタスク間の公平な分配。</translation>
    </message>
    <message>
        <source>For long computations: fewer preemptions, and slower reactions.</source>
        <translation>長い計算向け: プリエンプションが減り、応答は遅くなります。</translation>
    </message>
    <message>
        <source>Runs only when nothing else needs the processor.</source>
        <translation>他にプロセッサーを必要とするものがないときだけ実行します。</translation>
    </message>
    <message>
        <source>Real time: runs until it sleeps. An endless loop freezes its processor.</source>
        <translation>リアルタイム: スリープするまで実行します。無限ループはプロセッサーを固まらせます。</translation>
    </message>
    <message>
        <source>Real time: tasks of the same priority take turns.</source>
        <translation>リアルタイム: 同じ優先度のタスクが順番に実行されます。</translation>
    </message>
    <message>
        <source>Real time: the kernel guarantees the runtime in each period, and refuses an impossible load.</source>
        <translation>リアルタイム: カーネルは各周期のランタイムを保証し、不可能な負荷は拒否します。</translation>
    </message>
    <message>
        <source>The list of CPUs is not valid. Example: 0-3,8</source>
        <translation>CPU のリストが正しくありません。例: 0-3,8</translation>
    </message>
    <message>
        <source>The scheduling was changed until the process ends.</source>
        <translation>スケジューリングを変更しました。プロセス終了まで有効です。</translation>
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
        <translation>Linux Kernel Explorer について</translation>
    </message>
    <message>
        <source>Version %1</source>
        <translation>バージョン %1</translation>
    </message>
    <message>
        <source>Observes, analyzes and tunes the Linux kernel.</source>
        <translation>Linux カーネルを観察、分析、調整します。</translation>
    </message>
    <message>
        <source>Source code on GitHub</source>
        <translation>GitHub のソースコード</translation>
    </message>
    <message>
        <source>MIT license</source>
        <translation>MIT ライセンス</translation>
    </message>
    <message>
        <source>Tux, the Linux mascot, was drawn by Larry Ewing with The GIMP.</source>
        <translation>Linux のマスコット Tux は、Larry Ewing が The GIMP で描きました。</translation>
    </message>
</context>
<context>
    <name>lke::AuditPage</name>
    <message>
        <source>System audit</source>
        <translation>システム診断</translation>
    </message>
    <message>
        <source>Looks at the processes, the memory, the disks and the network, then proposes settings adapted to this computer.</source>
        <translation>プロセス、メモリー、ディスク、ネットワークを調べ、このコンピューターに合った設定を提案します。</translation>
    </message>
    <message>
        <source>Setting</source>
        <translation>設定</translation>
    </message>
    <message>
        <source>Current</source>
        <translation>現在</translation>
    </message>
    <message>
        <source>Proposed</source>
        <translation>提案値</translation>
    </message>
    <message>
        <source>Kept after a reboot</source>
        <translation>再起動後も保持</translation>
    </message>
    <message>
        <source>Apply the selection…</source>
        <translation>選択項目を適用…</translation>
    </message>
    <message>
        <source>Audit again</source>
        <translation>再診断</translation>
    </message>
    <message>
        <source>Repeats the audit with the present activity</source>
        <translation>現在の稼働状況で診断をやり直します</translation>
    </message>
    <message>
        <source>Recommendation</source>
        <translation>推奨事項</translation>
    </message>
    <message>
        <source>Measured</source>
        <translation>測定値</translation>
    </message>
    <message>
        <source>Recommendations</source>
        <translation>推奨事項</translation>
    </message>
    <message>
        <source>Nothing is changed without your confirmation. You can choose to keep the settings after a reboot.</source>
        <translation>確認なしに変更されることはありません。再起動後も設定を保持するかを選べます。</translation>
    </message>
    <message>
        <source>Audit in progress…</source>
        <translation>診断中…</translation>
    </message>
    <message>
        <source>%1 recommendations, %2 of which can be applied here.</source>
        <translation>推奨事項 %1 件、うち %2 件はここで適用できます。</translation>
    </message>
    <message>
        <source>possible</source>
        <translation>可能</translation>
    </message>
    <message>
        <source>impossible: its name can change</source>
        <translation>不可: 名前が変わる可能性</translation>
    </message>
    <message>
        <source>Process %1</source>
        <translation>プロセス %1</translation>
    </message>
    <message>
        <source>until the process ends</source>
        <translation>プロセス終了まで</translation>
    </message>
</context>
<context>
    <name>lke::BottlenecksPage</name>
    <message>
        <source>Bottlenecks</source>
        <translation>ボトルネック</translation>
    </message>
    <message>
        <source>What limits the computer now, for games, for real time and for servers.</source>
        <translation>ゲーム、リアルタイム、サーバー用途で、今このコンピューターを制約しているもの。</translation>
    </message>
    <message>
        <source>Resource</source>
        <translation>リソース</translation>
    </message>
    <message>
        <source>Utilization</source>
        <translation>使用率</translation>
    </message>
    <message>
        <source>Saturation</source>
        <translation>飽和</translation>
    </message>
    <message>
        <source>Errors</source>
        <translation>エラー</translation>
    </message>
    <message>
        <source>Check</source>
        <translation>チェック</translation>
    </message>
    <message>
        <source>State</source>
        <translation>状態</translation>
    </message>
    <message>
        <source>Advice</source>
        <translation>アドバイス</translation>
    </message>
    <message>
        <source>Measure</source>
        <translation>測定</translation>
    </message>
    <message>
        <source>USE method</source>
        <translation>USE メソッド</translation>
    </message>
    <message>
        <source>Utilization, saturation and errors of every resource.</source>
        <translation>すべてのリソースの使用率、飽和、エラー。</translation>
    </message>
    <message>
        <source>Live analysis</source>
        <translation>ライブ分析</translation>
    </message>
    <message>
        <source>Correct…</source>
        <translation>修正…</translation>
    </message>
    <message>
        <source>Readiness</source>
        <translation>準備状況</translation>
    </message>
    <message>
        <source>Measures the wake-up latency, the context switches, the memory and the processors for about six seconds. Close the other programs for a reliable result.</source>
        <translation>起床レイテンシー、コンテキストスイッチ、メモリー、プロセッサーを約 6 秒間測定します。信頼できる結果を得るには、他のプログラムを終了してください。</translation>
    </message>
    <message>
        <source>Measurements</source>
        <translation>測定結果</translation>
    </message>
    <message>
        <source>Limiting factor: %1</source>
        <translation>制約要因: %1</translation>
    </message>
    <message>
        <source>No bottleneck at the moment</source>
        <translation>現在ボトルネックはありません</translation>
    </message>
    <message>
        <source>Open this parameter</source>
        <translation>このパラメーターを開く</translation>
    </message>
    <message>
        <source>%1 % of the checks are satisfied</source>
        <translation>チェックの %1 % を満たしています</translation>
    </message>
    <message>
        <source>Wake-up latency, median</source>
        <translation>起床レイテンシー（中央値）</translation>
    </message>
    <message>
        <source>Wake-up latency, 99 %</source>
        <translation>起床レイテンシー（99 %）</translation>
    </message>
    <message>
        <source>A frame lasts 16.7 ms at 60 Hz, and 6.9 ms at 144 Hz.</source>
        <translation>1 フレームは 60 Hz で 16.7 ms、144 Hz で 6.9 ms です。</translation>
    </message>
    <message>
        <source>Wake-up latency, maximum</source>
        <translation>起床レイテンシー（最大）</translation>
    </message>
    <message>
        <source>Policy of the measurement</source>
        <translation>測定時のポリシー</translation>
    </message>
    <message>
        <source>Context switch</source>
        <translation>コンテキストスイッチ</translation>
    </message>
    <message>
        <source>Memory copy, one thread</source>
        <translation>メモリーコピー（1 スレッド）</translation>
    </message>
    <message>
        <source>Speed with %1 threads</source>
        <translation>%1 スレッドでの速度</translation>
    </message>
    <message>
        <source>%1 times one thread</source>
        <translation>1 スレッドの %1 倍</translation>
    </message>
</context>
<context>
    <name>lke::Chart</name>
    <message>
        <source>Waiting for data</source>
        <translation>データ待ち</translation>
    </message>
</context>
<context>
    <name>lke::DevicesPage</name>
    <message>
        <source>Devices</source>
        <translation>デバイス</translation>
    </message>
    <message>
        <source>Nodes of /dev: the driver behind each one, and the udev rules that configure it.</source>
        <translation>/dev のノード: 背後のドライバーと、設定する udev ルール。</translation>
    </message>
    <message>
        <source>Device</source>
        <translation>デバイス</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>種類</translation>
    </message>
    <message>
        <source>Number</source>
        <translation>番号</translation>
    </message>
    <message>
        <source>Subsystem</source>
        <translation>サブシステム</translation>
    </message>
    <message>
        <source>Driver</source>
        <translation>ドライバー</translation>
    </message>
    <message>
        <source>Module</source>
        <translation>モジュール</translation>
    </message>
    <message>
        <source>Owner</source>
        <translation>所有者</translation>
    </message>
    <message>
        <source>Mode</source>
        <translation>モード</translation>
    </message>
    <message>
        <source>Rule</source>
        <translation>ルール</translation>
    </message>
    <message>
        <source>Applies</source>
        <translation>適用</translation>
    </message>
    <message>
        <source>Content</source>
        <translation>内容</translation>
    </message>
    <message>
        <source>Open the module</source>
        <translation>モジュールを開く</translation>
    </message>
    <message>
        <source>Refresh</source>
        <translation>更新</translation>
    </message>
    <message>
        <source>udev rules</source>
        <translation>udev ルール</translation>
    </message>
    <message>
        <source>udev properties</source>
        <translation>udev プロパティ</translation>
    </message>
    <message>
        <source>block</source>
        <translation>ブロック</translation>
    </message>
    <message>
        <source>character</source>
        <translation>キャラクター</translation>
    </message>
    <message>
        <source>built in the kernel, or virtual device</source>
        <translation>カーネル組み込み、または仮想デバイス</translation>
    </message>
    <message>
        <source>The major number selects the driver, and the minor number the device.</source>
        <translation>メジャー番号はドライバーを、マイナー番号はデバイスを選びます。</translation>
    </message>
    <message>
        <source>Links</source>
        <translation>リンク</translation>
    </message>
    <message>
        <source>yes</source>
        <translation>はい</translation>
    </message>
    <message>
        <source>perhaps</source>
        <translation>場合による</translation>
    </message>
    <message>
        <source>One condition runs a program or depends on the event: only udev can evaluate it.</source>
        <translation>条件の 1 つがプログラムを実行するか、イベントに依存します。評価できるのは udev だけです。</translation>
    </message>
</context>
<context>
    <name>lke::ExplorerPage</name>
    <message>
        <source>Explorer</source>
        <translation>エクスプローラー</translation>
    </message>
    <message>
        <source>Walk through /proc and /sys: each file is explained, and its changes are highlighted.</source>
        <translation>/proc と /sys をたどります。各ファイルに説明があり、変化は強調表示されます。</translation>
    </message>
    <message>
        <source>Result</source>
        <translation>結果</translation>
    </message>
    <message>
        <source>Follow the changes</source>
        <translation>変化を追跡</translation>
    </message>
    <message>
        <source>Change this parameter</source>
        <translation>このパラメーターを変更</translation>
    </message>
    <message>
        <source>Open this parameter</source>
        <translation>このパラメーターを開く</translation>
    </message>
    <message>
        <source>Surprise me</source>
        <translation>おまかせ表示</translation>
    </message>
    <message>
        <source>Shows a file that you may not know</source>
        <translation>知らないかもしれないファイルを表示します</translation>
    </message>
    <message>
        <source>Path</source>
        <translation>パス</translation>
    </message>
    <message>
        <source>Find a name below the selected directory</source>
        <translation>選択したディレクトリ以下で名前を検索</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>検索</translation>
    </message>
    <message>
        <source>Directories</source>
        <translation>ディレクトリ</translation>
    </message>
    <message>
        <source>Processes and state of the kernel</source>
        <translation>プロセスとカーネルの状態</translation>
    </message>
    <message>
        <source>Devices, drivers and modules</source>
        <translation>デバイス、ドライバー、モジュール</translation>
    </message>
    <message>
        <source>What is it?</source>
        <translation>これは何？</translation>
    </message>
    <message>
        <source>%1 does not exist on this computer.</source>
        <translation>%1 はこのコンピューターに存在しません。</translation>
    </message>
    <message>
        <source>No explanation is available for this file.</source>
        <translation>このファイルの説明はありません。</translation>
    </message>
    <message>
        <source>Directory, %1 entries</source>
        <translation>ディレクトリ、%1 項目</translation>
    </message>
    <message>
        <source>%1 read, mode %2%3</source>
        <translation>%1 読み取り、モード %2%3</translation>
    </message>
    <message>
        <source>, shortened</source>
        <translation>、省略あり</translation>
    </message>
    <message>
        <source>Search in %1…</source>
        <translation>%1 内を検索…</translation>
    </message>
    <message>
        <source>%1 results</source>
        <translation>%1 件の結果</translation>
    </message>
</context>
<context>
    <name>lke::HardwarePage</name>
    <message>
        <source>Hardware</source>
        <translation>ハードウェア</translation>
    </message>
    <message>
        <source>Every component that the kernel knows, with its driver and its module.</source>
        <translation>カーネルが認識するすべてのコンポーネントと、そのドライバーおよびモジュール。</translation>
    </message>
    <message>
        <source>Open the module</source>
        <translation>モジュールを開く</translation>
    </message>
    <message>
        <source>Explore in /sys</source>
        <translation>/sys で開く</translation>
    </message>
    <message>
        <source>By component</source>
        <translation>コンポーネント別</translation>
    </message>
    <message>
        <source>By kernel module</source>
        <translation>カーネルモジュール別</translation>
    </message>
    <message>
        <source>Grouping</source>
        <translation>グループ化</translation>
    </message>
    <message>
        <source>Export</source>
        <translation>エクスポート</translation>
    </message>
    <message>
        <source>Saves the complete inventory as Markdown</source>
        <translation>一覧全体を Markdown で保存します</translation>
    </message>
    <message>
        <source>Read the firmware tables</source>
        <translation>ファームウェアテーブルを読む</translation>
    </message>
    <message>
        <source>The memory slots and serial numbers need administrator rights</source>
        <translation>メモリースロットとシリアル番号には管理者権限が必要です</translation>
    </message>
    <message>
        <source>Search in the names and properties</source>
        <translation>名前とプロパティを検索</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>検索</translation>
    </message>
    <message>
        <source>Component</source>
        <translation>コンポーネント</translation>
    </message>
    <message>
        <source>Driver</source>
        <translation>ドライバー</translation>
    </message>
    <message>
        <source>Address</source>
        <translation>アドレス</translation>
    </message>
    <message>
        <source>The file could not be written.</source>
        <translation>ファイルを書き込めませんでした。</translation>
    </message>
    <message>
        <source>Without driver</source>
        <translation>ドライバーなし</translation>
    </message>
    <message>
        <source>%1 (built in the kernel)</source>
        <translation>%1（カーネル組み込み）</translation>
    </message>
    <message>
        <source>Module</source>
        <translation>モジュール</translation>
    </message>
</context>
<context>
    <name>lke::KernelMap</name>
    <message>
        <source>Map of the kernel</source>
        <translation>カーネルマップ</translation>
    </message>
</context>
<context>
    <name>lke::LogPage</name>
    <message>
        <source>Kernel log</source>
        <translation>カーネルログ</translation>
    </message>
    <message>
        <source>Messages in real time, as dmesg -w, and messages of the boot.</source>
        <translation>dmesg -w のようなリアルタイムのメッセージと、起動時のメッセージ。</translation>
    </message>
    <message>
        <source>Pause</source>
        <translation>一時停止</translation>
    </message>
    <message>
        <source>Stops the scrolling</source>
        <translation>スクロールを停止します</translation>
    </message>
    <message>
        <source>Time (s)</source>
        <translation>時刻 (s)</translation>
    </message>
    <message>
        <source>Level</source>
        <translation>レベル</translation>
    </message>
    <message>
        <source>Source</source>
        <translation>ソース</translation>
    </message>
    <message>
        <source>Recognized</source>
        <translation>認識内容</translation>
    </message>
    <message>
        <source>Message</source>
        <translation>メッセージ</translation>
    </message>
    <message>
        <source>Live</source>
        <translation>ライブ</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>検索</translation>
    </message>
    <message>
        <source>word, &quot;exact words&quot;, -excluded, /regular expression/, level&lt;=warn, source:usb, is:oom, after:12.5, before:60</source>
        <translation>word, &quot;exact words&quot;, -excluded, /regular expression/, level&lt;=warn, source:usb, is:oom, after:12.5, before:60</translation>
    </message>
    <message>
        <source>Errors</source>
        <translation>エラー</translation>
    </message>
    <message>
        <source>Warnings</source>
        <translation>警告</translation>
    </message>
    <message>
        <source>Out of memory</source>
        <translation>メモリー不足</translation>
    </message>
    <message>
        <source>Firmware</source>
        <translation>ファームウェア</translation>
    </message>
    <message>
        <source>Denied</source>
        <translation>拒否</translation>
    </message>
    <message>
        <source>Everything</source>
        <translation>すべて</translation>
    </message>
    <message>
        <source>The kernel log is reserved to the administrator on this computer. Add your account to the group adm or systemd-journal, or run this program as an administrator.</source>
        <translation>このコンピューターでは、カーネルログは管理者専用です。アカウントを adm か systemd-journal グループに追加するか、このプログラムを管理者として実行してください。</translation>
    </message>
</context>
<context>
    <name>lke::MainWindow</name>
    <message>
        <source>Overview</source>
        <translation>概要</translation>
    </message>
    <message>
        <source>System audit</source>
        <translation>システム診断</translation>
    </message>
    <message>
        <source>Bottlenecks</source>
        <translation>ボトルネック</translation>
    </message>
    <message>
        <source>Performance</source>
        <translation>パフォーマンス</translation>
    </message>
    <message>
        <source>Processes</source>
        <translation>プロセス</translation>
    </message>
    <message>
        <source>Scheduler</source>
        <translation>スケジューラー</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>メモリー</translation>
    </message>
    <message>
        <source>Tuning</source>
        <translation>チューニング</translation>
    </message>
    <message>
        <source>Hardware</source>
        <translation>ハードウェア</translation>
    </message>
    <message>
        <source>Devices</source>
        <translation>デバイス</translation>
    </message>
    <message>
        <source>Modules</source>
        <translation>モジュール</translation>
    </message>
    <message>
        <source>Explorer</source>
        <translation>エクスプローラー</translation>
    </message>
    <message>
        <source>Kernel log</source>
        <translation>カーネルログ</translation>
    </message>
    <message>
        <source>Tracing</source>
        <translation>トレース</translation>
    </message>
    <message>
        <source>Security</source>
        <translation>セキュリティ</translation>
    </message>
    <message>
        <source>Settings</source>
        <translation>設定</translation>
    </message>
    <message>
        <source>Navigation</source>
        <translation>ナビゲーション</translation>
    </message>
    <message>
        <source>About</source>
        <translation>情報</translation>
    </message>
    <message>
        <source>Version, license and source code</source>
        <translation>バージョン、ライセンス、ソースコード</translation>
    </message>
</context>
<context>
    <name>lke::MemoryPage</name>
    <message>
        <source>Memory</source>
        <translation>メモリー</translation>
    </message>
    <message>
        <source>Physical memory, virtual memory, MMU and allocators of the kernel.</source>
        <translation>カーネルの物理メモリー、仮想メモリー、MMU、アロケーター。</translation>
    </message>
    <message>
        <source>Node</source>
        <translation>ノード</translation>
    </message>
    <message>
        <source>Zone</source>
        <translation>ゾーン</translation>
    </message>
    <message>
        <source>Free</source>
        <translation>空き</translation>
    </message>
    <message>
        <source>Largest block</source>
        <translation>最大ブロック</translation>
    </message>
    <message>
        <source>Fragmentation for 2 MiB</source>
        <translation>2 MiB の断片化</translation>
    </message>
    <message>
        <source>Free blocks by size (4 KiB, 8 KiB, …)</source>
        <translation>サイズ別の空きブロック (4 KiB、8 KiB、…)</translation>
    </message>
    <message>
        <source>PID</source>
        <translation>PID</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>名前</translation>
    </message>
    <message>
        <source>User</source>
        <translation>ユーザー</translation>
    </message>
    <message>
        <source>Swap</source>
        <translation>スワップ</translation>
    </message>
    <message>
        <source>Cache</source>
        <translation>キャッシュ</translation>
    </message>
    <message>
        <source>Active objects</source>
        <translation>使用中オブジェクト</translation>
    </message>
    <message>
        <source>Objects</source>
        <translation>オブジェクト</translation>
    </message>
    <message>
        <source>Object size</source>
        <translation>オブジェクトサイズ</translation>
    </message>
    <message>
        <source>Read as administrator</source>
        <translation>管理者として読み取る</translation>
    </message>
    <message>
        <source>Use of the physical memory</source>
        <translation>物理メモリーの使用状況</translation>
    </message>
    <message>
        <source>Activity</source>
        <translation>アクティビティ</translation>
    </message>
    <message>
        <source>Virtual memory and swap</source>
        <translation>仮想メモリーとスワップ</translation>
    </message>
    <message>
        <source>MMU and pages</source>
        <translation>MMU とページ</translation>
    </message>
    <message>
        <source>Buddy allocator</source>
        <translation>バディアロケーター</translation>
    </message>
    <message>
        <source>The kernel needs contiguous blocks. A high fragmentation prevents huge pages.</source>
        <translation>カーネルは連続したブロックを必要とします。断片化が激しいとヒュージページを確保できません。</translation>
    </message>
    <message>
        <source>Synthesis</source>
        <translation>まとめ</translation>
    </message>
    <message>
        <source>Refresh</source>
        <translation>更新</translation>
    </message>
    <message>
        <source>Processes</source>
        <translation>プロセス</translation>
    </message>
    <message>
        <source>Caches of the objects of the kernel: inodes, directory entries, sockets… Only the administrator can read them.</source>
        <translation>カーネルオブジェクトのキャッシュ: inode、ディレクトリエントリ、ソケットなど。読み取れるのは管理者だけです。</translation>
    </message>
    <message>
        <source>Kernel objects</source>
        <translation>カーネルオブジェクト</translation>
    </message>
    <message>
        <source>Programs</source>
        <translation>プログラム</translation>
    </message>
    <message>
        <source>Files in cache</source>
        <translation>キャッシュ内ファイル</translation>
    </message>
    <message>
        <source>Shared memory</source>
        <translation>共有メモリー</translation>
    </message>
    <message>
        <source>Buffers</source>
        <translation>バッファー</translation>
    </message>
    <message>
        <source>Page tables</source>
        <translation>ページテーブル</translation>
    </message>
    <message>
        <source>Kernel stacks</source>
        <translation>カーネルスタック</translation>
    </message>
    <message>
        <source>Available</source>
        <translation>利用可能</translation>
    </message>
    <message>
        <source>Total</source>
        <translation>合計</translation>
    </message>
    <message>
        <source>Page faults</source>
        <translation>ページフォールト</translation>
    </message>
    <message>
        <source>Normal: the memory is given at the first access.</source>
        <translation>通常: メモリーは最初のアクセス時に割り当てられます。</translation>
    </message>
    <message>
        <source>Major faults</source>
        <translation>メジャーフォールト</translation>
    </message>
    <message>
        <source>The page had to be read from a disk.</source>
        <translation>ページをディスクから読み込む必要がありました。</translation>
    </message>
    <message>
        <source>Read from the swap</source>
        <translation>スワップから読み込み</translation>
    </message>
    <message>
        <source>Written to the swap</source>
        <translation>スワップへ書き込み</translation>
    </message>
    <message>
        <source>Waiting to be written</source>
        <translation>書き込み待ち</translation>
    </message>
    <message>
        <source>Pressure, 10 s</source>
        <translation>プレッシャー（10 s）</translation>
    </message>
    <message>
        <source>not available</source>
        <translation>利用不可</translation>
    </message>
    <message>
        <source>Processes killed (OOM)</source>
        <translation>強制終了されたプロセス (OOM)</translation>
    </message>
    <message>
        <source>Since the boot.</source>
        <translation>起動後の値。</translation>
    </message>
    <message>
        <source>Swap used</source>
        <translation>使用中スワップ</translation>
    </message>
    <message>
        <source>Also in memory</source>
        <translation>メモリーにも存在</translation>
    </message>
    <message>
        <source>Promised memory</source>
        <translation>コミット済みメモリー</translation>
    </message>
    <message>
        <source>Memory that the programs asked for, and the limit when vm.overcommit_memory is 2.</source>
        <translation>プログラムが要求したメモリーと、vm.overcommit_memory が 2 の場合の上限。</translation>
    </message>
    <message>
        <source>vmalloc</source>
        <translation>vmalloc</translation>
    </message>
    <message>
        <source>Active / inactive programs</source>
        <translation>アクティブ / 非アクティブのプログラム</translation>
    </message>
    <message>
        <source>Active / inactive files</source>
        <translation>アクティブ / 非アクティブのファイル</translation>
    </message>
    <message>
        <source>Locked</source>
        <translation>ロック済み</translation>
    </message>
    <message>
        <source>Address sizes</source>
        <translation>アドレスサイズ</translation>
    </message>
    <message>
        <source>The virtual size gives the number of levels: 48 bits use 4 levels, and 57 bits use 5.</source>
        <translation>仮想アドレスのサイズで階層数が決まります。48 ビットは 4 段、57 ビットは 5 段です。</translation>
    </message>
    <message>
        <source>TLB</source>
        <translation>TLB</translation>
    </message>
    <message>
        <source>Mapped with 4 KiB</source>
        <translation>4 KiB でマップ</translation>
    </message>
    <message>
        <source>Linear mapping of the physical memory by the kernel. Larger pages need fewer TLB entries.</source>
        <translation>カーネルによる物理メモリーのリニアマッピング。ページが大きいほど必要な TLB エントリが少なくなります。</translation>
    </message>
    <message>
        <source>Mapped with 2 MiB</source>
        <translation>2 MiB でマップ</translation>
    </message>
    <message>
        <source>Mapped with 1 GiB</source>
        <translation>1 GiB でマップ</translation>
    </message>
    <message>
        <source>Transparent huge pages</source>
        <translation>Transparent Huge Page</translation>
    </message>
    <message>
        <source>Reserved huge pages</source>
        <translation>予約済みヒュージページ</translation>
    </message>
    <message>
        <source>%1, of which %2 free</source>
        <translation>%1（うち空き %2）</translation>
    </message>
    <message>
        <source>Reading…</source>
        <translation>読み取り中…</translation>
    </message>
    <message>
        <source>Real use of these processes (sum of the PSS): %1. %2 processes of other users are not readable.</source>
        <translation>これらのプロセスの実使用量（PSS の合計）: %1。他ユーザーの %2 個のプロセスは読み取れません。</translation>
    </message>
</context>
<context>
    <name>lke::ModuleGraph</name>
    <message>
        <source>Dependency graph</source>
        <translation>依存関係グラフ</translation>
    </message>
</context>
<context>
    <name>lke::ModulesPage</name>
    <message>
        <source>Modules</source>
        <translation>モジュール</translation>
    </message>
    <message>
        <source>Loaded modules, with their parameters and their dependencies.</source>
        <translation>読み込み済みモジュールと、そのパラメーターおよび依存関係。</translation>
    </message>
    <message>
        <source>Module</source>
        <translation>モジュール</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>サイズ</translation>
    </message>
    <message>
        <source>Uses</source>
        <translation>使用数</translation>
    </message>
    <message>
        <source>Needs</source>
        <translation>依存先</translation>
    </message>
    <message>
        <source>Used by</source>
        <translation>使用元</translation>
    </message>
    <message>
        <source>State</source>
        <translation>状態</translation>
    </message>
    <message>
        <source>Parameter</source>
        <translation>パラメーター</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>値</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>種類</translation>
    </message>
    <message>
        <source>Can be changed</source>
        <translation>変更可能</translation>
    </message>
    <message>
        <source>Description</source>
        <translation>説明</translation>
    </message>
    <message>
        <source>Every module</source>
        <translation>すべてのモジュール</translation>
    </message>
    <message>
        <source>Refresh</source>
        <translation>更新</translation>
    </message>
    <message>
        <source>Load a module…</source>
        <translation>モジュールを読み込む…</translation>
    </message>
    <message>
        <source>Unload…</source>
        <translation>アンロード…</translation>
    </message>
    <message>
        <source>An arrow goes from a module to the one it needs. Drag to move, use the wheel to zoom, and double-click to select.</source>
        <translation>矢印はモジュールから、それが必要とするモジュールへ向かいます。ドラッグで移動、ホイールで拡大縮小、ダブルクリックで選択します。</translation>
    </message>
    <message>
        <source>Dependency graph</source>
        <translation>依存関係グラフ</translation>
    </message>
    <message>
        <source>Parameters</source>
        <translation>パラメーター</translation>
    </message>
    <message>
        <source>Information</source>
        <translation>情報</translation>
    </message>
    <message>
        <source>O: outside of the kernel tree, P: proprietary, E: not signed</source>
        <translation>O: カーネルツリー外、P: プロプライエタリ、E: 未署名</translation>
    </message>
    <message>
        <source>while loaded</source>
        <translation>読み込み中も</translation>
    </message>
    <message>
        <source>at the load</source>
        <translation>読み込み時</translation>
    </message>
    <message>
        <source>File</source>
        <translation>ファイル</translation>
    </message>
    <message>
        <source>Version</source>
        <translation>バージョン</translation>
    </message>
    <message>
        <source>License</source>
        <translation>ライセンス</translation>
    </message>
    <message>
        <source>Author</source>
        <translation>作者</translation>
    </message>
    <message>
        <source>Signed by</source>
        <translation>署名者</translation>
    </message>
    <message>
        <source>Firmware</source>
        <translation>ファームウェア</translation>
    </message>
    <message>
        <source>Load options</source>
        <translation>読み込みオプション</translation>
    </message>
    <message>
        <source>Devices</source>
        <translation>デバイス</translation>
    </message>
    <message>
        <source>Load a module</source>
        <translation>モジュールを読み込む</translation>
    </message>
    <message>
        <source>Name of the module, then its parameters if necessary:</source>
        <translation>モジュール名と、必要ならそのパラメーター:</translation>
    </message>
    <message>
        <source>%1 is in use, so the kernel would refuse.</source>
        <translation>%1 は使用中のため、カーネルは拒否します。</translation>
    </message>
    <message>
        <source>Unload a module</source>
        <translation>モジュールをアンロード</translation>
    </message>
    <message>
        <source>The devices driven by %1 will stop working until the module is loaded again.</source>
        <translation>%1 が駆動するデバイスは、モジュールを再度読み込むまで動作しなくなります。</translation>
    </message>
</context>
<context>
    <name>lke::OverviewPage</name>
    <message>
        <source>Overview</source>
        <translation>概要</translation>
    </message>
    <message>
        <source>Map of the running kernel. Select a brick to inspect it, and double-click to open its page.</source>
        <translation>実行中カーネルのマップ。ブロックを選択すると詳細が表示され、ダブルクリックでそのページが開きます。</translation>
    </message>
    <message>
        <source>Processor</source>
        <translation>プロセッサー</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>メモリー</translation>
    </message>
    <message>
        <source>Busiest disk</source>
        <translation>最もビジーなディスク</translation>
    </message>
    <message>
        <source>Graphics</source>
        <translation>グラフィックス</translation>
    </message>
    <message>
        <source>Context switches</source>
        <translation>コンテキストスイッチ</translation>
    </message>
    <message>
        <source>Limiting factor</source>
        <translation>制約要因</translation>
    </message>
    <message>
        <source>Kernel sources: %1</source>
        <translation>カーネルソース: %1</translation>
    </message>
    <message>
        <source>Details</source>
        <translation>詳細</translation>
    </message>
    <message>
        <source>Parameters</source>
        <translation>パラメーター</translation>
    </message>
    <message>
        <source>load %1</source>
        <translation>負荷 %1</translation>
    </message>
    <message>
        <source>of %1</source>
        <translation>/ %1</translation>
    </message>
    <message>
        <source>not detected</source>
        <translation>未検出</translation>
    </message>
    <message>
        <source>%1 running</source>
        <translation>%1 個が実行中</translation>
    </message>
    <message>
        <source>no bottleneck</source>
        <translation>ボトルネックなし</translation>
    </message>
    <message>
        <source>%1 bottleneck(s)</source>
        <translation>ボトルネック %1 件</translation>
    </message>
</context>
<context>
    <name>lke::PerformancePage</name>
    <message>
        <source>Performance</source>
        <translation>パフォーマンス</translation>
    </message>
    <message>
        <source>Live activity of the processors, the memory, the disks, the network and the graphics.</source>
        <translation>プロセッサー、メモリー、ディスク、ネットワーク、グラフィックスのライブ状況。</translation>
    </message>
    <message>
        <source>Processor</source>
        <translation>プロセッサー</translation>
    </message>
    <message>
        <source>User</source>
        <translation>ユーザー</translation>
    </message>
    <message>
        <source>System</source>
        <translation>システム</translation>
    </message>
    <message>
        <source>I/O wait</source>
        <translation>I/O 待ち</translation>
    </message>
    <message>
        <source>Pressure: time lost waiting</source>
        <translation>プレッシャー: 待ちで失われた時間</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>メモリー</translation>
    </message>
    <message>
        <source>Disk</source>
        <translation>ディスク</translation>
    </message>
    <message>
        <source>Used</source>
        <translation>使用中</translation>
    </message>
    <message>
        <source>Swap</source>
        <translation>スワップ</translation>
    </message>
    <message>
        <source>Scheduler and interrupts</source>
        <translation>スケジューラーと割り込み</translation>
    </message>
    <message>
        <source>Context switches</source>
        <translation>コンテキストスイッチ</translation>
    </message>
    <message>
        <source>Interrupts</source>
        <translation>割り込み</translation>
    </message>
    <message>
        <source>Disk throughput</source>
        <translation>ディスクスループット</translation>
    </message>
    <message>
        <source>Read</source>
        <translation>読み込み</translation>
    </message>
    <message>
        <source>Write</source>
        <translation>書き込み</translation>
    </message>
    <message>
        <source>Disk latency</source>
        <translation>ディスクレイテンシー</translation>
    </message>
    <message>
        <source>Slowest disk</source>
        <translation>最も遅いディスク</translation>
    </message>
    <message>
        <source>Network throughput</source>
        <translation>ネットワークスループット</translation>
    </message>
    <message>
        <source>Received</source>
        <translation>受信</translation>
    </message>
    <message>
        <source>Sent</source>
        <translation>送信</translation>
    </message>
    <message>
        <source>Graphics</source>
        <translation>グラフィックス</translation>
    </message>
    <message>
        <source>Load of each processor</source>
        <translation>各プロセッサーの負荷</translation>
    </message>
    <message>
        <source>Temperatures</source>
        <translation>温度</translation>
    </message>
    <message>
        <source>Live</source>
        <translation>ライブ</translation>
    </message>
    <message>
        <source>Last hour</source>
        <translation>直近 1 時間</translation>
    </message>
    <message>
        <source>Last 6 hours</source>
        <translation>直近 6 時間</translation>
    </message>
    <message>
        <source>Last day</source>
        <translation>直近 1 日</translation>
    </message>
    <message>
        <source>Last week</source>
        <translation>直近 1 週間</translation>
    </message>
    <message>
        <source>Period</source>
        <translation>周期</translation>
    </message>
    <message>
        <source>Load</source>
        <translation>負荷</translation>
    </message>
    <message>
        <source>Throughput</source>
        <translation>スループット</translation>
    </message>
    <message>
        <source>Network</source>
        <translation>ネットワーク</translation>
    </message>
    <message>
        <source>History</source>
        <translation>履歴</translation>
    </message>
</context>
<context>
    <name>lke::ProcessesPage</name>
    <message>
        <source>Processes</source>
        <translation>プロセス</translation>
    </message>
    <message>
        <source>Activity, scheduling and memory of every process.</source>
        <translation>すべてのプロセスの活動、スケジューリング、メモリー。</translation>
    </message>
    <message>
        <source>PID</source>
        <translation>PID</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>名前</translation>
    </message>
    <message>
        <source>User</source>
        <translation>ユーザー</translation>
    </message>
    <message>
        <source>CPU %</source>
        <translation>CPU %</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>メモリー</translation>
    </message>
    <message>
        <source>Swap</source>
        <translation>スワップ</translation>
    </message>
    <message>
        <source>Threads</source>
        <translation>スレッド</translation>
    </message>
    <message>
        <source>State</source>
        <translation>状態</translation>
    </message>
    <message>
        <source>Policy</source>
        <translation>ポリシー</translation>
    </message>
    <message>
        <source>Priority</source>
        <translation>優先度</translation>
    </message>
    <message>
        <source>Switches/s</source>
        <translation>切替/s</translation>
    </message>
    <message>
        <source>Wait ms/s</source>
        <translation>待ち ms/s</translation>
    </message>
    <message>
        <source>Command</source>
        <translation>コマンド</translation>
    </message>
    <message>
        <source>Address</source>
        <translation>アドレス</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>サイズ</translation>
    </message>
    <message>
        <source>Shared clean</source>
        <translation>共有クリーン</translation>
    </message>
    <message>
        <source>Shared dirty</source>
        <translation>共有ダーティ</translation>
    </message>
    <message>
        <source>Private clean</source>
        <translation>プライベートクリーン</translation>
    </message>
    <message>
        <source>Private dirty</source>
        <translation>プライベートダーティ</translation>
    </message>
    <message>
        <source>Anonymous</source>
        <translation>匿名</translation>
    </message>
    <message>
        <source>Huge pages</source>
        <translation>ヒュージページ</translation>
    </message>
    <message>
        <source>Locked</source>
        <translation>ロック済み</translation>
    </message>
    <message>
        <source>Rights</source>
        <translation>権限</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>種類</translation>
    </message>
    <message>
        <source>Mapping</source>
        <translation>マッピング</translation>
    </message>
    <message>
        <source>Voluntary switches</source>
        <translation>自発的切替</translation>
    </message>
    <message>
        <source>Forced switches</source>
        <translation>強制切替</translation>
    </message>
    <message>
        <source>Allowed CPUs</source>
        <translation>許可する CPU</translation>
    </message>
    <message>
        <source>Kernel threads</source>
        <translation>カーネルスレッド</translation>
    </message>
    <message>
        <source>Read as administrator</source>
        <translation>管理者として読み取る</translation>
    </message>
    <message>
        <source>Scheduling…</source>
        <translation>スケジューリング…</translation>
    </message>
    <message>
        <source>Memory summary</source>
        <translation>メモリー概要</translation>
    </message>
    <message>
        <source>Memory areas</source>
        <translation>メモリー領域</translation>
    </message>
    <message>
        <source>Scheduling</source>
        <translation>スケジューリング</translation>
    </message>
    <message>
        <source>The MMU walks one table for each level, then adds the offset. Select a memory area, or type an address.</source>
        <translation>MMU は階層ごとに 1 つのテーブルをたどり、最後にオフセットを加えます。メモリー領域を選ぶか、アドレスを入力してください。</translation>
    </message>
    <message>
        <source>Virtual address</source>
        <translation>仮想アドレス</translation>
    </message>
    <message>
        <source>Address translation</source>
        <translation>アドレス変換</translation>
    </message>
    <message>
        <source>Nice value</source>
        <translation>nice 値</translation>
    </message>
    <message>
        <source>From -20, the most favorable, to 19.</source>
        <translation>最も有利な -20 から 19 まで。</translation>
    </message>
    <message>
        <source>Real-time priority</source>
        <translation>リアルタイム優先度</translation>
    </message>
    <message>
        <source>none</source>
        <translation>なし</translation>
    </message>
    <message>
        <source>Last CPU</source>
        <translation>最後の CPU</translation>
    </message>
    <message>
        <source>The process waited for something.</source>
        <translation>プロセスが何かを待ちました。</translation>
    </message>
    <message>
        <source>The scheduler took the processor away.</source>
        <translation>スケジューラーがプロセッサーを取り上げました。</translation>
    </message>
    <message>
        <source>Total time spent waiting</source>
        <translation>合計待ち時間</translation>
    </message>
    <message>
        <source>Page faults</source>
        <translation>ページフォールト</translation>
    </message>
    <message>
        <source>%1 minor, %2 major</source>
        <translation>マイナー %1、メジャー %2</translation>
    </message>
    <message>
        <source>A kernel thread has no memory of its own.</source>
        <translation>カーネルスレッドは独自のメモリーを持ちません。</translation>
    </message>
    <message>
        <source>VSS: virtual size</source>
        <translation>VSS: 仮想サイズ</translation>
    </message>
    <message>
        <source>Reserved addresses. Most of them may have no memory.</source>
        <translation>予約されたアドレス。大部分にはメモリーが割り当てられていない可能性があります。</translation>
    </message>
    <message>
        <source>RSS: resident size</source>
        <translation>RSS: 常駐サイズ</translation>
    </message>
    <message>
        <source>Physical memory, with the shared pages counted in full.</source>
        <translation>物理メモリー。共有ページは全量を数えます。</translation>
    </message>
    <message>
        <source>PSS: proportional size</source>
        <translation>PSS: 按分サイズ</translation>
    </message>
    <message>
        <source>Shared pages are divided by the number of processes. The sum over the processes is the real use.</source>
        <translation>共有ページはプロセス数で按分します。全プロセスの合計が実使用量です。</translation>
    </message>
    <message>
        <source>USS: unique size</source>
        <translation>USS: 固有サイズ</translation>
    </message>
    <message>
        <source>Memory that would be freed if the process ended.</source>
        <translation>プロセスが終了すると解放されるメモリー。</translation>
    </message>
    <message>
        <source>Shared clean / dirty</source>
        <translation>共有クリーン / ダーティ</translation>
    </message>
    <message>
        <source>Private clean / dirty</source>
        <translation>プライベートクリーン / ダーティ</translation>
    </message>
    <message>
        <source>Not backed by a file.</source>
        <translation>ファイルに裏付けられていません。</translation>
    </message>
    <message>
        <source>mlock(2): never sent to the swap.</source>
        <translation>mlock(2): スワップに送られません。</translation>
    </message>
    <message>
        <source>Peak resident size</source>
        <translation>ピーク常駐サイズ</translation>
    </message>
    <message>
        <source>Heap and data</source>
        <translation>ヒープとデータ</translation>
    </message>
    <message>
        <source>Stack</source>
        <translation>スタック</translation>
    </message>
    <message>
        <source>Program code</source>
        <translation>プログラムコード</translation>
    </message>
    <message>
        <source>Libraries</source>
        <translation>ライブラリ</translation>
    </message>
    <message>
        <source>Page tables</source>
        <translation>ページテーブル</translation>
    </message>
    <message>
        <source>Memory used by the MMU for this process.</source>
        <translation>このプロセス用に MMU が使うメモリー。</translation>
    </message>
    <message>
        <source>entry %1 (bits %2 to %3)</source>
        <translation>エントリ %1（ビット %2～%3）</translation>
    </message>
    <message>
        <source>Offset in the page</source>
        <translation>ページ内オフセット</translation>
    </message>
    <message>
        <source>State of the page</source>
        <translation>ページの状態</translation>
    </message>
    <message>
        <source>in memory</source>
        <translation>メモリー上</translation>
    </message>
    <message>
        <source>in the swap</source>
        <translation>スワップ上</translation>
    </message>
    <message>
        <source>not allocated</source>
        <translation>未割り当て</translation>
    </message>
    <message>
        <source>Physical frame</source>
        <translation>物理フレーム</translation>
    </message>
    <message>
        <source>hidden without administrator rights</source>
        <translation>管理者権限がないため非表示</translation>
    </message>
</context>
<context>
    <name>lke::SchedulerPage</name>
    <message>
        <source>Scheduler</source>
        <translation>スケジューラー</translation>
    </message>
    <message>
        <source>Run queues, policies and interrupts, with advice and comparisons to choose the best configuration.</source>
        <translation>ランキュー、ポリシー、割り込みと、最適な構成を選ぶための助言と比較。</translation>
    </message>
    <message>
        <source>State</source>
        <translation>状態</translation>
    </message>
    <message>
        <source>Advice</source>
        <translation>アドバイス</translation>
    </message>
    <message>
        <source>Compare process schedulers</source>
        <translation>プロセススケジューラーを比較</translation>
    </message>
    <message>
        <source>Compare I/O schedulers</source>
        <translation>I/O スケジューラーを比較</translation>
    </message>
    <message>
        <source>Tasks</source>
        <translation>タスク</translation>
    </message>
    <message>
        <source>Configuration</source>
        <translation>構成</translation>
    </message>
    <message>
        <source>Change the parameters</source>
        <translation>パラメーターを変更</translation>
    </message>
    <message>
        <source>Busy</source>
        <translation>ビジー</translation>
    </message>
    <message>
        <source>Wait ms/s</source>
        <translation>待ち ms/s</translation>
    </message>
    <message>
        <source>Slices/s</source>
        <translation>スライス/s</translation>
    </message>
    <message>
        <source>Mean slice</source>
        <translation>平均スライス</translation>
    </message>
    <message>
        <source>Interrupt</source>
        <translation>割り込み</translation>
    </message>
    <message>
        <source>Total</source>
        <translation>合計</translation>
    </message>
    <message>
        <source>Main CPU</source>
        <translation>主な CPU</translation>
    </message>
    <message>
        <source>Description</source>
        <translation>説明</translation>
    </message>
    <message>
        <source>Choose the use of the computer, and the program that must be fast: a game, an audio engine or a control loop.</source>
        <translation>コンピューターの用途と、高速に動くべきプログラム（ゲーム、オーディオエンジン、制御ループなど）を選んでください。</translation>
    </message>
    <message>
        <source>Program</source>
        <translation>プログラム</translation>
    </message>
    <message>
        <source>Correct…</source>
        <translation>修正…</translation>
    </message>
    <message>
        <source>Importance</source>
        <translation>重要度</translation>
    </message>
    <message>
        <source>Measured</source>
        <translation>測定値</translation>
    </message>
    <message>
        <source>Tries each I/O scheduler of the disk with direct reads and writes on a temporary file of 256 MiB, then restores the present one.</source>
        <translation>256 MiB の一時ファイルへの直接読み書きでディスクの各 I/O スケジューラーを試し、現在のものに戻します。</translation>
    </message>
    <message>
        <source>Loads every processor, and measures how late a task wakes up with each policy, preemption model, time slice and governor. The present settings are restored after each trial.</source>
        <translation>全プロセッサーに負荷をかけ、ポリシー、プリエンプションモデル、タイムスライス、ガバナーごとにタスクの起床の遅れを測定します。各試行後に現在の設定へ戻します。</translation>
    </message>
    <message>
        <source>Directory on the disk to test</source>
        <translation>テストするディスク上のディレクトリ</translation>
    </message>
    <message>
        <source>Compare</source>
        <translation>比較</translation>
    </message>
    <message>
        <source>Score</source>
        <translation>スコア</translation>
    </message>
    <message>
        <source>Remark</source>
        <translation>備考</translation>
    </message>
    <message>
        <source>Use the best one…</source>
        <translation>最良のものを使う…</translation>
    </message>
    <message>
        <source>not available</source>
        <translation>利用不可</translation>
    </message>
    <message>
        <source>Real-time bandwidth</source>
        <translation>リアルタイム帯域幅</translation>
    </message>
    <message>
        <source>unlimited</source>
        <translation>無制限</translation>
    </message>
    <message>
        <source>Time that the real-time tasks can use in each period.</source>
        <translation>各周期でリアルタイムタスクが使える時間。</translation>
    </message>
    <message>
        <source>Round-robin slice</source>
        <translation>ラウンドロビンのスライス</translation>
    </message>
    <message>
        <source>Automatic groups</source>
        <translation>自動グループ化</translation>
    </message>
    <message>
        <source>NUMA balancing</source>
        <translation>NUMA バランシング</translation>
    </message>
    <message>
        <source>Scheduler statistics</source>
        <translation>スケジューラー統計</translation>
    </message>
    <message>
        <source>eBPF scheduler (sched_ext)</source>
        <translation>eBPF スケジューラー (sched_ext)</translation>
    </message>
    <message>
        <source>supported, not used</source>
        <translation>対応、未使用</translation>
    </message>
    <message>
        <source>not supported by this kernel</source>
        <translation>このカーネルは非対応です</translation>
    </message>
    <message>
        <source>Isolated CPUs</source>
        <translation>隔離 CPU</translation>
    </message>
    <message>
        <source>none</source>
        <translation>なし</translation>
    </message>
    <message>
        <source>Performance / efficient cores</source>
        <translation>高性能 / 高効率コア</translation>
    </message>
    <message>
        <source>Context switches</source>
        <translation>コンテキストスイッチ</translation>
    </message>
    <message>
        <source>Since the boot</source>
        <translation>起動後</translation>
    </message>
    <message>
        <source>Processes and threads</source>
        <translation>プロセスとスレッド</translation>
    </message>
    <message>
        <source>%1 processes, %2 threads</source>
        <translation>%1 プロセス、%2 スレッド</translation>
    </message>
    <message>
        <source>Kernel threads</source>
        <translation>カーネルスレッド</translation>
    </message>
    <message>
        <source>Running / waiting for a disk</source>
        <translation>実行中 / ディスク待ち</translation>
    </message>
    <message>
        <source>Zombies</source>
        <translation>ゾンビ</translation>
    </message>
    <message>
        <source>Ended, but not yet acknowledged by their parent.</source>
        <translation>終了したが、親プロセスがまだ回収していません。</translation>
    </message>
    <message>
        <source>New processes</source>
        <translation>新規プロセス</translation>
    </message>
    <message>
        <source>Policies</source>
        <translation>ポリシー</translation>
    </message>
    <message>
        <source>No program in particular</source>
        <translation>特定のプログラムなし</translation>
    </message>
    <message>
        <source>No problem was found for this use.</source>
        <translation>この用途で問題は見つかりませんでした。</translation>
    </message>
    <message>
        <source>This directory is not on a physical disk of this computer.</source>
        <translation>このディレクトリは、このコンピューターの物理ディスク上にありません。</translation>
    </message>
    <message>
        <source>Measurement in progress…</source>
        <translation>測定中…</translation>
    </message>
    <message>
        <source>current configuration</source>
        <translation>現在の構成</translation>
    </message>
</context>
<context>
    <name>lke::SecurityPage</name>
    <message>
        <source>Security</source>
        <translation>セキュリティ</translation>
    </message>
    <message>
        <source>Security modules in action, protections, and how the kernel was built and started.</source>
        <translation>動作中のセキュリティモジュール、保護機能、カーネルのビルドと起動の方法。</translation>
    </message>
    <message>
        <source>Option</source>
        <translation>オプション</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>値</translation>
    </message>
    <message>
        <source>Security modules</source>
        <translation>セキュリティモジュール</translation>
    </message>
    <message>
        <source>Hardening</source>
        <translation>堅牢化</translation>
    </message>
    <message>
        <source>Vulnerabilities of the processor</source>
        <translation>プロセッサーの脆弱性</translation>
    </message>
    <message>
        <source>Protections</source>
        <translation>保護機能</translation>
    </message>
    <message>
        <source>Kernel</source>
        <translation>カーネル</translation>
    </message>
    <message>
        <source>Kernel and command line</source>
        <translation>カーネルとコマンドライン</translation>
    </message>
    <message>
        <source>Build options</source>
        <translation>ビルドオプション</translation>
    </message>
    <message>
        <source>Active</source>
        <translation>有効</translation>
    </message>
    <message>
        <source>Not active</source>
        <translation>無効</translation>
    </message>
    <message>
        <source>Release</source>
        <translation>リリース</translation>
    </message>
    <message>
        <source>Distribution</source>
        <translation>ディストリビューション</translation>
    </message>
    <message>
        <source>Preemption</source>
        <translation>プリエンプション</translation>
    </message>
    <message>
        <source>Version</source>
        <translation>バージョン</translation>
    </message>
    <message>
        <source>Taint</source>
        <translation>汚染 (taint)</translation>
    </message>
    <message>
        <source>none</source>
        <translation>なし</translation>
    </message>
    <message>
        <source>The kernel developers do not accept the bug reports of a tainted kernel.</source>
        <translation>カーネル開発者は、汚染されたカーネルのバグ報告を受け付けません。</translation>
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
        <translation>このプログラムの環境設定。カーネルの設定は「チューニング」ページにあります。</translation>
    </message>
    <message>
        <source>Preferences</source>
        <translation>環境設定</translation>
    </message>
    <message>
        <source>As the desktop</source>
        <translation>デスクトップに合わせる</translation>
    </message>
    <message>
        <source>Light</source>
        <translation>ライト</translation>
    </message>
    <message>
        <source>Dark</source>
        <translation>ダーク</translation>
    </message>
    <message>
        <source>%1 s</source>
        <translation>%1 s</translation>
    </message>
    <message>
        <source>Language</source>
        <translation>言語</translation>
    </message>
    <message>
        <source>Appearance</source>
        <translation>外観</translation>
    </message>
    <message>
        <source>Sampling</source>
        <translation>サンプリング</translation>
    </message>
    <message>
        <source>A short interval gives precise curves, and uses a little more processor time.</source>
        <translation>間隔を短くするとグラフが精密になりますが、プロセッサー時間をやや多く使います。</translation>
    </message>
    <message>
        <source>Observes, analyzes and tunes the Linux kernel. MIT license.</source>
        <translation>Linux カーネルを観察、分析、チューニングします。MIT ライセンス。</translation>
    </message>
    <message>
        <source>The interface runs without privileges. A separate helper, started on demand, asks for a password to change a setting. Nothing is sent over the network.</source>
        <translation>インターフェースは特権なしで動作します。必要時に起動する別のヘルパーが、設定変更のためにパスワードを求めます。ネットワークには何も送信しません。</translation>
    </message>
</context>
<context>
    <name>lke::Table</name>
    <message>
        <source>Search</source>
        <translation>検索</translation>
    </message>
</context>
<context>
    <name>lke::TracingPage</name>
    <message>
        <source>Tracing</source>
        <translation>トレース</translation>
    </message>
    <message>
        <source>eBPF programs that run in the kernel, and function tracer. The administrator must authorize the access.</source>
        <translation>カーネル内で動作する eBPF プログラムと関数トレーサー。管理者による認可が必要です。</translation>
    </message>
    <message>
        <source>List the programs</source>
        <translation>プログラムを一覧表示</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>名前</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>種類</translation>
    </message>
    <message>
        <source>Attached to</source>
        <translation>アタッチ先</translation>
    </message>
    <message>
        <source>Runs</source>
        <translation>実行回数</translation>
    </message>
    <message>
        <source>Mean time</source>
        <translation>平均時間</translation>
    </message>
    <message>
        <source>Instructions</source>
        <translation>命令数</translation>
    </message>
    <message>
        <source>Held by</source>
        <translation>保持プロセス</translation>
    </message>
    <message>
        <source>What it can do</source>
        <translation>できること</translation>
    </message>
    <message>
        <source>Key</source>
        <translation>キー</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>値</translation>
    </message>
    <message>
        <source>Entries</source>
        <translation>エントリ</translation>
    </message>
    <message>
        <source>Maps: data shared with the programs</source>
        <translation>マップ: プログラムと共有するデータ</translation>
    </message>
    <message>
        <source>The number of runs and the time need kernel.bpf_stats_enabled = 1.</source>
        <translation>実行回数と時間には kernel.bpf_stats_enabled = 1 が必要です。</translation>
    </message>
    <message>
        <source>Read the state</source>
        <translation>状態を読む</translation>
    </message>
    <message>
        <source>State</source>
        <translation>状態</translation>
    </message>
    <message>
        <source>Record</source>
        <translation>記録</translation>
    </message>
    <message>
        <source>Tracer</source>
        <translation>トレーサー</translation>
    </message>
    <message>
        <source>Functions, for example: vfs_* schedule</source>
        <translation>関数（例: vfs_* schedule）</translation>
    </message>
    <message>
        <source>Functions</source>
        <translation>関数</translation>
    </message>
    <message>
        <source>Find an event</source>
        <translation>イベントを検索</translation>
    </message>
    <message>
        <source>Events</source>
        <translation>イベント</translation>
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
        <translation>すべてリセット</translation>
    </message>
    <message>
        <source>Also stops the traces started by other tools</source>
        <translation>他のツールが開始したトレースも停止します</translation>
    </message>
    <message>
        <source>Trace</source>
        <translation>トレース</translation>
    </message>
    <message>
        <source>Read the trace</source>
        <translation>トレースを読む</translation>
    </message>
    <message>
        <source>none</source>
        <translation>なし</translation>
    </message>
    <message>
        <source>Recording</source>
        <translation>記録中</translation>
    </message>
    <message>
        <source>yes</source>
        <translation>はい</translation>
    </message>
    <message>
        <source>no</source>
        <translation>いいえ</translation>
    </message>
    <message>
        <source>Clock</source>
        <translation>クロック</translation>
    </message>
    <message>
        <source>Buffer of each CPU</source>
        <translation>CPU ごとのバッファー</translation>
    </message>
    <message>
        <source>Active events</source>
        <translation>有効なイベント</translation>
    </message>
    <message>
        <source>Function filter</source>
        <translation>関数フィルター</translation>
    </message>
    <message>
        <source>Dynamic probes</source>
        <translation>動的プローブ</translation>
    </message>
    <message>
        <source>kprobe and uprobe points.</source>
        <translation>kprobe と uprobe のポイント。</translation>
    </message>
    <message>
        <source>Instances</source>
        <translation>インスタンス</translation>
    </message>
    <message>
        <source>Separate buffers created by other tools.</source>
        <translation>他のツールが作成した個別のバッファー。</translation>
    </message>
    <message>
        <source>Traced functions</source>
        <translation>トレース中の関数</translation>
    </message>
    <message>
        <source>Functions of the kernel that call ftrace, live patching or eBPF now.</source>
        <translation>現在、ftrace、ライブパッチ、eBPF を呼び出しているカーネル関数。</translation>
    </message>
</context>
<context>
    <name>lke::TuningPage</name>
    <message>
        <source>Tuning</source>
        <translation>チューニング</translation>
    </message>
    <message>
        <source>Changes the behavior of the kernel. Each change is checked, recorded and reversible.</source>
        <translation>カーネルの動作を変更します。各変更は検証・記録され、元に戻せます。</translation>
    </message>
    <message>
        <source>Parameters</source>
        <translation>パラメーター</translation>
    </message>
    <message>
        <source>Profiles</source>
        <translation>プロファイル</translation>
    </message>
    <message>
        <source>History</source>
        <translation>履歴</translation>
    </message>
    <message>
        <source>Parameter</source>
        <translation>パラメーター</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>値</translation>
    </message>
    <message>
        <source>Default</source>
        <translation>既定値</translation>
    </message>
    <message>
        <source>Group</source>
        <translation>グループ</translation>
    </message>
    <message>
        <source>Summary</source>
        <translation>要約</translation>
    </message>
    <message>
        <source>New value</source>
        <translation>新しい値</translation>
    </message>
    <message>
        <source>Add to the changes</source>
        <translation>変更に追加</translation>
    </message>
    <message>
        <source>Setting</source>
        <translation>設定</translation>
    </message>
    <message>
        <source>Current</source>
        <translation>現在</translation>
    </message>
    <message>
        <source>New</source>
        <translation>新規</translation>
    </message>
    <message>
        <source>Apply…</source>
        <translation>適用…</translation>
    </message>
    <message>
        <source>Remove</source>
        <translation>削除</translation>
    </message>
    <message>
        <source>Changes to apply</source>
        <translation>適用する変更</translation>
    </message>
    <message>
        <source>A profile is a starting point for one use. Only the values that differ from the present ones are listed.</source>
        <translation>プロファイルは用途ごとの出発点です。現在値と異なる値だけが表示されます。</translation>
    </message>
    <message>
        <source>Profile</source>
        <translation>プロファイル</translation>
    </message>
    <message>
        <source>Proposed</source>
        <translation>提案値</translation>
    </message>
    <message>
        <source>Reason</source>
        <translation>理由</translation>
    </message>
    <message>
        <source>The profile was added to the changes. Nothing is applied yet.</source>
        <translation>プロファイルを変更に追加しました。まだ何も適用されていません。</translation>
    </message>
    <message>
        <source>Date</source>
        <translation>日付</translation>
    </message>
    <message>
        <source>State</source>
        <translation>状態</translation>
    </message>
    <message>
        <source>Changes</source>
        <translation>変更</translation>
    </message>
    <message>
        <source>Undo this change</source>
        <translation>この変更を元に戻す</translation>
    </message>
    <message>
        <source>(administrator)</source>
        <translation>（管理者）</translation>
    </message>
    <message>
        <source>Disk</source>
        <translation>ディスク</translation>
    </message>
    <message>
        <source>Interrupt</source>
        <translation>割り込み</translation>
    </message>
    <message>
        <source>Processor</source>
        <translation>プロセッサー</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>メモリー</translation>
    </message>
    <message>
        <source>Current value</source>
        <translation>現在値</translation>
    </message>
    <message>
        <source>Usual default</source>
        <translation>一般的な既定値</translation>
    </message>
    <message>
        <source>Range</source>
        <translation>範囲</translation>
    </message>
    <message>
        <source>Risk</source>
        <translation>リスク</translation>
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
        <translation>再起動まで元に戻せません</translation>
    </message>
    <message>
        <source>disabled</source>
        <translation>無効</translation>
    </message>
    <message>
        <source>enabled</source>
        <translation>有効</translation>
    </message>
    <message>
        <source>Protected</source>
        <translation>保護</translation>
    </message>
    <message>
        <source>This program never changes this parameter</source>
        <translation>このプログラムはこのパラメーターを変更しません</translation>
    </message>
    <message>
        <source>undone</source>
        <translation>取り消し済み</translation>
    </message>
    <message>
        <source>kept after a reboot</source>
        <translation>再起動後も保持</translation>
    </message>
    <message>
        <source>until the next reboot</source>
        <translation>次の再起動まで</translation>
    </message>
</context>
</TS>
