<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="de_DE">
<context>
    <name>Core</name>
    <message>
        <source>The processors are saturated</source>
        <translation>Die Prozessoren sind ausgelastet</translation>
    </message>
    <message>
        <source>%1 busy, tasks waited for a CPU %2 of the time, load average %3 for %4 CPUs</source>
        <translation>%1 ausgelastet, Tasks warteten %2 der Zeit auf eine CPU, Load-Durchschnitt %3 bei %4 CPUs</translation>
    </message>
    <message>
        <source>More tasks are ready to run than there are processors. Find the largest consumers in Processes, lower their priority or limit them with a cgroup.</source>
        <translation>Es sind mehr Tasks lauffähig als Prozessoren vorhanden. Die größten Verbraucher unter Prozesse suchen, ihre Priorität senken oder sie mit einem cgroup begrenzen.</translation>
    </message>
    <message>
        <source>One processor is saturated while the others are idle</source>
        <translation>Ein Prozessor ist ausgelastet, während die anderen untätig sind</translation>
    </message>
    <message>
        <source>busiest CPU: %1, average: %2</source>
        <translation>am stärksten belegte CPU: %1, Durchschnitt: %2</translation>
    </message>
    <message>
        <source>A single thread limits the speed. More cores would not help: a higher frequency, a performance governor or a better parallel program would.</source>
        <translation>Ein einzelner Thread begrenzt die Geschwindigkeit. Mehr Kerne würden nicht helfen, wohl aber eine höhere Frequenz, ein performance-Governor oder ein besser parallelisiertes Programm.</translation>
    </message>
    <message>
        <source>The hypervisor takes processor time from this machine</source>
        <translation>Der Hypervisor entzieht diesem Rechner Prozessorzeit</translation>
    </message>
    <message>
        <source>%1 stolen</source>
        <translation>%1 gestohlen</translation>
    </message>
    <message>
        <source>The physical host is overloaded. Only its administrator can solve this.</source>
        <translation>Der physische Host ist überlastet. Nur dessen Administrator kann das beheben.</translation>
    </message>
    <message>
        <source>The processor slows down because it is too hot</source>
        <translation>Der Prozessor wird langsamer, weil er zu heiß ist</translation>
    </message>
    <message>
        <source>%1 throttling events in the window</source>
        <translation>%1 Throttling-Ereignisse im Zeitfenster</translation>
    </message>
    <message>
        <source>Clean the fans, renew the thermal paste or lower the power limits. No software setting replaces a working cooling system.</source>
        <translation>Lüfter reinigen, Wärmeleitpaste erneuern oder Leistungsgrenzen senken. Keine Softwareeinstellung ersetzt eine funktionierende Kühlung.</translation>
    </message>
    <message>
        <source>Interrupts saturate one processor</source>
        <translation>Interrupts lasten einen Prozessor aus</translation>
    </message>
    <message>
        <source>CPU %1 spends %2 of its time in interrupts</source>
        <translation>CPU %1 verbringt %2 ihrer Zeit in Interrupts</translation>
    </message>
    <message>
        <source>Spread the interrupts with irqbalance, with their affinity, or with RPS for a network adapter that has a single queue.</source>
        <translation>Die Interrupts verteilen: mit irqbalance, mit ihrer Affinität oder mit RPS bei einem Netzwerkadapter mit nur einer Queue.</translation>
    </message>
    <message>
        <source>The rate of context switches is very high</source>
        <translation>Die Rate der Kontextwechsel ist sehr hoch</translation>
    </message>
    <message>
        <source>%1 per second and per CPU</source>
        <translation>%1 pro Sekunde und CPU</translation>
    </message>
    <message>
        <source>Threads wake each other up too often: lock contention, small messages or timers. Sort the processes by context switches to find them.</source>
        <translation>Threads wecken sich zu oft gegenseitig: Lock-Contention, kleine Nachrichten oder Timer. Die Prozesse nach Kontextwechseln sortieren, um sie zu finden.</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>Arbeitsspeicher</translation>
    </message>
    <message>
        <source>The memory is nearly exhausted</source>
        <translation>Der Arbeitsspeicher ist fast erschöpft</translation>
    </message>
    <message>
        <source>%1 used, tasks waited for memory %2 of the time</source>
        <translation>%1 belegt, Tasks warteten %2 der Zeit auf Speicher</translation>
    </message>
    <message>
        <source>The kernel spends time to free memory. Close programs or add memory. Compare the PSS of the processes, not their RSS.</source>
        <translation>Der Kernel verbringt Zeit damit, Speicher freizugeben. Programme schließen oder Speicher nachrüsten. Die PSS der Prozesse vergleichen, nicht ihre RSS.</translation>
    </message>
    <message>
        <source>The system swaps continuously</source>
        <translation>Das System lagert ständig in den Swap aus</translation>
    </message>
    <message>
        <source>%1/s read, %2/s written</source>
        <translation>%1/s gelesen, %2/s geschrieben</translation>
    </message>
    <message>
        <source>The working set does not fit in memory. Swap in is the most harmful part, because a program waits for each page.</source>
        <translation>Das Working Set passt nicht in den Arbeitsspeicher. Am schädlichsten ist das Swap-in, weil ein Programm auf jede Seite wartet.</translation>
    </message>
    <message>
        <source>The kernel killed a process to recover memory</source>
        <translation>Der Kernel hat einen Prozess beendet, um Speicher zurückzugewinnen</translation>
    </message>
    <message>
        <source>%1 processes killed in the window</source>
        <translation>%1 Prozesse im Zeitfenster beendet</translation>
    </message>
    <message>
        <source>Search is:oom in the kernel log to know which one, and which memory cgroup or zone was full.</source>
        <translation>Im Kernel-Log nach is:oom suchen, um zu erfahren, welcher Prozess es war und welche Speicher-cgroup oder Zone voll war.</translation>
    </message>
    <message>
        <source>Programs wait for the defragmentation of the memory</source>
        <translation>Programme warten auf die Defragmentierung des Speichers</translation>
    </message>
    <message>
        <source>%1 direct compactions per second</source>
        <translation>%1 direkte Compactions pro Sekunde</translation>
    </message>
    <message>
        <source>Huge pages are requested, but the free memory is fragmented. Use the madvise mode of transparent huge pages, or reserve huge pages at boot.</source>
        <translation>Es werden Huge Pages angefordert, aber der freie Speicher ist fragmentiert. Den Modus madvise der Transparent Huge Pages verwenden oder Huge Pages beim Booten reservieren.</translation>
    </message>
    <message>
        <source>Disk</source>
        <translation>Datenträger</translation>
    </message>
    <message>
        <source>The disk %1 limits the system</source>
        <translation>Der Datenträger %1 bremst das System</translation>
    </message>
    <message>
        <source>%1 busy, %2 ms per request, %3 requests queued, tasks waited for I/O %4 of the time</source>
        <translation>%1 ausgelastet, %2 ms pro Anfrage, %3 Anfragen in der Queue, Tasks warteten %4 der Zeit auf I/O</translation>
    </message>
    <message>
        <source>Reduce the simultaneous accesses, use an I/O scheduler such as bfq or mq-deadline for a slow disk, or write dirty pages earlier.</source>
        <translation>Gleichzeitige Zugriffe reduzieren, für einen langsamen Datenträger einen I/O-Scheduler wie bfq oder mq-deadline verwenden oder Dirty Pages früher schreiben.</translation>
    </message>
    <message>
        <source>Network</source>
        <translation>Netzwerk</translation>
    </message>
    <message>
        <source>The link %1 is saturated</source>
        <translation>Die Verbindung %1 ist ausgelastet</translation>
    </message>
    <message>
        <source>%1 of the capacity</source>
        <translation>%1 der Kapazität</translation>
    </message>
    <message>
        <source>The link speed is the limit. The fq and bbr pair keeps the latency low while it is full.</source>
        <translation>Die Verbindungsgeschwindigkeit ist die Grenze. Die Kombination aus fq und bbr hält die Latenz niedrig, während die Verbindung voll ist.</translation>
    </message>
    <message>
        <source>Network packets are lost by this machine</source>
        <translation>Dieser Rechner verliert Netzwerkpakete</translation>
    </message>
    <message>
        <source>%1 dropped and %2 in error per second</source>
        <translation>%1 verworfen und %2 fehlerhaft pro Sekunde</translation>
    </message>
    <message>
        <source>The processors do not empty the receive queues fast enough, or the cable is faulty. Raise the backlog and the budget, and spread the interrupts.</source>
        <translation>Die Prozessoren leeren die Empfangs-Queues nicht schnell genug, oder das Kabel ist defekt. Backlog und Budget erhöhen und die Interrupts verteilen.</translation>
    </message>
    <message>
        <source>TCP sends many segments again</source>
        <translation>TCP sendet viele Segmente erneut</translation>
    </message>
    <message>
        <source>%1 of the segments</source>
        <translation>%1 der Segmente</translation>
    </message>
    <message>
        <source>The path is congested or loses packets. Check the Wi-Fi signal and the cable first.</source>
        <translation>Der Pfad ist überlastet oder verliert Pakete. Zuerst das WLAN-Signal und das Kabel prüfen.</translation>
    </message>
    <message>
        <source>A server refuses connections because its queue is full</source>
        <translation>Ein Server weist Verbindungen ab, weil seine Warteschlange voll ist</translation>
    </message>
    <message>
        <source>%1 connections per second</source>
        <translation>%1 Verbindungen pro Sekunde</translation>
    </message>
    <message>
        <source>The program accepts connections too slowly, or its queue is too short. Raise somaxconn and the backlog of the program.</source>
        <translation>Das Programm nimmt Verbindungen zu langsam an, oder seine Warteschlange ist zu kurz. somaxconn und den Backlog des Programms erhöhen.</translation>
    </message>
    <message>
        <source>The connection tracking table is nearly full</source>
        <translation>Die Connection-Tracking-Tabelle ist fast voll</translation>
    </message>
    <message>
        <source>New connections will be dropped. Raise the limit, or shorten the timeouts.</source>
        <translation>Neue Verbindungen werden verworfen. Das Limit erhöhen oder die Timeouts verkürzen.</translation>
    </message>
    <message>
        <source>Files</source>
        <translation>Dateien</translation>
    </message>
    <message>
        <source>The limit of open files is nearly reached</source>
        <translation>Das Limit offener Dateien ist fast erreicht</translation>
    </message>
    <message>
        <source>Programs will fail to open files. Look for a program that leaks descriptors before you raise the limit.</source>
        <translation>Programme werden keine Dateien mehr öffnen können. Vor dem Erhöhen des Limits ein Programm suchen, das Deskriptoren nicht freigibt.</translation>
    </message>
    <message>
        <source>The graphics processor is the limit</source>
        <translation>Der Grafikprozessor ist die Grenze</translation>
    </message>
    <message>
        <source>%1 busy</source>
        <translation>%1 ausgelastet</translation>
    </message>
    <message>
        <source>This is the normal state of a game or of a computation. To raise the frame rate, lower the resolution or the quality.</source>
        <translation>Das ist der Normalzustand bei einem Spiel oder einer Berechnung. Für eine höhere Bildrate die Auflösung oder die Qualität verringern.</translation>
    </message>
    <message>
        <source>The memory of the graphics processor is full</source>
        <translation>Der Speicher des Grafikprozessors ist voll</translation>
    </message>
    <message>
        <source>Data moves through PCI Express, which is much slower. Lower the texture quality or the size of the model.</source>
        <translation>Die Daten laufen über PCI Express, was wesentlich langsamer ist. Die Texturqualität oder die Größe des Modells verringern.</translation>
    </message>
    <message>
        <source>%1, %2 running</source>
        <translation>%1, %2 laufend</translation>
    </message>
    <message>
        <source>%1 throttling events</source>
        <translation>%1 Throttling-Ereignisse</translation>
    </message>
    <message>
        <source>%1, swap %2/s</source>
        <translation>%1, Swap %2/s</translation>
    </message>
    <message>
        <source>%1 OOM kills</source>
        <translation>%1 OOM-Kills</translation>
    </message>
    <message>
        <source>Disk %1</source>
        <translation>Datenträger %1</translation>
    </message>
    <message>
        <source>%1 queued, %2 ms</source>
        <translation>%1 in der Queue, %2 ms</translation>
    </message>
    <message>
        <source>Network %1</source>
        <translation>Netzwerk %1</translation>
    </message>
    <message>
        <source>%1 drops/s</source>
        <translation>%1 Drops/s</translation>
    </message>
    <message>
        <source>%1 errors/s</source>
        <translation>%1 Fehler/s</translation>
    </message>
    <message>
        <source>memory %1</source>
        <translation>Speicher %1</translation>
    </message>
    <message>
        <source>Nothing limits the machine</source>
        <translation>Nichts begrenzt den Rechner</translation>
    </message>
    <message>
        <source>Limited by the GPU</source>
        <translation>Durch die GPU begrenzt</translation>
    </message>
    <message>
        <source>Limited by one thread</source>
        <translation>Durch einen Thread begrenzt</translation>
    </message>
    <message>
        <source>Limited by the CPU</source>
        <translation>Durch die CPU begrenzt</translation>
    </message>
    <message>
        <source>Limited by the memory</source>
        <translation>Durch den Speicher begrenzt</translation>
    </message>
    <message>
        <source>Limited by the disk</source>
        <translation>Durch den Datenträger begrenzt</translation>
    </message>
    <message>
        <source>Limited by the temperature</source>
        <translation>Durch die Temperatur begrenzt</translation>
    </message>
    <message>
        <source>Frequency governor</source>
        <translation>Frequenz-Governor</translation>
    </message>
    <message>
        <source>The performance governor avoids the delay of the frequency changes. It uses more energy: apply it only while it is useful, as GameMode does.</source>
        <translation>Der performance-Governor vermeidet die Verzögerung durch Frequenzwechsel. Er verbraucht mehr Energie: nur anwenden, solange es nützt, so wie GameMode es tut.</translation>
    </message>
    <message>
        <source>not managed by the kernel</source>
        <translation>nicht vom Kernel verwaltet</translation>
    </message>
    <message>
        <source>not supported by this kernel</source>
        <translation>von diesem Kernel nicht unterstützt</translation>
    </message>
    <message>
        <source>installed</source>
        <translation>installiert</translation>
    </message>
    <message>
        <source>not installed</source>
        <translation>nicht installiert</translation>
    </message>
    <message>
        <source>PCI Express link of %1</source>
        <translation>PCI-Express-Link von %1</translation>
    </message>
    <message>
        <source>A card that uses fewer lanes than it supports is in the wrong slot, or badly inserted.</source>
        <translation>Eine Karte, die weniger Lanes nutzt, als sie unterstützt, steckt im falschen Slot oder ist schlecht eingesetzt.</translation>
    </message>
    <message>
        <source>Clock source</source>
        <translation>Clocksource</translation>
    </message>
    <message>
        <source>The TSC is read in a few nanoseconds. hpet and acpi_pm need more than one microsecond, and slow down every program that measures time.</source>
        <translation>Der TSC wird in wenigen Nanosekunden gelesen. hpet und acpi_pm brauchen mehr als eine Mikrosekunde und bremsen jedes Programm, das Zeit misst.</translation>
    </message>
    <message>
        <source>Memory maps</source>
        <translation>Memory-Maps</translation>
    </message>
    <message>
        <source>Several Windows games crash under Proton with the old limit of 65530.</source>
        <translation>Mehrere Windows-Spiele stürzen unter Proton mit dem alten Limit von 65530 ab.</translation>
    </message>
    <message>
        <source>Split lock penalty</source>
        <translation>Split-Lock-Strafe</translation>
    </message>
    <message>
        <source>The penalty slows down games that lock two cache lines at once.</source>
        <translation>Die Strafe bremst Spiele, die zwei Cache-Lines gleichzeitig sperren.</translation>
    </message>
    <message>
        <source>Transparent huge pages</source>
        <translation>Transparent Huge Pages</translation>
    </message>
    <message>
        <source>The madvise mode lets each program choose, and avoids pauses.</source>
        <translation>Im Modus madvise entscheidet jedes Programm selbst, und Pausen werden vermieden.</translation>
    </message>
    <message>
        <source>GameMode (Feral Interactive) applies the performance settings only while a game runs.</source>
        <translation>GameMode (Feral Interactive) wendet die Leistungseinstellungen nur an, während ein Spiel läuft.</translation>
    </message>
    <message>
        <source>MangoHud displays the frame times and what limits them inside the game.</source>
        <translation>MangoHud zeigt im Spiel die Frametimes und was sie begrenzt.</translation>
    </message>
    <message>
        <source>Gamescope (Valve) isolates the game in its own compositor and scales the image.</source>
        <translation>Gamescope (Valve) isoliert das Spiel in einem eigenen Compositor und skaliert das Bild.</translation>
    </message>
    <message>
        <source>Preemptible kernel</source>
        <translation>Preemptiver Kernel</translation>
    </message>
    <message>
        <source>standard kernel</source>
        <translation>Standard-Kernel</translation>
    </message>
    <message>
        <source>PREEMPT_RT bounds the latency. A standard kernel only improves the average.</source>
        <translation>PREEMPT_RT begrenzt die Latenz nach oben. Ein Standard-Kernel verbessert nur den Durchschnitt.</translation>
    </message>
    <message>
        <source>Isolated CPUs</source>
        <translation>Isolierte CPUs</translation>
    </message>
    <message>
        <source>none</source>
        <translation>keine</translation>
    </message>
    <message>
        <source>Reserve CPUs with isolcpus, nohz_full and rcu_nocbs on the kernel command line.</source>
        <translation>CPUs mit isolcpus, nohz_full und rcu_nocbs auf der Kernel-Kommandozeile reservieren.</translation>
    </message>
    <message>
        <source>Timer migration</source>
        <translation>Timer-Migration</translation>
    </message>
    <message>
        <source>Timers stay on the CPU that armed them.</source>
        <translation>Timer bleiben auf der CPU, die sie gestartet hat.</translation>
    </message>
    <message>
        <source>NUMA balancing</source>
        <translation>NUMA-Balancing</translation>
    </message>
    <message>
        <source>The sampling page faults add latency.</source>
        <translation>Die Page Faults zur Stichprobenerfassung erhöhen die Latenz.</translation>
    </message>
    <message>
        <source>Hard lockup detector</source>
        <translation>Hard-Lockup-Detektor</translation>
    </message>
    <message>
        <source>It interrupts every CPU periodically.</source>
        <translation>Er unterbricht periodisch jede CPU.</translation>
    </message>
    <message>
        <source>Their background defragmentation causes unexpected page faults.</source>
        <translation>Ihre Defragmentierung im Hintergrund verursacht unerwartete Page Faults.</translation>
    </message>
    <message>
        <source>Background compaction</source>
        <translation>Compaction im Hintergrund</translation>
    </message>
    <message>
        <source>It moves pages, and their next access causes a fault.</source>
        <translation>Sie verschiebt Seiten, und deren nächster Zugriff verursacht einen Fault.</translation>
    </message>
    <message>
        <source>Simultaneous multithreading</source>
        <translation>Simultanes Multithreading</translation>
    </message>
    <message>
        <source>active</source>
        <translation>aktiv</translation>
    </message>
    <message>
        <source>inactive</source>
        <translation>inaktiv</translation>
    </message>
    <message>
        <source>Two threads of one core disturb each other. Leave the sibling of a real-time CPU empty.</source>
        <translation>Zwei Threads eines Kerns stören sich gegenseitig. Den Geschwister-Thread einer Echtzeit-CPU frei lassen.</translation>
    </message>
    <message>
        <source>Deepest idle state</source>
        <translation>Tiefster Idle-Zustand</translation>
    </message>
    <message>
        <source>exit latency %1 µs</source>
        <translation>Exit-Latenz %1 µs</translation>
    </message>
    <message>
        <source>Deep idle states wake up slowly. The application can hold /dev/cpu_dma_latency open to avoid them.</source>
        <translation>Tiefe Idle-Zustände wachen langsam auf. Die Anwendung kann /dev/cpu_dma_latency offen halten, um sie zu vermeiden.</translation>
    </message>
    <message>
        <source>cyclictest (rt-tests) is the reference to measure the latency for hours under load.</source>
        <translation>cyclictest (rt-tests) ist die Referenz, um die Latenz stundenlang unter Last zu messen.</translation>
    </message>
    <message>
        <source>rtla finds which kernel function caused a latency.</source>
        <translation>rtla findet heraus, welche Kernelfunktion eine Latenz verursacht hat.</translation>
    </message>
    <message>
        <source>Connection queue</source>
        <translation>Verbindungs-Queue</translation>
    </message>
    <message>
        <source>A short queue refuses connections during peaks.</source>
        <translation>Eine kurze Queue weist bei Lastspitzen Verbindungen ab.</translation>
    </message>
    <message>
        <source>Receive buffer</source>
        <translation>Empfangspuffer</translation>
    </message>
    <message>
        <source>Needed for one fast connection over a long distance.</source>
        <translation>Nötig für eine einzelne schnelle Verbindung über große Entfernung.</translation>
    </message>
    <message>
        <source>Send buffer</source>
        <translation>Sendepuffer</translation>
    </message>
    <message>
        <source>Automatic groups</source>
        <translation>Automatische Gruppen</translation>
    </message>
    <message>
        <source>They are designed for desktops, and distort the priorities of services.</source>
        <translation>Sie sind für Desktops gedacht und verzerren die Prioritäten von Diensten.</translation>
    </message>
    <message>
        <source>SYN flood protection</source>
        <translation>SYN-Flood-Schutz</translation>
    </message>
    <message>
        <source>Keeps a public server reachable during an attack.</source>
        <translation>Hält einen öffentlichen Server während eines Angriffs erreichbar.</translation>
    </message>
    <message>
        <source>Pressure stall information</source>
        <translation>Pressure Stall Information</translation>
    </message>
    <message>
        <source>available</source>
        <translation>verfügbar</translation>
    </message>
    <message>
        <source>missing</source>
        <translation>fehlt</translation>
    </message>
    <message>
        <source>Add psi=1 to the kernel command line to measure the saturation.</source>
        <translation>psi=1 zur Kernel-Kommandozeile hinzufügen, um die Sättigung zu messen.</translation>
    </message>
    <message>
        <source>TuneD applies complete profiles, and changes them according to the load.</source>
        <translation>TuneD wendet vollständige Profile an und wechselt sie je nach Last.</translation>
    </message>
    <message>
        <source>irqbalance spreads the interrupts over the processors.</source>
        <translation>irqbalance verteilt die Interrupts auf die Prozessoren.</translation>
    </message>
    <message>
        <source>Gaming</source>
        <translation>Spiele</translation>
    </message>
    <message>
        <source>Low latency</source>
        <translation>Niedrige Latenz</translation>
    </message>
    <message>
        <source>Real time</source>
        <translation>Echtzeit</translation>
    </message>
    <message>
        <source>Server</source>
        <translation>Server</translation>
    </message>
    <message>
        <source>%1 uses the highest real-time priority</source>
        <translation>%1 verwendet die höchste Echtzeitpriorität</translation>
    </message>
    <message>
        <source>The priority 99 belongs to the kernel threads that migrate tasks and detect lockups. An application should stay below.</source>
        <translation>Die Priorität 99 gehört den Kernel-Threads, die Tasks migrieren und Lockups erkennen. Eine Anwendung sollte darunter bleiben.</translation>
    </message>
    <message>
        <source>The real-time task %1 waits for a processor</source>
        <translation>Die Echtzeit-Task %1 wartet auf einen Prozessor</translation>
    </message>
    <message>
        <source>%1 ms of delay per second</source>
        <translation>%1 ms Verzögerung pro Sekunde</translation>
    </message>
    <message>
        <source>A task of equal or higher priority occupies its processor. Raise its priority, or give it a processor of its own.</source>
        <translation>Eine Task mit gleicher oder höherer Priorität belegt ihren Prozessor. Ihre Priorität erhöhen oder ihr einen eigenen Prozessor geben.</translation>
    </message>
    <message>
        <source>The real-time task %1 does not use the isolated processors</source>
        <translation>Die Echtzeit-Task %1 nutzt die isolierten Prozessoren nicht</translation>
    </message>
    <message>
        <source>processors allowed: %1, isolated: %2</source>
        <translation>erlaubte Prozessoren: %1, isoliert: %2</translation>
    </message>
    <message>
        <source>The scheduler never moves a task to an isolated processor: the affinity must be set explicitly.</source>
        <translation>Der Scheduler verschiebt nie eine Task auf einen isolierten Prozessor: Die Affinität muss ausdrücklich gesetzt werden.</translation>
    </message>
    <message>
        <source>Several SCHED_FIFO tasks share the processor %1</source>
        <translation>Mehrere SCHED_FIFO-Tasks teilen sich den Prozessor %1</translation>
    </message>
    <message>
        <source>With SCHED_FIFO, a task keeps the processor until it sleeps. Separate them, or order their priorities by period (rate monotonic).</source>
        <translation>Mit SCHED_FIFO behält eine Task den Prozessor, bis sie schläft. Die Tasks trennen oder ihre Prioritäten nach der Periode ordnen (Rate Monotonic).</translation>
    </message>
    <message>
        <source>No processor is reserved for the real-time tasks</source>
        <translation>Kein Prozessor ist für die Echtzeit-Tasks reserviert</translation>
    </message>
    <message>
        <source>Any task or interrupt can delay a control loop. Reserve processors on the kernel command line, for example: isolcpus=managed_irq,domain,2-3 nohz_full=2-3 rcu_nocbs=2-3.</source>
        <translation>Jede Task und jeder Interrupt kann eine Regelschleife verzögern. Prozessoren auf der Kernel-Kommandozeile reservieren, zum Beispiel: isolcpus=managed_irq,domain,2-3 nohz_full=2-3 rcu_nocbs=2-3.</translation>
    </message>
    <message>
        <source>Interrupts reach the isolated processors</source>
        <translation>Interrupts erreichen die isolierten Prozessoren</translation>
    </message>
    <message>
        <source>%1 interrupt lines</source>
        <translation>%1 Interrupt-Leitungen</translation>
    </message>
    <message>
        <source>Each interrupt delays the real-time task. Move them to the other processors. Interrupts managed by the driver, such as those of NVMe queues, refuse the change.</source>
        <translation>Jeder Interrupt verzögert die Echtzeit-Task. Auf die anderen Prozessoren verschieben. Vom Treiber verwaltete Interrupts, etwa die der NVMe-Queues, verweigern die Änderung.</translation>
    </message>
    <message>
        <source>Ordinary tasks run on the isolated processors</source>
        <translation>Gewöhnliche Tasks laufen auf den isolierten Prozessoren</translation>
    </message>
    <message>
        <source>Their affinity contains an isolated processor. Restrict it to: %1.</source>
        <translation>Ihre Affinität enthält einen isolierten Prozessor. Einschränken auf: %1.</translation>
    </message>
    <message>
        <source>%1 waits for a processor</source>
        <translation>%1 wartet auf einen Prozessor</translation>
    </message>
    <message>
        <source>The process is ready, but other tasks run instead: this is what causes irregular frame times and audio dropouts. A higher priority shortens the wait.</source>
        <translation>Der Prozess ist lauffähig, aber stattdessen laufen andere Tasks: Das verursacht unregelmäßige Frametimes und Audioaussetzer. Eine höhere Priorität verkürzt die Wartezeit.</translation>
    </message>
    <message>
        <source>The thread %1 of %2 saturates a processor</source>
        <translation>Der Thread %1 von %2 lastet einen Prozessor aus</translation>
    </message>
    <message>
        <source>%1 of CPU %2</source>
        <translation>%1 von CPU %2</translation>
    </message>
    <message>
        <source>The speed depends on this thread only. Give it the fastest cores and the highest frequency. In a game, reduce the settings that load the CPU: view distance, simulation, number of characters.</source>
        <translation>Die Geschwindigkeit hängt nur von diesem Thread ab. Ihm die schnellsten Kerne und die höchste Frequenz geben. In einem Spiel die Einstellungen verringern, die die CPU belasten: Sichtweite, Simulation, Anzahl der Figuren.</translation>
    </message>
    <message>
        <source>%1 runs partly on the efficient cores</source>
        <translation>%1 läuft teilweise auf den Effizienzkernen</translation>
    </message>
    <message>
        <source>%1 busy threads</source>
        <translation>%1 aktive Threads</translation>
    </message>
    <message>
        <source>This processor has two types of cores. Keeping a latency-sensitive process on the performance cores (%1) avoids slow frames.</source>
        <translation>Dieser Prozessor hat zwei Arten von Kernen. Einen latenzempfindlichen Prozess auf den Performance-Kernen (%1) zu halten vermeidet langsame Frames.</translation>
    </message>
    <message>
        <source>%1 is often interrupted by other tasks</source>
        <translation>%1 wird oft von anderen Tasks unterbrochen</translation>
    </message>
    <message>
        <source>%1 of its context switches are involuntary</source>
        <translation>%1 seiner Kontextwechsel sind unfreiwillig</translation>
    </message>
    <message>
        <source>The process uses its whole time slice, or a task of higher priority takes its place. A longer slice (base_slice_ns) or SCHED_BATCH improves computations; a higher priority improves latency.</source>
        <translation>Der Prozess nutzt seine ganze Zeitscheibe, oder eine Task mit höherer Priorität verdrängt ihn. Eine längere Zeitscheibe (base_slice_ns) oder SCHED_BATCH beschleunigt Berechnungen; eine höhere Priorität verbessert die Latenz.</translation>
    </message>
    <message>
        <source>Background tasks compete with the interactive ones</source>
        <translation>Hintergrund-Tasks konkurrieren mit den interaktiven</translation>
    </message>
    <message>
        <source>SCHED_BATCH and a nice value of 10 leave the processor to the interactive tasks, without stopping the others.</source>
        <translation>SCHED_BATCH und ein nice-Wert von 10 überlassen den Prozessor den interaktiven Tasks, ohne die anderen anzuhalten.</translation>
    </message>
    <message>
        <source>The eBPF scheduler %1 is active</source>
        <translation>Der eBPF-Scheduler %1 ist aktiv</translation>
    </message>
    <message>
        <source>It replaces the default policy for ordinary tasks. Real-time and deadline tasks keep their classes.</source>
        <translation>Er ersetzt die Standard-Policy für gewöhnliche Tasks. Echtzeit- und Deadline-Tasks behalten ihre Klassen.</translation>
    </message>
    <message>
        <source>This kernel accepts an eBPF scheduler</source>
        <translation>Dieser Kernel akzeptiert einen eBPF-Scheduler</translation>
    </message>
    <message>
        <source>The scx project provides schedulers for this use: scx_lavd was designed for games, and scx_bpfland for interactive tasks under load. Compare them with the measurements of this program.</source>
        <translation>Das Projekt scx bietet Scheduler für diesen Zweck: scx_lavd wurde für Spiele entwickelt und scx_bpfland für interaktive Tasks unter Last. Sie mit den Messungen dieses Programms vergleichen.</translation>
    </message>
    <message>
        <source>The real-time bandwidth safeguard is disabled</source>
        <translation>Die Schutzbegrenzung der Echtzeit-Bandbreite ist deaktiviert</translation>
    </message>
    <message>
        <source>A real-time task that loops freezes its processor. This is acceptable only for a proven application on isolated processors.</source>
        <translation>Eine Echtzeit-Task in einer Endlosschleife friert ihren Prozessor ein. Das ist nur bei einer erprobten Anwendung auf isolierten Prozessoren vertretbar.</translation>
    </message>
    <message>
        <source>The frequency of the processors follows the load with a delay</source>
        <translation>Die Frequenz der Prozessoren folgt der Last mit Verzögerung</translation>
    </message>
    <message>
        <source>Median latency</source>
        <translation>Median-Latenz</translation>
    </message>
    <message>
        <source>Latency (99 %)</source>
        <translation>Latenz (99 %)</translation>
    </message>
    <message>
        <source>Latency under load (99 %)</source>
        <translation>Latenz unter Last (99 %)</translation>
    </message>
    <message>
        <source>Operations</source>
        <translation>Operationen</translation>
    </message>
    <message>
        <source>Bandwidth</source>
        <translation>Bandbreite</translation>
    </message>
    <message>
        <source>The original settings could not be restored after the trial %1. Undo the last change in the history.</source>
        <translation>Die ursprünglichen Einstellungen konnten nach dem Testlauf %1 nicht wiederhergestellt werden. Die letzte Änderung im Verlauf rückgängig machen.</translation>
    </message>
    <message>
        <source>Nothing can be compared: only %1 configuration could be measured.</source>
        <translation>Kein Vergleich möglich: Nur %1 Konfiguration konnte gemessen werden.</translation>
    </message>
    <message>
        <source>Keep the current configuration: %1 has the best result.</source>
        <translation>Aktuelle Konfiguration beibehalten: %1 hat das beste Ergebnis.</translation>
    </message>
    <message>
        <source>%1 is %2 % better than the current configuration.</source>
        <translation>%1 ist %2 % besser als die aktuelle Konfiguration.</translation>
    </message>
    <message>
        <source>Keep the current configuration: the difference with %1 is within the noise.</source>
        <translation>Aktuelle Konfiguration beibehalten: Der Unterschied zu %1 liegt im Rauschen.</translation>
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
        <translation>Zeitscheibe %1</translation>
    </message>
    <message>
        <source>The test needs 1 GiB of free space.</source>
        <translation>Der Test benötigt 1 GiB freien Speicherplatz.</translation>
    </message>
    <message>
        <source>Direct I/O is not possible in %1: %2</source>
        <translation>Direct I/O ist in %1 nicht möglich: %2</translation>
    </message>
    <message>
        <source>The test file could not be written.</source>
        <translation>Die Testdatei konnte nicht geschrieben werden.</translation>
    </message>
    <message>
        <source>The measurement was interrupted.</source>
        <translation>Die Messung wurde unterbrochen.</translation>
    </message>
    <message>
        <source>Real-time policies need a privilege. Run: sudo lke-cli bench-process</source>
        <translation>Echtzeit-Policies erfordern ein Privileg. Ausführen: sudo lke-cli bench-process</translation>
    </message>
    <message>
        <source>Processor</source>
        <translation>Prozessor</translation>
    </message>
    <message>
        <source>Processes</source>
        <translation>Prozesse</translation>
    </message>
    <message>
        <source>Storage</source>
        <translation>Speichergeräte</translation>
    </message>
    <message>
        <source>Limits</source>
        <translation>Limits</translation>
    </message>
    <message>
        <source>Security</source>
        <translation>Sicherheit</translation>
    </message>
    <message>
        <source>The turbo frequencies are disabled</source>
        <translation>Die Turbofrequenzen sind deaktiviert</translation>
    </message>
    <message>
        <source>One busy thread can lose a third of its speed. The setting is useful only for constant timings or less heat.</source>
        <translation>Ein ausgelasteter Thread kann ein Drittel seiner Geschwindigkeit verlieren. Die Einstellung ist nur für konstante Laufzeiten oder weniger Wärme sinnvoll.</translation>
    </message>
    <message>
        <source>NUMA balancing runs on a machine with one memory node</source>
        <translation>NUMA-Balancing läuft auf einem Rechner mit nur einem Speicherknoten</translation>
    </message>
    <message>
        <source>It causes page faults to find a better node, and there is none.</source>
        <translation>Es verursacht Page Faults, um einen besseren Knoten zu finden, aber es gibt keinen.</translation>
    </message>
    <message>
        <source>Automatic task groups are disabled</source>
        <translation>Automatische Taskgruppen sind deaktiviert</translation>
    </message>
    <message>
        <source>With them, a build with many jobs in a terminal counts as one task against the game.</source>
        <translation>Mit ihnen zählt ein Build mit vielen Jobs in einem Terminal gegenüber dem Spiel als eine einzige Task.</translation>
    </message>
    <message>
        <source>The settings do not suit a compressed swap</source>
        <translation>Die Einstellungen passen nicht zu einem komprimierten Swap</translation>
    </message>
    <message>
        <source>Swapping to compressed memory is much faster than reading a file again, and reading several pages in advance has no benefit.</source>
        <translation>Swappen in komprimierten Speicher ist viel schneller als eine Datei erneut zu lesen, und das Vorauslesen mehrerer Seiten bringt keinen Vorteil.</translation>
    </message>
    <message>
        <source>The system has no swap</source>
        <translation>Das System hat keinen Swap</translation>
    </message>
    <message>
        <source>Without swap, unused anonymous pages stay in memory, and the system freezes for a longer time before the OOM killer acts.</source>
        <translation>Ohne Swap bleiben ungenutzte anonyme Seiten im Speicher, und das System friert länger ein, bevor der OOM-Killer eingreift.</translation>
    </message>
    <message>
        <source>Install zram-generator or zram-tools, or create a swap file.</source>
        <translation>zram-generator oder zram-tools installieren oder eine Swap-Datei anlegen.</translation>
    </message>
    <message>
        <source>Programs are read back from the swap</source>
        <translation>Programme werden aus dem Swap zurückgelesen</translation>
    </message>
    <message>
        <source>%1/s read from the swap, vm.swappiness = %2</source>
        <translation>%1/s aus dem Swap gelesen, vm.swappiness = %2</translation>
    </message>
    <message>
        <source>Each access to a swapped page stops the program during a disk read. A lower value frees the file cache first.</source>
        <translation>Jeder Zugriff auf eine ausgelagerte Seite hält das Programm für die Dauer eines Lesezugriffs auf den Datenträger an. Ein niedrigerer Wert gibt zuerst den Dateicache frei.</translation>
    </message>
    <message>
        <source>Programs have to free memory themselves</source>
        <translation>Programme müssen selbst Speicher freigeben</translation>
    </message>
    <message>
        <source>%1 direct reclaims per hour since the boot</source>
        <translation>%1 Direct Reclaims pro Stunde seit dem Booten</translation>
    </message>
    <message>
        <source>kswapd starts too late. A higher watermark starts it earlier, and keeps about 1 % of the memory free.</source>
        <translation>kswapd startet zu spät. Ein höheres Watermark lässt ihn früher starten und hält etwa 1 % des Speichers frei.</translation>
    </message>
    <message>
        <source>Up to %1 can wait to be written to the disk</source>
        <translation>Bis zu %1 können auf das Schreiben auf den Datenträger warten</translation>
    </message>
    <message>
        <source>When this amount is reached, every program that writes stops until the disk catches up. Smaller and more frequent writes avoid long pauses, and lose less data after a power failure.</source>
        <translation>Wird diese Menge erreicht, hält jedes schreibende Programm an, bis der Datenträger aufgeholt hat. Kleinere und häufigere Schreibvorgänge vermeiden lange Pausen und verlieren bei einem Stromausfall weniger Daten.</translation>
    </message>
    <message>
        <source>Reserved huge pages are not used</source>
        <translation>Reservierte Huge Pages werden nicht genutzt</translation>
    </message>
    <message>
        <source>No other program can use this memory. Keep it if a database or a virtual machine will start later.</source>
        <translation>Kein anderes Programm kann diesen Speicher nutzen. Beibehalten, falls später eine Datenbank oder virtuelle Maschine startet.</translation>
    </message>
    <message>
        <source>The I/O scheduler of %1 can be improved</source>
        <translation>Der I/O-Scheduler von %1 lässt sich verbessern</translation>
    </message>
    <message>
        <source>%1 instead of %2</source>
        <translation>%1 statt %2</translation>
    </message>
    <message>
        <source>An NVMe disk has its own parallel queues: sorting the requests only costs processor time.</source>
        <translation>Ein NVMe-Laufwerk hat eigene parallele Queues: Das Sortieren der Anfragen kostet nur Prozessorzeit.</translation>
    </message>
    <message>
        <source>This choice suits most disks of this type. Confirm it with the comparison of the I/O schedulers.</source>
        <translation>Diese Wahl passt zu den meisten Datenträgern dieses Typs. Mit dem Vergleich der I/O-Scheduler bestätigen.</translation>
    </message>
    <message>
        <source>The read-ahead of the hard disk %1 is short</source>
        <translation>Das Read-Ahead der Festplatte %1 ist kurz</translation>
    </message>
    <message>
        <source>A longer read-ahead reduces the head movements when large files are read.</source>
        <translation>Ein längeres Read-Ahead verringert die Kopfbewegungen beim Lesen großer Dateien.</translation>
    </message>
    <message>
        <source>Every read of a file in %1 causes a write</source>
        <translation>Jedes Lesen einer Datei in %1 verursacht einen Schreibzugriff</translation>
    </message>
    <message>
        <source>The access time is updated at each read.</source>
        <translation>Die Zugriffszeit wird bei jedem Lesen aktualisiert.</translation>
    </message>
    <message>
        <source>Add the option noatime to this file system in /etc/fstab.</source>
        <translation>Die Option noatime für dieses Dateisystem in /etc/fstab hinzufügen.</translation>
    </message>
    <message>
        <source>The TCP buffers are too small for this link</source>
        <translation>Die TCP-Puffer sind für diese Verbindung zu klein</translation>
    </message>
    <message>
        <source>%1 Mbit/s needs %2 for a peer at 100 ms</source>
        <translation>%1 Mbit/s benötigt %2 für eine Gegenstelle mit 100 ms</translation>
    </message>
    <message>
        <source>One connection cannot use the whole link over a long distance. The kernel only allocates what a connection needs.</source>
        <translation>Eine einzelne Verbindung kann die Leitung über große Entfernungen nicht ganz nutzen. Der Kernel belegt nur so viel, wie eine Verbindung benötigt.</translation>
    </message>
    <message>
        <source>BBR can replace the congestion control</source>
        <translation>BBR kann die Staukontrolle ersetzen</translation>
    </message>
    <message>
        <source>%1 of the segments are sent again</source>
        <translation>%1 der Segmente werden erneut gesendet</translation>
    </message>
    <message>
        <source>BBR measures the bandwidth instead of waiting for losses. It helps on long or lossy links, and takes more than its share from other algorithms.</source>
        <translation>BBR misst die Bandbreite, statt auf Verluste zu warten. Es hilft auf langen oder verlustreichen Verbindungen und nimmt anderen Algorithmen mehr als seinen Anteil weg.</translation>
    </message>
    <message>
        <source>Load the module first: modprobe tcp_bbr, and add it to /etc/modules-load.d to keep it.</source>
        <translation>Zuerst das Modul laden: modprobe tcp_bbr, und es zum Beibehalten in /etc/modules-load.d eintragen.</translation>
    </message>
    <message>
        <source>The kernel dropped received packets</source>
        <translation>Der Kernel hat empfangene Pakete verworfen</translation>
    </message>
    <message>
        <source>%1 packets since the boot</source>
        <translation>%1 Pakete seit dem Booten</translation>
    </message>
    <message>
        <source>The queue between the network card and the protocols was full.</source>
        <translation>Die Queue zwischen Netzwerkkarte und Protokollen war voll.</translation>
    </message>
    <message>
        <source>The reception of packets runs out of time</source>
        <translation>Beim Paketempfang geht die Zeit aus</translation>
    </message>
    <message>
        <source>%1 interruptions since the boot</source>
        <translation>%1 Unterbrechungen seit dem Booten</translation>
    </message>
    <message>
        <source>The softirq stopped while packets were still waiting. A larger budget increases the throughput and the latency of the other tasks.</source>
        <translation>Der softirq endete, während noch Pakete warteten. Ein größeres Budget erhöht den Durchsatz und die Latenz der anderen Tasks.</translation>
    </message>
    <message>
        <source>A server refused connections</source>
        <translation>Ein Server hat Verbindungen abgewiesen</translation>
    </message>
    <message>
        <source>%1 since the boot</source>
        <translation>%1 seit dem Booten</translation>
    </message>
    <message>
        <source>The queue of accepted connections was full. The program must also ask for a longer queue in listen(2), and restart.</source>
        <translation>Die Queue angenommener Verbindungen war voll. Das Programm muss außerdem in listen(2) eine längere Queue anfordern und neu starten.</translation>
    </message>
    <message>
        <source>The connection tracking table is almost full</source>
        <translation>Die Connection-Tracking-Tabelle ist beinahe voll</translation>
    </message>
    <message>
        <source>New connections are dropped when it is full. Each entry uses about 320 bytes.</source>
        <translation>Ist sie voll, werden neue Verbindungen verworfen. Jeder Eintrag belegt etwa 320 Byte.</translation>
    </message>
    <message>
        <source>The system is close to its limit of open files</source>
        <translation>Das System ist nahe an seinem Limit offener Dateien</translation>
    </message>
    <message>
        <source>Every program fails to open files when the limit is reached.</source>
        <translation>Wird das Limit erreicht, kann kein Programm mehr Dateien öffnen.</translation>
    </message>
    <message>
        <source>The system is close to its limit of tasks</source>
        <translation>Das System ist nahe an seinem Limit von Tasks</translation>
    </message>
    <message>
        <source>No program can start when the limit is reached. Look for a program that creates threads without end.</source>
        <translation>Wird das Limit erreicht, kann kein Programm mehr starten. Ein Programm suchen, das endlos Threads erzeugt.</translation>
    </message>
    <message>
        <source>Few files can be watched</source>
        <translation>Nur wenige Dateien können überwacht werden</translation>
    </message>
    <message>
        <source>Development environments and synchronization tools stop detecting changes. An unused watch costs nothing.</source>
        <translation>Entwicklungsumgebungen und Synchronisationswerkzeuge erkennen keine Änderungen mehr. Ein ungenutzter Watch kostet nichts.</translation>
    </message>
    <message>
        <source>The setting ends with the process. If it is a systemd service, keep it with: %1</source>
        <translation>Die Einstellung endet mit dem Prozess. Ist es ein systemd-Dienst, lässt sie sich so beibehalten: %1</translation>
    </message>
    <message>
        <source>Related parameters: %1</source>
        <translation>Verwandte Parameter: %1</translation>
    </message>
    <message>
        <source>The system bus is not available.</source>
        <translation>Der Systembus ist nicht verfügbar.</translation>
    </message>
    <message>
        <source>The privileged helper is not available. Install the program, or run it as root.</source>
        <translation>Der privilegierte Helper ist nicht verfügbar. Das Programm installieren oder als root ausführen.</translation>
    </message>
    <message>
        <source>System</source>
        <translation>System</translation>
    </message>
    <message>
        <source>Firmware</source>
        <translation>Firmware</translation>
    </message>
    <message>
        <source>Graphics</source>
        <translation>Grafik</translation>
    </message>
    <message>
        <source>Display</source>
        <translation>Anzeige</translation>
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
        <translation>Eingabe</translation>
    </message>
    <message>
        <source>Camera</source>
        <translation>Kamera</translation>
    </message>
    <message>
        <source>Bridges and controllers</source>
        <translation>Bridges und Controller</translation>
    </message>
    <message>
        <source>Buses</source>
        <translation>Busse</translation>
    </message>
    <message>
        <source>Power</source>
        <translation>Energie</translation>
    </message>
    <message>
        <source>Sensors</source>
        <translation>Sensoren</translation>
    </message>
    <message>
        <source>Other</source>
        <translation>Sonstige</translation>
    </message>
    <message>
        <source>Date</source>
        <translation>Datum</translation>
    </message>
    <message>
        <source>Motherboard %1 %2</source>
        <translation>Mainboard %1 %2</translation>
    </message>
    <message>
        <source>Version</source>
        <translation>Version</translation>
    </message>
    <message>
        <source>Serial number</source>
        <translation>Seriennummer</translation>
    </message>
    <message>
        <source>Socket %1</source>
        <translation>Sockel %1</translation>
    </message>
    <message>
        <source>Model</source>
        <translation>Modell</translation>
    </message>
    <message>
        <source>Maximum frequency</source>
        <translation>Maximale Frequenz</translation>
    </message>
    <message>
        <source>Current frequency</source>
        <translation>Aktuelle Frequenz</translation>
    </message>
    <message>
        <source>External clock</source>
        <translation>Externer Takt</translation>
    </message>
    <message>
        <source>Memory array</source>
        <translation>Speicher-Array</translation>
    </message>
    <message>
        <source>Maximum capacity</source>
        <translation>Maximale Kapazität</translation>
    </message>
    <message>
        <source>Slots</source>
        <translation>Steckplätze</translation>
    </message>
    <message>
        <source>yes</source>
        <translation>ja</translation>
    </message>
    <message>
        <source>no</source>
        <translation>nein</translation>
    </message>
    <message>
        <source>Empty slot %1</source>
        <translation>Freier Steckplatz %1</translation>
    </message>
    <message>
        <source>Manufacturer</source>
        <translation>Hersteller</translation>
    </message>
    <message>
        <source>Part number</source>
        <translation>Teilenummer</translation>
    </message>
    <message>
        <source>Form factor</source>
        <translation>Formfaktor</translation>
    </message>
    <message>
        <source>Maximum speed</source>
        <translation>Maximale Geschwindigkeit</translation>
    </message>
    <message>
        <source>Configured speed</source>
        <translation>Konfigurierte Geschwindigkeit</translation>
    </message>
    <message>
        <source>Voltage</source>
        <translation>Spannung</translation>
    </message>
    <message>
        <source>Bank</source>
        <translation>Bank</translation>
    </message>
    <message>
        <source>Ranks</source>
        <translation>Ranks</translation>
    </message>
    <message>
        <source>Slot %1</source>
        <translation>Steckplatz %1</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>Typ</translation>
    </message>
    <message>
        <source>State</source>
        <translation>Zustand</translation>
    </message>
    <message>
        <source>in use</source>
        <translation>in Verwendung</translation>
    </message>
    <message>
        <source>Architecture</source>
        <translation>Architektur</translation>
    </message>
    <message>
        <source>Chassis</source>
        <translation>Gehäuse</translation>
    </message>
    <message>
        <source>Family</source>
        <translation>Familie</translation>
    </message>
    <message>
        <source>Reference</source>
        <translation>Referenz</translation>
    </message>
    <message>
        <source>Motherboard</source>
        <translation>Mainboard</translation>
    </message>
    <message>
        <source>Release</source>
        <translation>Release</translation>
    </message>
    <message>
        <source>Controller firmware</source>
        <translation>Controller-Firmware</translation>
    </message>
    <message>
        <source>Boot mode</source>
        <translation>Boot-Modus</translation>
    </message>
    <message>
        <source>ACPI tables</source>
        <translation>ACPI-Tabellen</translation>
    </message>
    <message>
        <source>Vendor</source>
        <translation>Anbieter</translation>
    </message>
    <message>
        <source>Family, model, stepping</source>
        <translation>Familie, Modell, Stepping</translation>
    </message>
    <message>
        <source>Microcode</source>
        <translation>Microcode</translation>
    </message>
    <message>
        <source>Address sizes</source>
        <translation>Adressbreiten</translation>
    </message>
    <message>
        <source>Notable features</source>
        <translation>Wichtige Merkmale</translation>
    </message>
    <message>
        <source>Hardware bugs</source>
        <translation>Hardware-Bugs</translation>
    </message>
    <message>
        <source>All flags</source>
        <translation>Alle Flags</translation>
    </message>
    <message>
        <source>Cores, threads</source>
        <translation>Kerne, Threads</translation>
    </message>
    <message>
        <source>%1 cores, %2 threads (%3)</source>
        <translation>%1 Kerne, %2 Threads (%3)</translation>
    </message>
    <message>
        <source>Performance cores</source>
        <translation>Performance-Kerne</translation>
    </message>
    <message>
        <source>Efficient cores</source>
        <translation>Effizienzkerne</translation>
    </message>
    <message>
        <source>Processors</source>
        <translation>Prozessoren</translation>
    </message>
    <message>
        <source>Cache L%1 %2, %3</source>
        <translation>Cache L%1 %2, %3</translation>
    </message>
    <message>
        <source>Associativity</source>
        <translation>Assoziativität</translation>
    </message>
    <message>
        <source>Sets</source>
        <translation>Sets</translation>
    </message>
    <message>
        <source>Line</source>
        <translation>Line</translation>
    </message>
    <message>
        <source>NUMA node %1</source>
        <translation>NUMA-Knoten %1</translation>
    </message>
    <message>
        <source>Capacity</source>
        <translation>Kapazität</translation>
    </message>
    <message>
        <source>Distances</source>
        <translation>Distanzen</translation>
    </message>
    <message>
        <source>Memory controller %1</source>
        <translation>Speichercontroller %1</translation>
    </message>
    <message>
        <source>Corrected errors</source>
        <translation>Korrigierte Fehler</translation>
    </message>
    <message>
        <source>Uncorrected errors</source>
        <translation>Unkorrigierte Fehler</translation>
    </message>
    <message>
        <source>Class</source>
        <translation>Klasse</translation>
    </message>
    <message>
        <source>Identifier</source>
        <translation>Kennung</translation>
    </message>
    <message>
        <source>Subsystem</source>
        <translation>Subsystem</translation>
    </message>
    <message>
        <source>PCI Express link</source>
        <translation>PCI-Express-Link</translation>
    </message>
    <message>
        <source>%1 x%2 (maximum: %3 x%4)</source>
        <translation>%1 x%2 (Maximum: %3 x%4)</translation>
    </message>
    <message>
        <source>%1 vectors</source>
        <translation>%1 Vektoren</translation>
    </message>
    <message>
        <source>IOMMU group</source>
        <translation>IOMMU-Gruppe</translation>
    </message>
    <message>
        <source>NUMA node</source>
        <translation>NUMA-Knoten</translation>
    </message>
    <message>
        <source>Power state</source>
        <translation>Energiezustand</translation>
    </message>
    <message>
        <source>Memory regions</source>
        <translation>Speicherbereiche</translation>
    </message>
    <message>
        <source>Corrected PCIe errors</source>
        <translation>Korrigierte PCIe-Fehler</translation>
    </message>
    <message>
        <source>Declared name</source>
        <translation>Deklarierter Name</translation>
    </message>
    <message>
        <source>USB version</source>
        <translation>USB-Version</translation>
    </message>
    <message>
        <source>Speed</source>
        <translation>Geschwindigkeit</translation>
    </message>
    <message>
        <source>Maximum power</source>
        <translation>Maximale Leistung</translation>
    </message>
    <message>
        <source>Power management</source>
        <translation>Energieverwaltung</translation>
    </message>
    <message>
        <source>Interface %1</source>
        <translation>Schnittstelle %1</translation>
    </message>
    <message>
        <source>class %1, driver %2</source>
        <translation>Klasse %1, Treiber %2</translation>
    </message>
    <message>
        <source>Technology</source>
        <translation>Technologie</translation>
    </message>
    <message>
        <source>rotating disk</source>
        <translation>rotierende Festplatte</translation>
    </message>
    <message>
        <source>solid state</source>
        <translation>Solid State</translation>
    </message>
    <message>
        <source>Removable</source>
        <translation>Wechselbar</translation>
    </message>
    <message>
        <source>Sectors</source>
        <translation>Sektoren</translation>
    </message>
    <message>
        <source>%1 B logical, %2 B physical</source>
        <translation>%1 B logisch, %2 B physisch</translation>
    </message>
    <message>
        <source>I/O scheduler</source>
        <translation>I/O-Scheduler</translation>
    </message>
    <message>
        <source>Hardware queues</source>
        <translation>Hardware-Queues</translation>
    </message>
    <message>
        <source>Queue depth</source>
        <translation>Queue-Tiefe</translation>
    </message>
    <message>
        <source>Write cache</source>
        <translation>Schreibcache</translation>
    </message>
    <message>
        <source>Partitions</source>
        <translation>Partitionen</translation>
    </message>
    <message>
        <source>Built on</source>
        <translation>Aufgebaut auf</translation>
    </message>
    <message>
        <source>virtual</source>
        <translation>virtuell</translation>
    </message>
    <message>
        <source>wireless</source>
        <translation>drahtlos</translation>
    </message>
    <message>
        <source>wired</source>
        <translation>kabelgebunden</translation>
    </message>
    <message>
        <source>Address</source>
        <translation>Adresse</translation>
    </message>
    <message>
        <source>Queues</source>
        <translation>Queues</translation>
    </message>
    <message>
        <source>Transmit queue length</source>
        <translation>Länge der Sende-Queue</translation>
    </message>
    <message>
        <source>Preferred mode</source>
        <translation>Bevorzugter Modus</translation>
    </message>
    <message>
        <source>Year</source>
        <translation>Jahr</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Größe</translation>
    </message>
    <message>
        <source>Sound card %1</source>
        <translation>Soundkarte %1</translation>
    </message>
    <message>
        <source>Physical location</source>
        <translation>Physischer Ort</translation>
    </message>
    <message>
        <source>Event nodes</source>
        <translation>Event-Knoten</translation>
    </message>
    <message>
        <source>Connected</source>
        <translation>Verbunden</translation>
    </message>
    <message>
        <source>Charge</source>
        <translation>Ladestand</translation>
    </message>
    <message>
        <source>Cycles</source>
        <translation>Zyklen</translation>
    </message>
    <message>
        <source>Battery health</source>
        <translation>Akkuzustand</translation>
    </message>
    <message>
        <source>Chemistry</source>
        <translation>Zellchemie</translation>
    </message>
    <message>
        <source>Power limits %1</source>
        <translation>Leistungsgrenzen %1</translation>
    </message>
    <message>
        <source>Thermal zone %1</source>
        <translation>Thermalzone %1</translation>
    </message>
    <message>
        <source>Temperature</source>
        <translation>Temperatur</translation>
    </message>
    <message>
        <source>Policy</source>
        <translation>Policy</translation>
    </message>
    <message>
        <source>Description</source>
        <translation>Beschreibung</translation>
    </message>
    <message>
        <source>Random number generator</source>
        <translation>Zufallszahlengenerator</translation>
    </message>
    <message>
        <source>Current source</source>
        <translation>Aktuelle Quelle</translation>
    </message>
    <message>
        <source>Available sources</source>
        <translation>Verfügbare Quellen</translation>
    </message>
    <message>
        <source>Groups</source>
        <translation>Gruppen</translation>
    </message>
    <message>
        <source>Bus</source>
        <translation>Bus</translation>
    </message>
    <message>
        <source>Hardware inventory</source>
        <translation>Hardwareinventar</translation>
    </message>
    <message>
        <source>Driver</source>
        <translation>Treiber</translation>
    </message>
    <message>
        <source>Kernel panic</source>
        <translation>Kernel-Panic</translation>
    </message>
    <message>
        <source>Kernel oops</source>
        <translation>Kernel-Oops</translation>
    </message>
    <message>
        <source>Kernel warning</source>
        <translation>Kernel-Warnung</translation>
    </message>
    <message>
        <source>Soft lockup</source>
        <translation>Soft Lockup</translation>
    </message>
    <message>
        <source>Hard lockup</source>
        <translation>Hard Lockup</translation>
    </message>
    <message>
        <source>Hung task</source>
        <translation>Hängende Task</translation>
    </message>
    <message>
        <source>RCU stall</source>
        <translation>RCU-Stall</translation>
    </message>
    <message>
        <source>Out of memory</source>
        <translation>Kein Speicher mehr</translation>
    </message>
    <message>
        <source>I/O error</source>
        <translation>I/O-Fehler</translation>
    </message>
    <message>
        <source>File system error</source>
        <translation>Dateisystemfehler</translation>
    </message>
    <message>
        <source>Hardware error</source>
        <translation>Hardwarefehler</translation>
    </message>
    <message>
        <source>Program crash</source>
        <translation>Programmabsturz</translation>
    </message>
    <message>
        <source>Thermal throttling</source>
        <translation>Thermisches Throttling</translation>
    </message>
    <message>
        <source>Firmware problem</source>
        <translation>Firmwareproblem</translation>
    </message>
    <message>
        <source>Network link down</source>
        <translation>Netzwerkverbindung getrennt</translation>
    </message>
    <message>
        <source>USB error</source>
        <translation>USB-Fehler</translation>
    </message>
    <message>
        <source>Access denied by the LSM</source>
        <translation>Zugriff vom LSM verweigert</translation>
    </message>
    <message>
        <source>Invalid regular expression: %1</source>
        <translation>Ungültiger regulärer Ausdruck: %1</translation>
    </message>
    <message>
        <source>Unknown level: %1</source>
        <translation>Unbekannter Level: %1</translation>
    </message>
    <message>
        <source>Unknown problem: %1</source>
        <translation>Unbekanntes Problem: %1</translation>
    </message>
    <message>
        <source>A number of seconds is expected: %1</source>
        <translation>Eine Anzahl von Sekunden wird erwartet: %1</translation>
    </message>
    <message>
        <source>journald is not used by this system</source>
        <translation>journald wird auf diesem System nicht verwendet</translation>
    </message>
    <message>
        <source>Kernel messages of this boot (journald)</source>
        <translation>Kernelmeldungen dieses Bootvorgangs (journald)</translation>
    </message>
    <message>
        <source>Kernel messages of the previous boot (journald)</source>
        <translation>Kernelmeldungen des vorherigen Bootvorgangs (journald)</translation>
    </message>
    <message>
        <source>Services started during this boot (journald)</source>
        <translation>Während dieses Bootvorgangs gestartete Dienste (journald)</translation>
    </message>
    <message>
        <source>Boot duration by service (systemd-analyze)</source>
        <translation>Bootdauer je Dienst (systemd-analyze)</translation>
    </message>
    <message>
        <source>systemd is not used by this system</source>
        <translation>systemd wird auf diesem System nicht verwendet</translation>
    </message>
    <message>
        <source>Kernel messages saved at boot (Debian, Ubuntu, Mint, Gentoo)</source>
        <translation>Beim Booten gespeicherte Kernelmeldungen (Debian, Ubuntu, Mint, Gentoo)</translation>
    </message>
    <message>
        <source>Console messages of the boot (Fedora, Red Hat, Ubuntu)</source>
        <translation>Konsolenmeldungen des Bootvorgangs (Fedora, Red Hat, Ubuntu)</translation>
    </message>
    <message>
        <source>Services started by OpenRC (Gentoo)</source>
        <translation>Von OpenRC gestartete Dienste (Gentoo)</translation>
    </message>
    <message>
        <source>only root can read this file</source>
        <translation>nur root kann diese Datei lesen</translation>
    </message>
    <message>
        <source>the file is empty</source>
        <translation>die Datei ist leer</translation>
    </message>
    <message>
        <source>the file does not exist</source>
        <translation>die Datei existiert nicht</translation>
    </message>
    <message>
        <source>The journal could not be read.</source>
        <translation>Das Journal konnte nicht gelesen werden.</translation>
    </message>
    <message>
        <source>(root only)</source>
        <translation>(nur root)</translation>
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
        <translation>Anonym</translation>
    </message>
    <message>
        <source>Program</source>
        <translation>Programm</translation>
    </message>
    <message>
        <source>Library</source>
        <translation>Bibliothek</translation>
    </message>
    <message>
        <source>File</source>
        <translation>Datei</translation>
    </message>
    <message>
        <source>Shared memory</source>
        <translation>Shared Memory</translation>
    </message>
    <message>
        <source>Device</source>
        <translation>Gerät</translation>
    </message>
    <message>
        <source>Kernel</source>
        <translation>Kernel</translation>
    </message>
    <message>
        <source>This file blocks, or reading it consumes its content.</source>
        <translation>Diese Datei blockiert, oder das Lesen verbraucht ihren Inhalt.</translation>
    </message>
    <message>
        <source>This file gives access to raw memory.</source>
        <translation>Diese Datei gewährt Zugriff auf den rohen Speicher.</translation>
    </message>
    <message>
        <source>voluntary or none</source>
        <translation>voluntary oder none</translation>
    </message>
    <message>
        <source>Mandatory access control with labels and a type enforcement policy</source>
        <translation>Mandatory Access Control mit Labels und Type-Enforcement-Policy</translation>
    </message>
    <message>
        <source>Mode</source>
        <translation>Modus</translation>
    </message>
    <message>
        <source>Policy version</source>
        <translation>Policy-Version</translation>
    </message>
    <message>
        <source>Mandatory access control with one profile per program</source>
        <translation>Mandatory Access Control mit einem Profil pro Programm</translation>
    </message>
    <message>
        <source>Profiles in enforce mode</source>
        <translation>Profile im Enforce-Modus</translation>
    </message>
    <message>
        <source>Profiles in complain mode</source>
        <translation>Profile im Complain-Modus</translation>
    </message>
    <message>
        <source>Profiles</source>
        <translation>Profile</translation>
    </message>
    <message>
        <source>Simplified mandatory access control with labels, used by embedded systems</source>
        <translation>Vereinfachte Mandatory Access Control mit Labels, für eingebettete Systeme</translation>
    </message>
    <message>
        <source>Rules</source>
        <translation>Regeln</translation>
    </message>
    <message>
        <source>Ambient label</source>
        <translation>Ambient-Label</translation>
    </message>
    <message>
        <source>Mandatory access control based on the path of the programs</source>
        <translation>Mandatory Access Control anhand der Pfade der Programme</translation>
    </message>
    <message>
        <source>Out-of-tree hardening patch: RBAC, memory protections, restrictions of chroot</source>
        <translation>Härtungspatch außerhalb des Kernelbaums: RBAC, Speicherschutz, Einschränkungen von chroot</translation>
    </message>
    <message>
        <source>Configuration locked</source>
        <translation>Konfiguration gesperrt</translation>
    </message>
    <message>
        <source>Restricts ptrace between the processes of a user</source>
        <translation>Beschränkt ptrace zwischen den Prozessen eines Benutzers</translation>
    </message>
    <message>
        <source>Sandbox that a program without privilege applies to itself</source>
        <translation>Sandbox, die ein Programm ohne Privilegien auf sich selbst anwendet</translation>
    </message>
    <message>
        <source>Prevents root from modifying the running kernel</source>
        <translation>Verhindert, dass root den laufenden Kernel verändert</translation>
    </message>
    <message>
        <source>Level</source>
        <translation>Stufe</translation>
    </message>
    <message>
        <source>Security policies written as eBPF programs</source>
        <translation>Als eBPF-Programme geschriebene Sicherheitsrichtlinien</translation>
    </message>
    <message>
        <source>Restricts the identity changes allowed by CAP_SETUID</source>
        <translation>Beschränkt die durch CAP_SETUID erlaubten Identitätswechsel</translation>
    </message>
    <message>
        <source>Kernel files are only loaded from one trusted file system</source>
        <translation>Kerneldateien werden nur von einem vertrauenswürdigen Dateisystem geladen</translation>
    </message>
    <message>
        <source>Integrity policy: only verified files can be executed</source>
        <translation>Integritätsrichtlinie: Nur verifizierte Dateien können ausgeführt werden</translation>
    </message>
    <message>
        <source>Measures and verifies the integrity of files</source>
        <translation>Misst und verifiziert die Integrität von Dateien</translation>
    </message>
    <message>
        <source>Capabilities</source>
        <translation>Capabilities</translation>
    </message>
    <message>
        <source>Splits the power of root in independent privileges</source>
        <translation>Teilt die Macht von root in unabhängige Privilegien auf</translation>
    </message>
    <message>
        <source>The firmware only starts signed boot loaders and kernels.</source>
        <translation>Die Firmware startet nur signierte Bootloader und Kernel.</translation>
    </message>
    <message>
        <source>Signed modules only</source>
        <translation>Nur signierte Module</translation>
    </message>
    <message>
        <source>An unsigned module cannot be loaded.</source>
        <translation>Ein nicht signiertes Modul kann nicht geladen werden.</translation>
    </message>
    <message>
        <source>Address space layout randomization of the processes.</source>
        <translation>Zufällige Anordnung des Adressraums der Prozesse.</translation>
    </message>
    <message>
        <source>Hides the addresses of the kernel.</source>
        <translation>Verbirgt die Adressen des Kernels.</translation>
    </message>
    <message>
        <source>Reserves the kernel log to administrators.</source>
        <translation>Behält das Kernel-Log Administratoren vor.</translation>
    </message>
    <message>
        <source>Restricts performance counters for regular users.</source>
        <translation>Beschränkt Performance-Counter für normale Benutzer.</translation>
    </message>
    <message>
        <source>Regular users cannot load eBPF programs.</source>
        <translation>Normale Benutzer können keine eBPF-Programme laden.</translation>
    </message>
    <message>
        <source>Protects the eBPF compiler against JIT spraying.</source>
        <translation>Schützt den eBPF-Compiler gegen JIT-Spraying.</translation>
    </message>
    <message>
        <source>A process cannot read the memory of its siblings.</source>
        <translation>Ein Prozess kann den Speicher seiner Geschwisterprozesse nicht lesen.</translation>
    </message>
    <message>
        <source>The running kernel cannot be replaced.</source>
        <translation>Der laufende Kernel kann nicht ersetzt werden.</translation>
    </message>
    <message>
        <source>Blocks symbolic link attacks in shared directories.</source>
        <translation>Blockiert Angriffe über symbolische Links in gemeinsamen Verzeichnissen.</translation>
    </message>
    <message>
        <source>Blocks hard link attacks.</source>
        <translation>Blockiert Angriffe über Hardlinks.</translation>
    </message>
    <message>
        <source>Blocks attacks on FIFOs in shared directories.</source>
        <translation>Blockiert Angriffe auf FIFOs in gemeinsamen Verzeichnissen.</translation>
    </message>
    <message>
        <source>Blocks attacks on files in shared directories.</source>
        <translation>Blockiert Angriffe auf Dateien in gemeinsamen Verzeichnissen.</translation>
    </message>
    <message>
        <source>Memory of privileged programs is not dumped.</source>
        <translation>Der Speicher privilegierter Programme wird nicht gedumpt.</translation>
    </message>
    <message>
        <source>Resists SYN flood attacks.</source>
        <translation>Widersteht SYN-Flood-Angriffen.</translation>
    </message>
    <message>
        <source>Drops packets with a forged source address.</source>
        <translation>Verwirft Pakete mit gefälschter Quelladresse.</translation>
    </message>
    <message>
        <source>not supported</source>
        <translation>nicht unterstützt</translation>
    </message>
    <message numerus="yes">
        <source>%n device(s)</source>
        <translation>
            <numerusform>%n Gerät</numerusform>
            <numerusform>%n Geräte</numerusform>
        </translation>
    </message>
    <message>
        <source>%1 threads</source>
        <translation>%1 Threads</translation>
    </message>
    <message>
        <source>%1 mounts</source>
        <translation>%1 Mounts</translation>
    </message>
    <message>
        <source>Threads</source>
        <translation>Threads</translation>
    </message>
    <message>
        <source>Running</source>
        <translation>Laufend</translation>
    </message>
    <message>
        <source>Blocked on I/O</source>
        <translation>Durch I/O blockiert</translation>
    </message>
    <message>
        <source>Created since the boot</source>
        <translation>Seit dem Booten erzeugt</translation>
    </message>
    <message>
        <source>CPU pressure</source>
        <translation>CPU-Druck</translation>
    </message>
    <message>
        <source>Context switches</source>
        <translation>Kontextwechsel</translation>
    </message>
    <message>
        <source>Longest run queue delay</source>
        <translation>Längste Run-Queue-Verzögerung</translation>
    </message>
    <message>
        <source>Load average</source>
        <translation>Load-Durchschnitt</translation>
    </message>
    <message>
        <source>Tickless CPUs</source>
        <translation>Tickless-CPUs</translation>
    </message>
    <message>
        <source>Page faults</source>
        <translation>Page Faults</translation>
    </message>
    <message>
        <source>Major faults</source>
        <translation>Major Faults</translation>
    </message>
    <message>
        <source>%1 open files</source>
        <translation>%1 offene Dateien</translation>
    </message>
    <message>
        <source>Open files</source>
        <translation>Offene Dateien</translation>
    </message>
    <message>
        <source>Cached directory entries</source>
        <translation>Gecachte Verzeichniseinträge</translation>
    </message>
    <message>
        <source>%1 segments</source>
        <translation>%1 Segmente</translation>
    </message>
    <message>
        <source>Shared memory segments</source>
        <translation>Shared-Memory-Segmente</translation>
    </message>
    <message>
        <source>Semaphore arrays</source>
        <translation>Semaphor-Arrays</translation>
    </message>
    <message>
        <source>Message queues</source>
        <translation>Message Queues</translation>
    </message>
    <message numerus="yes">
        <source>%n module(s)</source>
        <translation>
            <numerusform>%n Modul</numerusform>
            <numerusform>%n Module</numerusform>
        </translation>
    </message>
    <message>
        <source>Tainted</source>
        <translation>Tainted</translation>
    </message>
    <message>
        <source>%1 algorithms</source>
        <translation>%1 Algorithmen</translation>
    </message>
    <message>
        <source>Registered algorithms</source>
        <translation>Registrierte Algorithmen</translation>
    </message>
    <message>
        <source>Accelerated</source>
        <translation>Beschleunigt</translation>
    </message>
    <message>
        <source>%1 used</source>
        <translation>%1 belegt</translation>
    </message>
    <message>
        <source>Memory pressure</source>
        <translation>Speicherdruck</translation>
    </message>
    <message>
        <source>Swap in</source>
        <translation>Swap-in</translation>
    </message>
    <message>
        <source>Swap out</source>
        <translation>Swap-out</translation>
    </message>
    <message>
        <source>Fragmentation of zone %1</source>
        <translation>Fragmentierung der Zone %1</translation>
    </message>
    <message>
        <source>Share of the free memory that cannot provide a 2 MiB page.</source>
        <translation>Anteil des freien Speichers, der keine 2-MiB-Seite bereitstellen kann.</translation>
    </message>
    <message>
        <source>Registered disk file systems</source>
        <translation>Registrierte Datenträger-Dateisysteme</translation>
    </message>
    <message>
        <source>%1 TCP connections</source>
        <translation>%1 TCP-Verbindungen</translation>
    </message>
    <message>
        <source>Retransmissions</source>
        <translation>Neuübertragungen</translation>
    </message>
    <message>
        <source>Listen queue overflows</source>
        <translation>Überläufe der Listen-Queue</translation>
    </message>
    <message>
        <source>Congestion control</source>
        <translation>Staukontrolle</translation>
    </message>
    <message>
        <source>%1 flows</source>
        <translation>%1 Flows</translation>
    </message>
    <message>
        <source>Tracked connections</source>
        <translation>Verfolgte Verbindungen</translation>
    </message>
    <message>
        <source>Clock event device</source>
        <translation>Clock-Event-Gerät</translation>
    </message>
    <message>
        <source>Uptime</source>
        <translation>Uptime</translation>
    </message>
    <message>
        <source>Interrupts</source>
        <translation>Interrupts</translation>
    </message>
    <message>
        <source>Software interrupts</source>
        <translation>Software-Interrupts</translation>
    </message>
    <message>
        <source>CPU time in interrupts</source>
        <translation>CPU-Zeit in Interrupts</translation>
    </message>
    <message>
        <source>Default affinity</source>
        <translation>Standardaffinität</translation>
    </message>
    <message>
        <source>%1 read, %2 written, %3 busy, %4 ms wait</source>
        <translation>%1 gelesen, %2 geschrieben, %3 ausgelastet, %4 ms Wartezeit</translation>
    </message>
    <message>
        <source>I/O pressure</source>
        <translation>I/O-Druck</translation>
    </message>
    <message>
        <source>Packets dropped by the backlog</source>
        <translation>Vom Backlog verworfene Pakete</translation>
    </message>
    <message>
        <source>Exhausted budgets</source>
        <translation>Erschöpfte Budgets</translation>
    </message>
    <message>
        <source>%1 modules</source>
        <translation>%1 Module</translation>
    </message>
    <message>
        <source>Loaded modules</source>
        <translation>Geladene Module</translation>
    </message>
    <message>
        <source>Classes</source>
        <translation>Klassen</translation>
    </message>
    <message>
        <source>fixed</source>
        <translation>fest</translation>
    </message>
    <message>
        <source>Frequency driver</source>
        <translation>Frequenztreiber</translation>
    </message>
    <message>
        <source>Governor</source>
        <translation>Governor</translation>
    </message>
    <message>
        <source>Energy preference</source>
        <translation>Energiepräferenz</translation>
    </message>
    <message>
        <source>Idle driver</source>
        <translation>Idle-Treiber</translation>
    </message>
    <message>
        <source>Thermal throttling events</source>
        <translation>Thermische Throttling-Ereignisse</translation>
    </message>
    <message>
        <source>Sleep modes</source>
        <translation>Schlafmodi</translation>
    </message>
    <message>
        <source>Idle state %1</source>
        <translation>Idle-Zustand %1</translation>
    </message>
    <message>
        <source>Pseudo terminals</source>
        <translation>Pseudoterminals</translation>
    </message>
    <message>
        <source>Consoles</source>
        <translation>Konsolen</translation>
    </message>
    <message>
        <source>Line disciplines</source>
        <translation>Line Disciplines</translation>
    </message>
    <message>
        <source>User</source>
        <translation>User</translation>
    </message>
    <message>
        <source>I/O wait</source>
        <translation>I/O-Wartezeit</translation>
    </message>
    <message>
        <source>Stolen</source>
        <translation>Gestohlen</translation>
    </message>
    <message>
        <source>Online</source>
        <translation>Online</translation>
    </message>
    <message>
        <source>NUMA nodes</source>
        <translation>NUMA-Knoten</translation>
    </message>
    <message numerus="yes">
        <source>%n disk(s)</source>
        <translation>
            <numerusform>%n Datenträger</numerusform>
            <numerusform>%n Datenträger</numerusform>
        </translation>
    </message>
    <message>
        <source>%1 received, %2 sent</source>
        <translation>%1 empfangen, %2 gesendet</translation>
    </message>
    <message>
        <source>suspended</source>
        <translation>suspendiert</translation>
    </message>
    <message>
        <source>load unknown</source>
        <translation>Last unbekannt</translation>
    </message>
    <message>
        <source>PCI devices</source>
        <translation>PCI-Geräte</translation>
    </message>
    <message>
        <source>USB devices</source>
        <translation>USB-Geräte</translation>
    </message>
    <message>
        <source>IOMMU groups</source>
        <translation>IOMMU-Gruppen</translation>
    </message>
    <message>
        <source>User space interfaces</source>
        <translation>Userspace-Schnittstellen</translation>
    </message>
    <message>
        <source>Core subsystems</source>
        <translation>Kern-Subsysteme</translation>
    </message>
    <message>
        <source>Internal services</source>
        <translation>Interne Dienste</translation>
    </message>
    <message>
        <source>Hardware abstraction</source>
        <translation>Hardwareabstraktion</translation>
    </message>
    <message>
        <source>Device drivers</source>
        <translation>Gerätetreiber</translation>
    </message>
    <message>
        <source>Hardware</source>
        <translation>Hardware</translation>
    </message>
    <message>
        <source>Processing</source>
        <translation>Verarbeitung</translation>
    </message>
    <message>
        <source>Devices</source>
        <translation>Geräte</translation>
    </message>
    <message>
        <source>Pseudo file systems that expose the kernel to user space.</source>
        <translation>Pseudodateisysteme, die den Kernel für den Userspace sichtbar machen.</translation>
    </message>
    <message>
        <source>System calls</source>
        <translation>Systemaufrufe</translation>
    </message>
    <message>
        <source>Entry point of every request made by a program.</source>
        <translation>Einstiegspunkt jeder Anfrage eines Programms.</translation>
    </message>
    <message>
        <source>Virtual memory</source>
        <translation>Virtueller Speicher</translation>
    </message>
    <message>
        <source>Address space of each process: mmap, page tables and page faults.</source>
        <translation>Adressraum jedes Prozesses: mmap, Seitentabellen und Page Faults.</translation>
    </message>
    <message>
        <source>Common interface of every file system: open, read, write and their caches.</source>
        <translation>Gemeinsame Schnittstelle aller Dateisysteme: open, read, write und ihre Caches.</translation>
    </message>
    <message>
        <source>Programming interface of the network.</source>
        <translation>Programmierschnittstelle des Netzwerks.</translation>
    </message>
    <message>
        <source>Terminals</source>
        <translation>Terminals</translation>
    </message>
    <message>
        <source>Consoles, serial lines, pseudo terminals and their line disciplines.</source>
        <translation>Konsolen, serielle Leitungen, Pseudoterminals und ihre Line Disciplines.</translation>
    </message>
    <message>
        <source>Linux Security Modules: every sensitive operation asks for their approval.</source>
        <translation>Linux Security Modules: Jede sensible Operation benötigt ihre Zustimmung.</translation>
    </message>
    <message>
        <source>Creation, signals and end of processes and threads.</source>
        <translation>Erzeugung, Signale und Ende von Prozessen und Threads.</translation>
    </message>
    <message>
        <source>Paging and reclaim</source>
        <translation>Paging und Reclaim</translation>
    </message>
    <message>
        <source>Finds free memory: page replacement, swap, compaction and the OOM killer.</source>
        <translation>Findet freien Speicher: Seitenersetzung, Swap, Compaction und der OOM-Killer.</translation>
    </message>
    <message>
        <source>File systems</source>
        <translation>Dateisysteme</translation>
    </message>
    <message>
        <source>Organization of the files on the disks, or on the network.</source>
        <translation>Organisation der Dateien auf den Datenträgern oder im Netzwerk.</translation>
    </message>
    <message>
        <source>Protocols</source>
        <translation>Protokolle</translation>
    </message>
    <message>
        <source>TCP, UDP, IP and their congestion control.</source>
        <translation>TCP, UDP, IP und ihre Staukontrolle.</translation>
    </message>
    <message>
        <source>Communication between processes: shared memory, semaphores, queues, futexes.</source>
        <translation>Kommunikation zwischen Prozessen: Shared Memory, Semaphore, Queues, Futexes.</translation>
    </message>
    <message>
        <source>Tracing and eBPF</source>
        <translation>Tracing und eBPF</translation>
    </message>
    <message>
        <source>ftrace, perf events, kprobes and eBPF programs.</source>
        <translation>ftrace, perf events, kprobes und eBPF-Programme.</translation>
    </message>
    <message>
        <source>Process scheduler</source>
        <translation>Prozess-Scheduler</translation>
    </message>
    <message>
        <source>Chooses the task of each CPU: EEVDF or CFS, real-time and deadline classes.</source>
        <translation>Wählt die Task jeder CPU: EEVDF oder CFS, Echtzeit- und Deadline-Klassen.</translation>
    </message>
    <message>
        <source>Page cache</source>
        <translation>Page Cache</translation>
    </message>
    <message>
        <source>Keeps the content of files in memory and writes it back later.</source>
        <translation>Hält den Inhalt von Dateien im Speicher und schreibt ihn später zurück.</translation>
    </message>
    <message>
        <source>Cryptography</source>
        <translation>Kryptografie</translation>
    </message>
    <message>
        <source>Algorithms used by dm-crypt, IPsec, WireGuard and module signatures.</source>
        <translation>Von dm-crypt, IPsec, WireGuard und Modulsignaturen verwendete Algorithmen.</translation>
    </message>
    <message>
        <source>Packet filtering, address translation and connection tracking.</source>
        <translation>Paketfilterung, Adressübersetzung und Connection Tracking.</translation>
    </message>
    <message>
        <source>Device model</source>
        <translation>Gerätemodell</translation>
    </message>
    <message>
        <source>Buses, classes, drivers and loadable modules.</source>
        <translation>Busse, Klassen, Treiber und ladbare Module.</translation>
    </message>
    <message>
        <source>Time</source>
        <translation>Zeit</translation>
    </message>
    <message>
        <source>Clock sources, high resolution timers and the tick.</source>
        <translation>Clocksources, hochauflösende Timer und der Tick.</translation>
    </message>
    <message>
        <source>Hardware interrupts, software interrupts and workqueues.</source>
        <translation>Hardware-Interrupts, Software-Interrupts und Workqueues.</translation>
    </message>
    <message>
        <source>Allocators</source>
        <translation>Allokatoren</translation>
    </message>
    <message>
        <source>Buddy allocator of physical pages and SLUB allocator of objects.</source>
        <translation>Buddy-Allokator für physische Seiten und SLUB-Allokator für Objekte.</translation>
    </message>
    <message>
        <source>Block layer</source>
        <translation>Block-Layer</translation>
    </message>
    <message>
        <source>Merges and dispatches disk requests to the hardware queues.</source>
        <translation>Fasst Datenträgeranfragen zusammen und verteilt sie auf die Hardware-Queues.</translation>
    </message>
    <message>
        <source>Packet scheduler</source>
        <translation>Paket-Scheduler</translation>
    </message>
    <message>
        <source>Queues packets before the adapter, and processes the received ones.</source>
        <translation>Reiht Pakete vor dem Adapter ein und verarbeitet die empfangenen.</translation>
    </message>
    <message>
        <source>Frequencies, idle states, sleep and temperature limits.</source>
        <translation>Frequenzen, Idle-Zustände, Ruhezustand und Temperaturgrenzen.</translation>
    </message>
    <message>
        <source>Universal Serial Bus stack and its class drivers.</source>
        <translation>USB-Stack (Universal Serial Bus) und seine Klassentreiber.</translation>
    </message>
    <message>
        <source>Sound cards and codecs.</source>
        <translation>Soundkarten und Codecs.</translation>
    </message>
    <message>
        <source>Order of the disk requests: none, mq-deadline, kyber or bfq.</source>
        <translation>Reihenfolge der Datenträgeranfragen: none, mq-deadline, kyber oder bfq.</translation>
    </message>
    <message>
        <source>Disk drivers</source>
        <translation>Datenträgertreiber</translation>
    </message>
    <message>
        <source>NVMe, SATA, SCSI, MMC and virtio drivers.</source>
        <translation>NVMe-, SATA-, SCSI-, MMC- und virtio-Treiber.</translation>
    </message>
    <message>
        <source>Network drivers</source>
        <translation>Netzwerktreiber</translation>
    </message>
    <message>
        <source>Ethernet, Wi-Fi and virtual interfaces.</source>
        <translation>Ethernet, WLAN und virtuelle Schnittstellen.</translation>
    </message>
    <message>
        <source>Direct Rendering Manager: displays and graphics processors.</source>
        <translation>Direct Rendering Manager: Bildschirme und Grafikprozessoren.</translation>
    </message>
    <message>
        <source>Buses and sensors</source>
        <translation>Busse und Sensoren</translation>
    </message>
    <message>
        <source>PCI Express, USB controllers, IOMMU and temperature sensors.</source>
        <translation>PCI Express, USB-Controller, IOMMU und Temperatursensoren.</translation>
    </message>
    <message>
        <source>Cores, threads, registers and caches.</source>
        <translation>Kerne, Threads, Register und Caches.</translation>
    </message>
    <message>
        <source>Physical memory, address translation and TLB.</source>
        <translation>Physischer Speicher, Adressübersetzung und TLB.</translation>
    </message>
    <message>
        <source>Disks</source>
        <translation>Datenträger</translation>
    </message>
    <message>
        <source>Physical storage devices.</source>
        <translation>Physische Speichergeräte.</translation>
    </message>
    <message>
        <source>Network adapters</source>
        <translation>Netzwerkadapter</translation>
    </message>
    <message>
        <source>Physical network devices and their traffic.</source>
        <translation>Physische Netzwerkgeräte und ihr Datenverkehr.</translation>
    </message>
    <message>
        <source>GPU and inputs</source>
        <translation>GPU und Eingaben</translation>
    </message>
    <message>
        <source>Graphics processors and input devices.</source>
        <translation>Grafikprozessoren und Eingabegeräte.</translation>
    </message>
    <message>
        <source>modprobe refused the operation.</source>
        <translation>modprobe hat die Operation verweigert.</translation>
    </message>
    <message>
        <source>Invalid module name.</source>
        <translation>Ungültiger Modulname.</translation>
    </message>
    <message>
        <source>Invalid module parameter: %1</source>
        <translation>Ungültiger Modulparameter: %1</translation>
    </message>
    <message>
        <source>Invalid parameter name: %1</source>
        <translation>Ungültiger Parametername: %1</translation>
    </message>
    <message>
        <source>The value of %1 must be a single line that is not empty.</source>
        <translation>Der Wert von %1 muss eine einzelne, nicht leere Zeile sein.</translation>
    </message>
    <message>
        <source>%1 expects a whole number, not &quot;%2&quot;.</source>
        <translation>%1 erwartet eine ganze Zahl, nicht &quot;%2&quot;.</translation>
    </message>
    <message>
        <source>%1 must be between %2 and %3.</source>
        <translation>%1 muss zwischen %2 und %3 liegen.</translation>
    </message>
    <message>
        <source>%1 only accepts 0 or 1.</source>
        <translation>%1 akzeptiert nur 0 oder 1.</translation>
    </message>
    <message>
        <source>%1 only accepts: %2.</source>
        <translation>%1 akzeptiert nur: %2.</translation>
    </message>
    <message>
        <source>The process is not identified.</source>
        <translation>Der Prozess ist nicht identifiziert.</translation>
    </message>
    <message>
        <source>The nice value must be between -20 and 19.</source>
        <translation>Der nice-Wert muss zwischen -20 und 19 liegen.</translation>
    </message>
    <message>
        <source>The real-time priority must be between 1 and 99.</source>
        <translation>Die Echtzeitpriorität muss zwischen 1 und 99 liegen.</translation>
    </message>
    <message>
        <source>SCHED_DEADLINE needs: 1024 ns ≤ runtime ≤ deadline ≤ period.</source>
        <translation>SCHED_DEADLINE erfordert: 1024 ns ≤ runtime ≤ deadline ≤ period.</translation>
    </message>
    <message>
        <source>SCHED_DEADLINE applies to a single thread.</source>
        <translation>SCHED_DEADLINE gilt für einen einzelnen Thread.</translation>
    </message>
    <message>
        <source>The kernel does not accept an affinity with SCHED_DEADLINE.</source>
        <translation>Der Kernel akzeptiert mit SCHED_DEADLINE keine Affinität.</translation>
    </message>
    <message>
        <source>This scheduling policy cannot be selected.</source>
        <translation>Diese Scheduling-Policy kann nicht ausgewählt werden.</translation>
    </message>
    <message>
        <source>The process %1 does not exist anymore.</source>
        <translation>Der Prozess %1 existiert nicht mehr.</translation>
    </message>
    <message>
        <source>The processors of the task %1 could not be changed: %2</source>
        <translation>Die Prozessoren der Task %1 konnten nicht geändert werden: %2</translation>
    </message>
    <message>
        <source>The policy of the task %1 could not be changed: %2</source>
        <translation>Die Policy der Task %1 konnte nicht geändert werden: %2</translation>
    </message>
    <message>
        <source>%1 is not in the list of the settings that can be changed.</source>
        <translation>%1 steht nicht in der Liste der änderbaren Einstellungen.</translation>
    </message>
    <message>
        <source>Unknown transaction: %1</source>
        <translation>Unbekannte Transaktion: %1</translation>
    </message>
    <message>
        <source>The transaction %1 is damaged.</source>
        <translation>Die Transaktion %1 ist beschädigt.</translation>
    </message>
    <message>
        <source>The number of changes is not valid.</source>
        <translation>Die Anzahl der Änderungen ist ungültig.</translation>
    </message>
    <message>
        <source>%1 is protected, because it can run programs as root or has no lasting value.</source>
        <translation>%1 ist geschützt, weil es Programme als root ausführen kann oder keinen dauerhaften Wert hat.</translation>
    </message>
    <message>
        <source>%1 cannot be kept after a reboot, because its name can change.</source>
        <translation>%1 kann nicht über einen Neustart hinaus beibehalten werden, weil sich sein Name ändern kann.</translation>
    </message>
    <message>
        <source>%1 appears twice.</source>
        <translation>%1 kommt zweimal vor.</translation>
    </message>
    <message>
        <source>The kernel ignored the new value of %1.</source>
        <translation>Der Kernel hat den neuen Wert von %1 ignoriert.</translation>
    </message>
    <message>
        <source>The previous values could not all be restored: %1</source>
        <translation>Nicht alle vorherigen Werte konnten wiederhergestellt werden: %1</translation>
    </message>
    <message>
        <source>This transaction was already undone.</source>
        <translation>Diese Transaktion wurde bereits rückgängig gemacht.</translation>
    </message>
</context>
<context>
    <name>QObject</name>
    <message>
        <source>Critical</source>
        <translation>Kritisch</translation>
    </message>
    <message>
        <source>Warning</source>
        <translation>Warnung</translation>
    </message>
    <message>
        <source>Information</source>
        <translation>Information</translation>
    </message>
    <message>
        <source>Use of the computer</source>
        <translation>Verwendung des Computers</translation>
    </message>
    <message>
        <source>Apply the settings</source>
        <translation>Einstellungen anwenden</translation>
    </message>
    <message>
        <source>The changes are applied together, verified and recorded. They can be undone in the history.</source>
        <translation>Die Änderungen werden gemeinsam angewendet, geprüft und protokolliert. Sie lassen sich im Verlauf rückgängig machen.</translation>
    </message>
    <message>
        <source>High</source>
        <translation>Hoch</translation>
    </message>
    <message>
        <source>Medium</source>
        <translation>Mittel</translation>
    </message>
    <message>
        <source>Low</source>
        <translation>Niedrig</translation>
    </message>
    <message>
        <source>yes</source>
        <translation>ja</translation>
    </message>
    <message>
        <source>no: its name can change</source>
        <translation>nein: Name kann sich ändern</translation>
    </message>
    <message>
        <source>no: ends with the process</source>
        <translation>nein: endet mit dem Prozess</translation>
    </message>
    <message>
        <source>Setting</source>
        <translation>Einstellung</translation>
    </message>
    <message>
        <source>Current</source>
        <translation>Aktuell</translation>
    </message>
    <message>
        <source>New</source>
        <translation>Neu</translation>
    </message>
    <message>
        <source>Risk</source>
        <translation>Risiko</translation>
    </message>
    <message>
        <source>Can be kept</source>
        <translation>Dauerhaft möglich</translation>
    </message>
    <message>
        <source>Attention: one of these settings cannot be undone before the next reboot.</source>
        <translation>Achtung: Eine dieser Einstellungen kann vor dem nächsten Neustart nicht rückgängig gemacht werden.</translation>
    </message>
    <message>
        <source>Keep these settings after a reboot</source>
        <translation>Einstellungen nach Neustart beibehalten</translation>
    </message>
    <message>
        <source>Writes them to /etc/sysctl.d and /etc/tmpfiles.d. Try them for some time first.</source>
        <translation>Schreibt sie nach /etc/sysctl.d und /etc/tmpfiles.d. Vorher eine Zeit lang testen.</translation>
    </message>
    <message>
        <source>Apply</source>
        <translation>Anwenden</translation>
    </message>
    <message>
        <source>The settings were applied.</source>
        <translation>Die Einstellungen wurden angewendet.</translation>
    </message>
    <message>
        <source>Scheduling of %1</source>
        <translation>Scheduling von %1</translation>
    </message>
    <message>
        <source>Every thread of the process</source>
        <translation>Alle Threads des Prozesses</translation>
    </message>
    <message>
        <source>Policy</source>
        <translation>Policy</translation>
    </message>
    <message>
        <source>Nice value</source>
        <translation>nice-Wert</translation>
    </message>
    <message>
        <source>Real-time priority</source>
        <translation>Echtzeitpriorität</translation>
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
        <translation>Periode</translation>
    </message>
    <message>
        <source>Allowed CPUs</source>
        <translation>Erlaubte CPUs</translation>
    </message>
    <message>
        <source>Fair sharing between ordinary tasks.</source>
        <translation>Faire Aufteilung zwischen gewöhnlichen Tasks.</translation>
    </message>
    <message>
        <source>For long computations: fewer preemptions, and slower reactions.</source>
        <translation>Für lange Berechnungen: weniger Preemptions und trägere Reaktionen.</translation>
    </message>
    <message>
        <source>Runs only when nothing else needs the processor.</source>
        <translation>Läuft nur, wenn nichts anderes den Prozessor benötigt.</translation>
    </message>
    <message>
        <source>Real time: runs until it sleeps. An endless loop freezes its processor.</source>
        <translation>Echtzeit: läuft, bis sie schläft. Eine Endlosschleife friert ihren Prozessor ein.</translation>
    </message>
    <message>
        <source>Real time: tasks of the same priority take turns.</source>
        <translation>Echtzeit: Tasks gleicher Priorität wechseln sich ab.</translation>
    </message>
    <message>
        <source>Real time: the kernel guarantees the runtime in each period, and refuses an impossible load.</source>
        <translation>Echtzeit: Der Kernel garantiert die Laufzeit in jeder Periode und lehnt eine unmögliche Last ab.</translation>
    </message>
    <message>
        <source>The list of CPUs is not valid. Example: 0-3,8</source>
        <translation>Die CPU-Liste ist ungültig. Beispiel: 0-3,8</translation>
    </message>
    <message>
        <source>The scheduling was changed until the process ends.</source>
        <translation>Das Scheduling wurde bis zum Ende des Prozesses geändert.</translation>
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
        <translation>Über Linux Kernel Explorer</translation>
    </message>
    <message>
        <source>Version %1</source>
        <translation>Version %1</translation>
    </message>
    <message>
        <source>Observes, analyzes and tunes the Linux kernel.</source>
        <translation>Beobachtet, analysiert und optimiert den Linux-Kernel.</translation>
    </message>
    <message>
        <source>Source code on GitHub</source>
        <translation>Quellcode auf GitHub</translation>
    </message>
    <message>
        <source>MIT license</source>
        <translation>MIT-Lizenz</translation>
    </message>
    <message>
        <source>Tux, the Linux mascot, was drawn by Larry Ewing with The GIMP.</source>
        <translation>Tux, das Linux-Maskottchen, wurde von Larry Ewing mit The GIMP gezeichnet.</translation>
    </message>
</context>
<context>
    <name>lke::AuditPage</name>
    <message>
        <source>System audit</source>
        <translation>Systemaudit</translation>
    </message>
    <message>
        <source>Looks at the processes, the memory, the disks and the network, then proposes settings adapted to this computer.</source>
        <translation>Untersucht Prozesse, Speicher, Datenträger und Netzwerk und schlägt dann zu diesem Computer passende Einstellungen vor.</translation>
    </message>
    <message>
        <source>Setting</source>
        <translation>Einstellung</translation>
    </message>
    <message>
        <source>Current</source>
        <translation>Aktuell</translation>
    </message>
    <message>
        <source>Proposed</source>
        <translation>Vorgeschlagen</translation>
    </message>
    <message>
        <source>Kept after a reboot</source>
        <translation>Nach Neustart beibehalten</translation>
    </message>
    <message>
        <source>Apply the selection…</source>
        <translation>Auswahl anwenden…</translation>
    </message>
    <message>
        <source>Audit again</source>
        <translation>Erneut prüfen</translation>
    </message>
    <message>
        <source>Repeats the audit with the present activity</source>
        <translation>Wiederholt das Audit mit der aktuellen Aktivität</translation>
    </message>
    <message>
        <source>Recommendation</source>
        <translation>Empfehlung</translation>
    </message>
    <message>
        <source>Measured</source>
        <translation>Gemessen</translation>
    </message>
    <message>
        <source>Recommendations</source>
        <translation>Empfehlungen</translation>
    </message>
    <message>
        <source>Nothing is changed without your confirmation. You can choose to keep the settings after a reboot.</source>
        <translation>Ohne Bestätigung wird nichts geändert. Die Einstellungen können auf Wunsch nach einem Neustart beibehalten werden.</translation>
    </message>
    <message>
        <source>Audit in progress…</source>
        <translation>Audit läuft…</translation>
    </message>
    <message>
        <source>%1 recommendations, %2 of which can be applied here.</source>
        <translation>%1 Empfehlungen, davon %2 hier anwendbar.</translation>
    </message>
    <message>
        <source>possible</source>
        <translation>möglich</translation>
    </message>
    <message>
        <source>impossible: its name can change</source>
        <translation>unmöglich: Name kann sich ändern</translation>
    </message>
    <message>
        <source>Process %1</source>
        <translation>Prozess %1</translation>
    </message>
    <message>
        <source>until the process ends</source>
        <translation>bis zum Ende des Prozesses</translation>
    </message>
</context>
<context>
    <name>lke::BottlenecksPage</name>
    <message>
        <source>Bottlenecks</source>
        <translation>Engpässe</translation>
    </message>
    <message>
        <source>What limits the computer now, for games, for real time and for servers.</source>
        <translation>Was den Computer jetzt begrenzt, für Spiele, Echtzeit und Server.</translation>
    </message>
    <message>
        <source>Resource</source>
        <translation>Ressource</translation>
    </message>
    <message>
        <source>Utilization</source>
        <translation>Auslastung</translation>
    </message>
    <message>
        <source>Saturation</source>
        <translation>Sättigung</translation>
    </message>
    <message>
        <source>Errors</source>
        <translation>Fehler</translation>
    </message>
    <message>
        <source>Check</source>
        <translation>Prüfung</translation>
    </message>
    <message>
        <source>State</source>
        <translation>Zustand</translation>
    </message>
    <message>
        <source>Advice</source>
        <translation>Rat</translation>
    </message>
    <message>
        <source>Measure</source>
        <translation>Messen</translation>
    </message>
    <message>
        <source>USE method</source>
        <translation>USE-Methode</translation>
    </message>
    <message>
        <source>Utilization, saturation and errors of every resource.</source>
        <translation>Auslastung, Sättigung und Fehler jeder Ressource.</translation>
    </message>
    <message>
        <source>Live analysis</source>
        <translation>Live-Analyse</translation>
    </message>
    <message>
        <source>Correct…</source>
        <translation>Korrigieren…</translation>
    </message>
    <message>
        <source>Readiness</source>
        <translation>Bereitschaft</translation>
    </message>
    <message>
        <source>Measures the wake-up latency, the context switches, the memory and the processors for about six seconds. Close the other programs for a reliable result.</source>
        <translation>Misst etwa sechs Sekunden lang Wake-up-Latenz, Kontextwechsel, Speicher und Prozessoren. Für ein verlässliches Ergebnis die anderen Programme schließen.</translation>
    </message>
    <message>
        <source>Measurements</source>
        <translation>Messungen</translation>
    </message>
    <message>
        <source>Limiting factor: %1</source>
        <translation>Begrenzender Faktor: %1</translation>
    </message>
    <message>
        <source>No bottleneck at the moment</source>
        <translation>Derzeit kein Engpass</translation>
    </message>
    <message>
        <source>Open this parameter</source>
        <translation>Diesen Parameter öffnen</translation>
    </message>
    <message>
        <source>%1 % of the checks are satisfied</source>
        <translation>%1 % der Prüfungen sind erfüllt</translation>
    </message>
    <message>
        <source>Wake-up latency, median</source>
        <translation>Wake-up-Latenz, Median</translation>
    </message>
    <message>
        <source>Wake-up latency, 99 %</source>
        <translation>Wake-up-Latenz, 99 %</translation>
    </message>
    <message>
        <source>A frame lasts 16.7 ms at 60 Hz, and 6.9 ms at 144 Hz.</source>
        <translation>Ein Frame dauert 16,7 ms bei 60 Hz und 6,9 ms bei 144 Hz.</translation>
    </message>
    <message>
        <source>Wake-up latency, maximum</source>
        <translation>Wake-up-Latenz, Maximum</translation>
    </message>
    <message>
        <source>Policy of the measurement</source>
        <translation>Policy der Messung</translation>
    </message>
    <message>
        <source>Context switch</source>
        <translation>Kontextwechsel</translation>
    </message>
    <message>
        <source>Memory copy, one thread</source>
        <translation>Speicherkopie, ein Thread</translation>
    </message>
    <message>
        <source>Speed with %1 threads</source>
        <translation>Geschwindigkeit mit %1 Threads</translation>
    </message>
    <message>
        <source>%1 times one thread</source>
        <translation>%1-mal ein Thread</translation>
    </message>
</context>
<context>
    <name>lke::Chart</name>
    <message>
        <source>Waiting for data</source>
        <translation>Warten auf Daten</translation>
    </message>
</context>
<context>
    <name>lke::DevicesPage</name>
    <message>
        <source>Devices</source>
        <translation>Geräte</translation>
    </message>
    <message>
        <source>Nodes of /dev: the driver behind each one, and the udev rules that configure it.</source>
        <translation>Knoten in /dev: der Treiber hinter jedem und die udev-Regeln, die ihn konfigurieren.</translation>
    </message>
    <message>
        <source>Device</source>
        <translation>Gerät</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>Typ</translation>
    </message>
    <message>
        <source>Number</source>
        <translation>Nummer</translation>
    </message>
    <message>
        <source>Subsystem</source>
        <translation>Subsystem</translation>
    </message>
    <message>
        <source>Driver</source>
        <translation>Treiber</translation>
    </message>
    <message>
        <source>Module</source>
        <translation>Modul</translation>
    </message>
    <message>
        <source>Owner</source>
        <translation>Besitzer</translation>
    </message>
    <message>
        <source>Mode</source>
        <translation>Modus</translation>
    </message>
    <message>
        <source>Rule</source>
        <translation>Regel</translation>
    </message>
    <message>
        <source>Applies</source>
        <translation>Greift</translation>
    </message>
    <message>
        <source>Content</source>
        <translation>Inhalt</translation>
    </message>
    <message>
        <source>Open the module</source>
        <translation>Modul öffnen</translation>
    </message>
    <message>
        <source>Refresh</source>
        <translation>Aktualisieren</translation>
    </message>
    <message>
        <source>udev rules</source>
        <translation>udev-Regeln</translation>
    </message>
    <message>
        <source>udev properties</source>
        <translation>udev-Eigenschaften</translation>
    </message>
    <message>
        <source>block</source>
        <translation>Block</translation>
    </message>
    <message>
        <source>character</source>
        <translation>Zeichen</translation>
    </message>
    <message>
        <source>built in the kernel, or virtual device</source>
        <translation>in den Kernel eingebaut oder virtuelles Gerät</translation>
    </message>
    <message>
        <source>The major number selects the driver, and the minor number the device.</source>
        <translation>Die Major-Nummer wählt den Treiber, die Minor-Nummer das Gerät.</translation>
    </message>
    <message>
        <source>Links</source>
        <translation>Links</translation>
    </message>
    <message>
        <source>yes</source>
        <translation>ja</translation>
    </message>
    <message>
        <source>perhaps</source>
        <translation>vielleicht</translation>
    </message>
    <message>
        <source>One condition runs a program or depends on the event: only udev can evaluate it.</source>
        <translation>Eine Bedingung führt ein Programm aus oder hängt vom Ereignis ab: Nur udev kann sie auswerten.</translation>
    </message>
</context>
<context>
    <name>lke::ExplorerPage</name>
    <message>
        <source>Explorer</source>
        <translation>Explorer</translation>
    </message>
    <message>
        <source>Walk through /proc and /sys: each file is explained, and its changes are highlighted.</source>
        <translation>/proc und /sys durchstöbern: Jede Datei wird erklärt, und ihre Änderungen werden hervorgehoben.</translation>
    </message>
    <message>
        <source>Result</source>
        <translation>Ergebnis</translation>
    </message>
    <message>
        <source>Follow the changes</source>
        <translation>Änderungen verfolgen</translation>
    </message>
    <message>
        <source>Change this parameter</source>
        <translation>Parameter ändern</translation>
    </message>
    <message>
        <source>Open this parameter</source>
        <translation>Diesen Parameter öffnen</translation>
    </message>
    <message>
        <source>Surprise me</source>
        <translation>Überraschung</translation>
    </message>
    <message>
        <source>Shows a file that you may not know</source>
        <translation>Zeigt eine Datei, die vielleicht noch unbekannt ist</translation>
    </message>
    <message>
        <source>Path</source>
        <translation>Pfad</translation>
    </message>
    <message>
        <source>Find a name below the selected directory</source>
        <translation>Einen Namen unterhalb des ausgewählten Verzeichnisses finden</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>Suchen</translation>
    </message>
    <message>
        <source>Directories</source>
        <translation>Verzeichnisse</translation>
    </message>
    <message>
        <source>Processes and state of the kernel</source>
        <translation>Prozesse und Zustand des Kernels</translation>
    </message>
    <message>
        <source>Devices, drivers and modules</source>
        <translation>Geräte, Treiber und Module</translation>
    </message>
    <message>
        <source>What is it?</source>
        <translation>Was ist das?</translation>
    </message>
    <message>
        <source>%1 does not exist on this computer.</source>
        <translation>%1 existiert auf diesem Computer nicht.</translation>
    </message>
    <message>
        <source>No explanation is available for this file.</source>
        <translation>Für diese Datei ist keine Erklärung verfügbar.</translation>
    </message>
    <message>
        <source>Directory, %1 entries</source>
        <translation>Verzeichnis, %1 Einträge</translation>
    </message>
    <message>
        <source>%1 read, mode %2%3</source>
        <translation>%1 gelesen, Modus %2%3</translation>
    </message>
    <message>
        <source>, shortened</source>
        <translation>, gekürzt</translation>
    </message>
    <message>
        <source>Search in %1…</source>
        <translation>In %1 suchen…</translation>
    </message>
    <message>
        <source>%1 results</source>
        <translation>%1 Ergebnisse</translation>
    </message>
</context>
<context>
    <name>lke::HardwarePage</name>
    <message>
        <source>Hardware</source>
        <translation>Hardware</translation>
    </message>
    <message>
        <source>Every component that the kernel knows, with its driver and its module.</source>
        <translation>Jede Komponente, die der Kernel kennt, mit ihrem Treiber und ihrem Modul.</translation>
    </message>
    <message>
        <source>Open the module</source>
        <translation>Modul öffnen</translation>
    </message>
    <message>
        <source>Explore in /sys</source>
        <translation>In /sys ansehen</translation>
    </message>
    <message>
        <source>By component</source>
        <translation>Nach Komponente</translation>
    </message>
    <message>
        <source>By kernel module</source>
        <translation>Nach Kernelmodul</translation>
    </message>
    <message>
        <source>Grouping</source>
        <translation>Gruppierung</translation>
    </message>
    <message>
        <source>Export</source>
        <translation>Exportieren</translation>
    </message>
    <message>
        <source>Saves the complete inventory as Markdown</source>
        <translation>Speichert das vollständige Inventar als Markdown</translation>
    </message>
    <message>
        <source>Read the firmware tables</source>
        <translation>Firmwaretabellen lesen</translation>
    </message>
    <message>
        <source>The memory slots and serial numbers need administrator rights</source>
        <translation>Speichersteckplätze und Seriennummern erfordern Administratorrechte</translation>
    </message>
    <message>
        <source>Search in the names and properties</source>
        <translation>In Namen und Eigenschaften suchen</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>Suchen</translation>
    </message>
    <message>
        <source>Component</source>
        <translation>Komponente</translation>
    </message>
    <message>
        <source>Driver</source>
        <translation>Treiber</translation>
    </message>
    <message>
        <source>Address</source>
        <translation>Adresse</translation>
    </message>
    <message>
        <source>The file could not be written.</source>
        <translation>Die Datei konnte nicht geschrieben werden.</translation>
    </message>
    <message>
        <source>Without driver</source>
        <translation>Ohne Treiber</translation>
    </message>
    <message>
        <source>%1 (built in the kernel)</source>
        <translation>%1 (in den Kernel eingebaut)</translation>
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
        <translation>Karte des Kernels</translation>
    </message>
</context>
<context>
    <name>lke::LogPage</name>
    <message>
        <source>Kernel log</source>
        <translation>Kernel-Log</translation>
    </message>
    <message>
        <source>Messages in real time, as dmesg -w, and messages of the boot.</source>
        <translation>Meldungen in Echtzeit, wie dmesg -w, und Meldungen des Bootvorgangs.</translation>
    </message>
    <message>
        <source>Pause</source>
        <translation>Pause</translation>
    </message>
    <message>
        <source>Stops the scrolling</source>
        <translation>Hält das Scrollen an</translation>
    </message>
    <message>
        <source>Time (s)</source>
        <translation>Zeit (s)</translation>
    </message>
    <message>
        <source>Level</source>
        <translation>Stufe</translation>
    </message>
    <message>
        <source>Source</source>
        <translation>Quelle</translation>
    </message>
    <message>
        <source>Recognized</source>
        <translation>Erkannt</translation>
    </message>
    <message>
        <source>Message</source>
        <translation>Meldung</translation>
    </message>
    <message>
        <source>Live</source>
        <translation>Live</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>Suchen</translation>
    </message>
    <message>
        <source>word, &quot;exact words&quot;, -excluded, /regular expression/, level&lt;=warn, source:usb, is:oom, after:12.5, before:60</source>
        <translation>word, &quot;exact words&quot;, -excluded, /regular expression/, level&lt;=warn, source:usb, is:oom, after:12.5, before:60</translation>
    </message>
    <message>
        <source>Errors</source>
        <translation>Fehler</translation>
    </message>
    <message>
        <source>Warnings</source>
        <translation>Warnungen</translation>
    </message>
    <message>
        <source>Out of memory</source>
        <translation>Kein Speicher mehr</translation>
    </message>
    <message>
        <source>Firmware</source>
        <translation>Firmware</translation>
    </message>
    <message>
        <source>Denied</source>
        <translation>Verweigert</translation>
    </message>
    <message>
        <source>Everything</source>
        <translation>Alles</translation>
    </message>
    <message>
        <source>The kernel log is reserved to the administrator on this computer. Add your account to the group adm or systemd-journal, or run this program as an administrator.</source>
        <translation>Das Kernel-Log ist auf diesem Computer dem Administrator vorbehalten. Das eigene Konto zur Gruppe adm oder systemd-journal hinzufügen oder dieses Programm als Administrator ausführen.</translation>
    </message>
</context>
<context>
    <name>lke::MainWindow</name>
    <message>
        <source>Overview</source>
        <translation>Übersicht</translation>
    </message>
    <message>
        <source>System audit</source>
        <translation>Systemaudit</translation>
    </message>
    <message>
        <source>Bottlenecks</source>
        <translation>Engpässe</translation>
    </message>
    <message>
        <source>Performance</source>
        <translation>Leistung</translation>
    </message>
    <message>
        <source>Processes</source>
        <translation>Prozesse</translation>
    </message>
    <message>
        <source>Scheduler</source>
        <translation>Scheduler</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>Arbeitsspeicher</translation>
    </message>
    <message>
        <source>Tuning</source>
        <translation>Tuning</translation>
    </message>
    <message>
        <source>Hardware</source>
        <translation>Hardware</translation>
    </message>
    <message>
        <source>Devices</source>
        <translation>Geräte</translation>
    </message>
    <message>
        <source>Modules</source>
        <translation>Module</translation>
    </message>
    <message>
        <source>Explorer</source>
        <translation>Explorer</translation>
    </message>
    <message>
        <source>Kernel log</source>
        <translation>Kernel-Log</translation>
    </message>
    <message>
        <source>Tracing</source>
        <translation>Tracing</translation>
    </message>
    <message>
        <source>Security</source>
        <translation>Sicherheit</translation>
    </message>
    <message>
        <source>Settings</source>
        <translation>Einstellungen</translation>
    </message>
    <message>
        <source>Navigation</source>
        <translation>Navigation</translation>
    </message>
    <message>
        <source>About</source>
        <translation>Über</translation>
    </message>
    <message>
        <source>Version, license and source code</source>
        <translation>Version, Lizenz und Quellcode</translation>
    </message>
</context>
<context>
    <name>lke::MemoryPage</name>
    <message>
        <source>Memory</source>
        <translation>Arbeitsspeicher</translation>
    </message>
    <message>
        <source>Physical memory, virtual memory, MMU and allocators of the kernel.</source>
        <translation>Physischer Speicher, virtueller Speicher, MMU und Allokatoren des Kernels.</translation>
    </message>
    <message>
        <source>Node</source>
        <translation>Knoten</translation>
    </message>
    <message>
        <source>Zone</source>
        <translation>Zone</translation>
    </message>
    <message>
        <source>Free</source>
        <translation>Frei</translation>
    </message>
    <message>
        <source>Largest block</source>
        <translation>Größter Block</translation>
    </message>
    <message>
        <source>Fragmentation for 2 MiB</source>
        <translation>Fragmentierung für 2 MiB</translation>
    </message>
    <message>
        <source>Free blocks by size (4 KiB, 8 KiB, …)</source>
        <translation>Freie Blöcke nach Größe (4 KiB, 8 KiB, …)</translation>
    </message>
    <message>
        <source>PID</source>
        <translation>PID</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Name</translation>
    </message>
    <message>
        <source>User</source>
        <translation>User</translation>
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
        <translation>Aktive Objekte</translation>
    </message>
    <message>
        <source>Objects</source>
        <translation>Objekte</translation>
    </message>
    <message>
        <source>Object size</source>
        <translation>Objektgröße</translation>
    </message>
    <message>
        <source>Read as administrator</source>
        <translation>Als Administrator lesen</translation>
    </message>
    <message>
        <source>Use of the physical memory</source>
        <translation>Nutzung des physischen Speichers</translation>
    </message>
    <message>
        <source>Activity</source>
        <translation>Aktivität</translation>
    </message>
    <message>
        <source>Virtual memory and swap</source>
        <translation>Virtueller Speicher und Swap</translation>
    </message>
    <message>
        <source>MMU and pages</source>
        <translation>MMU und Seiten</translation>
    </message>
    <message>
        <source>Buddy allocator</source>
        <translation>Buddy-Allokator</translation>
    </message>
    <message>
        <source>The kernel needs contiguous blocks. A high fragmentation prevents huge pages.</source>
        <translation>Der Kernel benötigt zusammenhängende Blöcke. Eine starke Fragmentierung verhindert Huge Pages.</translation>
    </message>
    <message>
        <source>Synthesis</source>
        <translation>Zusammenfassung</translation>
    </message>
    <message>
        <source>Refresh</source>
        <translation>Aktualisieren</translation>
    </message>
    <message>
        <source>Processes</source>
        <translation>Prozesse</translation>
    </message>
    <message>
        <source>Caches of the objects of the kernel: inodes, directory entries, sockets… Only the administrator can read them.</source>
        <translation>Caches der Kernelobjekte: Inodes, Verzeichniseinträge, Sockets… Nur der Administrator kann sie lesen.</translation>
    </message>
    <message>
        <source>Kernel objects</source>
        <translation>Kernelobjekte</translation>
    </message>
    <message>
        <source>Programs</source>
        <translation>Programme</translation>
    </message>
    <message>
        <source>Files in cache</source>
        <translation>Dateien im Cache</translation>
    </message>
    <message>
        <source>Shared memory</source>
        <translation>Shared Memory</translation>
    </message>
    <message>
        <source>Buffers</source>
        <translation>Buffers</translation>
    </message>
    <message>
        <source>Page tables</source>
        <translation>Seitentabellen</translation>
    </message>
    <message>
        <source>Kernel stacks</source>
        <translation>Kernel-Stacks</translation>
    </message>
    <message>
        <source>Available</source>
        <translation>Verfügbar</translation>
    </message>
    <message>
        <source>Total</source>
        <translation>Gesamt</translation>
    </message>
    <message>
        <source>Page faults</source>
        <translation>Page Faults</translation>
    </message>
    <message>
        <source>Normal: the memory is given at the first access.</source>
        <translation>Normal: Der Speicher wird beim ersten Zugriff bereitgestellt.</translation>
    </message>
    <message>
        <source>Major faults</source>
        <translation>Major Faults</translation>
    </message>
    <message>
        <source>The page had to be read from a disk.</source>
        <translation>Die Seite musste von einem Datenträger gelesen werden.</translation>
    </message>
    <message>
        <source>Read from the swap</source>
        <translation>Aus dem Swap gelesen</translation>
    </message>
    <message>
        <source>Written to the swap</source>
        <translation>In den Swap geschrieben</translation>
    </message>
    <message>
        <source>Waiting to be written</source>
        <translation>Wartet auf Schreiben</translation>
    </message>
    <message>
        <source>Pressure, 10 s</source>
        <translation>Druck, 10 s</translation>
    </message>
    <message>
        <source>not available</source>
        <translation>nicht verfügbar</translation>
    </message>
    <message>
        <source>Processes killed (OOM)</source>
        <translation>Beendete Prozesse (OOM)</translation>
    </message>
    <message>
        <source>Since the boot.</source>
        <translation>Seit dem Booten.</translation>
    </message>
    <message>
        <source>Swap used</source>
        <translation>Belegter Swap</translation>
    </message>
    <message>
        <source>Also in memory</source>
        <translation>Auch im Speicher</translation>
    </message>
    <message>
        <source>Promised memory</source>
        <translation>Zugesagter Speicher</translation>
    </message>
    <message>
        <source>Memory that the programs asked for, and the limit when vm.overcommit_memory is 2.</source>
        <translation>Von den Programmen angeforderter Speicher und das Limit, wenn vm.overcommit_memory 2 ist.</translation>
    </message>
    <message>
        <source>vmalloc</source>
        <translation>vmalloc</translation>
    </message>
    <message>
        <source>Active / inactive programs</source>
        <translation>Aktive / inaktive Programme</translation>
    </message>
    <message>
        <source>Active / inactive files</source>
        <translation>Aktive / inaktive Dateien</translation>
    </message>
    <message>
        <source>Locked</source>
        <translation>Gesperrt</translation>
    </message>
    <message>
        <source>Address sizes</source>
        <translation>Adressbreiten</translation>
    </message>
    <message>
        <source>The virtual size gives the number of levels: 48 bits use 4 levels, and 57 bits use 5.</source>
        <translation>Die virtuelle Größe bestimmt die Anzahl der Ebenen: 48 Bit nutzen 4 Ebenen, 57 Bit nutzen 5.</translation>
    </message>
    <message>
        <source>TLB</source>
        <translation>TLB</translation>
    </message>
    <message>
        <source>Mapped with 4 KiB</source>
        <translation>Mit 4 KiB gemappt</translation>
    </message>
    <message>
        <source>Linear mapping of the physical memory by the kernel. Larger pages need fewer TLB entries.</source>
        <translation>Lineares Mapping des physischen Speichers durch den Kernel. Größere Seiten benötigen weniger TLB-Einträge.</translation>
    </message>
    <message>
        <source>Mapped with 2 MiB</source>
        <translation>Mit 2 MiB gemappt</translation>
    </message>
    <message>
        <source>Mapped with 1 GiB</source>
        <translation>Mit 1 GiB gemappt</translation>
    </message>
    <message>
        <source>Transparent huge pages</source>
        <translation>Transparent Huge Pages</translation>
    </message>
    <message>
        <source>Reserved huge pages</source>
        <translation>Reservierte Huge Pages</translation>
    </message>
    <message>
        <source>%1, of which %2 free</source>
        <translation>%1, davon %2 frei</translation>
    </message>
    <message>
        <source>Reading…</source>
        <translation>Wird gelesen…</translation>
    </message>
    <message>
        <source>Real use of these processes (sum of the PSS): %1. %2 processes of other users are not readable.</source>
        <translation>Tatsächlicher Verbrauch dieser Prozesse (Summe der PSS): %1. %2 Prozesse anderer Benutzer sind nicht lesbar.</translation>
    </message>
</context>
<context>
    <name>lke::ModuleGraph</name>
    <message>
        <source>Dependency graph</source>
        <translation>Abhängigkeitsgraph</translation>
    </message>
</context>
<context>
    <name>lke::ModulesPage</name>
    <message>
        <source>Modules</source>
        <translation>Module</translation>
    </message>
    <message>
        <source>Loaded modules, with their parameters and their dependencies.</source>
        <translation>Geladene Module mit ihren Parametern und Abhängigkeiten.</translation>
    </message>
    <message>
        <source>Module</source>
        <translation>Modul</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Größe</translation>
    </message>
    <message>
        <source>Uses</source>
        <translation>Nutzt</translation>
    </message>
    <message>
        <source>Needs</source>
        <translation>Benötigt</translation>
    </message>
    <message>
        <source>Used by</source>
        <translation>Genutzt von</translation>
    </message>
    <message>
        <source>State</source>
        <translation>Zustand</translation>
    </message>
    <message>
        <source>Parameter</source>
        <translation>Parameter</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>Wert</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>Typ</translation>
    </message>
    <message>
        <source>Can be changed</source>
        <translation>Änderbar</translation>
    </message>
    <message>
        <source>Description</source>
        <translation>Beschreibung</translation>
    </message>
    <message>
        <source>Every module</source>
        <translation>Alle Module</translation>
    </message>
    <message>
        <source>Refresh</source>
        <translation>Aktualisieren</translation>
    </message>
    <message>
        <source>Load a module…</source>
        <translation>Modul laden…</translation>
    </message>
    <message>
        <source>Unload…</source>
        <translation>Entladen…</translation>
    </message>
    <message>
        <source>An arrow goes from a module to the one it needs. Drag to move, use the wheel to zoom, and double-click to select.</source>
        <translation>Ein Pfeil führt von einem Modul zu dem, das es benötigt. Ziehen zum Verschieben, Mausrad zum Zoomen, Doppelklick zum Auswählen.</translation>
    </message>
    <message>
        <source>Dependency graph</source>
        <translation>Abhängigkeitsgraph</translation>
    </message>
    <message>
        <source>Parameters</source>
        <translation>Parameter</translation>
    </message>
    <message>
        <source>Information</source>
        <translation>Information</translation>
    </message>
    <message>
        <source>O: outside of the kernel tree, P: proprietary, E: not signed</source>
        <translation>O: außerhalb des Kernelbaums, P: proprietär, E: nicht signiert</translation>
    </message>
    <message>
        <source>while loaded</source>
        <translation>im geladenen Zustand</translation>
    </message>
    <message>
        <source>at the load</source>
        <translation>beim Laden</translation>
    </message>
    <message>
        <source>File</source>
        <translation>Datei</translation>
    </message>
    <message>
        <source>Version</source>
        <translation>Version</translation>
    </message>
    <message>
        <source>License</source>
        <translation>Lizenz</translation>
    </message>
    <message>
        <source>Author</source>
        <translation>Autor</translation>
    </message>
    <message>
        <source>Signed by</source>
        <translation>Signiert von</translation>
    </message>
    <message>
        <source>Firmware</source>
        <translation>Firmware</translation>
    </message>
    <message>
        <source>Load options</source>
        <translation>Ladeoptionen</translation>
    </message>
    <message>
        <source>Devices</source>
        <translation>Geräte</translation>
    </message>
    <message>
        <source>Load a module</source>
        <translation>Modul laden</translation>
    </message>
    <message>
        <source>Name of the module, then its parameters if necessary:</source>
        <translation>Name des Moduls, dann bei Bedarf seine Parameter:</translation>
    </message>
    <message>
        <source>%1 is in use, so the kernel would refuse.</source>
        <translation>%1 wird verwendet, daher würde der Kernel ablehnen.</translation>
    </message>
    <message>
        <source>Unload a module</source>
        <translation>Modul entladen</translation>
    </message>
    <message>
        <source>The devices driven by %1 will stop working until the module is loaded again.</source>
        <translation>Die von %1 gesteuerten Geräte funktionieren erst wieder, wenn das Modul erneut geladen wird.</translation>
    </message>
</context>
<context>
    <name>lke::OverviewPage</name>
    <message>
        <source>Overview</source>
        <translation>Übersicht</translation>
    </message>
    <message>
        <source>Map of the running kernel. Select a brick to inspect it, and double-click to open its page.</source>
        <translation>Karte des laufenden Kernels. Einen Baustein auswählen, um ihn zu untersuchen; Doppelklick öffnet seine Seite.</translation>
    </message>
    <message>
        <source>Processor</source>
        <translation>Prozessor</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>Arbeitsspeicher</translation>
    </message>
    <message>
        <source>Busiest disk</source>
        <translation>Aktivster Datenträger</translation>
    </message>
    <message>
        <source>Graphics</source>
        <translation>Grafik</translation>
    </message>
    <message>
        <source>Context switches</source>
        <translation>Kontextwechsel</translation>
    </message>
    <message>
        <source>Limiting factor</source>
        <translation>Begrenzender Faktor</translation>
    </message>
    <message>
        <source>Kernel sources: %1</source>
        <translation>Kernelquellen: %1</translation>
    </message>
    <message>
        <source>Details</source>
        <translation>Details</translation>
    </message>
    <message>
        <source>Parameters</source>
        <translation>Parameter</translation>
    </message>
    <message>
        <source>load %1</source>
        <translation>Last %1</translation>
    </message>
    <message>
        <source>of %1</source>
        <translation>von %1</translation>
    </message>
    <message>
        <source>not detected</source>
        <translation>nicht erkannt</translation>
    </message>
    <message>
        <source>%1 running</source>
        <translation>%1 laufend</translation>
    </message>
    <message>
        <source>no bottleneck</source>
        <translation>kein Engpass</translation>
    </message>
    <message>
        <source>%1 bottleneck(s)</source>
        <translation>%1 Engpass/Engpässe</translation>
    </message>
</context>
<context>
    <name>lke::PerformancePage</name>
    <message>
        <source>Performance</source>
        <translation>Leistung</translation>
    </message>
    <message>
        <source>Live activity of the processors, the memory, the disks, the network and the graphics.</source>
        <translation>Live-Aktivität von Prozessoren, Speicher, Datenträgern, Netzwerk und Grafik.</translation>
    </message>
    <message>
        <source>Processor</source>
        <translation>Prozessor</translation>
    </message>
    <message>
        <source>User</source>
        <translation>User</translation>
    </message>
    <message>
        <source>System</source>
        <translation>System</translation>
    </message>
    <message>
        <source>I/O wait</source>
        <translation>I/O-Wartezeit</translation>
    </message>
    <message>
        <source>Pressure: time lost waiting</source>
        <translation>Druck: durch Warten verlorene Zeit</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>Arbeitsspeicher</translation>
    </message>
    <message>
        <source>Disk</source>
        <translation>Datenträger</translation>
    </message>
    <message>
        <source>Used</source>
        <translation>Belegt</translation>
    </message>
    <message>
        <source>Swap</source>
        <translation>Swap</translation>
    </message>
    <message>
        <source>Scheduler and interrupts</source>
        <translation>Scheduler und Interrupts</translation>
    </message>
    <message>
        <source>Context switches</source>
        <translation>Kontextwechsel</translation>
    </message>
    <message>
        <source>Interrupts</source>
        <translation>Interrupts</translation>
    </message>
    <message>
        <source>Disk throughput</source>
        <translation>Datenträgerdurchsatz</translation>
    </message>
    <message>
        <source>Read</source>
        <translation>Lesen</translation>
    </message>
    <message>
        <source>Write</source>
        <translation>Schreiben</translation>
    </message>
    <message>
        <source>Disk latency</source>
        <translation>Datenträgerlatenz</translation>
    </message>
    <message>
        <source>Slowest disk</source>
        <translation>Langsamster Datenträger</translation>
    </message>
    <message>
        <source>Network throughput</source>
        <translation>Netzwerkdurchsatz</translation>
    </message>
    <message>
        <source>Received</source>
        <translation>Empfangen</translation>
    </message>
    <message>
        <source>Sent</source>
        <translation>Gesendet</translation>
    </message>
    <message>
        <source>Graphics</source>
        <translation>Grafik</translation>
    </message>
    <message>
        <source>Load of each processor</source>
        <translation>Last je Prozessor</translation>
    </message>
    <message>
        <source>Temperatures</source>
        <translation>Temperaturen</translation>
    </message>
    <message>
        <source>Live</source>
        <translation>Live</translation>
    </message>
    <message>
        <source>Last hour</source>
        <translation>Letzte Stunde</translation>
    </message>
    <message>
        <source>Last 6 hours</source>
        <translation>Letzte 6 Stunden</translation>
    </message>
    <message>
        <source>Last day</source>
        <translation>Letzter Tag</translation>
    </message>
    <message>
        <source>Last week</source>
        <translation>Letzte Woche</translation>
    </message>
    <message>
        <source>Period</source>
        <translation>Periode</translation>
    </message>
    <message>
        <source>Load</source>
        <translation>Last</translation>
    </message>
    <message>
        <source>Throughput</source>
        <translation>Durchsatz</translation>
    </message>
    <message>
        <source>Network</source>
        <translation>Netzwerk</translation>
    </message>
    <message>
        <source>History</source>
        <translation>Verlauf</translation>
    </message>
</context>
<context>
    <name>lke::ProcessesPage</name>
    <message>
        <source>Processes</source>
        <translation>Prozesse</translation>
    </message>
    <message>
        <source>Activity, scheduling and memory of every process.</source>
        <translation>Aktivität, Scheduling und Speicher jedes Prozesses.</translation>
    </message>
    <message>
        <source>PID</source>
        <translation>PID</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Name</translation>
    </message>
    <message>
        <source>User</source>
        <translation>User</translation>
    </message>
    <message>
        <source>CPU %</source>
        <translation>CPU %</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>Arbeitsspeicher</translation>
    </message>
    <message>
        <source>Swap</source>
        <translation>Swap</translation>
    </message>
    <message>
        <source>Threads</source>
        <translation>Threads</translation>
    </message>
    <message>
        <source>State</source>
        <translation>Zustand</translation>
    </message>
    <message>
        <source>Policy</source>
        <translation>Policy</translation>
    </message>
    <message>
        <source>Priority</source>
        <translation>Priorität</translation>
    </message>
    <message>
        <source>Switches/s</source>
        <translation>Wechsel/s</translation>
    </message>
    <message>
        <source>Wait ms/s</source>
        <translation>Wartezeit ms/s</translation>
    </message>
    <message>
        <source>Command</source>
        <translation>Befehl</translation>
    </message>
    <message>
        <source>Address</source>
        <translation>Adresse</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Größe</translation>
    </message>
    <message>
        <source>Shared clean</source>
        <translation>Shared clean</translation>
    </message>
    <message>
        <source>Shared dirty</source>
        <translation>Shared dirty</translation>
    </message>
    <message>
        <source>Private clean</source>
        <translation>Private clean</translation>
    </message>
    <message>
        <source>Private dirty</source>
        <translation>Private dirty</translation>
    </message>
    <message>
        <source>Anonymous</source>
        <translation>Anonym</translation>
    </message>
    <message>
        <source>Huge pages</source>
        <translation>Huge Pages</translation>
    </message>
    <message>
        <source>Locked</source>
        <translation>Gesperrt</translation>
    </message>
    <message>
        <source>Rights</source>
        <translation>Rechte</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>Typ</translation>
    </message>
    <message>
        <source>Mapping</source>
        <translation>Mapping</translation>
    </message>
    <message>
        <source>Voluntary switches</source>
        <translation>Freiwillige Wechsel</translation>
    </message>
    <message>
        <source>Forced switches</source>
        <translation>Erzwungene Wechsel</translation>
    </message>
    <message>
        <source>Allowed CPUs</source>
        <translation>Erlaubte CPUs</translation>
    </message>
    <message>
        <source>Kernel threads</source>
        <translation>Kernel-Threads</translation>
    </message>
    <message>
        <source>Read as administrator</source>
        <translation>Als Administrator lesen</translation>
    </message>
    <message>
        <source>Scheduling…</source>
        <translation>Scheduling…</translation>
    </message>
    <message>
        <source>Memory summary</source>
        <translation>Speicherübersicht</translation>
    </message>
    <message>
        <source>Memory areas</source>
        <translation>Speicherbereiche</translation>
    </message>
    <message>
        <source>Scheduling</source>
        <translation>Scheduling</translation>
    </message>
    <message>
        <source>The MMU walks one table for each level, then adds the offset. Select a memory area, or type an address.</source>
        <translation>Die MMU durchläuft je Ebene eine Tabelle und addiert dann den Offset. Einen Speicherbereich auswählen oder eine Adresse eingeben.</translation>
    </message>
    <message>
        <source>Virtual address</source>
        <translation>Virtuelle Adresse</translation>
    </message>
    <message>
        <source>Address translation</source>
        <translation>Adressübersetzung</translation>
    </message>
    <message>
        <source>Nice value</source>
        <translation>nice-Wert</translation>
    </message>
    <message>
        <source>From -20, the most favorable, to 19.</source>
        <translation>Von -20, der günstigsten, bis 19.</translation>
    </message>
    <message>
        <source>Real-time priority</source>
        <translation>Echtzeitpriorität</translation>
    </message>
    <message>
        <source>none</source>
        <translation>keine</translation>
    </message>
    <message>
        <source>Last CPU</source>
        <translation>Letzte CPU</translation>
    </message>
    <message>
        <source>The process waited for something.</source>
        <translation>Der Prozess hat auf etwas gewartet.</translation>
    </message>
    <message>
        <source>The scheduler took the processor away.</source>
        <translation>Der Scheduler hat ihm den Prozessor entzogen.</translation>
    </message>
    <message>
        <source>Total time spent waiting</source>
        <translation>Gesamte Wartezeit</translation>
    </message>
    <message>
        <source>Page faults</source>
        <translation>Page Faults</translation>
    </message>
    <message>
        <source>%1 minor, %2 major</source>
        <translation>%1 Minor, %2 Major</translation>
    </message>
    <message>
        <source>A kernel thread has no memory of its own.</source>
        <translation>Ein Kernel-Thread hat keinen eigenen Speicher.</translation>
    </message>
    <message>
        <source>VSS: virtual size</source>
        <translation>VSS: virtuelle Größe</translation>
    </message>
    <message>
        <source>Reserved addresses. Most of them may have no memory.</source>
        <translation>Reservierte Adressen. Die meisten haben möglicherweise keinen Speicher.</translation>
    </message>
    <message>
        <source>RSS: resident size</source>
        <translation>RSS: residente Größe</translation>
    </message>
    <message>
        <source>Physical memory, with the shared pages counted in full.</source>
        <translation>Physischer Speicher, wobei geteilte Seiten voll mitgezählt werden.</translation>
    </message>
    <message>
        <source>PSS: proportional size</source>
        <translation>PSS: proportionale Größe</translation>
    </message>
    <message>
        <source>Shared pages are divided by the number of processes. The sum over the processes is the real use.</source>
        <translation>Geteilte Seiten werden durch die Anzahl der Prozesse geteilt. Die Summe über die Prozesse ist der tatsächliche Verbrauch.</translation>
    </message>
    <message>
        <source>USS: unique size</source>
        <translation>USS: exklusive Größe</translation>
    </message>
    <message>
        <source>Memory that would be freed if the process ended.</source>
        <translation>Speicher, der beim Beenden des Prozesses frei würde.</translation>
    </message>
    <message>
        <source>Shared clean / dirty</source>
        <translation>Shared clean / dirty</translation>
    </message>
    <message>
        <source>Private clean / dirty</source>
        <translation>Private clean / dirty</translation>
    </message>
    <message>
        <source>Not backed by a file.</source>
        <translation>Ohne zugrunde liegende Datei.</translation>
    </message>
    <message>
        <source>mlock(2): never sent to the swap.</source>
        <translation>mlock(2): wird nie in den Swap ausgelagert.</translation>
    </message>
    <message>
        <source>Peak resident size</source>
        <translation>Maximale residente Größe</translation>
    </message>
    <message>
        <source>Heap and data</source>
        <translation>Heap und Daten</translation>
    </message>
    <message>
        <source>Stack</source>
        <translation>Stack</translation>
    </message>
    <message>
        <source>Program code</source>
        <translation>Programmcode</translation>
    </message>
    <message>
        <source>Libraries</source>
        <translation>Bibliotheken</translation>
    </message>
    <message>
        <source>Page tables</source>
        <translation>Seitentabellen</translation>
    </message>
    <message>
        <source>Memory used by the MMU for this process.</source>
        <translation>Von der MMU für diesen Prozess belegter Speicher.</translation>
    </message>
    <message>
        <source>entry %1 (bits %2 to %3)</source>
        <translation>Eintrag %1 (Bits %2 bis %3)</translation>
    </message>
    <message>
        <source>Offset in the page</source>
        <translation>Offset in der Seite</translation>
    </message>
    <message>
        <source>State of the page</source>
        <translation>Zustand der Seite</translation>
    </message>
    <message>
        <source>in memory</source>
        <translation>im Speicher</translation>
    </message>
    <message>
        <source>in the swap</source>
        <translation>im Swap</translation>
    </message>
    <message>
        <source>not allocated</source>
        <translation>nicht zugewiesen</translation>
    </message>
    <message>
        <source>Physical frame</source>
        <translation>Physischer Frame</translation>
    </message>
    <message>
        <source>hidden without administrator rights</source>
        <translation>ohne Administratorrechte verborgen</translation>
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
        <translation>Run-Queues, Policies und Interrupts, mit Ratschlägen und Vergleichen zur Wahl der besten Konfiguration.</translation>
    </message>
    <message>
        <source>State</source>
        <translation>Zustand</translation>
    </message>
    <message>
        <source>Advice</source>
        <translation>Rat</translation>
    </message>
    <message>
        <source>Compare process schedulers</source>
        <translation>Prozess-Scheduler vergleichen</translation>
    </message>
    <message>
        <source>Compare I/O schedulers</source>
        <translation>I/O-Scheduler vergleichen</translation>
    </message>
    <message>
        <source>Tasks</source>
        <translation>Tasks</translation>
    </message>
    <message>
        <source>Configuration</source>
        <translation>Konfiguration</translation>
    </message>
    <message>
        <source>Change the parameters</source>
        <translation>Parameter ändern</translation>
    </message>
    <message>
        <source>Busy</source>
        <translation>Ausgelastet</translation>
    </message>
    <message>
        <source>Wait ms/s</source>
        <translation>Wartezeit ms/s</translation>
    </message>
    <message>
        <source>Slices/s</source>
        <translation>Zeitscheiben/s</translation>
    </message>
    <message>
        <source>Mean slice</source>
        <translation>Mittlere Zeitscheibe</translation>
    </message>
    <message>
        <source>Interrupt</source>
        <translation>Interrupt</translation>
    </message>
    <message>
        <source>Total</source>
        <translation>Gesamt</translation>
    </message>
    <message>
        <source>Main CPU</source>
        <translation>Haupt-CPU</translation>
    </message>
    <message>
        <source>Description</source>
        <translation>Beschreibung</translation>
    </message>
    <message>
        <source>Choose the use of the computer, and the program that must be fast: a game, an audio engine or a control loop.</source>
        <translation>Die Verwendung des Computers und das Programm wählen, das schnell sein muss: ein Spiel, eine Audio-Engine oder eine Regelschleife.</translation>
    </message>
    <message>
        <source>Program</source>
        <translation>Programm</translation>
    </message>
    <message>
        <source>Correct…</source>
        <translation>Korrigieren…</translation>
    </message>
    <message>
        <source>Importance</source>
        <translation>Wichtigkeit</translation>
    </message>
    <message>
        <source>Measured</source>
        <translation>Gemessen</translation>
    </message>
    <message>
        <source>Tries each I/O scheduler of the disk with direct reads and writes on a temporary file of 256 MiB, then restores the present one.</source>
        <translation>Testet jeden I/O-Scheduler des Datenträgers mit direkten Lese- und Schreibzugriffen auf eine temporäre Datei von 256 MiB und stellt dann den aktuellen wieder her.</translation>
    </message>
    <message>
        <source>Loads every processor, and measures how late a task wakes up with each policy, preemption model, time slice and governor. The present settings are restored after each trial.</source>
        <translation>Lastet alle Prozessoren aus und misst, wie spät eine Task mit jeder Policy, jedem Preemption-Modell, jeder Zeitscheibe und jedem Governor aufwacht. Die aktuellen Einstellungen werden nach jedem Testlauf wiederhergestellt.</translation>
    </message>
    <message>
        <source>Directory on the disk to test</source>
        <translation>Verzeichnis auf dem zu testenden Datenträger</translation>
    </message>
    <message>
        <source>Compare</source>
        <translation>Vergleichen</translation>
    </message>
    <message>
        <source>Score</source>
        <translation>Punktzahl</translation>
    </message>
    <message>
        <source>Remark</source>
        <translation>Anmerkung</translation>
    </message>
    <message>
        <source>Use the best one…</source>
        <translation>Beste verwenden…</translation>
    </message>
    <message>
        <source>not available</source>
        <translation>nicht verfügbar</translation>
    </message>
    <message>
        <source>Real-time bandwidth</source>
        <translation>Echtzeit-Bandbreite</translation>
    </message>
    <message>
        <source>unlimited</source>
        <translation>unbegrenzt</translation>
    </message>
    <message>
        <source>Time that the real-time tasks can use in each period.</source>
        <translation>Zeit, die die Echtzeit-Tasks in jeder Periode nutzen können.</translation>
    </message>
    <message>
        <source>Round-robin slice</source>
        <translation>Round-Robin-Zeitscheibe</translation>
    </message>
    <message>
        <source>Automatic groups</source>
        <translation>Automatische Gruppen</translation>
    </message>
    <message>
        <source>NUMA balancing</source>
        <translation>NUMA-Balancing</translation>
    </message>
    <message>
        <source>Scheduler statistics</source>
        <translation>Scheduler-Statistiken</translation>
    </message>
    <message>
        <source>eBPF scheduler (sched_ext)</source>
        <translation>eBPF-Scheduler (sched_ext)</translation>
    </message>
    <message>
        <source>supported, not used</source>
        <translation>unterstützt, ungenutzt</translation>
    </message>
    <message>
        <source>not supported by this kernel</source>
        <translation>von diesem Kernel nicht unterstützt</translation>
    </message>
    <message>
        <source>Isolated CPUs</source>
        <translation>Isolierte CPUs</translation>
    </message>
    <message>
        <source>none</source>
        <translation>keine</translation>
    </message>
    <message>
        <source>Performance / efficient cores</source>
        <translation>Performance- / Effizienzkerne</translation>
    </message>
    <message>
        <source>Context switches</source>
        <translation>Kontextwechsel</translation>
    </message>
    <message>
        <source>Since the boot</source>
        <translation>Seit dem Booten</translation>
    </message>
    <message>
        <source>Processes and threads</source>
        <translation>Prozesse und Threads</translation>
    </message>
    <message>
        <source>%1 processes, %2 threads</source>
        <translation>%1 Prozesse, %2 Threads</translation>
    </message>
    <message>
        <source>Kernel threads</source>
        <translation>Kernel-Threads</translation>
    </message>
    <message>
        <source>Running / waiting for a disk</source>
        <translation>Laufend / auf Datenträger wartend</translation>
    </message>
    <message>
        <source>Zombies</source>
        <translation>Zombies</translation>
    </message>
    <message>
        <source>Ended, but not yet acknowledged by their parent.</source>
        <translation>Beendet, aber noch nicht von ihrem Elternprozess bestätigt.</translation>
    </message>
    <message>
        <source>New processes</source>
        <translation>Neue Prozesse</translation>
    </message>
    <message>
        <source>Policies</source>
        <translation>Policies</translation>
    </message>
    <message>
        <source>No program in particular</source>
        <translation>Kein bestimmtes Programm</translation>
    </message>
    <message>
        <source>No problem was found for this use.</source>
        <translation>Für diese Verwendung wurde kein Problem gefunden.</translation>
    </message>
    <message>
        <source>This directory is not on a physical disk of this computer.</source>
        <translation>Dieses Verzeichnis liegt nicht auf einem physischen Datenträger dieses Computers.</translation>
    </message>
    <message>
        <source>Measurement in progress…</source>
        <translation>Messung läuft…</translation>
    </message>
    <message>
        <source>current configuration</source>
        <translation>aktuelle Konfiguration</translation>
    </message>
</context>
<context>
    <name>lke::SecurityPage</name>
    <message>
        <source>Security</source>
        <translation>Sicherheit</translation>
    </message>
    <message>
        <source>Security modules in action, protections, and how the kernel was built and started.</source>
        <translation>Aktive Sicherheitsmodule, Schutzmechanismen und wie der Kernel gebaut und gestartet wurde.</translation>
    </message>
    <message>
        <source>Option</source>
        <translation>Option</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>Wert</translation>
    </message>
    <message>
        <source>Security modules</source>
        <translation>Sicherheitsmodule</translation>
    </message>
    <message>
        <source>Hardening</source>
        <translation>Härtung</translation>
    </message>
    <message>
        <source>Vulnerabilities of the processor</source>
        <translation>Schwachstellen des Prozessors</translation>
    </message>
    <message>
        <source>Protections</source>
        <translation>Schutzmechanismen</translation>
    </message>
    <message>
        <source>Kernel</source>
        <translation>Kernel</translation>
    </message>
    <message>
        <source>Kernel and command line</source>
        <translation>Kernel und Kommandozeile</translation>
    </message>
    <message>
        <source>Build options</source>
        <translation>Build-Optionen</translation>
    </message>
    <message>
        <source>Active</source>
        <translation>Aktiv</translation>
    </message>
    <message>
        <source>Not active</source>
        <translation>Nicht aktiv</translation>
    </message>
    <message>
        <source>Release</source>
        <translation>Release</translation>
    </message>
    <message>
        <source>Distribution</source>
        <translation>Distribution</translation>
    </message>
    <message>
        <source>Preemption</source>
        <translation>Preemption</translation>
    </message>
    <message>
        <source>Version</source>
        <translation>Version</translation>
    </message>
    <message>
        <source>Taint</source>
        <translation>Taint</translation>
    </message>
    <message>
        <source>none</source>
        <translation>keine</translation>
    </message>
    <message>
        <source>The kernel developers do not accept the bug reports of a tainted kernel.</source>
        <translation>Die Kernelentwickler akzeptieren keine Fehlerberichte eines Tainted-Kernels.</translation>
    </message>
</context>
<context>
    <name>lke::SettingsPage</name>
    <message>
        <source>Settings</source>
        <translation>Einstellungen</translation>
    </message>
    <message>
        <source>Preferences of this program. The settings of the kernel are in the Tuning page.</source>
        <translation>Voreinstellungen dieses Programms. Die Einstellungen des Kernels befinden sich auf der Seite Tuning.</translation>
    </message>
    <message>
        <source>Preferences</source>
        <translation>Voreinstellungen</translation>
    </message>
    <message>
        <source>As the desktop</source>
        <translation>Wie der Desktop</translation>
    </message>
    <message>
        <source>Light</source>
        <translation>Hell</translation>
    </message>
    <message>
        <source>Dark</source>
        <translation>Dunkel</translation>
    </message>
    <message>
        <source>%1 s</source>
        <translation>%1 s</translation>
    </message>
    <message>
        <source>Language</source>
        <translation>Sprache</translation>
    </message>
    <message>
        <source>Appearance</source>
        <translation>Erscheinungsbild</translation>
    </message>
    <message>
        <source>Sampling</source>
        <translation>Abtastung</translation>
    </message>
    <message>
        <source>A short interval gives precise curves, and uses a little more processor time.</source>
        <translation>Ein kurzes Intervall liefert genaue Kurven und benötigt etwas mehr Prozessorzeit.</translation>
    </message>
    <message>
        <source>Observes, analyzes and tunes the Linux kernel. MIT license.</source>
        <translation>Beobachtet, analysiert und optimiert den Linux-Kernel. MIT-Lizenz.</translation>
    </message>
    <message>
        <source>The interface runs without privileges. A separate helper, started on demand, asks for a password to change a setting. Nothing is sent over the network.</source>
        <translation>Die Oberfläche läuft ohne Privilegien. Ein separater, bei Bedarf gestarteter Helper fragt nach einem Passwort, um eine Einstellung zu ändern. Nichts wird über das Netzwerk gesendet.</translation>
    </message>
</context>
<context>
    <name>lke::Table</name>
    <message>
        <source>Search</source>
        <translation>Suchen</translation>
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
        <translation>eBPF-Programme, die im Kernel laufen, und Funktions-Tracer. Der Administrator muss den Zugriff autorisieren.</translation>
    </message>
    <message>
        <source>List the programs</source>
        <translation>Programme auflisten</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Name</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>Typ</translation>
    </message>
    <message>
        <source>Attached to</source>
        <translation>Angehängt an</translation>
    </message>
    <message>
        <source>Runs</source>
        <translation>Aufrufe</translation>
    </message>
    <message>
        <source>Mean time</source>
        <translation>Mittlere Zeit</translation>
    </message>
    <message>
        <source>Instructions</source>
        <translation>Instruktionen</translation>
    </message>
    <message>
        <source>Held by</source>
        <translation>Gehalten von</translation>
    </message>
    <message>
        <source>What it can do</source>
        <translation>Was es kann</translation>
    </message>
    <message>
        <source>Key</source>
        <translation>Schlüssel</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>Wert</translation>
    </message>
    <message>
        <source>Entries</source>
        <translation>Einträge</translation>
    </message>
    <message>
        <source>Maps: data shared with the programs</source>
        <translation>Maps: mit den Programmen geteilte Daten</translation>
    </message>
    <message>
        <source>The number of runs and the time need kernel.bpf_stats_enabled = 1.</source>
        <translation>Anzahl der Aufrufe und Zeit erfordern kernel.bpf_stats_enabled = 1.</translation>
    </message>
    <message>
        <source>Read the state</source>
        <translation>Status lesen</translation>
    </message>
    <message>
        <source>State</source>
        <translation>Zustand</translation>
    </message>
    <message>
        <source>Record</source>
        <translation>Aufzeichnen</translation>
    </message>
    <message>
        <source>Tracer</source>
        <translation>Tracer</translation>
    </message>
    <message>
        <source>Functions, for example: vfs_* schedule</source>
        <translation>Funktionen, zum Beispiel: vfs_* schedule</translation>
    </message>
    <message>
        <source>Functions</source>
        <translation>Funktionen</translation>
    </message>
    <message>
        <source>Find an event</source>
        <translation>Ein Event finden</translation>
    </message>
    <message>
        <source>Events</source>
        <translation>Events</translation>
    </message>
    <message>
        <source>Start</source>
        <translation>Starten</translation>
    </message>
    <message>
        <source>Stop</source>
        <translation>Stoppen</translation>
    </message>
    <message>
        <source>Reset everything</source>
        <translation>Alles zurücksetzen</translation>
    </message>
    <message>
        <source>Also stops the traces started by other tools</source>
        <translation>Stoppt auch die von anderen Werkzeugen gestarteten Traces</translation>
    </message>
    <message>
        <source>Trace</source>
        <translation>Trace</translation>
    </message>
    <message>
        <source>Read the trace</source>
        <translation>Trace lesen</translation>
    </message>
    <message>
        <source>none</source>
        <translation>keine</translation>
    </message>
    <message>
        <source>Recording</source>
        <translation>Aufzeichnung</translation>
    </message>
    <message>
        <source>yes</source>
        <translation>ja</translation>
    </message>
    <message>
        <source>no</source>
        <translation>nein</translation>
    </message>
    <message>
        <source>Clock</source>
        <translation>Clock</translation>
    </message>
    <message>
        <source>Buffer of each CPU</source>
        <translation>Puffer je CPU</translation>
    </message>
    <message>
        <source>Active events</source>
        <translation>Aktive Events</translation>
    </message>
    <message>
        <source>Function filter</source>
        <translation>Funktionsfilter</translation>
    </message>
    <message>
        <source>Dynamic probes</source>
        <translation>Dynamische Probes</translation>
    </message>
    <message>
        <source>kprobe and uprobe points.</source>
        <translation>kprobe- und uprobe-Punkte.</translation>
    </message>
    <message>
        <source>Instances</source>
        <translation>Instanzen</translation>
    </message>
    <message>
        <source>Separate buffers created by other tools.</source>
        <translation>Separate Puffer, die von anderen Werkzeugen erstellt wurden.</translation>
    </message>
    <message>
        <source>Traced functions</source>
        <translation>Getracte Funktionen</translation>
    </message>
    <message>
        <source>Functions of the kernel that call ftrace, live patching or eBPF now.</source>
        <translation>Kernelfunktionen, die jetzt ftrace, Live-Patching oder eBPF aufrufen.</translation>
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
        <translation>Ändert das Verhalten des Kernels. Jede Änderung wird geprüft, protokolliert und ist umkehrbar.</translation>
    </message>
    <message>
        <source>Parameters</source>
        <translation>Parameter</translation>
    </message>
    <message>
        <source>Profiles</source>
        <translation>Profile</translation>
    </message>
    <message>
        <source>History</source>
        <translation>Verlauf</translation>
    </message>
    <message>
        <source>Parameter</source>
        <translation>Parameter</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>Wert</translation>
    </message>
    <message>
        <source>Default</source>
        <translation>Standard</translation>
    </message>
    <message>
        <source>Group</source>
        <translation>Gruppe</translation>
    </message>
    <message>
        <source>Summary</source>
        <translation>Übersicht</translation>
    </message>
    <message>
        <source>New value</source>
        <translation>Neuer Wert</translation>
    </message>
    <message>
        <source>Add to the changes</source>
        <translation>Zu Änderungen hinzufügen</translation>
    </message>
    <message>
        <source>Setting</source>
        <translation>Einstellung</translation>
    </message>
    <message>
        <source>Current</source>
        <translation>Aktuell</translation>
    </message>
    <message>
        <source>New</source>
        <translation>Neu</translation>
    </message>
    <message>
        <source>Apply…</source>
        <translation>Anwenden…</translation>
    </message>
    <message>
        <source>Remove</source>
        <translation>Entfernen</translation>
    </message>
    <message>
        <source>Changes to apply</source>
        <translation>Anzuwendende Änderungen</translation>
    </message>
    <message>
        <source>A profile is a starting point for one use. Only the values that differ from the present ones are listed.</source>
        <translation>Ein Profil ist ein Ausgangspunkt für eine Verwendung. Nur die von den aktuellen abweichenden Werte sind aufgeführt.</translation>
    </message>
    <message>
        <source>Profile</source>
        <translation>Profil</translation>
    </message>
    <message>
        <source>Proposed</source>
        <translation>Vorgeschlagen</translation>
    </message>
    <message>
        <source>Reason</source>
        <translation>Grund</translation>
    </message>
    <message>
        <source>The profile was added to the changes. Nothing is applied yet.</source>
        <translation>Das Profil wurde zu den Änderungen hinzugefügt. Noch ist nichts angewendet.</translation>
    </message>
    <message>
        <source>Date</source>
        <translation>Datum</translation>
    </message>
    <message>
        <source>State</source>
        <translation>Zustand</translation>
    </message>
    <message>
        <source>Changes</source>
        <translation>Änderungen</translation>
    </message>
    <message>
        <source>Undo this change</source>
        <translation>Änderung rückgängig machen</translation>
    </message>
    <message>
        <source>(administrator)</source>
        <translation>(Administrator)</translation>
    </message>
    <message>
        <source>Disk</source>
        <translation>Datenträger</translation>
    </message>
    <message>
        <source>Interrupt</source>
        <translation>Interrupt</translation>
    </message>
    <message>
        <source>Processor</source>
        <translation>Prozessor</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>Arbeitsspeicher</translation>
    </message>
    <message>
        <source>Current value</source>
        <translation>Aktueller Wert</translation>
    </message>
    <message>
        <source>Usual default</source>
        <translation>Üblicher Standard</translation>
    </message>
    <message>
        <source>Range</source>
        <translation>Bereich</translation>
    </message>
    <message>
        <source>Risk</source>
        <translation>Risiko</translation>
    </message>
    <message>
        <source>High</source>
        <translation>Hoch</translation>
    </message>
    <message>
        <source>Medium</source>
        <translation>Mittel</translation>
    </message>
    <message>
        <source>Low</source>
        <translation>Niedrig</translation>
    </message>
    <message>
        <source>Attention</source>
        <translation>Achtung</translation>
    </message>
    <message>
        <source>Cannot be undone before a reboot</source>
        <translation>Vor einem Neustart nicht rückgängig zu machen</translation>
    </message>
    <message>
        <source>disabled</source>
        <translation>deaktiviert</translation>
    </message>
    <message>
        <source>enabled</source>
        <translation>aktiviert</translation>
    </message>
    <message>
        <source>Protected</source>
        <translation>Geschützt</translation>
    </message>
    <message>
        <source>This program never changes this parameter</source>
        <translation>Dieses Programm ändert diesen Parameter nie</translation>
    </message>
    <message>
        <source>undone</source>
        <translation>rückgängig gemacht</translation>
    </message>
    <message>
        <source>kept after a reboot</source>
        <translation>nach Neustart beibehalten</translation>
    </message>
    <message>
        <source>until the next reboot</source>
        <translation>bis zum nächsten Neustart</translation>
    </message>
</context>
</TS>
