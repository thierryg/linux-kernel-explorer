<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="id_ID">
<context>
    <name>Core</name>
    <message>
        <source>The processors are saturated</source>
        <translation>Prosesor jenuh</translation>
    </message>
    <message>
        <source>%1 busy, tasks waited for a CPU %2 of the time, load average %3 for %4 CPUs</source>
        <translation>%1 sibuk, task menunggu CPU %2 dari waktu, load average %3 untuk %4 CPU</translation>
    </message>
    <message>
        <source>More tasks are ready to run than there are processors. Find the largest consumers in Processes, lower their priority or limit them with a cgroup.</source>
        <translation>Task yang siap berjalan lebih banyak daripada prosesor. Temukan konsumen terbesar di Proses, turunkan prioritasnya atau batasi dengan cgroup.</translation>
    </message>
    <message>
        <source>One processor is saturated while the others are idle</source>
        <translation>Satu prosesor jenuh sementara yang lain menganggur</translation>
    </message>
    <message>
        <source>busiest CPU: %1, average: %2</source>
        <translation>CPU tersibuk: %1, rata-rata: %2</translation>
    </message>
    <message>
        <source>A single thread limits the speed. More cores would not help: a higher frequency, a performance governor or a better parallel program would.</source>
        <translation>Satu thread membatasi kecepatan. Menambah core tidak akan membantu: yang membantu adalah frekuensi lebih tinggi, governor performance, atau program paralel yang lebih baik.</translation>
    </message>
    <message>
        <source>The hypervisor takes processor time from this machine</source>
        <translation>Hypervisor mengambil waktu prosesor dari mesin ini</translation>
    </message>
    <message>
        <source>%1 stolen</source>
        <translation>%1 dicuri</translation>
    </message>
    <message>
        <source>The physical host is overloaded. Only its administrator can solve this.</source>
        <translation>Host fisik kelebihan beban. Hanya administratornya yang dapat mengatasinya.</translation>
    </message>
    <message>
        <source>The processor slows down because it is too hot</source>
        <translation>Prosesor melambat karena terlalu panas</translation>
    </message>
    <message>
        <source>%1 throttling events in the window</source>
        <translation>%1 peristiwa throttling dalam rentang waktu</translation>
    </message>
    <message>
        <source>Clean the fans, renew the thermal paste or lower the power limits. No software setting replaces a working cooling system.</source>
        <translation>Bersihkan kipas, ganti pasta termal, atau turunkan batas daya. Tidak ada pengaturan perangkat lunak yang dapat menggantikan sistem pendingin yang berfungsi.</translation>
    </message>
    <message>
        <source>Interrupts saturate one processor</source>
        <translation>Interrupt menjenuhkan satu prosesor</translation>
    </message>
    <message>
        <source>CPU %1 spends %2 of its time in interrupts</source>
        <translation>CPU %1 menghabiskan %2 waktunya dalam interrupt</translation>
    </message>
    <message>
        <source>Spread the interrupts with irqbalance, with their affinity, or with RPS for a network adapter that has a single queue.</source>
        <translation>Sebarkan interrupt dengan irqbalance, dengan affinity-nya, atau dengan RPS untuk adapter jaringan yang hanya memiliki satu antrean.</translation>
    </message>
    <message>
        <source>The rate of context switches is very high</source>
        <translation>Laju context switch sangat tinggi</translation>
    </message>
    <message>
        <source>%1 per second and per CPU</source>
        <translation>%1 per detik per CPU</translation>
    </message>
    <message>
        <source>Threads wake each other up too often: lock contention, small messages or timers. Sort the processes by context switches to find them.</source>
        <translation>Thread terlalu sering saling membangunkan: lock contention, pesan kecil, atau timer. Urutkan proses menurut context switch untuk menemukannya.</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>Memori</translation>
    </message>
    <message>
        <source>The memory is nearly exhausted</source>
        <translation>Memori hampir habis</translation>
    </message>
    <message>
        <source>%1 used, tasks waited for memory %2 of the time</source>
        <translation>%1 terpakai, task menunggu memori %2 dari waktu</translation>
    </message>
    <message>
        <source>The kernel spends time to free memory. Close programs or add memory. Compare the PSS of the processes, not their RSS.</source>
        <translation>Kernel menghabiskan waktu untuk membebaskan memori. Tutup program atau tambah memori. Bandingkan PSS proses, bukan RSS-nya.</translation>
    </message>
    <message>
        <source>The system swaps continuously</source>
        <translation>Sistem terus-menerus melakukan swap</translation>
    </message>
    <message>
        <source>%1/s read, %2/s written</source>
        <translation>%1/s dibaca, %2/s ditulis</translation>
    </message>
    <message>
        <source>The working set does not fit in memory. Swap in is the most harmful part, because a program waits for each page.</source>
        <translation>Working set tidak muat di memori. Swap in adalah bagian yang paling merugikan, karena program menunggu setiap page.</translation>
    </message>
    <message>
        <source>The kernel killed a process to recover memory</source>
        <translation>Kernel mematikan proses untuk mendapatkan kembali memori</translation>
    </message>
    <message>
        <source>%1 processes killed in the window</source>
        <translation>%1 proses dimatikan dalam rentang waktu</translation>
    </message>
    <message>
        <source>Search is:oom in the kernel log to know which one, and which memory cgroup or zone was full.</source>
        <translation>Cari is:oom di log kernel untuk mengetahui proses mana, dan memory cgroup atau zona mana yang penuh.</translation>
    </message>
    <message>
        <source>Programs wait for the defragmentation of the memory</source>
        <translation>Program menunggu defragmentasi memori</translation>
    </message>
    <message>
        <source>%1 direct compactions per second</source>
        <translation>%1 direct compaction per detik</translation>
    </message>
    <message>
        <source>Huge pages are requested, but the free memory is fragmented. Use the madvise mode of transparent huge pages, or reserve huge pages at boot.</source>
        <translation>Huge page diminta, tetapi memori kosong terfragmentasi. Gunakan mode madvise pada transparent huge pages, atau cadangkan huge page saat boot.</translation>
    </message>
    <message>
        <source>Disk</source>
        <translation>Disk</translation>
    </message>
    <message>
        <source>The disk %1 limits the system</source>
        <translation>Disk %1 membatasi sistem</translation>
    </message>
    <message>
        <source>%1 busy, %2 ms per request, %3 requests queued, tasks waited for I/O %4 of the time</source>
        <translation>%1 sibuk, %2 ms per permintaan, %3 permintaan dalam antrean, task menunggu I/O %4 dari waktu</translation>
    </message>
    <message>
        <source>Reduce the simultaneous accesses, use an I/O scheduler such as bfq or mq-deadline for a slow disk, or write dirty pages earlier.</source>
        <translation>Kurangi akses bersamaan, gunakan I/O scheduler seperti bfq atau mq-deadline untuk disk lambat, atau tulis dirty page lebih awal.</translation>
    </message>
    <message>
        <source>Network</source>
        <translation>Jaringan</translation>
    </message>
    <message>
        <source>The link %1 is saturated</source>
        <translation>Link %1 jenuh</translation>
    </message>
    <message>
        <source>%1 of the capacity</source>
        <translation>%1 dari kapasitas</translation>
    </message>
    <message>
        <source>The link speed is the limit. The fq and bbr pair keeps the latency low while it is full.</source>
        <translation>Kecepatan link adalah batasnya. Pasangan fq dan bbr menjaga latensi tetap rendah saat link penuh.</translation>
    </message>
    <message>
        <source>Network packets are lost by this machine</source>
        <translation>Paket jaringan hilang di mesin ini</translation>
    </message>
    <message>
        <source>%1 dropped and %2 in error per second</source>
        <translation>%1 dibuang dan %2 galat per detik</translation>
    </message>
    <message>
        <source>The processors do not empty the receive queues fast enough, or the cable is faulty. Raise the backlog and the budget, and spread the interrupts.</source>
        <translation>Prosesor tidak mengosongkan antrean terima cukup cepat, atau kabelnya rusak. Naikkan backlog dan budget, dan sebarkan interrupt.</translation>
    </message>
    <message>
        <source>TCP sends many segments again</source>
        <translation>TCP mengirim ulang banyak segmen</translation>
    </message>
    <message>
        <source>%1 of the segments</source>
        <translation>%1 dari segmen</translation>
    </message>
    <message>
        <source>The path is congested or loses packets. Check the Wi-Fi signal and the cable first.</source>
        <translation>Jalur macet atau kehilangan paket. Periksa sinyal Wi-Fi dan kabel terlebih dahulu.</translation>
    </message>
    <message>
        <source>A server refuses connections because its queue is full</source>
        <translation>Server menolak koneksi karena antreannya penuh</translation>
    </message>
    <message>
        <source>%1 connections per second</source>
        <translation>%1 koneksi per detik</translation>
    </message>
    <message>
        <source>The program accepts connections too slowly, or its queue is too short. Raise somaxconn and the backlog of the program.</source>
        <translation>Program menerima koneksi terlalu lambat, atau antreannya terlalu pendek. Naikkan somaxconn dan backlog program.</translation>
    </message>
    <message>
        <source>The connection tracking table is nearly full</source>
        <translation>Tabel connection tracking hampir penuh</translation>
    </message>
    <message>
        <source>New connections will be dropped. Raise the limit, or shorten the timeouts.</source>
        <translation>Koneksi baru akan dibuang. Naikkan batasnya, atau persingkat timeout.</translation>
    </message>
    <message>
        <source>Files</source>
        <translation>Berkas</translation>
    </message>
    <message>
        <source>The limit of open files is nearly reached</source>
        <translation>Batas berkas terbuka hampir tercapai</translation>
    </message>
    <message>
        <source>Programs will fail to open files. Look for a program that leaks descriptors before you raise the limit.</source>
        <translation>Program akan gagal membuka berkas. Cari program yang membocorkan deskriptor sebelum menaikkan batas.</translation>
    </message>
    <message>
        <source>The graphics processor is the limit</source>
        <translation>Prosesor grafis menjadi batas</translation>
    </message>
    <message>
        <source>%1 busy</source>
        <translation>%1 sibuk</translation>
    </message>
    <message>
        <source>This is the normal state of a game or of a computation. To raise the frame rate, lower the resolution or the quality.</source>
        <translation>Ini keadaan normal untuk game atau komputasi. Untuk menaikkan frame rate, turunkan resolusi atau kualitas.</translation>
    </message>
    <message>
        <source>The memory of the graphics processor is full</source>
        <translation>Memori prosesor grafis penuh</translation>
    </message>
    <message>
        <source>Data moves through PCI Express, which is much slower. Lower the texture quality or the size of the model.</source>
        <translation>Data berpindah melalui PCI Express, yang jauh lebih lambat. Turunkan kualitas tekstur atau ukuran model.</translation>
    </message>
    <message>
        <source>%1, %2 running</source>
        <translation>%1, %2 berjalan</translation>
    </message>
    <message>
        <source>%1 throttling events</source>
        <translation>%1 peristiwa throttling</translation>
    </message>
    <message>
        <source>%1, swap %2/s</source>
        <translation>%1, swap %2/s</translation>
    </message>
    <message>
        <source>%1 OOM kills</source>
        <translation>%1 OOM kill</translation>
    </message>
    <message>
        <source>Disk %1</source>
        <translation>Disk %1</translation>
    </message>
    <message>
        <source>%1 queued, %2 ms</source>
        <translation>%1 antre, %2 ms</translation>
    </message>
    <message>
        <source>Network %1</source>
        <translation>Jaringan %1</translation>
    </message>
    <message>
        <source>%1 drops/s</source>
        <translation>%1 drop/s</translation>
    </message>
    <message>
        <source>%1 errors/s</source>
        <translation>%1 galat/s</translation>
    </message>
    <message>
        <source>memory %1</source>
        <translation>memori %1</translation>
    </message>
    <message>
        <source>Nothing limits the machine</source>
        <translation>Tidak ada yang membatasi mesin</translation>
    </message>
    <message>
        <source>Limited by the GPU</source>
        <translation>Dibatasi oleh GPU</translation>
    </message>
    <message>
        <source>Limited by one thread</source>
        <translation>Dibatasi oleh satu thread</translation>
    </message>
    <message>
        <source>Limited by the CPU</source>
        <translation>Dibatasi oleh CPU</translation>
    </message>
    <message>
        <source>Limited by the memory</source>
        <translation>Dibatasi oleh memori</translation>
    </message>
    <message>
        <source>Limited by the disk</source>
        <translation>Dibatasi oleh disk</translation>
    </message>
    <message>
        <source>Limited by the temperature</source>
        <translation>Dibatasi oleh suhu</translation>
    </message>
    <message>
        <source>Frequency governor</source>
        <translation>Governor frekuensi</translation>
    </message>
    <message>
        <source>The performance governor avoids the delay of the frequency changes. It uses more energy: apply it only while it is useful, as GameMode does.</source>
        <translation>Governor performance menghindari jeda akibat perubahan frekuensi. Governor ini memakai lebih banyak energi: terapkan hanya selagi berguna, seperti yang dilakukan GameMode.</translation>
    </message>
    <message>
        <source>not managed by the kernel</source>
        <translation>tidak dikelola oleh kernel</translation>
    </message>
    <message>
        <source>not supported by this kernel</source>
        <translation>tidak didukung oleh kernel ini</translation>
    </message>
    <message>
        <source>installed</source>
        <translation>terpasang</translation>
    </message>
    <message>
        <source>not installed</source>
        <translation>tidak terpasang</translation>
    </message>
    <message>
        <source>PCI Express link of %1</source>
        <translation>Link PCI Express dari %1</translation>
    </message>
    <message>
        <source>A card that uses fewer lanes than it supports is in the wrong slot, or badly inserted.</source>
        <translation>Kartu yang memakai lane lebih sedikit daripada yang didukungnya berada di slot yang salah, atau terpasang kurang baik.</translation>
    </message>
    <message>
        <source>Clock source</source>
        <translation>Clock source</translation>
    </message>
    <message>
        <source>The TSC is read in a few nanoseconds. hpet and acpi_pm need more than one microsecond, and slow down every program that measures time.</source>
        <translation>TSC dibaca dalam beberapa nanodetik. hpet dan acpi_pm memerlukan lebih dari satu mikrodetik, dan memperlambat setiap program yang mengukur waktu.</translation>
    </message>
    <message>
        <source>Memory maps</source>
        <translation>Pemetaan memori</translation>
    </message>
    <message>
        <source>Several Windows games crash under Proton with the old limit of 65530.</source>
        <translation>Beberapa game Windows crash di bawah Proton dengan batas lama 65530.</translation>
    </message>
    <message>
        <source>Split lock penalty</source>
        <translation>Penalti split lock</translation>
    </message>
    <message>
        <source>The penalty slows down games that lock two cache lines at once.</source>
        <translation>Penalti ini memperlambat game yang mengunci dua cache line sekaligus.</translation>
    </message>
    <message>
        <source>Transparent huge pages</source>
        <translation>Transparent huge pages</translation>
    </message>
    <message>
        <source>The madvise mode lets each program choose, and avoids pauses.</source>
        <translation>Mode madvise membiarkan setiap program memilih, dan menghindari jeda.</translation>
    </message>
    <message>
        <source>GameMode (Feral Interactive) applies the performance settings only while a game runs.</source>
        <translation>GameMode (Feral Interactive) menerapkan pengaturan performa hanya selama game berjalan.</translation>
    </message>
    <message>
        <source>MangoHud displays the frame times and what limits them inside the game.</source>
        <translation>MangoHud menampilkan waktu frame dan apa yang membatasinya di dalam game.</translation>
    </message>
    <message>
        <source>Gamescope (Valve) isolates the game in its own compositor and scales the image.</source>
        <translation>Gamescope (Valve) mengisolasi game dalam compositor tersendiri dan menskalakan gambar.</translation>
    </message>
    <message>
        <source>Preemptible kernel</source>
        <translation>Kernel preemptible</translation>
    </message>
    <message>
        <source>standard kernel</source>
        <translation>kernel standar</translation>
    </message>
    <message>
        <source>PREEMPT_RT bounds the latency. A standard kernel only improves the average.</source>
        <translation>PREEMPT_RT membatasi latensi maksimum. Kernel standar hanya memperbaiki rata-ratanya.</translation>
    </message>
    <message>
        <source>Isolated CPUs</source>
        <translation>CPU terisolasi</translation>
    </message>
    <message>
        <source>none</source>
        <translation>tidak ada</translation>
    </message>
    <message>
        <source>Reserve CPUs with isolcpus, nohz_full and rcu_nocbs on the kernel command line.</source>
        <translation>Cadangkan CPU dengan isolcpus, nohz_full, dan rcu_nocbs pada baris perintah kernel.</translation>
    </message>
    <message>
        <source>Timer migration</source>
        <translation>Migrasi timer</translation>
    </message>
    <message>
        <source>Timers stay on the CPU that armed them.</source>
        <translation>Timer tetap di CPU yang mengaktifkannya.</translation>
    </message>
    <message>
        <source>NUMA balancing</source>
        <translation>Penyeimbangan NUMA</translation>
    </message>
    <message>
        <source>The sampling page faults add latency.</source>
        <translation>Page fault untuk sampling menambah latensi.</translation>
    </message>
    <message>
        <source>Hard lockup detector</source>
        <translation>Detektor hard lockup</translation>
    </message>
    <message>
        <source>It interrupts every CPU periodically.</source>
        <translation>Detektor ini menginterupsi setiap CPU secara berkala.</translation>
    </message>
    <message>
        <source>Their background defragmentation causes unexpected page faults.</source>
        <translation>Defragmentasi latar belakangnya menyebabkan page fault yang tidak terduga.</translation>
    </message>
    <message>
        <source>Background compaction</source>
        <translation>Compaction latar belakang</translation>
    </message>
    <message>
        <source>It moves pages, and their next access causes a fault.</source>
        <translation>Ia memindahkan page, dan akses berikutnya ke page itu menyebabkan fault.</translation>
    </message>
    <message>
        <source>Simultaneous multithreading</source>
        <translation>Multithreading simultan</translation>
    </message>
    <message>
        <source>active</source>
        <translation>aktif</translation>
    </message>
    <message>
        <source>inactive</source>
        <translation>nonaktif</translation>
    </message>
    <message>
        <source>Two threads of one core disturb each other. Leave the sibling of a real-time CPU empty.</source>
        <translation>Dua thread dalam satu core saling mengganggu. Biarkan thread pasangan dari CPU real-time kosong.</translation>
    </message>
    <message>
        <source>Deepest idle state</source>
        <translation>Idle state terdalam</translation>
    </message>
    <message>
        <source>exit latency %1 µs</source>
        <translation>latensi keluar %1 µs</translation>
    </message>
    <message>
        <source>Deep idle states wake up slowly. The application can hold /dev/cpu_dma_latency open to avoid them.</source>
        <translation>Idle state yang dalam lambat untuk bangun. Aplikasi dapat menahan /dev/cpu_dma_latency tetap terbuka untuk menghindarinya.</translation>
    </message>
    <message>
        <source>cyclictest (rt-tests) is the reference to measure the latency for hours under load.</source>
        <translation>cyclictest (rt-tests) adalah acuan untuk mengukur latensi selama berjam-jam di bawah beban.</translation>
    </message>
    <message>
        <source>rtla finds which kernel function caused a latency.</source>
        <translation>rtla menemukan fungsi kernel mana yang menyebabkan latensi.</translation>
    </message>
    <message>
        <source>Connection queue</source>
        <translation>Antrean koneksi</translation>
    </message>
    <message>
        <source>A short queue refuses connections during peaks.</source>
        <translation>Antrean pendek menolak koneksi saat lonjakan.</translation>
    </message>
    <message>
        <source>Receive buffer</source>
        <translation>Buffer terima</translation>
    </message>
    <message>
        <source>Needed for one fast connection over a long distance.</source>
        <translation>Diperlukan untuk satu koneksi cepat jarak jauh.</translation>
    </message>
    <message>
        <source>Send buffer</source>
        <translation>Buffer kirim</translation>
    </message>
    <message>
        <source>Automatic groups</source>
        <translation>Grup otomatis</translation>
    </message>
    <message>
        <source>They are designed for desktops, and distort the priorities of services.</source>
        <translation>Grup ini dirancang untuk desktop, dan mengacaukan prioritas layanan.</translation>
    </message>
    <message>
        <source>SYN flood protection</source>
        <translation>Perlindungan SYN flood</translation>
    </message>
    <message>
        <source>Keeps a public server reachable during an attack.</source>
        <translation>Menjaga server publik tetap dapat dijangkau saat diserang.</translation>
    </message>
    <message>
        <source>Pressure stall information</source>
        <translation>Pressure stall information</translation>
    </message>
    <message>
        <source>available</source>
        <translation>tersedia</translation>
    </message>
    <message>
        <source>missing</source>
        <translation>tidak ada</translation>
    </message>
    <message>
        <source>Add psi=1 to the kernel command line to measure the saturation.</source>
        <translation>Tambahkan psi=1 ke baris perintah kernel untuk mengukur saturasi.</translation>
    </message>
    <message>
        <source>TuneD applies complete profiles, and changes them according to the load.</source>
        <translation>TuneD menerapkan profil lengkap, dan menggantinya sesuai beban.</translation>
    </message>
    <message>
        <source>irqbalance spreads the interrupts over the processors.</source>
        <translation>irqbalance menyebarkan interrupt ke seluruh prosesor.</translation>
    </message>
    <message>
        <source>Gaming</source>
        <translation>Gaming</translation>
    </message>
    <message>
        <source>Low latency</source>
        <translation>Latensi rendah</translation>
    </message>
    <message>
        <source>Real time</source>
        <translation>Real time</translation>
    </message>
    <message>
        <source>Server</source>
        <translation>Server</translation>
    </message>
    <message>
        <source>%1 uses the highest real-time priority</source>
        <translation>%1 memakai prioritas real-time tertinggi</translation>
    </message>
    <message>
        <source>The priority 99 belongs to the kernel threads that migrate tasks and detect lockups. An application should stay below.</source>
        <translation>Prioritas 99 milik thread kernel yang memindahkan task dan mendeteksi lockup. Aplikasi sebaiknya tetap di bawahnya.</translation>
    </message>
    <message>
        <source>The real-time task %1 waits for a processor</source>
        <translation>Task real-time %1 menunggu prosesor</translation>
    </message>
    <message>
        <source>%1 ms of delay per second</source>
        <translation>%1 ms penundaan per detik</translation>
    </message>
    <message>
        <source>A task of equal or higher priority occupies its processor. Raise its priority, or give it a processor of its own.</source>
        <translation>Task dengan prioritas sama atau lebih tinggi menempati prosesornya. Naikkan prioritasnya, atau beri prosesor tersendiri.</translation>
    </message>
    <message>
        <source>The real-time task %1 does not use the isolated processors</source>
        <translation>Task real-time %1 tidak memakai prosesor terisolasi</translation>
    </message>
    <message>
        <source>processors allowed: %1, isolated: %2</source>
        <translation>prosesor yang diizinkan: %1, terisolasi: %2</translation>
    </message>
    <message>
        <source>The scheduler never moves a task to an isolated processor: the affinity must be set explicitly.</source>
        <translation>Scheduler tidak pernah memindahkan task ke prosesor terisolasi: affinity harus ditetapkan secara eksplisit.</translation>
    </message>
    <message>
        <source>Several SCHED_FIFO tasks share the processor %1</source>
        <translation>Beberapa task SCHED_FIFO berbagi prosesor %1</translation>
    </message>
    <message>
        <source>With SCHED_FIFO, a task keeps the processor until it sleeps. Separate them, or order their priorities by period (rate monotonic).</source>
        <translation>Dengan SCHED_FIFO, task mempertahankan prosesor sampai tidur. Pisahkan task tersebut, atau urutkan prioritasnya menurut periode (rate monotonic).</translation>
    </message>
    <message>
        <source>No processor is reserved for the real-time tasks</source>
        <translation>Tidak ada prosesor yang dicadangkan untuk task real-time</translation>
    </message>
    <message>
        <source>Any task or interrupt can delay a control loop. Reserve processors on the kernel command line, for example: isolcpus=managed_irq,domain,2-3 nohz_full=2-3 rcu_nocbs=2-3.</source>
        <translation>Task atau interrupt apa pun dapat menunda control loop. Cadangkan prosesor pada baris perintah kernel, misalnya: isolcpus=managed_irq,domain,2-3 nohz_full=2-3 rcu_nocbs=2-3.</translation>
    </message>
    <message>
        <source>Interrupts reach the isolated processors</source>
        <translation>Interrupt mencapai prosesor terisolasi</translation>
    </message>
    <message>
        <source>%1 interrupt lines</source>
        <translation>%1 jalur interrupt</translation>
    </message>
    <message>
        <source>Each interrupt delays the real-time task. Move them to the other processors. Interrupts managed by the driver, such as those of NVMe queues, refuse the change.</source>
        <translation>Setiap interrupt menunda task real-time. Pindahkan ke prosesor lain. Interrupt yang dikelola driver, seperti milik antrean NVMe, menolak perubahan ini.</translation>
    </message>
    <message>
        <source>Ordinary tasks run on the isolated processors</source>
        <translation>Task biasa berjalan di prosesor terisolasi</translation>
    </message>
    <message>
        <source>Their affinity contains an isolated processor. Restrict it to: %1.</source>
        <translation>Affinity-nya mencakup prosesor terisolasi. Batasi menjadi: %1.</translation>
    </message>
    <message>
        <source>%1 waits for a processor</source>
        <translation>%1 menunggu prosesor</translation>
    </message>
    <message>
        <source>The process is ready, but other tasks run instead: this is what causes irregular frame times and audio dropouts. A higher priority shortens the wait.</source>
        <translation>Proses sudah siap, tetapi task lain yang berjalan: inilah penyebab waktu frame tidak teratur dan audio putus-putus. Prioritas yang lebih tinggi mempersingkat tunggu.</translation>
    </message>
    <message>
        <source>The thread %1 of %2 saturates a processor</source>
        <translation>Thread %1 dari %2 menjenuhkan prosesor</translation>
    </message>
    <message>
        <source>%1 of CPU %2</source>
        <translation>%1 dari CPU %2</translation>
    </message>
    <message>
        <source>The speed depends on this thread only. Give it the fastest cores and the highest frequency. In a game, reduce the settings that load the CPU: view distance, simulation, number of characters.</source>
        <translation>Kecepatan hanya bergantung pada thread ini. Beri core tercepat dan frekuensi tertinggi. Dalam game, turunkan pengaturan yang membebani CPU: jarak pandang, simulasi, jumlah karakter.</translation>
    </message>
    <message>
        <source>%1 runs partly on the efficient cores</source>
        <translation>%1 sebagian berjalan di efficient core</translation>
    </message>
    <message>
        <source>%1 busy threads</source>
        <translation>%1 thread sibuk</translation>
    </message>
    <message>
        <source>This processor has two types of cores. Keeping a latency-sensitive process on the performance cores (%1) avoids slow frames.</source>
        <translation>Prosesor ini memiliki dua jenis core. Menempatkan proses yang peka latensi di performance core (%1) menghindari frame lambat.</translation>
    </message>
    <message>
        <source>%1 is often interrupted by other tasks</source>
        <translation>%1 sering diinterupsi oleh task lain</translation>
    </message>
    <message>
        <source>%1 of its context switches are involuntary</source>
        <translation>%1 dari context switch-nya bersifat involuntary</translation>
    </message>
    <message>
        <source>The process uses its whole time slice, or a task of higher priority takes its place. A longer slice (base_slice_ns) or SCHED_BATCH improves computations; a higher priority improves latency.</source>
        <translation>Proses menghabiskan seluruh time slice-nya, atau task berprioritas lebih tinggi mengambil tempatnya. Slice yang lebih panjang (base_slice_ns) atau SCHED_BATCH mempercepat komputasi; prioritas lebih tinggi memperbaiki latensi.</translation>
    </message>
    <message>
        <source>Background tasks compete with the interactive ones</source>
        <translation>Task latar belakang bersaing dengan task interaktif</translation>
    </message>
    <message>
        <source>SCHED_BATCH and a nice value of 10 leave the processor to the interactive tasks, without stopping the others.</source>
        <translation>SCHED_BATCH dan nilai nice 10 menyerahkan prosesor kepada task interaktif, tanpa menghentikan yang lain.</translation>
    </message>
    <message>
        <source>The eBPF scheduler %1 is active</source>
        <translation>Scheduler eBPF %1 aktif</translation>
    </message>
    <message>
        <source>It replaces the default policy for ordinary tasks. Real-time and deadline tasks keep their classes.</source>
        <translation>Ia menggantikan kebijakan default untuk task biasa. Task real-time dan deadline tetap pada kelasnya.</translation>
    </message>
    <message>
        <source>This kernel accepts an eBPF scheduler</source>
        <translation>Kernel ini menerima scheduler eBPF</translation>
    </message>
    <message>
        <source>The scx project provides schedulers for this use: scx_lavd was designed for games, and scx_bpfland for interactive tasks under load. Compare them with the measurements of this program.</source>
        <translation>Proyek scx menyediakan scheduler untuk penggunaan ini: scx_lavd dirancang untuk game, dan scx_bpfland untuk task interaktif di bawah beban. Bandingkan dengan pengukuran program ini.</translation>
    </message>
    <message>
        <source>The real-time bandwidth safeguard is disabled</source>
        <translation>Pengaman bandwidth real-time dinonaktifkan</translation>
    </message>
    <message>
        <source>A real-time task that loops freezes its processor. This is acceptable only for a proven application on isolated processors.</source>
        <translation>Task real-time yang terus berulang akan membekukan prosesornya. Ini hanya dapat diterima untuk aplikasi yang sudah teruji di prosesor terisolasi.</translation>
    </message>
    <message>
        <source>The frequency of the processors follows the load with a delay</source>
        <translation>Frekuensi prosesor mengikuti beban dengan jeda</translation>
    </message>
    <message>
        <source>Median latency</source>
        <translation>Latensi median</translation>
    </message>
    <message>
        <source>Latency (99 %)</source>
        <translation>Latensi (99 %)</translation>
    </message>
    <message>
        <source>Latency under load (99 %)</source>
        <translation>Latensi saat berbeban (99 %)</translation>
    </message>
    <message>
        <source>Operations</source>
        <translation>Operasi</translation>
    </message>
    <message>
        <source>Bandwidth</source>
        <translation>Bandwidth</translation>
    </message>
    <message>
        <source>The original settings could not be restored after the trial %1. Undo the last change in the history.</source>
        <translation>Pengaturan semula tidak dapat dipulihkan setelah uji coba %1. Urungkan perubahan terakhir di riwayat.</translation>
    </message>
    <message>
        <source>Nothing can be compared: only %1 configuration could be measured.</source>
        <translation>Tidak ada yang dapat dibandingkan: hanya %1 konfigurasi yang dapat diukur.</translation>
    </message>
    <message>
        <source>Keep the current configuration: %1 has the best result.</source>
        <translation>Pertahankan konfigurasi saat ini: %1 memberi hasil terbaik.</translation>
    </message>
    <message>
        <source>%1 is %2 % better than the current configuration.</source>
        <translation>%1 %2 % lebih baik daripada konfigurasi saat ini.</translation>
    </message>
    <message>
        <source>Keep the current configuration: the difference with %1 is within the noise.</source>
        <translation>Pertahankan konfigurasi saat ini: selisih dengan %1 masih dalam batas derau.</translation>
    </message>
    <message>
        <source>Governor performance</source>
        <translation>Governor performance</translation>
    </message>
    <message>
        <source>Preemption %1</source>
        <translation>Preemption %1</translation>
    </message>
    <message>
        <source>Time slice %1</source>
        <translation>Time slice %1</translation>
    </message>
    <message>
        <source>The test needs 1 GiB of free space.</source>
        <translation>Pengujian ini memerlukan 1 GiB ruang kosong.</translation>
    </message>
    <message>
        <source>Direct I/O is not possible in %1: %2</source>
        <translation>Direct I/O tidak dimungkinkan di %1: %2</translation>
    </message>
    <message>
        <source>The test file could not be written.</source>
        <translation>Berkas uji tidak dapat ditulis.</translation>
    </message>
    <message>
        <source>The measurement was interrupted.</source>
        <translation>Pengukuran terputus.</translation>
    </message>
    <message>
        <source>Real-time policies need a privilege. Run: sudo lke-cli bench-process</source>
        <translation>Kebijakan real-time memerlukan hak istimewa. Jalankan: sudo lke-cli bench-process</translation>
    </message>
    <message>
        <source>Processor</source>
        <translation>Prosesor</translation>
    </message>
    <message>
        <source>Processes</source>
        <translation>Proses</translation>
    </message>
    <message>
        <source>Storage</source>
        <translation>Penyimpanan</translation>
    </message>
    <message>
        <source>Limits</source>
        <translation>Batas</translation>
    </message>
    <message>
        <source>Security</source>
        <translation>Keamanan</translation>
    </message>
    <message>
        <source>The turbo frequencies are disabled</source>
        <translation>Frekuensi turbo dinonaktifkan</translation>
    </message>
    <message>
        <source>One busy thread can lose a third of its speed. The setting is useful only for constant timings or less heat.</source>
        <translation>Satu thread yang sibuk dapat kehilangan sepertiga kecepatannya. Pengaturan ini hanya berguna untuk timing yang konstan atau panas yang lebih rendah.</translation>
    </message>
    <message>
        <source>NUMA balancing runs on a machine with one memory node</source>
        <translation>Penyeimbangan NUMA berjalan pada mesin dengan satu node memori</translation>
    </message>
    <message>
        <source>It causes page faults to find a better node, and there is none.</source>
        <translation>Ia menimbulkan page fault untuk mencari node yang lebih baik, padahal tidak ada.</translation>
    </message>
    <message>
        <source>Automatic task groups are disabled</source>
        <translation>Grup task otomatis dinonaktifkan</translation>
    </message>
    <message>
        <source>With them, a build with many jobs in a terminal counts as one task against the game.</source>
        <translation>Dengan grup ini, build dengan banyak job di terminal dihitung sebagai satu task saat bersaing dengan game.</translation>
    </message>
    <message>
        <source>The settings do not suit a compressed swap</source>
        <translation>Pengaturan tidak cocok untuk swap terkompresi</translation>
    </message>
    <message>
        <source>Swapping to compressed memory is much faster than reading a file again, and reading several pages in advance has no benefit.</source>
        <translation>Swap ke memori terkompresi jauh lebih cepat daripada membaca ulang berkas, dan membaca beberapa page di muka tidak ada manfaatnya.</translation>
    </message>
    <message>
        <source>The system has no swap</source>
        <translation>Sistem tidak memiliki swap</translation>
    </message>
    <message>
        <source>Without swap, unused anonymous pages stay in memory, and the system freezes for a longer time before the OOM killer acts.</source>
        <translation>Tanpa swap, page anonim yang tidak dipakai tetap di memori, dan sistem membeku lebih lama sebelum OOM killer bertindak.</translation>
    </message>
    <message>
        <source>Install zram-generator or zram-tools, or create a swap file.</source>
        <translation>Pasang zram-generator atau zram-tools, atau buat berkas swap.</translation>
    </message>
    <message>
        <source>Programs are read back from the swap</source>
        <translation>Program dibaca kembali dari swap</translation>
    </message>
    <message>
        <source>%1/s read from the swap, vm.swappiness = %2</source>
        <translation>%1/s dibaca dari swap, vm.swappiness = %2</translation>
    </message>
    <message>
        <source>Each access to a swapped page stops the program during a disk read. A lower value frees the file cache first.</source>
        <translation>Setiap akses ke page yang ada di swap menghentikan program selama pembacaan disk. Nilai yang lebih rendah membebaskan cache berkas lebih dulu.</translation>
    </message>
    <message>
        <source>Programs have to free memory themselves</source>
        <translation>Program harus membebaskan memori sendiri</translation>
    </message>
    <message>
        <source>%1 direct reclaims per hour since the boot</source>
        <translation>%1 direct reclaim per jam sejak boot</translation>
    </message>
    <message>
        <source>kswapd starts too late. A higher watermark starts it earlier, and keeps about 1 % of the memory free.</source>
        <translation>kswapd mulai terlalu lambat. Watermark yang lebih tinggi memulainya lebih awal, dan menjaga sekitar 1 % memori tetap kosong.</translation>
    </message>
    <message>
        <source>Up to %1 can wait to be written to the disk</source>
        <translation>Hingga %1 dapat menunggu untuk ditulis ke disk</translation>
    </message>
    <message>
        <source>When this amount is reached, every program that writes stops until the disk catches up. Smaller and more frequent writes avoid long pauses, and lose less data after a power failure.</source>
        <translation>Saat jumlah ini tercapai, setiap program yang menulis berhenti sampai disk menyusul. Penulisan yang lebih kecil dan lebih sering menghindari jeda panjang, dan kehilangan lebih sedikit data setelah listrik padam.</translation>
    </message>
    <message>
        <source>Reserved huge pages are not used</source>
        <translation>Huge page yang dicadangkan tidak dipakai</translation>
    </message>
    <message>
        <source>No other program can use this memory. Keep it if a database or a virtual machine will start later.</source>
        <translation>Tidak ada program lain yang dapat memakai memori ini. Pertahankan jika basis data atau mesin virtual akan dijalankan nanti.</translation>
    </message>
    <message>
        <source>The I/O scheduler of %1 can be improved</source>
        <translation>I/O scheduler %1 dapat ditingkatkan</translation>
    </message>
    <message>
        <source>%1 instead of %2</source>
        <translation>%1 sebagai ganti %2</translation>
    </message>
    <message>
        <source>An NVMe disk has its own parallel queues: sorting the requests only costs processor time.</source>
        <translation>Disk NVMe memiliki antrean paralelnya sendiri: mengurutkan permintaan hanya membuang waktu prosesor.</translation>
    </message>
    <message>
        <source>This choice suits most disks of this type. Confirm it with the comparison of the I/O schedulers.</source>
        <translation>Pilihan ini cocok untuk sebagian besar disk jenis ini. Pastikan dengan perbandingan I/O scheduler.</translation>
    </message>
    <message>
        <source>The read-ahead of the hard disk %1 is short</source>
        <translation>Read-ahead hard disk %1 terlalu pendek</translation>
    </message>
    <message>
        <source>A longer read-ahead reduces the head movements when large files are read.</source>
        <translation>Read-ahead yang lebih panjang mengurangi gerakan head saat membaca berkas besar.</translation>
    </message>
    <message>
        <source>Every read of a file in %1 causes a write</source>
        <translation>Setiap pembacaan berkas di %1 menyebabkan penulisan</translation>
    </message>
    <message>
        <source>The access time is updated at each read.</source>
        <translation>Waktu akses diperbarui pada setiap pembacaan.</translation>
    </message>
    <message>
        <source>Add the option noatime to this file system in /etc/fstab.</source>
        <translation>Tambahkan opsi noatime pada sistem berkas ini di /etc/fstab.</translation>
    </message>
    <message>
        <source>The TCP buffers are too small for this link</source>
        <translation>Buffer TCP terlalu kecil untuk link ini</translation>
    </message>
    <message>
        <source>%1 Mbit/s needs %2 for a peer at 100 ms</source>
        <translation>%1 Mbit/s memerlukan %2 untuk peer pada 100 ms</translation>
    </message>
    <message>
        <source>One connection cannot use the whole link over a long distance. The kernel only allocates what a connection needs.</source>
        <translation>Satu koneksi tidak dapat memakai seluruh link pada jarak jauh. Kernel hanya mengalokasikan sebanyak yang dibutuhkan koneksi.</translation>
    </message>
    <message>
        <source>BBR can replace the congestion control</source>
        <translation>BBR dapat menggantikan congestion control</translation>
    </message>
    <message>
        <source>%1 of the segments are sent again</source>
        <translation>%1 dari segmen dikirim ulang</translation>
    </message>
    <message>
        <source>BBR measures the bandwidth instead of waiting for losses. It helps on long or lossy links, and takes more than its share from other algorithms.</source>
        <translation>BBR mengukur bandwidth alih-alih menunggu paket hilang. Ia membantu pada link panjang atau yang sering kehilangan paket, dan mengambil lebih dari bagiannya dari algoritma lain.</translation>
    </message>
    <message>
        <source>Load the module first: modprobe tcp_bbr, and add it to /etc/modules-load.d to keep it.</source>
        <translation>Muat modulnya dulu: modprobe tcp_bbr, dan tambahkan ke /etc/modules-load.d agar tetap dimuat.</translation>
    </message>
    <message>
        <source>The kernel dropped received packets</source>
        <translation>Kernel membuang paket yang diterima</translation>
    </message>
    <message>
        <source>%1 packets since the boot</source>
        <translation>%1 paket sejak boot</translation>
    </message>
    <message>
        <source>The queue between the network card and the protocols was full.</source>
        <translation>Antrean antara kartu jaringan dan protokol penuh.</translation>
    </message>
    <message>
        <source>The reception of packets runs out of time</source>
        <translation>Penerimaan paket kehabisan waktu</translation>
    </message>
    <message>
        <source>%1 interruptions since the boot</source>
        <translation>%1 penghentian sejak boot</translation>
    </message>
    <message>
        <source>The softirq stopped while packets were still waiting. A larger budget increases the throughput and the latency of the other tasks.</source>
        <translation>softirq berhenti saat paket masih menunggu. Budget yang lebih besar menaikkan throughput dan juga latensi task lain.</translation>
    </message>
    <message>
        <source>A server refused connections</source>
        <translation>Server menolak koneksi</translation>
    </message>
    <message>
        <source>%1 since the boot</source>
        <translation>%1 sejak boot</translation>
    </message>
    <message>
        <source>The queue of accepted connections was full. The program must also ask for a longer queue in listen(2), and restart.</source>
        <translation>Antrean koneksi yang diterima penuh. Program juga harus meminta antrean lebih panjang di listen(2), lalu dimulai ulang.</translation>
    </message>
    <message>
        <source>The connection tracking table is almost full</source>
        <translation>Tabel connection tracking hampir penuh</translation>
    </message>
    <message>
        <source>New connections are dropped when it is full. Each entry uses about 320 bytes.</source>
        <translation>Koneksi baru dibuang saat tabel penuh. Setiap entri memakai sekitar 320 byte.</translation>
    </message>
    <message>
        <source>The system is close to its limit of open files</source>
        <translation>Sistem mendekati batas berkas terbuka</translation>
    </message>
    <message>
        <source>Every program fails to open files when the limit is reached.</source>
        <translation>Semua program gagal membuka berkas saat batas tercapai.</translation>
    </message>
    <message>
        <source>The system is close to its limit of tasks</source>
        <translation>Sistem mendekati batas task</translation>
    </message>
    <message>
        <source>No program can start when the limit is reached. Look for a program that creates threads without end.</source>
        <translation>Tidak ada program yang dapat dijalankan saat batas tercapai. Cari program yang membuat thread tanpa henti.</translation>
    </message>
    <message>
        <source>Few files can be watched</source>
        <translation>Hanya sedikit berkas yang dapat dipantau</translation>
    </message>
    <message>
        <source>Development environments and synchronization tools stop detecting changes. An unused watch costs nothing.</source>
        <translation>Lingkungan pengembangan dan alat sinkronisasi berhenti mendeteksi perubahan. Watch yang tidak dipakai tidak membebani apa pun.</translation>
    </message>
    <message>
        <source>The setting ends with the process. If it is a systemd service, keep it with: %1</source>
        <translation>Pengaturan berakhir bersama proses. Jika ini layanan systemd, pertahankan dengan: %1</translation>
    </message>
    <message>
        <source>Related parameters: %1</source>
        <translation>Parameter terkait: %1</translation>
    </message>
    <message>
        <source>The system bus is not available.</source>
        <translation>System bus tidak tersedia.</translation>
    </message>
    <message>
        <source>The privileged helper is not available. Install the program, or run it as root.</source>
        <translation>Helper berhak istimewa tidak tersedia. Pasang programnya, atau jalankan sebagai root.</translation>
    </message>
    <message>
        <source>System</source>
        <translation>Sistem</translation>
    </message>
    <message>
        <source>Firmware</source>
        <translation>Firmware</translation>
    </message>
    <message>
        <source>Graphics</source>
        <translation>Grafis</translation>
    </message>
    <message>
        <source>Display</source>
        <translation>Layar</translation>
    </message>
    <message>
        <source>Audio</source>
        <translation>Audio</translation>
    </message>
    <message>
        <source>USB</source>
        <translation>USB</translation>
    </message>
    <message>
        <source>Input</source>
        <translation>Input</translation>
    </message>
    <message>
        <source>Camera</source>
        <translation>Kamera</translation>
    </message>
    <message>
        <source>Bridges and controllers</source>
        <translation>Bridge dan kontroler</translation>
    </message>
    <message>
        <source>Buses</source>
        <translation>Bus</translation>
    </message>
    <message>
        <source>Power</source>
        <translation>Daya</translation>
    </message>
    <message>
        <source>Sensors</source>
        <translation>Sensor</translation>
    </message>
    <message>
        <source>Other</source>
        <translation>Lainnya</translation>
    </message>
    <message>
        <source>Date</source>
        <translation>Tanggal</translation>
    </message>
    <message>
        <source>Motherboard %1 %2</source>
        <translation>Motherboard %1 %2</translation>
    </message>
    <message>
        <source>Version</source>
        <translation>Versi</translation>
    </message>
    <message>
        <source>Serial number</source>
        <translation>Nomor seri</translation>
    </message>
    <message>
        <source>Socket %1</source>
        <translation>Soket %1</translation>
    </message>
    <message>
        <source>Model</source>
        <translation>Model</translation>
    </message>
    <message>
        <source>Maximum frequency</source>
        <translation>Frekuensi maksimum</translation>
    </message>
    <message>
        <source>Current frequency</source>
        <translation>Frekuensi saat ini</translation>
    </message>
    <message>
        <source>External clock</source>
        <translation>Clock eksternal</translation>
    </message>
    <message>
        <source>Memory array</source>
        <translation>Array memori</translation>
    </message>
    <message>
        <source>Maximum capacity</source>
        <translation>Kapasitas maksimum</translation>
    </message>
    <message>
        <source>Slots</source>
        <translation>Slot</translation>
    </message>
    <message>
        <source>yes</source>
        <translation>ya</translation>
    </message>
    <message>
        <source>no</source>
        <translation>tidak</translation>
    </message>
    <message>
        <source>Empty slot %1</source>
        <translation>Slot kosong %1</translation>
    </message>
    <message>
        <source>Manufacturer</source>
        <translation>Produsen</translation>
    </message>
    <message>
        <source>Part number</source>
        <translation>Nomor part</translation>
    </message>
    <message>
        <source>Form factor</source>
        <translation>Form factor</translation>
    </message>
    <message>
        <source>Maximum speed</source>
        <translation>Kecepatan maksimum</translation>
    </message>
    <message>
        <source>Configured speed</source>
        <translation>Kecepatan terkonfigurasi</translation>
    </message>
    <message>
        <source>Voltage</source>
        <translation>Tegangan</translation>
    </message>
    <message>
        <source>Bank</source>
        <translation>Bank</translation>
    </message>
    <message>
        <source>Ranks</source>
        <translation>Rank</translation>
    </message>
    <message>
        <source>Slot %1</source>
        <translation>Slot %1</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>Tipe</translation>
    </message>
    <message>
        <source>State</source>
        <translation>Keadaan</translation>
    </message>
    <message>
        <source>in use</source>
        <translation>dipakai</translation>
    </message>
    <message>
        <source>Architecture</source>
        <translation>Arsitektur</translation>
    </message>
    <message>
        <source>Chassis</source>
        <translation>Sasis</translation>
    </message>
    <message>
        <source>Family</source>
        <translation>Keluarga</translation>
    </message>
    <message>
        <source>Reference</source>
        <translation>Referensi</translation>
    </message>
    <message>
        <source>Motherboard</source>
        <translation>Motherboard</translation>
    </message>
    <message>
        <source>Release</source>
        <translation>Rilis</translation>
    </message>
    <message>
        <source>Controller firmware</source>
        <translation>Firmware kontroler</translation>
    </message>
    <message>
        <source>Boot mode</source>
        <translation>Mode boot</translation>
    </message>
    <message>
        <source>ACPI tables</source>
        <translation>Tabel ACPI</translation>
    </message>
    <message>
        <source>Vendor</source>
        <translation>Vendor</translation>
    </message>
    <message>
        <source>Family, model, stepping</source>
        <translation>Keluarga, model, stepping</translation>
    </message>
    <message>
        <source>Microcode</source>
        <translation>Microcode</translation>
    </message>
    <message>
        <source>Address sizes</source>
        <translation>Ukuran alamat</translation>
    </message>
    <message>
        <source>Notable features</source>
        <translation>Fitur penting</translation>
    </message>
    <message>
        <source>Hardware bugs</source>
        <translation>Bug perangkat keras</translation>
    </message>
    <message>
        <source>All flags</source>
        <translation>Semua flag</translation>
    </message>
    <message>
        <source>Cores, threads</source>
        <translation>Core, thread</translation>
    </message>
    <message>
        <source>%1 cores, %2 threads (%3)</source>
        <translation>%1 core, %2 thread (%3)</translation>
    </message>
    <message>
        <source>Performance cores</source>
        <translation>Performance core</translation>
    </message>
    <message>
        <source>Efficient cores</source>
        <translation>Efficient core</translation>
    </message>
    <message>
        <source>Processors</source>
        <translation>Prosesor</translation>
    </message>
    <message>
        <source>Cache L%1 %2, %3</source>
        <translation>Cache L%1 %2, %3</translation>
    </message>
    <message>
        <source>Associativity</source>
        <translation>Asosiativitas</translation>
    </message>
    <message>
        <source>Sets</source>
        <translation>Set</translation>
    </message>
    <message>
        <source>Line</source>
        <translation>Line</translation>
    </message>
    <message>
        <source>NUMA node %1</source>
        <translation>Node NUMA %1</translation>
    </message>
    <message>
        <source>Capacity</source>
        <translation>Kapasitas</translation>
    </message>
    <message>
        <source>Distances</source>
        <translation>Jarak</translation>
    </message>
    <message>
        <source>Memory controller %1</source>
        <translation>Kontroler memori %1</translation>
    </message>
    <message>
        <source>Corrected errors</source>
        <translation>Galat terkoreksi</translation>
    </message>
    <message>
        <source>Uncorrected errors</source>
        <translation>Galat tak terkoreksi</translation>
    </message>
    <message>
        <source>Class</source>
        <translation>Kelas</translation>
    </message>
    <message>
        <source>Identifier</source>
        <translation>Pengenal</translation>
    </message>
    <message>
        <source>Subsystem</source>
        <translation>Subsistem</translation>
    </message>
    <message>
        <source>PCI Express link</source>
        <translation>Link PCI Express</translation>
    </message>
    <message>
        <source>%1 x%2 (maximum: %3 x%4)</source>
        <translation>%1 x%2 (maksimum: %3 x%4)</translation>
    </message>
    <message>
        <source>%1 vectors</source>
        <translation>%1 vektor</translation>
    </message>
    <message>
        <source>IOMMU group</source>
        <translation>Grup IOMMU</translation>
    </message>
    <message>
        <source>NUMA node</source>
        <translation>Node NUMA</translation>
    </message>
    <message>
        <source>Power state</source>
        <translation>Status daya</translation>
    </message>
    <message>
        <source>Memory regions</source>
        <translation>Region memori</translation>
    </message>
    <message>
        <source>Corrected PCIe errors</source>
        <translation>Galat PCIe terkoreksi</translation>
    </message>
    <message>
        <source>Declared name</source>
        <translation>Nama yang dideklarasikan</translation>
    </message>
    <message>
        <source>USB version</source>
        <translation>Versi USB</translation>
    </message>
    <message>
        <source>Speed</source>
        <translation>Kecepatan</translation>
    </message>
    <message>
        <source>Maximum power</source>
        <translation>Daya maksimum</translation>
    </message>
    <message>
        <source>Power management</source>
        <translation>Manajemen daya</translation>
    </message>
    <message>
        <source>Interface %1</source>
        <translation>Antarmuka %1</translation>
    </message>
    <message>
        <source>class %1, driver %2</source>
        <translation>kelas %1, driver %2</translation>
    </message>
    <message>
        <source>Technology</source>
        <translation>Teknologi</translation>
    </message>
    <message>
        <source>rotating disk</source>
        <translation>disk berputar</translation>
    </message>
    <message>
        <source>solid state</source>
        <translation>solid state</translation>
    </message>
    <message>
        <source>Removable</source>
        <translation>Dapat dilepas</translation>
    </message>
    <message>
        <source>Sectors</source>
        <translation>Sektor</translation>
    </message>
    <message>
        <source>%1 B logical, %2 B physical</source>
        <translation>%1 B logis, %2 B fisik</translation>
    </message>
    <message>
        <source>I/O scheduler</source>
        <translation>I/O scheduler</translation>
    </message>
    <message>
        <source>Hardware queues</source>
        <translation>Antrean perangkat keras</translation>
    </message>
    <message>
        <source>Queue depth</source>
        <translation>Kedalaman antrean</translation>
    </message>
    <message>
        <source>Write cache</source>
        <translation>Write cache</translation>
    </message>
    <message>
        <source>Partitions</source>
        <translation>Partisi</translation>
    </message>
    <message>
        <source>Built on</source>
        <translation>Dibangun di atas</translation>
    </message>
    <message>
        <source>virtual</source>
        <translation>virtual</translation>
    </message>
    <message>
        <source>wireless</source>
        <translation>nirkabel</translation>
    </message>
    <message>
        <source>wired</source>
        <translation>berkabel</translation>
    </message>
    <message>
        <source>Address</source>
        <translation>Alamat</translation>
    </message>
    <message>
        <source>Queues</source>
        <translation>Antrean</translation>
    </message>
    <message>
        <source>Transmit queue length</source>
        <translation>Panjang antrean kirim</translation>
    </message>
    <message>
        <source>Preferred mode</source>
        <translation>Mode yang disukai</translation>
    </message>
    <message>
        <source>Year</source>
        <translation>Tahun</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Ukuran</translation>
    </message>
    <message>
        <source>Sound card %1</source>
        <translation>Kartu suara %1</translation>
    </message>
    <message>
        <source>Physical location</source>
        <translation>Lokasi fisik</translation>
    </message>
    <message>
        <source>Event nodes</source>
        <translation>Node event</translation>
    </message>
    <message>
        <source>Connected</source>
        <translation>Terhubung</translation>
    </message>
    <message>
        <source>Charge</source>
        <translation>Isi daya</translation>
    </message>
    <message>
        <source>Cycles</source>
        <translation>Siklus</translation>
    </message>
    <message>
        <source>Battery health</source>
        <translation>Kesehatan baterai</translation>
    </message>
    <message>
        <source>Chemistry</source>
        <translation>Kimia</translation>
    </message>
    <message>
        <source>Power limits %1</source>
        <translation>Batas daya %1</translation>
    </message>
    <message>
        <source>Thermal zone %1</source>
        <translation>Zona termal %1</translation>
    </message>
    <message>
        <source>Temperature</source>
        <translation>Suhu</translation>
    </message>
    <message>
        <source>Policy</source>
        <translation>Kebijakan</translation>
    </message>
    <message>
        <source>Description</source>
        <translation>Deskripsi</translation>
    </message>
    <message>
        <source>Random number generator</source>
        <translation>Pembangkit bilangan acak</translation>
    </message>
    <message>
        <source>Current source</source>
        <translation>Sumber saat ini</translation>
    </message>
    <message>
        <source>Available sources</source>
        <translation>Sumber tersedia</translation>
    </message>
    <message>
        <source>Groups</source>
        <translation>Grup</translation>
    </message>
    <message>
        <source>Bus</source>
        <translation>Bus</translation>
    </message>
    <message>
        <source>Hardware inventory</source>
        <translation>Inventaris perangkat keras</translation>
    </message>
    <message>
        <source>Driver</source>
        <translation>Driver</translation>
    </message>
    <message>
        <source>Kernel panic</source>
        <translation>Kernel panic</translation>
    </message>
    <message>
        <source>Kernel oops</source>
        <translation>Kernel oops</translation>
    </message>
    <message>
        <source>Kernel warning</source>
        <translation>Peringatan kernel</translation>
    </message>
    <message>
        <source>Soft lockup</source>
        <translation>Soft lockup</translation>
    </message>
    <message>
        <source>Hard lockup</source>
        <translation>Hard lockup</translation>
    </message>
    <message>
        <source>Hung task</source>
        <translation>Task menggantung</translation>
    </message>
    <message>
        <source>RCU stall</source>
        <translation>RCU stall</translation>
    </message>
    <message>
        <source>Out of memory</source>
        <translation>Kehabisan memori</translation>
    </message>
    <message>
        <source>I/O error</source>
        <translation>Galat I/O</translation>
    </message>
    <message>
        <source>File system error</source>
        <translation>Galat sistem berkas</translation>
    </message>
    <message>
        <source>Hardware error</source>
        <translation>Galat perangkat keras</translation>
    </message>
    <message>
        <source>Program crash</source>
        <translation>Program crash</translation>
    </message>
    <message>
        <source>Thermal throttling</source>
        <translation>Thermal throttling</translation>
    </message>
    <message>
        <source>Firmware problem</source>
        <translation>Masalah firmware</translation>
    </message>
    <message>
        <source>Network link down</source>
        <translation>Link jaringan putus</translation>
    </message>
    <message>
        <source>USB error</source>
        <translation>Galat USB</translation>
    </message>
    <message>
        <source>Access denied by the LSM</source>
        <translation>Akses ditolak oleh LSM</translation>
    </message>
    <message>
        <source>Invalid regular expression: %1</source>
        <translation>Regular expression tidak valid: %1</translation>
    </message>
    <message>
        <source>Unknown level: %1</source>
        <translation>Level tidak dikenal: %1</translation>
    </message>
    <message>
        <source>Unknown problem: %1</source>
        <translation>Masalah tidak dikenal: %1</translation>
    </message>
    <message>
        <source>A number of seconds is expected: %1</source>
        <translation>Diharapkan jumlah detik: %1</translation>
    </message>
    <message>
        <source>journald is not used by this system</source>
        <translation>journald tidak digunakan oleh sistem ini</translation>
    </message>
    <message>
        <source>Kernel messages of this boot (journald)</source>
        <translation>Pesan kernel dari boot ini (journald)</translation>
    </message>
    <message>
        <source>Kernel messages of the previous boot (journald)</source>
        <translation>Pesan kernel dari boot sebelumnya (journald)</translation>
    </message>
    <message>
        <source>Services started during this boot (journald)</source>
        <translation>Layanan yang dijalankan selama boot ini (journald)</translation>
    </message>
    <message>
        <source>Boot duration by service (systemd-analyze)</source>
        <translation>Durasi boot per layanan (systemd-analyze)</translation>
    </message>
    <message>
        <source>systemd is not used by this system</source>
        <translation>systemd tidak digunakan oleh sistem ini</translation>
    </message>
    <message>
        <source>Kernel messages saved at boot (Debian, Ubuntu, Mint, Gentoo)</source>
        <translation>Pesan kernel yang disimpan saat boot (Debian, Ubuntu, Mint, Gentoo)</translation>
    </message>
    <message>
        <source>Console messages of the boot (Fedora, Red Hat, Ubuntu)</source>
        <translation>Pesan konsol saat boot (Fedora, Red Hat, Ubuntu)</translation>
    </message>
    <message>
        <source>Services started by OpenRC (Gentoo)</source>
        <translation>Layanan yang dijalankan oleh OpenRC (Gentoo)</translation>
    </message>
    <message>
        <source>only root can read this file</source>
        <translation>hanya root yang dapat membaca berkas ini</translation>
    </message>
    <message>
        <source>the file is empty</source>
        <translation>berkas kosong</translation>
    </message>
    <message>
        <source>the file does not exist</source>
        <translation>berkas tidak ada</translation>
    </message>
    <message>
        <source>The journal could not be read.</source>
        <translation>Jurnal tidak dapat dibaca.</translation>
    </message>
    <message>
        <source>(root only)</source>
        <translation>(hanya root)</translation>
    </message>
    <message>
        <source>Heap</source>
        <translation>Heap</translation>
    </message>
    <message>
        <source>Stack</source>
        <translation>Stack</translation>
    </message>
    <message>
        <source>Anonymous</source>
        <translation>Anonim</translation>
    </message>
    <message>
        <source>Program</source>
        <translation>Program</translation>
    </message>
    <message>
        <source>Library</source>
        <translation>Pustaka</translation>
    </message>
    <message>
        <source>File</source>
        <translation>Berkas</translation>
    </message>
    <message>
        <source>Shared memory</source>
        <translation>Shared memory</translation>
    </message>
    <message>
        <source>Device</source>
        <translation>Perangkat</translation>
    </message>
    <message>
        <source>Kernel</source>
        <translation>Kernel</translation>
    </message>
    <message>
        <source>This file blocks, or reading it consumes its content.</source>
        <translation>Berkas ini memblokir, atau membacanya akan menghabiskan isinya.</translation>
    </message>
    <message>
        <source>This file gives access to raw memory.</source>
        <translation>Berkas ini memberi akses ke memori mentah.</translation>
    </message>
    <message>
        <source>voluntary or none</source>
        <translation>voluntary atau none</translation>
    </message>
    <message>
        <source>Mandatory access control with labels and a type enforcement policy</source>
        <translation>Mandatory access control dengan label dan kebijakan type enforcement</translation>
    </message>
    <message>
        <source>Mode</source>
        <translation>Mode</translation>
    </message>
    <message>
        <source>Policy version</source>
        <translation>Versi kebijakan</translation>
    </message>
    <message>
        <source>Mandatory access control with one profile per program</source>
        <translation>Mandatory access control dengan satu profil per program</translation>
    </message>
    <message>
        <source>Profiles in enforce mode</source>
        <translation>Profil dalam mode enforce</translation>
    </message>
    <message>
        <source>Profiles in complain mode</source>
        <translation>Profil dalam mode complain</translation>
    </message>
    <message>
        <source>Profiles</source>
        <translation>Profil</translation>
    </message>
    <message>
        <source>Simplified mandatory access control with labels, used by embedded systems</source>
        <translation>Mandatory access control sederhana dengan label, dipakai pada sistem tertanam</translation>
    </message>
    <message>
        <source>Rules</source>
        <translation>Aturan</translation>
    </message>
    <message>
        <source>Ambient label</source>
        <translation>Label ambient</translation>
    </message>
    <message>
        <source>Mandatory access control based on the path of the programs</source>
        <translation>Mandatory access control berdasarkan path program</translation>
    </message>
    <message>
        <source>Out-of-tree hardening patch: RBAC, memory protections, restrictions of chroot</source>
        <translation>Patch hardening di luar tree: RBAC, perlindungan memori, pembatasan chroot</translation>
    </message>
    <message>
        <source>Configuration locked</source>
        <translation>Konfigurasi terkunci</translation>
    </message>
    <message>
        <source>Restricts ptrace between the processes of a user</source>
        <translation>Membatasi ptrace antarproses milik satu pengguna</translation>
    </message>
    <message>
        <source>Sandbox that a program without privilege applies to itself</source>
        <translation>Sandbox yang diterapkan program tanpa hak istimewa pada dirinya sendiri</translation>
    </message>
    <message>
        <source>Prevents root from modifying the running kernel</source>
        <translation>Mencegah root mengubah kernel yang sedang berjalan</translation>
    </message>
    <message>
        <source>Level</source>
        <translation>Level</translation>
    </message>
    <message>
        <source>Security policies written as eBPF programs</source>
        <translation>Kebijakan keamanan yang ditulis sebagai program eBPF</translation>
    </message>
    <message>
        <source>Restricts the identity changes allowed by CAP_SETUID</source>
        <translation>Membatasi perubahan identitas yang diizinkan CAP_SETUID</translation>
    </message>
    <message>
        <source>Kernel files are only loaded from one trusted file system</source>
        <translation>Berkas kernel hanya dimuat dari satu sistem berkas tepercaya</translation>
    </message>
    <message>
        <source>Integrity policy: only verified files can be executed</source>
        <translation>Kebijakan integritas: hanya berkas terverifikasi yang dapat dieksekusi</translation>
    </message>
    <message>
        <source>Measures and verifies the integrity of files</source>
        <translation>Mengukur dan memverifikasi integritas berkas</translation>
    </message>
    <message>
        <source>Capabilities</source>
        <translation>Capabilities</translation>
    </message>
    <message>
        <source>Splits the power of root in independent privileges</source>
        <translation>Membagi kuasa root menjadi hak istimewa yang berdiri sendiri</translation>
    </message>
    <message>
        <source>The firmware only starts signed boot loaders and kernels.</source>
        <translation>Firmware hanya menjalankan boot loader dan kernel bertanda tangan.</translation>
    </message>
    <message>
        <source>Signed modules only</source>
        <translation>Hanya modul bertanda tangan</translation>
    </message>
    <message>
        <source>An unsigned module cannot be loaded.</source>
        <translation>Modul tanpa tanda tangan tidak dapat dimuat.</translation>
    </message>
    <message>
        <source>Address space layout randomization of the processes.</source>
        <translation>Pengacakan tata letak ruang alamat proses.</translation>
    </message>
    <message>
        <source>Hides the addresses of the kernel.</source>
        <translation>Menyembunyikan alamat kernel.</translation>
    </message>
    <message>
        <source>Reserves the kernel log to administrators.</source>
        <translation>Membatasi log kernel untuk administrator.</translation>
    </message>
    <message>
        <source>Restricts performance counters for regular users.</source>
        <translation>Membatasi performance counter bagi pengguna biasa.</translation>
    </message>
    <message>
        <source>Regular users cannot load eBPF programs.</source>
        <translation>Pengguna biasa tidak dapat memuat program eBPF.</translation>
    </message>
    <message>
        <source>Protects the eBPF compiler against JIT spraying.</source>
        <translation>Melindungi compiler eBPF dari JIT spraying.</translation>
    </message>
    <message>
        <source>A process cannot read the memory of its siblings.</source>
        <translation>Proses tidak dapat membaca memori proses saudaranya.</translation>
    </message>
    <message>
        <source>The running kernel cannot be replaced.</source>
        <translation>Kernel yang sedang berjalan tidak dapat diganti.</translation>
    </message>
    <message>
        <source>Blocks symbolic link attacks in shared directories.</source>
        <translation>Memblokir serangan symbolic link di direktori bersama.</translation>
    </message>
    <message>
        <source>Blocks hard link attacks.</source>
        <translation>Memblokir serangan hard link.</translation>
    </message>
    <message>
        <source>Blocks attacks on FIFOs in shared directories.</source>
        <translation>Memblokir serangan pada FIFO di direktori bersama.</translation>
    </message>
    <message>
        <source>Blocks attacks on files in shared directories.</source>
        <translation>Memblokir serangan pada berkas di direktori bersama.</translation>
    </message>
    <message>
        <source>Memory of privileged programs is not dumped.</source>
        <translation>Memori program berhak istimewa tidak di-dump.</translation>
    </message>
    <message>
        <source>Resists SYN flood attacks.</source>
        <translation>Menahan serangan SYN flood.</translation>
    </message>
    <message>
        <source>Drops packets with a forged source address.</source>
        <translation>Membuang paket dengan alamat sumber palsu.</translation>
    </message>
    <message>
        <source>not supported</source>
        <translation>tidak didukung</translation>
    </message>
    <message numerus="yes">
        <source>%n device(s)</source>
        <translation>
            <numerusform>%n perangkat</numerusform>
        </translation>
    </message>
    <message>
        <source>%1 threads</source>
        <translation>%1 thread</translation>
    </message>
    <message>
        <source>%1 mounts</source>
        <translation>%1 mount</translation>
    </message>
    <message>
        <source>Threads</source>
        <translation>Thread</translation>
    </message>
    <message>
        <source>Running</source>
        <translation>Berjalan</translation>
    </message>
    <message>
        <source>Blocked on I/O</source>
        <translation>Terblokir pada I/O</translation>
    </message>
    <message>
        <source>Created since the boot</source>
        <translation>Dibuat sejak boot</translation>
    </message>
    <message>
        <source>CPU pressure</source>
        <translation>Tekanan CPU</translation>
    </message>
    <message>
        <source>Context switches</source>
        <translation>Context switch</translation>
    </message>
    <message>
        <source>Longest run queue delay</source>
        <translation>Tunda run queue terlama</translation>
    </message>
    <message>
        <source>Load average</source>
        <translation>Load average</translation>
    </message>
    <message>
        <source>Tickless CPUs</source>
        <translation>CPU tickless</translation>
    </message>
    <message>
        <source>Page faults</source>
        <translation>Page fault</translation>
    </message>
    <message>
        <source>Major faults</source>
        <translation>Major fault</translation>
    </message>
    <message>
        <source>%1 open files</source>
        <translation>%1 berkas terbuka</translation>
    </message>
    <message>
        <source>Open files</source>
        <translation>Berkas terbuka</translation>
    </message>
    <message>
        <source>Cached directory entries</source>
        <translation>Entri direktori dalam cache</translation>
    </message>
    <message>
        <source>%1 segments</source>
        <translation>%1 segmen</translation>
    </message>
    <message>
        <source>Shared memory segments</source>
        <translation>Segmen shared memory</translation>
    </message>
    <message>
        <source>Semaphore arrays</source>
        <translation>Array semafor</translation>
    </message>
    <message>
        <source>Message queues</source>
        <translation>Antrean pesan</translation>
    </message>
    <message numerus="yes">
        <source>%n module(s)</source>
        <translation>
            <numerusform>%n modul</numerusform>
        </translation>
    </message>
    <message>
        <source>Tainted</source>
        <translation>Tainted</translation>
    </message>
    <message>
        <source>%1 algorithms</source>
        <translation>%1 algoritma</translation>
    </message>
    <message>
        <source>Registered algorithms</source>
        <translation>Algoritma terdaftar</translation>
    </message>
    <message>
        <source>Accelerated</source>
        <translation>Diakselerasi</translation>
    </message>
    <message>
        <source>%1 used</source>
        <translation>%1 terpakai</translation>
    </message>
    <message>
        <source>Memory pressure</source>
        <translation>Tekanan memori</translation>
    </message>
    <message>
        <source>Swap in</source>
        <translation>Swap in</translation>
    </message>
    <message>
        <source>Swap out</source>
        <translation>Swap out</translation>
    </message>
    <message>
        <source>Fragmentation of zone %1</source>
        <translation>Fragmentasi zona %1</translation>
    </message>
    <message>
        <source>Share of the free memory that cannot provide a 2 MiB page.</source>
        <translation>Bagian memori kosong yang tidak dapat menyediakan page 2 MiB.</translation>
    </message>
    <message>
        <source>Registered disk file systems</source>
        <translation>Sistem berkas disk terdaftar</translation>
    </message>
    <message>
        <source>%1 TCP connections</source>
        <translation>%1 koneksi TCP</translation>
    </message>
    <message>
        <source>Retransmissions</source>
        <translation>Retransmisi</translation>
    </message>
    <message>
        <source>Listen queue overflows</source>
        <translation>Overflow antrean listen</translation>
    </message>
    <message>
        <source>Congestion control</source>
        <translation>Congestion control</translation>
    </message>
    <message>
        <source>%1 flows</source>
        <translation>%1 flow</translation>
    </message>
    <message>
        <source>Tracked connections</source>
        <translation>Koneksi terlacak</translation>
    </message>
    <message>
        <source>Clock event device</source>
        <translation>Perangkat clock event</translation>
    </message>
    <message>
        <source>Uptime</source>
        <translation>Uptime</translation>
    </message>
    <message>
        <source>Interrupts</source>
        <translation>Interrupt</translation>
    </message>
    <message>
        <source>Software interrupts</source>
        <translation>Software interrupt</translation>
    </message>
    <message>
        <source>CPU time in interrupts</source>
        <translation>Waktu CPU dalam interrupt</translation>
    </message>
    <message>
        <source>Default affinity</source>
        <translation>Affinity default</translation>
    </message>
    <message>
        <source>%1 read, %2 written, %3 busy, %4 ms wait</source>
        <translation>%1 dibaca, %2 ditulis, %3 sibuk, tunggu %4 ms</translation>
    </message>
    <message>
        <source>I/O pressure</source>
        <translation>Tekanan I/O</translation>
    </message>
    <message>
        <source>Packets dropped by the backlog</source>
        <translation>Paket dibuang oleh backlog</translation>
    </message>
    <message>
        <source>Exhausted budgets</source>
        <translation>Budget habis</translation>
    </message>
    <message>
        <source>%1 modules</source>
        <translation>%1 modul</translation>
    </message>
    <message>
        <source>Loaded modules</source>
        <translation>Modul dimuat</translation>
    </message>
    <message>
        <source>Classes</source>
        <translation>Kelas</translation>
    </message>
    <message>
        <source>fixed</source>
        <translation>tetap</translation>
    </message>
    <message>
        <source>Frequency driver</source>
        <translation>Driver frekuensi</translation>
    </message>
    <message>
        <source>Governor</source>
        <translation>Governor</translation>
    </message>
    <message>
        <source>Energy preference</source>
        <translation>Preferensi energi</translation>
    </message>
    <message>
        <source>Idle driver</source>
        <translation>Driver idle</translation>
    </message>
    <message>
        <source>Thermal throttling events</source>
        <translation>Peristiwa thermal throttling</translation>
    </message>
    <message>
        <source>Sleep modes</source>
        <translation>Mode tidur</translation>
    </message>
    <message>
        <source>Idle state %1</source>
        <translation>Idle state %1</translation>
    </message>
    <message>
        <source>Pseudo terminals</source>
        <translation>Pseudo terminal</translation>
    </message>
    <message>
        <source>Consoles</source>
        <translation>Konsol</translation>
    </message>
    <message>
        <source>Line disciplines</source>
        <translation>Line discipline</translation>
    </message>
    <message>
        <source>User</source>
        <translation>Pengguna</translation>
    </message>
    <message>
        <source>I/O wait</source>
        <translation>I/O wait</translation>
    </message>
    <message>
        <source>Stolen</source>
        <translation>Dicuri</translation>
    </message>
    <message>
        <source>Online</source>
        <translation>Online</translation>
    </message>
    <message>
        <source>NUMA nodes</source>
        <translation>Node NUMA</translation>
    </message>
    <message numerus="yes">
        <source>%n disk(s)</source>
        <translation>
            <numerusform>%n disk</numerusform>
        </translation>
    </message>
    <message>
        <source>%1 received, %2 sent</source>
        <translation>%1 diterima, %2 dikirim</translation>
    </message>
    <message>
        <source>suspended</source>
        <translation>ditangguhkan</translation>
    </message>
    <message>
        <source>load unknown</source>
        <translation>beban tidak diketahui</translation>
    </message>
    <message>
        <source>PCI devices</source>
        <translation>Perangkat PCI</translation>
    </message>
    <message>
        <source>USB devices</source>
        <translation>Perangkat USB</translation>
    </message>
    <message>
        <source>IOMMU groups</source>
        <translation>Grup IOMMU</translation>
    </message>
    <message>
        <source>User space interfaces</source>
        <translation>Antarmuka ruang pengguna</translation>
    </message>
    <message>
        <source>Core subsystems</source>
        <translation>Subsistem inti</translation>
    </message>
    <message>
        <source>Internal services</source>
        <translation>Layanan internal</translation>
    </message>
    <message>
        <source>Hardware abstraction</source>
        <translation>Abstraksi perangkat keras</translation>
    </message>
    <message>
        <source>Device drivers</source>
        <translation>Driver perangkat</translation>
    </message>
    <message>
        <source>Hardware</source>
        <translation>Perangkat keras</translation>
    </message>
    <message>
        <source>Processing</source>
        <translation>Pemrosesan</translation>
    </message>
    <message>
        <source>Devices</source>
        <translation>Perangkat</translation>
    </message>
    <message>
        <source>Pseudo file systems that expose the kernel to user space.</source>
        <translation>Sistem berkas pseudo yang membuka kernel ke ruang pengguna.</translation>
    </message>
    <message>
        <source>System calls</source>
        <translation>System call</translation>
    </message>
    <message>
        <source>Entry point of every request made by a program.</source>
        <translation>Titik masuk setiap permintaan yang dibuat program.</translation>
    </message>
    <message>
        <source>Virtual memory</source>
        <translation>Memori virtual</translation>
    </message>
    <message>
        <source>Address space of each process: mmap, page tables and page faults.</source>
        <translation>Ruang alamat setiap proses: mmap, page table, dan page fault.</translation>
    </message>
    <message>
        <source>Common interface of every file system: open, read, write and their caches.</source>
        <translation>Antarmuka umum semua sistem berkas: open, read, write, dan cache-nya.</translation>
    </message>
    <message>
        <source>Programming interface of the network.</source>
        <translation>Antarmuka pemrograman jaringan.</translation>
    </message>
    <message>
        <source>Terminals</source>
        <translation>Terminal</translation>
    </message>
    <message>
        <source>Consoles, serial lines, pseudo terminals and their line disciplines.</source>
        <translation>Konsol, jalur serial, pseudo terminal, dan line discipline-nya.</translation>
    </message>
    <message>
        <source>Linux Security Modules: every sensitive operation asks for their approval.</source>
        <translation>Linux Security Modules: setiap operasi sensitif meminta persetujuannya.</translation>
    </message>
    <message>
        <source>Creation, signals and end of processes and threads.</source>
        <translation>Pembuatan, sinyal, dan pengakhiran proses dan thread.</translation>
    </message>
    <message>
        <source>Paging and reclaim</source>
        <translation>Paging dan reclaim</translation>
    </message>
    <message>
        <source>Finds free memory: page replacement, swap, compaction and the OOM killer.</source>
        <translation>Mencari memori kosong: penggantian page, swap, compaction, dan OOM killer.</translation>
    </message>
    <message>
        <source>File systems</source>
        <translation>Sistem berkas</translation>
    </message>
    <message>
        <source>Organization of the files on the disks, or on the network.</source>
        <translation>Pengorganisasian berkas di disk, atau di jaringan.</translation>
    </message>
    <message>
        <source>Protocols</source>
        <translation>Protokol</translation>
    </message>
    <message>
        <source>TCP, UDP, IP and their congestion control.</source>
        <translation>TCP, UDP, IP, dan congestion control-nya.</translation>
    </message>
    <message>
        <source>Communication between processes: shared memory, semaphores, queues, futexes.</source>
        <translation>Komunikasi antarproses: shared memory, semafor, antrean, futex.</translation>
    </message>
    <message>
        <source>Tracing and eBPF</source>
        <translation>Tracing dan eBPF</translation>
    </message>
    <message>
        <source>ftrace, perf events, kprobes and eBPF programs.</source>
        <translation>ftrace, perf events, kprobes, dan program eBPF.</translation>
    </message>
    <message>
        <source>Process scheduler</source>
        <translation>Scheduler proses</translation>
    </message>
    <message>
        <source>Chooses the task of each CPU: EEVDF or CFS, real-time and deadline classes.</source>
        <translation>Memilih task untuk setiap CPU: EEVDF atau CFS, kelas real-time dan deadline.</translation>
    </message>
    <message>
        <source>Page cache</source>
        <translation>Page cache</translation>
    </message>
    <message>
        <source>Keeps the content of files in memory and writes it back later.</source>
        <translation>Menyimpan isi berkas di memori dan menuliskannya kembali nanti.</translation>
    </message>
    <message>
        <source>Cryptography</source>
        <translation>Kriptografi</translation>
    </message>
    <message>
        <source>Algorithms used by dm-crypt, IPsec, WireGuard and module signatures.</source>
        <translation>Algoritma yang dipakai dm-crypt, IPsec, WireGuard, dan tanda tangan modul.</translation>
    </message>
    <message>
        <source>Packet filtering, address translation and connection tracking.</source>
        <translation>Penyaringan paket, translasi alamat, dan connection tracking.</translation>
    </message>
    <message>
        <source>Device model</source>
        <translation>Model perangkat</translation>
    </message>
    <message>
        <source>Buses, classes, drivers and loadable modules.</source>
        <translation>Bus, kelas, driver, dan modul yang dapat dimuat.</translation>
    </message>
    <message>
        <source>Time</source>
        <translation>Waktu</translation>
    </message>
    <message>
        <source>Clock sources, high resolution timers and the tick.</source>
        <translation>Clock source, timer resolusi tinggi, dan tick.</translation>
    </message>
    <message>
        <source>Hardware interrupts, software interrupts and workqueues.</source>
        <translation>Hardware interrupt, software interrupt, dan workqueue.</translation>
    </message>
    <message>
        <source>Allocators</source>
        <translation>Allocator</translation>
    </message>
    <message>
        <source>Buddy allocator of physical pages and SLUB allocator of objects.</source>
        <translation>Buddy allocator untuk page fisik dan SLUB allocator untuk objek.</translation>
    </message>
    <message>
        <source>Block layer</source>
        <translation>Block layer</translation>
    </message>
    <message>
        <source>Merges and dispatches disk requests to the hardware queues.</source>
        <translation>Menggabungkan dan mengirim permintaan disk ke antrean perangkat keras.</translation>
    </message>
    <message>
        <source>Packet scheduler</source>
        <translation>Packet scheduler</translation>
    </message>
    <message>
        <source>Queues packets before the adapter, and processes the received ones.</source>
        <translation>Mengantrekan paket sebelum adapter, dan memproses paket yang diterima.</translation>
    </message>
    <message>
        <source>Frequencies, idle states, sleep and temperature limits.</source>
        <translation>Frekuensi, idle state, sleep, dan batas suhu.</translation>
    </message>
    <message>
        <source>Universal Serial Bus stack and its class drivers.</source>
        <translation>Stack Universal Serial Bus dan class driver-nya.</translation>
    </message>
    <message>
        <source>Sound cards and codecs.</source>
        <translation>Kartu suara dan codec.</translation>
    </message>
    <message>
        <source>Order of the disk requests: none, mq-deadline, kyber or bfq.</source>
        <translation>Urutan permintaan disk: none, mq-deadline, kyber, atau bfq.</translation>
    </message>
    <message>
        <source>Disk drivers</source>
        <translation>Driver disk</translation>
    </message>
    <message>
        <source>NVMe, SATA, SCSI, MMC and virtio drivers.</source>
        <translation>Driver NVMe, SATA, SCSI, MMC, dan virtio.</translation>
    </message>
    <message>
        <source>Network drivers</source>
        <translation>Driver jaringan</translation>
    </message>
    <message>
        <source>Ethernet, Wi-Fi and virtual interfaces.</source>
        <translation>Antarmuka Ethernet, Wi-Fi, dan virtual.</translation>
    </message>
    <message>
        <source>Direct Rendering Manager: displays and graphics processors.</source>
        <translation>Direct Rendering Manager: layar dan prosesor grafis.</translation>
    </message>
    <message>
        <source>Buses and sensors</source>
        <translation>Bus dan sensor</translation>
    </message>
    <message>
        <source>PCI Express, USB controllers, IOMMU and temperature sensors.</source>
        <translation>PCI Express, kontroler USB, IOMMU, dan sensor suhu.</translation>
    </message>
    <message>
        <source>Cores, threads, registers and caches.</source>
        <translation>Core, thread, register, dan cache.</translation>
    </message>
    <message>
        <source>Physical memory, address translation and TLB.</source>
        <translation>Memori fisik, translasi alamat, dan TLB.</translation>
    </message>
    <message>
        <source>Disks</source>
        <translation>Disk</translation>
    </message>
    <message>
        <source>Physical storage devices.</source>
        <translation>Perangkat penyimpanan fisik.</translation>
    </message>
    <message>
        <source>Network adapters</source>
        <translation>Adapter jaringan</translation>
    </message>
    <message>
        <source>Physical network devices and their traffic.</source>
        <translation>Perangkat jaringan fisik dan lalu lintasnya.</translation>
    </message>
    <message>
        <source>GPU and inputs</source>
        <translation>GPU dan input</translation>
    </message>
    <message>
        <source>Graphics processors and input devices.</source>
        <translation>Prosesor grafis dan perangkat input.</translation>
    </message>
    <message>
        <source>modprobe refused the operation.</source>
        <translation>modprobe menolak operasi ini.</translation>
    </message>
    <message>
        <source>Invalid module name.</source>
        <translation>Nama modul tidak valid.</translation>
    </message>
    <message>
        <source>Invalid module parameter: %1</source>
        <translation>Parameter modul tidak valid: %1</translation>
    </message>
    <message>
        <source>Invalid parameter name: %1</source>
        <translation>Nama parameter tidak valid: %1</translation>
    </message>
    <message>
        <source>The value of %1 must be a single line that is not empty.</source>
        <translation>Nilai %1 harus berupa satu baris yang tidak kosong.</translation>
    </message>
    <message>
        <source>%1 expects a whole number, not &quot;%2&quot;.</source>
        <translation>%1 mengharapkan bilangan bulat, bukan &quot;%2&quot;.</translation>
    </message>
    <message>
        <source>%1 must be between %2 and %3.</source>
        <translation>%1 harus antara %2 dan %3.</translation>
    </message>
    <message>
        <source>%1 only accepts 0 or 1.</source>
        <translation>%1 hanya menerima 0 atau 1.</translation>
    </message>
    <message>
        <source>%1 only accepts: %2.</source>
        <translation>%1 hanya menerima: %2.</translation>
    </message>
    <message>
        <source>The process is not identified.</source>
        <translation>Proses tidak teridentifikasi.</translation>
    </message>
    <message>
        <source>The nice value must be between -20 and 19.</source>
        <translation>Nilai nice harus antara -20 dan 19.</translation>
    </message>
    <message>
        <source>The real-time priority must be between 1 and 99.</source>
        <translation>Prioritas real-time harus antara 1 dan 99.</translation>
    </message>
    <message>
        <source>SCHED_DEADLINE needs: 1024 ns ≤ runtime ≤ deadline ≤ period.</source>
        <translation>SCHED_DEADLINE memerlukan: 1024 ns ≤ runtime ≤ deadline ≤ period.</translation>
    </message>
    <message>
        <source>SCHED_DEADLINE applies to a single thread.</source>
        <translation>SCHED_DEADLINE berlaku untuk satu thread.</translation>
    </message>
    <message>
        <source>The kernel does not accept an affinity with SCHED_DEADLINE.</source>
        <translation>Kernel tidak menerima affinity dengan SCHED_DEADLINE.</translation>
    </message>
    <message>
        <source>This scheduling policy cannot be selected.</source>
        <translation>Kebijakan penjadwalan ini tidak dapat dipilih.</translation>
    </message>
    <message>
        <source>The process %1 does not exist anymore.</source>
        <translation>Proses %1 sudah tidak ada.</translation>
    </message>
    <message>
        <source>The processors of the task %1 could not be changed: %2</source>
        <translation>Prosesor task %1 tidak dapat diubah: %2</translation>
    </message>
    <message>
        <source>The policy of the task %1 could not be changed: %2</source>
        <translation>Kebijakan task %1 tidak dapat diubah: %2</translation>
    </message>
    <message>
        <source>%1 is not in the list of the settings that can be changed.</source>
        <translation>%1 tidak ada dalam daftar pengaturan yang dapat diubah.</translation>
    </message>
    <message>
        <source>Unknown transaction: %1</source>
        <translation>Transaksi tidak dikenal: %1</translation>
    </message>
    <message>
        <source>The transaction %1 is damaged.</source>
        <translation>Transaksi %1 rusak.</translation>
    </message>
    <message>
        <source>The number of changes is not valid.</source>
        <translation>Jumlah perubahan tidak valid.</translation>
    </message>
    <message>
        <source>%1 is protected, because it can run programs as root or has no lasting value.</source>
        <translation>%1 dilindungi, karena dapat menjalankan program sebagai root atau tidak memiliki nilai yang bertahan.</translation>
    </message>
    <message>
        <source>%1 cannot be kept after a reboot, because its name can change.</source>
        <translation>%1 tidak dapat dipertahankan setelah reboot, karena namanya dapat berubah.</translation>
    </message>
    <message>
        <source>%1 appears twice.</source>
        <translation>%1 muncul dua kali.</translation>
    </message>
    <message>
        <source>The kernel ignored the new value of %1.</source>
        <translation>Kernel mengabaikan nilai baru %1.</translation>
    </message>
    <message>
        <source>The previous values could not all be restored: %1</source>
        <translation>Tidak semua nilai sebelumnya dapat dipulihkan: %1</translation>
    </message>
    <message>
        <source>This transaction was already undone.</source>
        <translation>Transaksi ini sudah diurungkan.</translation>
    </message>
</context>
<context>
    <name>QObject</name>
    <message>
        <source>Critical</source>
        <translation>Kritis</translation>
    </message>
    <message>
        <source>Warning</source>
        <translation>Peringatan</translation>
    </message>
    <message>
        <source>Information</source>
        <translation>Informasi</translation>
    </message>
    <message>
        <source>Use of the computer</source>
        <translation>Penggunaan komputer</translation>
    </message>
    <message>
        <source>Apply the settings</source>
        <translation>Terapkan pengaturan</translation>
    </message>
    <message>
        <source>The changes are applied together, verified and recorded. They can be undone in the history.</source>
        <translation>Perubahan diterapkan bersama, diverifikasi, dan dicatat. Semuanya dapat diurungkan di riwayat.</translation>
    </message>
    <message>
        <source>High</source>
        <translation>Tinggi</translation>
    </message>
    <message>
        <source>Medium</source>
        <translation>Sedang</translation>
    </message>
    <message>
        <source>Low</source>
        <translation>Rendah</translation>
    </message>
    <message>
        <source>yes</source>
        <translation>ya</translation>
    </message>
    <message>
        <source>no: its name can change</source>
        <translation>tidak: namanya dapat berubah</translation>
    </message>
    <message>
        <source>no: ends with the process</source>
        <translation>tidak: berakhir bersama proses</translation>
    </message>
    <message>
        <source>Setting</source>
        <translation>Pengaturan</translation>
    </message>
    <message>
        <source>Current</source>
        <translation>Saat ini</translation>
    </message>
    <message>
        <source>New</source>
        <translation>Baru</translation>
    </message>
    <message>
        <source>Risk</source>
        <translation>Risiko</translation>
    </message>
    <message>
        <source>Can be kept</source>
        <translation>Dapat disimpan</translation>
    </message>
    <message>
        <source>Attention: one of these settings cannot be undone before the next reboot.</source>
        <translation>Perhatian: salah satu pengaturan ini tidak dapat diurungkan sebelum reboot berikutnya.</translation>
    </message>
    <message>
        <source>Keep these settings after a reboot</source>
        <translation>Pertahankan pengaturan ini setelah reboot</translation>
    </message>
    <message>
        <source>Writes them to /etc/sysctl.d and /etc/tmpfiles.d. Try them for some time first.</source>
        <translation>Menuliskannya ke /etc/sysctl.d dan /etc/tmpfiles.d. Coba dulu selama beberapa waktu.</translation>
    </message>
    <message>
        <source>Apply</source>
        <translation>Terapkan</translation>
    </message>
    <message>
        <source>The settings were applied.</source>
        <translation>Pengaturan telah diterapkan.</translation>
    </message>
    <message>
        <source>Scheduling of %1</source>
        <translation>Penjadwalan %1</translation>
    </message>
    <message>
        <source>Every thread of the process</source>
        <translation>Semua thread proses</translation>
    </message>
    <message>
        <source>Policy</source>
        <translation>Kebijakan</translation>
    </message>
    <message>
        <source>Nice value</source>
        <translation>Nilai nice</translation>
    </message>
    <message>
        <source>Real-time priority</source>
        <translation>Prioritas real-time</translation>
    </message>
    <message>
        <source>Runtime</source>
        <translation>Runtime</translation>
    </message>
    <message>
        <source>Deadline</source>
        <translation>Deadline</translation>
    </message>
    <message>
        <source>Period</source>
        <translation>Period</translation>
    </message>
    <message>
        <source>Allowed CPUs</source>
        <translation>CPU diizinkan</translation>
    </message>
    <message>
        <source>Fair sharing between ordinary tasks.</source>
        <translation>Pembagian adil antara task biasa.</translation>
    </message>
    <message>
        <source>For long computations: fewer preemptions, and slower reactions.</source>
        <translation>Untuk komputasi panjang: lebih sedikit preemption, dan reaksi lebih lambat.</translation>
    </message>
    <message>
        <source>Runs only when nothing else needs the processor.</source>
        <translation>Berjalan hanya saat tidak ada lagi yang membutuhkan prosesor.</translation>
    </message>
    <message>
        <source>Real time: runs until it sleeps. An endless loop freezes its processor.</source>
        <translation>Real time: berjalan sampai tidur. Loop tanpa akhir membekukan prosesornya.</translation>
    </message>
    <message>
        <source>Real time: tasks of the same priority take turns.</source>
        <translation>Real time: task dengan prioritas sama bergiliran.</translation>
    </message>
    <message>
        <source>Real time: the kernel guarantees the runtime in each period, and refuses an impossible load.</source>
        <translation>Real time: kernel menjamin runtime di setiap period, dan menolak beban yang mustahil.</translation>
    </message>
    <message>
        <source>The list of CPUs is not valid. Example: 0-3,8</source>
        <translation>Daftar CPU tidak valid. Contoh: 0-3,8</translation>
    </message>
    <message>
        <source>The scheduling was changed until the process ends.</source>
        <translation>Penjadwalan telah diubah sampai proses berakhir.</translation>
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
        <translation>Tentang Linux Kernel Explorer</translation>
    </message>
    <message>
        <source>Version %1</source>
        <translation>Versi %1</translation>
    </message>
    <message>
        <source>Observes, analyzes and tunes the Linux kernel.</source>
        <translation>Mengamati, menganalisis, dan menyetel kernel Linux.</translation>
    </message>
    <message>
        <source>Source code on GitHub</source>
        <translation>Kode sumber di GitHub</translation>
    </message>
    <message>
        <source>MIT license</source>
        <translation>Lisensi MIT</translation>
    </message>
    <message>
        <source>Tux, the Linux mascot, was drawn by Larry Ewing with The GIMP.</source>
        <translation>Tux, maskot Linux, digambar oleh Larry Ewing dengan The GIMP.</translation>
    </message>
</context>
<context>
    <name>lke::AuditPage</name>
    <message>
        <source>System audit</source>
        <translation>Audit sistem</translation>
    </message>
    <message>
        <source>Looks at the processes, the memory, the disks and the network, then proposes settings adapted to this computer.</source>
        <translation>Memeriksa proses, memori, disk, dan jaringan, lalu mengusulkan pengaturan yang sesuai untuk komputer ini.</translation>
    </message>
    <message>
        <source>Setting</source>
        <translation>Pengaturan</translation>
    </message>
    <message>
        <source>Current</source>
        <translation>Saat ini</translation>
    </message>
    <message>
        <source>Proposed</source>
        <translation>Diusulkan</translation>
    </message>
    <message>
        <source>Kept after a reboot</source>
        <translation>Disimpan setelah reboot</translation>
    </message>
    <message>
        <source>Apply the selection…</source>
        <translation>Terapkan pilihan…</translation>
    </message>
    <message>
        <source>Audit again</source>
        <translation>Audit lagi</translation>
    </message>
    <message>
        <source>Repeats the audit with the present activity</source>
        <translation>Mengulangi audit dengan aktivitas saat ini</translation>
    </message>
    <message>
        <source>Recommendation</source>
        <translation>Rekomendasi</translation>
    </message>
    <message>
        <source>Measured</source>
        <translation>Terukur</translation>
    </message>
    <message>
        <source>Recommendations</source>
        <translation>Rekomendasi</translation>
    </message>
    <message>
        <source>Nothing is changed without your confirmation. You can choose to keep the settings after a reboot.</source>
        <translation>Tidak ada yang diubah tanpa konfirmasi Anda. Anda dapat memilih untuk mempertahankan pengaturan setelah reboot.</translation>
    </message>
    <message>
        <source>Audit in progress…</source>
        <translation>Audit sedang berlangsung…</translation>
    </message>
    <message>
        <source>%1 recommendations, %2 of which can be applied here.</source>
        <translation>%1 rekomendasi, %2 di antaranya dapat diterapkan di sini.</translation>
    </message>
    <message>
        <source>possible</source>
        <translation>bisa</translation>
    </message>
    <message>
        <source>impossible: its name can change</source>
        <translation>mustahil: namanya dapat berubah</translation>
    </message>
    <message>
        <source>Process %1</source>
        <translation>Proses %1</translation>
    </message>
    <message>
        <source>until the process ends</source>
        <translation>sampai proses berakhir</translation>
    </message>
</context>
<context>
    <name>lke::BottlenecksPage</name>
    <message>
        <source>Bottlenecks</source>
        <translation>Bottleneck</translation>
    </message>
    <message>
        <source>What limits the computer now, for games, for real time and for servers.</source>
        <translation>Apa yang membatasi komputer saat ini, untuk game, real time, dan server.</translation>
    </message>
    <message>
        <source>Resource</source>
        <translation>Sumber daya</translation>
    </message>
    <message>
        <source>Utilization</source>
        <translation>Utilisasi</translation>
    </message>
    <message>
        <source>Saturation</source>
        <translation>Saturasi</translation>
    </message>
    <message>
        <source>Errors</source>
        <translation>Galat</translation>
    </message>
    <message>
        <source>Check</source>
        <translation>Pemeriksaan</translation>
    </message>
    <message>
        <source>State</source>
        <translation>Keadaan</translation>
    </message>
    <message>
        <source>Advice</source>
        <translation>Saran</translation>
    </message>
    <message>
        <source>Measure</source>
        <translation>Ukur</translation>
    </message>
    <message>
        <source>USE method</source>
        <translation>Metode USE</translation>
    </message>
    <message>
        <source>Utilization, saturation and errors of every resource.</source>
        <translation>Utilisasi, saturasi, dan galat setiap sumber daya.</translation>
    </message>
    <message>
        <source>Live analysis</source>
        <translation>Analisis langsung</translation>
    </message>
    <message>
        <source>Correct…</source>
        <translation>Perbaiki…</translation>
    </message>
    <message>
        <source>Readiness</source>
        <translation>Kesiapan</translation>
    </message>
    <message>
        <source>Measures the wake-up latency, the context switches, the memory and the processors for about six seconds. Close the other programs for a reliable result.</source>
        <translation>Mengukur latensi wake-up, context switch, memori, dan prosesor selama sekitar enam detik. Tutup program lain agar hasilnya andal.</translation>
    </message>
    <message>
        <source>Measurements</source>
        <translation>Pengukuran</translation>
    </message>
    <message>
        <source>Limiting factor: %1</source>
        <translation>Faktor pembatas: %1</translation>
    </message>
    <message>
        <source>No bottleneck at the moment</source>
        <translation>Saat ini tidak ada bottleneck</translation>
    </message>
    <message>
        <source>Open this parameter</source>
        <translation>Buka parameter ini</translation>
    </message>
    <message>
        <source>%1 % of the checks are satisfied</source>
        <translation>%1 % pemeriksaan terpenuhi</translation>
    </message>
    <message>
        <source>Wake-up latency, median</source>
        <translation>Latensi wake-up, median</translation>
    </message>
    <message>
        <source>Wake-up latency, 99 %</source>
        <translation>Latensi wake-up, 99 %</translation>
    </message>
    <message>
        <source>A frame lasts 16.7 ms at 60 Hz, and 6.9 ms at 144 Hz.</source>
        <translation>Satu frame berlangsung 16.7 ms pada 60 Hz, dan 6.9 ms pada 144 Hz.</translation>
    </message>
    <message>
        <source>Wake-up latency, maximum</source>
        <translation>Latensi wake-up, maksimum</translation>
    </message>
    <message>
        <source>Policy of the measurement</source>
        <translation>Kebijakan pengukuran</translation>
    </message>
    <message>
        <source>Context switch</source>
        <translation>Context switch</translation>
    </message>
    <message>
        <source>Memory copy, one thread</source>
        <translation>Salin memori, satu thread</translation>
    </message>
    <message>
        <source>Speed with %1 threads</source>
        <translation>Kecepatan dengan %1 thread</translation>
    </message>
    <message>
        <source>%1 times one thread</source>
        <translation>%1 kali satu thread</translation>
    </message>
</context>
<context>
    <name>lke::Chart</name>
    <message>
        <source>Waiting for data</source>
        <translation>Menunggu data</translation>
    </message>
</context>
<context>
    <name>lke::DevicesPage</name>
    <message>
        <source>Devices</source>
        <translation>Perangkat</translation>
    </message>
    <message>
        <source>Nodes of /dev: the driver behind each one, and the udev rules that configure it.</source>
        <translation>Node di /dev: driver di balik masing-masing, dan aturan udev yang mengonfigurasinya.</translation>
    </message>
    <message>
        <source>Device</source>
        <translation>Perangkat</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>Tipe</translation>
    </message>
    <message>
        <source>Number</source>
        <translation>Nomor</translation>
    </message>
    <message>
        <source>Subsystem</source>
        <translation>Subsistem</translation>
    </message>
    <message>
        <source>Driver</source>
        <translation>Driver</translation>
    </message>
    <message>
        <source>Module</source>
        <translation>Modul</translation>
    </message>
    <message>
        <source>Owner</source>
        <translation>Pemilik</translation>
    </message>
    <message>
        <source>Mode</source>
        <translation>Mode</translation>
    </message>
    <message>
        <source>Rule</source>
        <translation>Aturan</translation>
    </message>
    <message>
        <source>Applies</source>
        <translation>Berlaku</translation>
    </message>
    <message>
        <source>Content</source>
        <translation>Isi</translation>
    </message>
    <message>
        <source>Open the module</source>
        <translation>Buka modul</translation>
    </message>
    <message>
        <source>Refresh</source>
        <translation>Segarkan</translation>
    </message>
    <message>
        <source>udev rules</source>
        <translation>Aturan udev</translation>
    </message>
    <message>
        <source>udev properties</source>
        <translation>Properti udev</translation>
    </message>
    <message>
        <source>block</source>
        <translation>blok</translation>
    </message>
    <message>
        <source>character</source>
        <translation>karakter</translation>
    </message>
    <message>
        <source>built in the kernel, or virtual device</source>
        <translation>tertanam di kernel, atau perangkat virtual</translation>
    </message>
    <message>
        <source>The major number selects the driver, and the minor number the device.</source>
        <translation>Nomor major memilih driver, dan nomor minor memilih perangkat.</translation>
    </message>
    <message>
        <source>Links</source>
        <translation>Tautan</translation>
    </message>
    <message>
        <source>yes</source>
        <translation>ya</translation>
    </message>
    <message>
        <source>perhaps</source>
        <translation>mungkin</translation>
    </message>
    <message>
        <source>One condition runs a program or depends on the event: only udev can evaluate it.</source>
        <translation>Salah satu kondisi menjalankan program atau bergantung pada event: hanya udev yang dapat mengevaluasinya.</translation>
    </message>
</context>
<context>
    <name>lke::ExplorerPage</name>
    <message>
        <source>Explorer</source>
        <translation>Penjelajah</translation>
    </message>
    <message>
        <source>Walk through /proc and /sys: each file is explained, and its changes are highlighted.</source>
        <translation>Telusuri /proc dan /sys: setiap berkas dijelaskan, dan perubahannya disorot.</translation>
    </message>
    <message>
        <source>Result</source>
        <translation>Hasil</translation>
    </message>
    <message>
        <source>Follow the changes</source>
        <translation>Ikuti perubahan</translation>
    </message>
    <message>
        <source>Change this parameter</source>
        <translation>Ubah parameter ini</translation>
    </message>
    <message>
        <source>Open this parameter</source>
        <translation>Buka parameter ini</translation>
    </message>
    <message>
        <source>Surprise me</source>
        <translation>Kejutkan saya</translation>
    </message>
    <message>
        <source>Shows a file that you may not know</source>
        <translation>Menampilkan berkas yang mungkin belum Anda kenal</translation>
    </message>
    <message>
        <source>Path</source>
        <translation>Path</translation>
    </message>
    <message>
        <source>Find a name below the selected directory</source>
        <translation>Cari nama di bawah direktori terpilih</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>Cari</translation>
    </message>
    <message>
        <source>Directories</source>
        <translation>Direktori</translation>
    </message>
    <message>
        <source>Processes and state of the kernel</source>
        <translation>Proses dan keadaan kernel</translation>
    </message>
    <message>
        <source>Devices, drivers and modules</source>
        <translation>Perangkat, driver, dan modul</translation>
    </message>
    <message>
        <source>What is it?</source>
        <translation>Apa ini?</translation>
    </message>
    <message>
        <source>%1 does not exist on this computer.</source>
        <translation>%1 tidak ada di komputer ini.</translation>
    </message>
    <message>
        <source>No explanation is available for this file.</source>
        <translation>Tidak ada penjelasan untuk berkas ini.</translation>
    </message>
    <message>
        <source>Directory, %1 entries</source>
        <translation>Direktori, %1 entri</translation>
    </message>
    <message>
        <source>%1 read, mode %2%3</source>
        <translation>%1 dibaca, mode %2%3</translation>
    </message>
    <message>
        <source>, shortened</source>
        <translation>, dipotong</translation>
    </message>
    <message>
        <source>Search in %1…</source>
        <translation>Cari di %1…</translation>
    </message>
    <message>
        <source>%1 results</source>
        <translation>%1 hasil</translation>
    </message>
</context>
<context>
    <name>lke::HardwarePage</name>
    <message>
        <source>Hardware</source>
        <translation>Perangkat keras</translation>
    </message>
    <message>
        <source>Every component that the kernel knows, with its driver and its module.</source>
        <translation>Setiap komponen yang dikenal kernel, beserta driver dan modulnya.</translation>
    </message>
    <message>
        <source>Open the module</source>
        <translation>Buka modul</translation>
    </message>
    <message>
        <source>Explore in /sys</source>
        <translation>Jelajahi di /sys</translation>
    </message>
    <message>
        <source>By component</source>
        <translation>Per komponen</translation>
    </message>
    <message>
        <source>By kernel module</source>
        <translation>Per modul kernel</translation>
    </message>
    <message>
        <source>Grouping</source>
        <translation>Pengelompokan</translation>
    </message>
    <message>
        <source>Export</source>
        <translation>Ekspor</translation>
    </message>
    <message>
        <source>Saves the complete inventory as Markdown</source>
        <translation>Menyimpan inventaris lengkap sebagai Markdown</translation>
    </message>
    <message>
        <source>Read the firmware tables</source>
        <translation>Baca tabel firmware</translation>
    </message>
    <message>
        <source>The memory slots and serial numbers need administrator rights</source>
        <translation>Slot memori dan nomor seri memerlukan hak administrator</translation>
    </message>
    <message>
        <source>Search in the names and properties</source>
        <translation>Cari di nama dan properti</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>Cari</translation>
    </message>
    <message>
        <source>Component</source>
        <translation>Komponen</translation>
    </message>
    <message>
        <source>Driver</source>
        <translation>Driver</translation>
    </message>
    <message>
        <source>Address</source>
        <translation>Alamat</translation>
    </message>
    <message>
        <source>The file could not be written.</source>
        <translation>Berkas tidak dapat ditulis.</translation>
    </message>
    <message>
        <source>Without driver</source>
        <translation>Tanpa driver</translation>
    </message>
    <message>
        <source>%1 (built in the kernel)</source>
        <translation>%1 (tertanam di kernel)</translation>
    </message>
    <message>
        <source>Module</source>
        <translation>Modul</translation>
    </message>
</context>
<context>
    <name>lke::KernelMap</name>
    <message>
        <source>Map of the kernel</source>
        <translation>Peta kernel</translation>
    </message>
</context>
<context>
    <name>lke::LogPage</name>
    <message>
        <source>Kernel log</source>
        <translation>Log kernel</translation>
    </message>
    <message>
        <source>Messages in real time, as dmesg -w, and messages of the boot.</source>
        <translation>Pesan secara real time, seperti dmesg -w, dan pesan saat boot.</translation>
    </message>
    <message>
        <source>Pause</source>
        <translation>Jeda</translation>
    </message>
    <message>
        <source>Stops the scrolling</source>
        <translation>Menghentikan pengguliran</translation>
    </message>
    <message>
        <source>Time (s)</source>
        <translation>Waktu (s)</translation>
    </message>
    <message>
        <source>Level</source>
        <translation>Level</translation>
    </message>
    <message>
        <source>Source</source>
        <translation>Sumber</translation>
    </message>
    <message>
        <source>Recognized</source>
        <translation>Dikenali</translation>
    </message>
    <message>
        <source>Message</source>
        <translation>Pesan</translation>
    </message>
    <message>
        <source>Live</source>
        <translation>Langsung</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>Cari</translation>
    </message>
    <message>
        <source>word, &quot;exact words&quot;, -excluded, /regular expression/, level&lt;=warn, source:usb, is:oom, after:12.5, before:60</source>
        <translation>word, &quot;exact words&quot;, -excluded, /regular expression/, level&lt;=warn, source:usb, is:oom, after:12.5, before:60</translation>
    </message>
    <message>
        <source>Errors</source>
        <translation>Galat</translation>
    </message>
    <message>
        <source>Warnings</source>
        <translation>Peringatan</translation>
    </message>
    <message>
        <source>Out of memory</source>
        <translation>Kehabisan memori</translation>
    </message>
    <message>
        <source>Firmware</source>
        <translation>Firmware</translation>
    </message>
    <message>
        <source>Denied</source>
        <translation>Ditolak</translation>
    </message>
    <message>
        <source>Everything</source>
        <translation>Semua</translation>
    </message>
    <message>
        <source>The kernel log is reserved to the administrator on this computer. Add your account to the group adm or systemd-journal, or run this program as an administrator.</source>
        <translation>Log kernel dibatasi untuk administrator di komputer ini. Tambahkan akun Anda ke grup adm atau systemd-journal, atau jalankan program ini sebagai administrator.</translation>
    </message>
</context>
<context>
    <name>lke::MainWindow</name>
    <message>
        <source>Overview</source>
        <translation>Ringkasan</translation>
    </message>
    <message>
        <source>System audit</source>
        <translation>Audit sistem</translation>
    </message>
    <message>
        <source>Bottlenecks</source>
        <translation>Bottleneck</translation>
    </message>
    <message>
        <source>Performance</source>
        <translation>Performa</translation>
    </message>
    <message>
        <source>Processes</source>
        <translation>Proses</translation>
    </message>
    <message>
        <source>Scheduler</source>
        <translation>Scheduler</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>Memori</translation>
    </message>
    <message>
        <source>Tuning</source>
        <translation>Tuning</translation>
    </message>
    <message>
        <source>Hardware</source>
        <translation>Perangkat keras</translation>
    </message>
    <message>
        <source>Devices</source>
        <translation>Perangkat</translation>
    </message>
    <message>
        <source>Modules</source>
        <translation>Modul</translation>
    </message>
    <message>
        <source>Explorer</source>
        <translation>Penjelajah</translation>
    </message>
    <message>
        <source>Kernel log</source>
        <translation>Log kernel</translation>
    </message>
    <message>
        <source>Tracing</source>
        <translation>Tracing</translation>
    </message>
    <message>
        <source>Security</source>
        <translation>Keamanan</translation>
    </message>
    <message>
        <source>Settings</source>
        <translation>Setelan</translation>
    </message>
    <message>
        <source>Navigation</source>
        <translation>Navigasi</translation>
    </message>
    <message>
        <source>About</source>
        <translation>Tentang</translation>
    </message>
    <message>
        <source>Version, license and source code</source>
        <translation>Versi, lisensi, dan kode sumber</translation>
    </message>
</context>
<context>
    <name>lke::MemoryPage</name>
    <message>
        <source>Memory</source>
        <translation>Memori</translation>
    </message>
    <message>
        <source>Physical memory, virtual memory, MMU and allocators of the kernel.</source>
        <translation>Memori fisik, memori virtual, MMU, dan allocator kernel.</translation>
    </message>
    <message>
        <source>Node</source>
        <translation>Node</translation>
    </message>
    <message>
        <source>Zone</source>
        <translation>Zona</translation>
    </message>
    <message>
        <source>Free</source>
        <translation>Kosong</translation>
    </message>
    <message>
        <source>Largest block</source>
        <translation>Blok terbesar</translation>
    </message>
    <message>
        <source>Fragmentation for 2 MiB</source>
        <translation>Fragmentasi untuk 2 MiB</translation>
    </message>
    <message>
        <source>Free blocks by size (4 KiB, 8 KiB, …)</source>
        <translation>Blok kosong menurut ukuran (4 KiB, 8 KiB, …)</translation>
    </message>
    <message>
        <source>PID</source>
        <translation>PID</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Nama</translation>
    </message>
    <message>
        <source>User</source>
        <translation>Pengguna</translation>
    </message>
    <message>
        <source>Swap</source>
        <translation>Swap</translation>
    </message>
    <message>
        <source>Cache</source>
        <translation>Cache</translation>
    </message>
    <message>
        <source>Active objects</source>
        <translation>Objek aktif</translation>
    </message>
    <message>
        <source>Objects</source>
        <translation>Objek</translation>
    </message>
    <message>
        <source>Object size</source>
        <translation>Ukuran objek</translation>
    </message>
    <message>
        <source>Read as administrator</source>
        <translation>Baca sebagai administrator</translation>
    </message>
    <message>
        <source>Use of the physical memory</source>
        <translation>Penggunaan memori fisik</translation>
    </message>
    <message>
        <source>Activity</source>
        <translation>Aktivitas</translation>
    </message>
    <message>
        <source>Virtual memory and swap</source>
        <translation>Memori virtual dan swap</translation>
    </message>
    <message>
        <source>MMU and pages</source>
        <translation>MMU dan page</translation>
    </message>
    <message>
        <source>Buddy allocator</source>
        <translation>Buddy allocator</translation>
    </message>
    <message>
        <source>The kernel needs contiguous blocks. A high fragmentation prevents huge pages.</source>
        <translation>Kernel memerlukan blok yang berurutan. Fragmentasi tinggi menghalangi huge page.</translation>
    </message>
    <message>
        <source>Synthesis</source>
        <translation>Ringkasan</translation>
    </message>
    <message>
        <source>Refresh</source>
        <translation>Segarkan</translation>
    </message>
    <message>
        <source>Processes</source>
        <translation>Proses</translation>
    </message>
    <message>
        <source>Caches of the objects of the kernel: inodes, directory entries, sockets… Only the administrator can read them.</source>
        <translation>Cache objek kernel: inode, entri direktori, socket… Hanya administrator yang dapat membacanya.</translation>
    </message>
    <message>
        <source>Kernel objects</source>
        <translation>Objek kernel</translation>
    </message>
    <message>
        <source>Programs</source>
        <translation>Program</translation>
    </message>
    <message>
        <source>Files in cache</source>
        <translation>Berkas dalam cache</translation>
    </message>
    <message>
        <source>Shared memory</source>
        <translation>Shared memory</translation>
    </message>
    <message>
        <source>Buffers</source>
        <translation>Buffer</translation>
    </message>
    <message>
        <source>Page tables</source>
        <translation>Page table</translation>
    </message>
    <message>
        <source>Kernel stacks</source>
        <translation>Stack kernel</translation>
    </message>
    <message>
        <source>Available</source>
        <translation>Tersedia</translation>
    </message>
    <message>
        <source>Total</source>
        <translation>Total</translation>
    </message>
    <message>
        <source>Page faults</source>
        <translation>Page fault</translation>
    </message>
    <message>
        <source>Normal: the memory is given at the first access.</source>
        <translation>Normal: memori diberikan pada akses pertama.</translation>
    </message>
    <message>
        <source>Major faults</source>
        <translation>Major fault</translation>
    </message>
    <message>
        <source>The page had to be read from a disk.</source>
        <translation>Page harus dibaca dari disk.</translation>
    </message>
    <message>
        <source>Read from the swap</source>
        <translation>Dibaca dari swap</translation>
    </message>
    <message>
        <source>Written to the swap</source>
        <translation>Ditulis ke swap</translation>
    </message>
    <message>
        <source>Waiting to be written</source>
        <translation>Menunggu ditulis</translation>
    </message>
    <message>
        <source>Pressure, 10 s</source>
        <translation>Tekanan, 10 s</translation>
    </message>
    <message>
        <source>not available</source>
        <translation>tidak tersedia</translation>
    </message>
    <message>
        <source>Processes killed (OOM)</source>
        <translation>Proses dimatikan (OOM)</translation>
    </message>
    <message>
        <source>Since the boot.</source>
        <translation>Sejak boot.</translation>
    </message>
    <message>
        <source>Swap used</source>
        <translation>Swap terpakai</translation>
    </message>
    <message>
        <source>Also in memory</source>
        <translation>Juga di memori</translation>
    </message>
    <message>
        <source>Promised memory</source>
        <translation>Memori dijanjikan</translation>
    </message>
    <message>
        <source>Memory that the programs asked for, and the limit when vm.overcommit_memory is 2.</source>
        <translation>Memori yang diminta program, dan batasnya saat vm.overcommit_memory bernilai 2.</translation>
    </message>
    <message>
        <source>vmalloc</source>
        <translation>vmalloc</translation>
    </message>
    <message>
        <source>Active / inactive programs</source>
        <translation>Program aktif / tidak aktif</translation>
    </message>
    <message>
        <source>Active / inactive files</source>
        <translation>Berkas aktif / tidak aktif</translation>
    </message>
    <message>
        <source>Locked</source>
        <translation>Terkunci</translation>
    </message>
    <message>
        <source>Address sizes</source>
        <translation>Ukuran alamat</translation>
    </message>
    <message>
        <source>The virtual size gives the number of levels: 48 bits use 4 levels, and 57 bits use 5.</source>
        <translation>Ukuran virtual menentukan jumlah level: 48 bit memakai 4 level, dan 57 bit memakai 5.</translation>
    </message>
    <message>
        <source>TLB</source>
        <translation>TLB</translation>
    </message>
    <message>
        <source>Mapped with 4 KiB</source>
        <translation>Dipetakan 4 KiB</translation>
    </message>
    <message>
        <source>Linear mapping of the physical memory by the kernel. Larger pages need fewer TLB entries.</source>
        <translation>Pemetaan linear memori fisik oleh kernel. Page yang lebih besar memerlukan lebih sedikit entri TLB.</translation>
    </message>
    <message>
        <source>Mapped with 2 MiB</source>
        <translation>Dipetakan 2 MiB</translation>
    </message>
    <message>
        <source>Mapped with 1 GiB</source>
        <translation>Dipetakan 1 GiB</translation>
    </message>
    <message>
        <source>Transparent huge pages</source>
        <translation>Transparent huge pages</translation>
    </message>
    <message>
        <source>Reserved huge pages</source>
        <translation>Huge page dicadangkan</translation>
    </message>
    <message>
        <source>%1, of which %2 free</source>
        <translation>%1, %2 di antaranya kosong</translation>
    </message>
    <message>
        <source>Reading…</source>
        <translation>Membaca…</translation>
    </message>
    <message>
        <source>Real use of these processes (sum of the PSS): %1. %2 processes of other users are not readable.</source>
        <translation>Pemakaian nyata proses-proses ini (jumlah PSS): %1. %2 proses milik pengguna lain tidak dapat dibaca.</translation>
    </message>
</context>
<context>
    <name>lke::ModuleGraph</name>
    <message>
        <source>Dependency graph</source>
        <translation>Graf dependensi</translation>
    </message>
</context>
<context>
    <name>lke::ModulesPage</name>
    <message>
        <source>Modules</source>
        <translation>Modul</translation>
    </message>
    <message>
        <source>Loaded modules, with their parameters and their dependencies.</source>
        <translation>Modul yang dimuat, beserta parameter dan dependensinya.</translation>
    </message>
    <message>
        <source>Module</source>
        <translation>Modul</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Ukuran</translation>
    </message>
    <message>
        <source>Uses</source>
        <translation>Memakai</translation>
    </message>
    <message>
        <source>Needs</source>
        <translation>Memerlukan</translation>
    </message>
    <message>
        <source>Used by</source>
        <translation>Dipakai oleh</translation>
    </message>
    <message>
        <source>State</source>
        <translation>Keadaan</translation>
    </message>
    <message>
        <source>Parameter</source>
        <translation>Parameter</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>Nilai</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>Tipe</translation>
    </message>
    <message>
        <source>Can be changed</source>
        <translation>Dapat diubah</translation>
    </message>
    <message>
        <source>Description</source>
        <translation>Deskripsi</translation>
    </message>
    <message>
        <source>Every module</source>
        <translation>Semua modul</translation>
    </message>
    <message>
        <source>Refresh</source>
        <translation>Segarkan</translation>
    </message>
    <message>
        <source>Load a module…</source>
        <translation>Muat modul…</translation>
    </message>
    <message>
        <source>Unload…</source>
        <translation>Lepas…</translation>
    </message>
    <message>
        <source>An arrow goes from a module to the one it needs. Drag to move, use the wheel to zoom, and double-click to select.</source>
        <translation>Panah mengarah dari modul ke modul yang diperlukannya. Seret untuk memindahkan, gunakan roda untuk zoom, dan klik ganda untuk memilih.</translation>
    </message>
    <message>
        <source>Dependency graph</source>
        <translation>Graf dependensi</translation>
    </message>
    <message>
        <source>Parameters</source>
        <translation>Parameter</translation>
    </message>
    <message>
        <source>Information</source>
        <translation>Informasi</translation>
    </message>
    <message>
        <source>O: outside of the kernel tree, P: proprietary, E: not signed</source>
        <translation>O: di luar tree kernel, P: proprietary, E: tidak ditandatangani</translation>
    </message>
    <message>
        <source>while loaded</source>
        <translation>selagi dimuat</translation>
    </message>
    <message>
        <source>at the load</source>
        <translation>saat dimuat</translation>
    </message>
    <message>
        <source>File</source>
        <translation>Berkas</translation>
    </message>
    <message>
        <source>Version</source>
        <translation>Versi</translation>
    </message>
    <message>
        <source>License</source>
        <translation>Lisensi</translation>
    </message>
    <message>
        <source>Author</source>
        <translation>Pembuat</translation>
    </message>
    <message>
        <source>Signed by</source>
        <translation>Ditandatangani oleh</translation>
    </message>
    <message>
        <source>Firmware</source>
        <translation>Firmware</translation>
    </message>
    <message>
        <source>Load options</source>
        <translation>Opsi pemuatan</translation>
    </message>
    <message>
        <source>Devices</source>
        <translation>Perangkat</translation>
    </message>
    <message>
        <source>Load a module</source>
        <translation>Muat modul</translation>
    </message>
    <message>
        <source>Name of the module, then its parameters if necessary:</source>
        <translation>Nama modul, lalu parameternya bila perlu:</translation>
    </message>
    <message>
        <source>%1 is in use, so the kernel would refuse.</source>
        <translation>%1 sedang dipakai, sehingga kernel akan menolak.</translation>
    </message>
    <message>
        <source>Unload a module</source>
        <translation>Lepas modul</translation>
    </message>
    <message>
        <source>The devices driven by %1 will stop working until the module is loaded again.</source>
        <translation>Perangkat yang dikendalikan %1 akan berhenti bekerja sampai modul dimuat kembali.</translation>
    </message>
</context>
<context>
    <name>lke::OverviewPage</name>
    <message>
        <source>Overview</source>
        <translation>Ringkasan</translation>
    </message>
    <message>
        <source>Map of the running kernel. Select a brick to inspect it, and double-click to open its page.</source>
        <translation>Peta kernel yang sedang berjalan. Pilih kotak untuk memeriksanya, dan klik ganda untuk membuka halamannya.</translation>
    </message>
    <message>
        <source>Processor</source>
        <translation>Prosesor</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>Memori</translation>
    </message>
    <message>
        <source>Busiest disk</source>
        <translation>Disk tersibuk</translation>
    </message>
    <message>
        <source>Graphics</source>
        <translation>Grafis</translation>
    </message>
    <message>
        <source>Context switches</source>
        <translation>Context switch</translation>
    </message>
    <message>
        <source>Limiting factor</source>
        <translation>Faktor pembatas</translation>
    </message>
    <message>
        <source>Kernel sources: %1</source>
        <translation>Sumber kernel: %1</translation>
    </message>
    <message>
        <source>Details</source>
        <translation>Detail</translation>
    </message>
    <message>
        <source>Parameters</source>
        <translation>Parameter</translation>
    </message>
    <message>
        <source>load %1</source>
        <translation>beban %1</translation>
    </message>
    <message>
        <source>of %1</source>
        <translation>dari %1</translation>
    </message>
    <message>
        <source>not detected</source>
        <translation>tidak terdeteksi</translation>
    </message>
    <message>
        <source>%1 running</source>
        <translation>%1 berjalan</translation>
    </message>
    <message>
        <source>no bottleneck</source>
        <translation>tanpa bottleneck</translation>
    </message>
    <message>
        <source>%1 bottleneck(s)</source>
        <translation>%1 bottleneck</translation>
    </message>
</context>
<context>
    <name>lke::PerformancePage</name>
    <message>
        <source>Performance</source>
        <translation>Performa</translation>
    </message>
    <message>
        <source>Live activity of the processors, the memory, the disks, the network and the graphics.</source>
        <translation>Aktivitas langsung prosesor, memori, disk, jaringan, dan grafis.</translation>
    </message>
    <message>
        <source>Processor</source>
        <translation>Prosesor</translation>
    </message>
    <message>
        <source>User</source>
        <translation>Pengguna</translation>
    </message>
    <message>
        <source>System</source>
        <translation>Sistem</translation>
    </message>
    <message>
        <source>I/O wait</source>
        <translation>I/O wait</translation>
    </message>
    <message>
        <source>Pressure: time lost waiting</source>
        <translation>Tekanan: waktu yang hilang karena menunggu</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>Memori</translation>
    </message>
    <message>
        <source>Disk</source>
        <translation>Disk</translation>
    </message>
    <message>
        <source>Used</source>
        <translation>Terpakai</translation>
    </message>
    <message>
        <source>Swap</source>
        <translation>Swap</translation>
    </message>
    <message>
        <source>Scheduler and interrupts</source>
        <translation>Scheduler dan interrupt</translation>
    </message>
    <message>
        <source>Context switches</source>
        <translation>Context switch</translation>
    </message>
    <message>
        <source>Interrupts</source>
        <translation>Interrupt</translation>
    </message>
    <message>
        <source>Disk throughput</source>
        <translation>Throughput disk</translation>
    </message>
    <message>
        <source>Read</source>
        <translation>Baca</translation>
    </message>
    <message>
        <source>Write</source>
        <translation>Tulis</translation>
    </message>
    <message>
        <source>Disk latency</source>
        <translation>Latensi disk</translation>
    </message>
    <message>
        <source>Slowest disk</source>
        <translation>Disk paling lambat</translation>
    </message>
    <message>
        <source>Network throughput</source>
        <translation>Throughput jaringan</translation>
    </message>
    <message>
        <source>Received</source>
        <translation>Diterima</translation>
    </message>
    <message>
        <source>Sent</source>
        <translation>Dikirim</translation>
    </message>
    <message>
        <source>Graphics</source>
        <translation>Grafis</translation>
    </message>
    <message>
        <source>Load of each processor</source>
        <translation>Beban setiap prosesor</translation>
    </message>
    <message>
        <source>Temperatures</source>
        <translation>Suhu</translation>
    </message>
    <message>
        <source>Live</source>
        <translation>Langsung</translation>
    </message>
    <message>
        <source>Last hour</source>
        <translation>Satu jam terakhir</translation>
    </message>
    <message>
        <source>Last 6 hours</source>
        <translation>6 jam terakhir</translation>
    </message>
    <message>
        <source>Last day</source>
        <translation>Sehari terakhir</translation>
    </message>
    <message>
        <source>Last week</source>
        <translation>Seminggu terakhir</translation>
    </message>
    <message>
        <source>Period</source>
        <translation>Period</translation>
    </message>
    <message>
        <source>Load</source>
        <translation>Beban</translation>
    </message>
    <message>
        <source>Throughput</source>
        <translation>Throughput</translation>
    </message>
    <message>
        <source>Network</source>
        <translation>Jaringan</translation>
    </message>
    <message>
        <source>History</source>
        <translation>Riwayat</translation>
    </message>
</context>
<context>
    <name>lke::ProcessesPage</name>
    <message>
        <source>Processes</source>
        <translation>Proses</translation>
    </message>
    <message>
        <source>Activity, scheduling and memory of every process.</source>
        <translation>Aktivitas, penjadwalan, dan memori setiap proses.</translation>
    </message>
    <message>
        <source>PID</source>
        <translation>PID</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Nama</translation>
    </message>
    <message>
        <source>User</source>
        <translation>Pengguna</translation>
    </message>
    <message>
        <source>CPU %</source>
        <translation>CPU %</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>Memori</translation>
    </message>
    <message>
        <source>Swap</source>
        <translation>Swap</translation>
    </message>
    <message>
        <source>Threads</source>
        <translation>Thread</translation>
    </message>
    <message>
        <source>State</source>
        <translation>Keadaan</translation>
    </message>
    <message>
        <source>Policy</source>
        <translation>Kebijakan</translation>
    </message>
    <message>
        <source>Priority</source>
        <translation>Prioritas</translation>
    </message>
    <message>
        <source>Switches/s</source>
        <translation>Switch/s</translation>
    </message>
    <message>
        <source>Wait ms/s</source>
        <translation>Tunggu ms/s</translation>
    </message>
    <message>
        <source>Command</source>
        <translation>Perintah</translation>
    </message>
    <message>
        <source>Address</source>
        <translation>Alamat</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Ukuran</translation>
    </message>
    <message>
        <source>Shared clean</source>
        <translation>Bersama bersih</translation>
    </message>
    <message>
        <source>Shared dirty</source>
        <translation>Bersama dirty</translation>
    </message>
    <message>
        <source>Private clean</source>
        <translation>Privat bersih</translation>
    </message>
    <message>
        <source>Private dirty</source>
        <translation>Privat dirty</translation>
    </message>
    <message>
        <source>Anonymous</source>
        <translation>Anonim</translation>
    </message>
    <message>
        <source>Huge pages</source>
        <translation>Huge page</translation>
    </message>
    <message>
        <source>Locked</source>
        <translation>Terkunci</translation>
    </message>
    <message>
        <source>Rights</source>
        <translation>Hak akses</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>Tipe</translation>
    </message>
    <message>
        <source>Mapping</source>
        <translation>Pemetaan</translation>
    </message>
    <message>
        <source>Voluntary switches</source>
        <translation>Switch voluntary</translation>
    </message>
    <message>
        <source>Forced switches</source>
        <translation>Switch paksa</translation>
    </message>
    <message>
        <source>Allowed CPUs</source>
        <translation>CPU diizinkan</translation>
    </message>
    <message>
        <source>Kernel threads</source>
        <translation>Thread kernel</translation>
    </message>
    <message>
        <source>Read as administrator</source>
        <translation>Baca sebagai administrator</translation>
    </message>
    <message>
        <source>Scheduling…</source>
        <translation>Penjadwalan…</translation>
    </message>
    <message>
        <source>Memory summary</source>
        <translation>Ringkasan memori</translation>
    </message>
    <message>
        <source>Memory areas</source>
        <translation>Area memori</translation>
    </message>
    <message>
        <source>Scheduling</source>
        <translation>Penjadwalan</translation>
    </message>
    <message>
        <source>The MMU walks one table for each level, then adds the offset. Select a memory area, or type an address.</source>
        <translation>MMU menelusuri satu tabel untuk tiap level, lalu menambahkan offset. Pilih area memori, atau ketik alamat.</translation>
    </message>
    <message>
        <source>Virtual address</source>
        <translation>Alamat virtual</translation>
    </message>
    <message>
        <source>Address translation</source>
        <translation>Translasi alamat</translation>
    </message>
    <message>
        <source>Nice value</source>
        <translation>Nilai nice</translation>
    </message>
    <message>
        <source>From -20, the most favorable, to 19.</source>
        <translation>Dari -20, yang paling diutamakan, hingga 19.</translation>
    </message>
    <message>
        <source>Real-time priority</source>
        <translation>Prioritas real-time</translation>
    </message>
    <message>
        <source>none</source>
        <translation>tidak ada</translation>
    </message>
    <message>
        <source>Last CPU</source>
        <translation>CPU terakhir</translation>
    </message>
    <message>
        <source>The process waited for something.</source>
        <translation>Proses menunggu sesuatu.</translation>
    </message>
    <message>
        <source>The scheduler took the processor away.</source>
        <translation>Scheduler mengambil prosesor.</translation>
    </message>
    <message>
        <source>Total time spent waiting</source>
        <translation>Total waktu menunggu</translation>
    </message>
    <message>
        <source>Page faults</source>
        <translation>Page fault</translation>
    </message>
    <message>
        <source>%1 minor, %2 major</source>
        <translation>%1 minor, %2 major</translation>
    </message>
    <message>
        <source>A kernel thread has no memory of its own.</source>
        <translation>Thread kernel tidak memiliki memori sendiri.</translation>
    </message>
    <message>
        <source>VSS: virtual size</source>
        <translation>VSS: ukuran virtual</translation>
    </message>
    <message>
        <source>Reserved addresses. Most of them may have no memory.</source>
        <translation>Alamat yang dicadangkan. Sebagian besar mungkin tidak memiliki memori.</translation>
    </message>
    <message>
        <source>RSS: resident size</source>
        <translation>RSS: ukuran resident</translation>
    </message>
    <message>
        <source>Physical memory, with the shared pages counted in full.</source>
        <translation>Memori fisik, dengan shared page dihitung penuh.</translation>
    </message>
    <message>
        <source>PSS: proportional size</source>
        <translation>PSS: ukuran proporsional</translation>
    </message>
    <message>
        <source>Shared pages are divided by the number of processes. The sum over the processes is the real use.</source>
        <translation>Shared page dibagi jumlah proses. Jumlah dari semua proses adalah pemakaian nyata.</translation>
    </message>
    <message>
        <source>USS: unique size</source>
        <translation>USS: ukuran unik</translation>
    </message>
    <message>
        <source>Memory that would be freed if the process ended.</source>
        <translation>Memori yang akan dibebaskan jika proses berakhir.</translation>
    </message>
    <message>
        <source>Shared clean / dirty</source>
        <translation>Bersama bersih / dirty</translation>
    </message>
    <message>
        <source>Private clean / dirty</source>
        <translation>Privat bersih / dirty</translation>
    </message>
    <message>
        <source>Not backed by a file.</source>
        <translation>Tidak didukung berkas.</translation>
    </message>
    <message>
        <source>mlock(2): never sent to the swap.</source>
        <translation>mlock(2): tidak pernah dikirim ke swap.</translation>
    </message>
    <message>
        <source>Peak resident size</source>
        <translation>Puncak ukuran resident</translation>
    </message>
    <message>
        <source>Heap and data</source>
        <translation>Heap dan data</translation>
    </message>
    <message>
        <source>Stack</source>
        <translation>Stack</translation>
    </message>
    <message>
        <source>Program code</source>
        <translation>Kode program</translation>
    </message>
    <message>
        <source>Libraries</source>
        <translation>Pustaka</translation>
    </message>
    <message>
        <source>Page tables</source>
        <translation>Page table</translation>
    </message>
    <message>
        <source>Memory used by the MMU for this process.</source>
        <translation>Memori yang dipakai MMU untuk proses ini.</translation>
    </message>
    <message>
        <source>entry %1 (bits %2 to %3)</source>
        <translation>entri %1 (bit %2 hingga %3)</translation>
    </message>
    <message>
        <source>Offset in the page</source>
        <translation>Offset dalam page</translation>
    </message>
    <message>
        <source>State of the page</source>
        <translation>Keadaan page</translation>
    </message>
    <message>
        <source>in memory</source>
        <translation>di memori</translation>
    </message>
    <message>
        <source>in the swap</source>
        <translation>di swap</translation>
    </message>
    <message>
        <source>not allocated</source>
        <translation>tidak dialokasikan</translation>
    </message>
    <message>
        <source>Physical frame</source>
        <translation>Frame fisik</translation>
    </message>
    <message>
        <source>hidden without administrator rights</source>
        <translation>tersembunyi tanpa hak administrator</translation>
    </message>
</context>
<context>
    <name>lke::SchedulerPage</name>
    <message>
        <source>Scheduler</source>
        <translation>Scheduler</translation>
    </message>
    <message>
        <source>Run queues, policies and interrupts, with advice and comparisons to choose the best configuration.</source>
        <translation>Run queue, kebijakan, dan interrupt, dengan saran dan perbandingan untuk memilih konfigurasi terbaik.</translation>
    </message>
    <message>
        <source>State</source>
        <translation>Keadaan</translation>
    </message>
    <message>
        <source>Advice</source>
        <translation>Saran</translation>
    </message>
    <message>
        <source>Compare process schedulers</source>
        <translation>Bandingkan scheduler proses</translation>
    </message>
    <message>
        <source>Compare I/O schedulers</source>
        <translation>Bandingkan I/O scheduler</translation>
    </message>
    <message>
        <source>Tasks</source>
        <translation>Task</translation>
    </message>
    <message>
        <source>Configuration</source>
        <translation>Konfigurasi</translation>
    </message>
    <message>
        <source>Change the parameters</source>
        <translation>Ubah parameter</translation>
    </message>
    <message>
        <source>Busy</source>
        <translation>Sibuk</translation>
    </message>
    <message>
        <source>Wait ms/s</source>
        <translation>Tunggu ms/s</translation>
    </message>
    <message>
        <source>Slices/s</source>
        <translation>Slice/s</translation>
    </message>
    <message>
        <source>Mean slice</source>
        <translation>Rata-rata slice</translation>
    </message>
    <message>
        <source>Interrupt</source>
        <translation>Interrupt</translation>
    </message>
    <message>
        <source>Total</source>
        <translation>Total</translation>
    </message>
    <message>
        <source>Main CPU</source>
        <translation>CPU utama</translation>
    </message>
    <message>
        <source>Description</source>
        <translation>Deskripsi</translation>
    </message>
    <message>
        <source>Choose the use of the computer, and the program that must be fast: a game, an audio engine or a control loop.</source>
        <translation>Pilih penggunaan komputer, dan program yang harus cepat: game, mesin audio, atau control loop.</translation>
    </message>
    <message>
        <source>Program</source>
        <translation>Program</translation>
    </message>
    <message>
        <source>Correct…</source>
        <translation>Perbaiki…</translation>
    </message>
    <message>
        <source>Importance</source>
        <translation>Kepentingan</translation>
    </message>
    <message>
        <source>Measured</source>
        <translation>Terukur</translation>
    </message>
    <message>
        <source>Tries each I/O scheduler of the disk with direct reads and writes on a temporary file of 256 MiB, then restores the present one.</source>
        <translation>Mencoba setiap I/O scheduler disk dengan baca dan tulis langsung pada berkas sementara 256 MiB, lalu memulihkan yang sekarang.</translation>
    </message>
    <message>
        <source>Loads every processor, and measures how late a task wakes up with each policy, preemption model, time slice and governor. The present settings are restored after each trial.</source>
        <translation>Membebani semua prosesor, dan mengukur seberapa terlambat task bangun pada setiap kebijakan, model preemption, time slice, dan governor. Pengaturan sekarang dipulihkan setelah setiap uji coba.</translation>
    </message>
    <message>
        <source>Directory on the disk to test</source>
        <translation>Direktori pada disk yang diuji</translation>
    </message>
    <message>
        <source>Compare</source>
        <translation>Bandingkan</translation>
    </message>
    <message>
        <source>Score</source>
        <translation>Skor</translation>
    </message>
    <message>
        <source>Remark</source>
        <translation>Catatan</translation>
    </message>
    <message>
        <source>Use the best one…</source>
        <translation>Pakai yang terbaik…</translation>
    </message>
    <message>
        <source>not available</source>
        <translation>tidak tersedia</translation>
    </message>
    <message>
        <source>Real-time bandwidth</source>
        <translation>Bandwidth real-time</translation>
    </message>
    <message>
        <source>unlimited</source>
        <translation>tak terbatas</translation>
    </message>
    <message>
        <source>Time that the real-time tasks can use in each period.</source>
        <translation>Waktu yang dapat dipakai task real-time di setiap period.</translation>
    </message>
    <message>
        <source>Round-robin slice</source>
        <translation>Slice round-robin</translation>
    </message>
    <message>
        <source>Automatic groups</source>
        <translation>Grup otomatis</translation>
    </message>
    <message>
        <source>NUMA balancing</source>
        <translation>Penyeimbangan NUMA</translation>
    </message>
    <message>
        <source>Scheduler statistics</source>
        <translation>Statistik scheduler</translation>
    </message>
    <message>
        <source>eBPF scheduler (sched_ext)</source>
        <translation>Scheduler eBPF (sched_ext)</translation>
    </message>
    <message>
        <source>supported, not used</source>
        <translation>didukung, tidak dipakai</translation>
    </message>
    <message>
        <source>not supported by this kernel</source>
        <translation>tidak didukung oleh kernel ini</translation>
    </message>
    <message>
        <source>Isolated CPUs</source>
        <translation>CPU terisolasi</translation>
    </message>
    <message>
        <source>none</source>
        <translation>tidak ada</translation>
    </message>
    <message>
        <source>Performance / efficient cores</source>
        <translation>Performance / efficient core</translation>
    </message>
    <message>
        <source>Context switches</source>
        <translation>Context switch</translation>
    </message>
    <message>
        <source>Since the boot</source>
        <translation>Sejak boot</translation>
    </message>
    <message>
        <source>Processes and threads</source>
        <translation>Proses dan thread</translation>
    </message>
    <message>
        <source>%1 processes, %2 threads</source>
        <translation>%1 proses, %2 thread</translation>
    </message>
    <message>
        <source>Kernel threads</source>
        <translation>Thread kernel</translation>
    </message>
    <message>
        <source>Running / waiting for a disk</source>
        <translation>Berjalan / menunggu disk</translation>
    </message>
    <message>
        <source>Zombies</source>
        <translation>Zombie</translation>
    </message>
    <message>
        <source>Ended, but not yet acknowledged by their parent.</source>
        <translation>Sudah berakhir, tetapi belum diakui oleh induknya.</translation>
    </message>
    <message>
        <source>New processes</source>
        <translation>Proses baru</translation>
    </message>
    <message>
        <source>Policies</source>
        <translation>Kebijakan</translation>
    </message>
    <message>
        <source>No program in particular</source>
        <translation>Tanpa program khusus</translation>
    </message>
    <message>
        <source>No problem was found for this use.</source>
        <translation>Tidak ditemukan masalah untuk penggunaan ini.</translation>
    </message>
    <message>
        <source>This directory is not on a physical disk of this computer.</source>
        <translation>Direktori ini tidak berada pada disk fisik komputer ini.</translation>
    </message>
    <message>
        <source>Measurement in progress…</source>
        <translation>Pengukuran sedang berlangsung…</translation>
    </message>
    <message>
        <source>current configuration</source>
        <translation>konfigurasi saat ini</translation>
    </message>
</context>
<context>
    <name>lke::SecurityPage</name>
    <message>
        <source>Security</source>
        <translation>Keamanan</translation>
    </message>
    <message>
        <source>Security modules in action, protections, and how the kernel was built and started.</source>
        <translation>Modul keamanan yang bekerja, perlindungan, serta cara kernel dibangun dan dijalankan.</translation>
    </message>
    <message>
        <source>Option</source>
        <translation>Opsi</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>Nilai</translation>
    </message>
    <message>
        <source>Security modules</source>
        <translation>Modul keamanan</translation>
    </message>
    <message>
        <source>Hardening</source>
        <translation>Hardening</translation>
    </message>
    <message>
        <source>Vulnerabilities of the processor</source>
        <translation>Kerentanan prosesor</translation>
    </message>
    <message>
        <source>Protections</source>
        <translation>Perlindungan</translation>
    </message>
    <message>
        <source>Kernel</source>
        <translation>Kernel</translation>
    </message>
    <message>
        <source>Kernel and command line</source>
        <translation>Kernel dan baris perintah</translation>
    </message>
    <message>
        <source>Build options</source>
        <translation>Opsi build</translation>
    </message>
    <message>
        <source>Active</source>
        <translation>Aktif</translation>
    </message>
    <message>
        <source>Not active</source>
        <translation>Tidak aktif</translation>
    </message>
    <message>
        <source>Release</source>
        <translation>Rilis</translation>
    </message>
    <message>
        <source>Distribution</source>
        <translation>Distribusi</translation>
    </message>
    <message>
        <source>Preemption</source>
        <translation>Preemption</translation>
    </message>
    <message>
        <source>Version</source>
        <translation>Versi</translation>
    </message>
    <message>
        <source>Taint</source>
        <translation>Taint</translation>
    </message>
    <message>
        <source>none</source>
        <translation>tidak ada</translation>
    </message>
    <message>
        <source>The kernel developers do not accept the bug reports of a tainted kernel.</source>
        <translation>Pengembang kernel tidak menerima laporan bug dari kernel yang tainted.</translation>
    </message>
</context>
<context>
    <name>lke::SettingsPage</name>
    <message>
        <source>Settings</source>
        <translation>Setelan</translation>
    </message>
    <message>
        <source>Preferences of this program. The settings of the kernel are in the Tuning page.</source>
        <translation>Preferensi program ini. Pengaturan kernel ada di halaman Tuning.</translation>
    </message>
    <message>
        <source>Preferences</source>
        <translation>Preferensi</translation>
    </message>
    <message>
        <source>As the desktop</source>
        <translation>Ikuti desktop</translation>
    </message>
    <message>
        <source>Light</source>
        <translation>Terang</translation>
    </message>
    <message>
        <source>Dark</source>
        <translation>Gelap</translation>
    </message>
    <message>
        <source>%1 s</source>
        <translation>%1 s</translation>
    </message>
    <message>
        <source>Language</source>
        <translation>Bahasa</translation>
    </message>
    <message>
        <source>Appearance</source>
        <translation>Tampilan</translation>
    </message>
    <message>
        <source>Sampling</source>
        <translation>Pengambilan sampel</translation>
    </message>
    <message>
        <source>A short interval gives precise curves, and uses a little more processor time.</source>
        <translation>Interval pendek memberi kurva yang presisi, dan memakai sedikit lebih banyak waktu prosesor.</translation>
    </message>
    <message>
        <source>Observes, analyzes and tunes the Linux kernel. MIT license.</source>
        <translation>Mengamati, menganalisis, dan menyetel kernel Linux. Lisensi MIT.</translation>
    </message>
    <message>
        <source>The interface runs without privileges. A separate helper, started on demand, asks for a password to change a setting. Nothing is sent over the network.</source>
        <translation>Antarmuka berjalan tanpa hak istimewa. Helper terpisah, yang dijalankan saat diperlukan, meminta kata sandi untuk mengubah pengaturan. Tidak ada yang dikirim melalui jaringan.</translation>
    </message>
</context>
<context>
    <name>lke::Table</name>
    <message>
        <source>Search</source>
        <translation>Cari</translation>
    </message>
</context>
<context>
    <name>lke::TracingPage</name>
    <message>
        <source>Tracing</source>
        <translation>Tracing</translation>
    </message>
    <message>
        <source>eBPF programs that run in the kernel, and function tracer. The administrator must authorize the access.</source>
        <translation>Program eBPF yang berjalan di kernel, dan function tracer. Administrator harus mengizinkan aksesnya.</translation>
    </message>
    <message>
        <source>List the programs</source>
        <translation>Daftar program</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Nama</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>Tipe</translation>
    </message>
    <message>
        <source>Attached to</source>
        <translation>Terpasang pada</translation>
    </message>
    <message>
        <source>Runs</source>
        <translation>Eksekusi</translation>
    </message>
    <message>
        <source>Mean time</source>
        <translation>Waktu rata-rata</translation>
    </message>
    <message>
        <source>Instructions</source>
        <translation>Instruksi</translation>
    </message>
    <message>
        <source>Held by</source>
        <translation>Dipegang oleh</translation>
    </message>
    <message>
        <source>What it can do</source>
        <translation>Yang dapat dilakukan</translation>
    </message>
    <message>
        <source>Key</source>
        <translation>Key</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>Nilai</translation>
    </message>
    <message>
        <source>Entries</source>
        <translation>Entri</translation>
    </message>
    <message>
        <source>Maps: data shared with the programs</source>
        <translation>Map: data yang dibagi dengan program</translation>
    </message>
    <message>
        <source>The number of runs and the time need kernel.bpf_stats_enabled = 1.</source>
        <translation>Jumlah eksekusi dan waktunya memerlukan kernel.bpf_stats_enabled = 1.</translation>
    </message>
    <message>
        <source>Read the state</source>
        <translation>Baca status</translation>
    </message>
    <message>
        <source>State</source>
        <translation>Keadaan</translation>
    </message>
    <message>
        <source>Record</source>
        <translation>Rekam</translation>
    </message>
    <message>
        <source>Tracer</source>
        <translation>Tracer</translation>
    </message>
    <message>
        <source>Functions, for example: vfs_* schedule</source>
        <translation>Fungsi, misalnya: vfs_* schedule</translation>
    </message>
    <message>
        <source>Functions</source>
        <translation>Fungsi</translation>
    </message>
    <message>
        <source>Find an event</source>
        <translation>Cari event</translation>
    </message>
    <message>
        <source>Events</source>
        <translation>Event</translation>
    </message>
    <message>
        <source>Start</source>
        <translation>Mulai</translation>
    </message>
    <message>
        <source>Stop</source>
        <translation>Berhenti</translation>
    </message>
    <message>
        <source>Reset everything</source>
        <translation>Reset semua</translation>
    </message>
    <message>
        <source>Also stops the traces started by other tools</source>
        <translation>Juga menghentikan trace yang dimulai alat lain</translation>
    </message>
    <message>
        <source>Trace</source>
        <translation>Trace</translation>
    </message>
    <message>
        <source>Read the trace</source>
        <translation>Baca trace</translation>
    </message>
    <message>
        <source>none</source>
        <translation>tidak ada</translation>
    </message>
    <message>
        <source>Recording</source>
        <translation>Merekam</translation>
    </message>
    <message>
        <source>yes</source>
        <translation>ya</translation>
    </message>
    <message>
        <source>no</source>
        <translation>tidak</translation>
    </message>
    <message>
        <source>Clock</source>
        <translation>Clock</translation>
    </message>
    <message>
        <source>Buffer of each CPU</source>
        <translation>Buffer tiap CPU</translation>
    </message>
    <message>
        <source>Active events</source>
        <translation>Event aktif</translation>
    </message>
    <message>
        <source>Function filter</source>
        <translation>Filter fungsi</translation>
    </message>
    <message>
        <source>Dynamic probes</source>
        <translation>Probe dinamis</translation>
    </message>
    <message>
        <source>kprobe and uprobe points.</source>
        <translation>Titik kprobe dan uprobe.</translation>
    </message>
    <message>
        <source>Instances</source>
        <translation>Instance</translation>
    </message>
    <message>
        <source>Separate buffers created by other tools.</source>
        <translation>Buffer terpisah yang dibuat alat lain.</translation>
    </message>
    <message>
        <source>Traced functions</source>
        <translation>Fungsi di-trace</translation>
    </message>
    <message>
        <source>Functions of the kernel that call ftrace, live patching or eBPF now.</source>
        <translation>Fungsi kernel yang saat ini memanggil ftrace, live patching, atau eBPF.</translation>
    </message>
</context>
<context>
    <name>lke::TuningPage</name>
    <message>
        <source>Tuning</source>
        <translation>Tuning</translation>
    </message>
    <message>
        <source>Changes the behavior of the kernel. Each change is checked, recorded and reversible.</source>
        <translation>Mengubah perilaku kernel. Setiap perubahan diperiksa, dicatat, dan dapat dibalik.</translation>
    </message>
    <message>
        <source>Parameters</source>
        <translation>Parameter</translation>
    </message>
    <message>
        <source>Profiles</source>
        <translation>Profil</translation>
    </message>
    <message>
        <source>History</source>
        <translation>Riwayat</translation>
    </message>
    <message>
        <source>Parameter</source>
        <translation>Parameter</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>Nilai</translation>
    </message>
    <message>
        <source>Default</source>
        <translation>Default</translation>
    </message>
    <message>
        <source>Group</source>
        <translation>Grup</translation>
    </message>
    <message>
        <source>Summary</source>
        <translation>Ringkasan</translation>
    </message>
    <message>
        <source>New value</source>
        <translation>Nilai baru</translation>
    </message>
    <message>
        <source>Add to the changes</source>
        <translation>Tambah ke perubahan</translation>
    </message>
    <message>
        <source>Setting</source>
        <translation>Pengaturan</translation>
    </message>
    <message>
        <source>Current</source>
        <translation>Saat ini</translation>
    </message>
    <message>
        <source>New</source>
        <translation>Baru</translation>
    </message>
    <message>
        <source>Apply…</source>
        <translation>Terapkan…</translation>
    </message>
    <message>
        <source>Remove</source>
        <translation>Hapus</translation>
    </message>
    <message>
        <source>Changes to apply</source>
        <translation>Perubahan yang akan diterapkan</translation>
    </message>
    <message>
        <source>A profile is a starting point for one use. Only the values that differ from the present ones are listed.</source>
        <translation>Profil adalah titik awal untuk satu penggunaan. Hanya nilai yang berbeda dari nilai sekarang yang dicantumkan.</translation>
    </message>
    <message>
        <source>Profile</source>
        <translation>Profil</translation>
    </message>
    <message>
        <source>Proposed</source>
        <translation>Diusulkan</translation>
    </message>
    <message>
        <source>Reason</source>
        <translation>Alasan</translation>
    </message>
    <message>
        <source>The profile was added to the changes. Nothing is applied yet.</source>
        <translation>Profil ditambahkan ke perubahan. Belum ada yang diterapkan.</translation>
    </message>
    <message>
        <source>Date</source>
        <translation>Tanggal</translation>
    </message>
    <message>
        <source>State</source>
        <translation>Keadaan</translation>
    </message>
    <message>
        <source>Changes</source>
        <translation>Perubahan</translation>
    </message>
    <message>
        <source>Undo this change</source>
        <translation>Urungkan perubahan ini</translation>
    </message>
    <message>
        <source>(administrator)</source>
        <translation>(administrator)</translation>
    </message>
    <message>
        <source>Disk</source>
        <translation>Disk</translation>
    </message>
    <message>
        <source>Interrupt</source>
        <translation>Interrupt</translation>
    </message>
    <message>
        <source>Processor</source>
        <translation>Prosesor</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>Memori</translation>
    </message>
    <message>
        <source>Current value</source>
        <translation>Nilai saat ini</translation>
    </message>
    <message>
        <source>Usual default</source>
        <translation>Default umum</translation>
    </message>
    <message>
        <source>Range</source>
        <translation>Rentang</translation>
    </message>
    <message>
        <source>Risk</source>
        <translation>Risiko</translation>
    </message>
    <message>
        <source>High</source>
        <translation>Tinggi</translation>
    </message>
    <message>
        <source>Medium</source>
        <translation>Sedang</translation>
    </message>
    <message>
        <source>Low</source>
        <translation>Rendah</translation>
    </message>
    <message>
        <source>Attention</source>
        <translation>Perhatian</translation>
    </message>
    <message>
        <source>Cannot be undone before a reboot</source>
        <translation>Tak bisa diurungkan sebelum reboot</translation>
    </message>
    <message>
        <source>disabled</source>
        <translation>nonaktif</translation>
    </message>
    <message>
        <source>enabled</source>
        <translation>aktif</translation>
    </message>
    <message>
        <source>Protected</source>
        <translation>Dilindungi</translation>
    </message>
    <message>
        <source>This program never changes this parameter</source>
        <translation>Program ini tidak pernah mengubah parameter ini</translation>
    </message>
    <message>
        <source>undone</source>
        <translation>diurungkan</translation>
    </message>
    <message>
        <source>kept after a reboot</source>
        <translation>disimpan setelah reboot</translation>
    </message>
    <message>
        <source>until the next reboot</source>
        <translation>sampai reboot berikutnya</translation>
    </message>
</context>
</TS>
