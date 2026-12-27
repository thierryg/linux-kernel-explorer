<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="it_IT">
<context>
    <name>Core</name>
    <message>
        <source>The processors are saturated</source>
        <translation>I processori sono saturi</translation>
    </message>
    <message>
        <source>%1 busy, tasks waited for a CPU %2 of the time, load average %3 for %4 CPUs</source>
        <translation>%1 occupato, i task hanno atteso una CPU per il %2 del tempo, carico medio %3 per %4 CPU</translation>
    </message>
    <message>
        <source>More tasks are ready to run than there are processors. Find the largest consumers in Processes, lower their priority or limit them with a cgroup.</source>
        <translation>Ci sono più task pronti che processori. Cerca i maggiori consumatori in Processi, abbassane la priorità o limitali con un cgroup.</translation>
    </message>
    <message>
        <source>One processor is saturated while the others are idle</source>
        <translation>Un processore è saturo mentre gli altri sono inattivi</translation>
    </message>
    <message>
        <source>busiest CPU: %1, average: %2</source>
        <translation>CPU più occupata: %1, media: %2</translation>
    </message>
    <message>
        <source>A single thread limits the speed. More cores would not help: a higher frequency, a performance governor or a better parallel program would.</source>
        <translation>Un solo thread limita la velocità. Più core non aiuterebbero: servirebbero una frequenza più alta, il governor performance o un programma meglio parallelizzato.</translation>
    </message>
    <message>
        <source>The hypervisor takes processor time from this machine</source>
        <translation>L&apos;hypervisor sottrae tempo di processore a questa macchina</translation>
    </message>
    <message>
        <source>%1 stolen</source>
        <translation>%1 sottratto</translation>
    </message>
    <message>
        <source>The physical host is overloaded. Only its administrator can solve this.</source>
        <translation>L&apos;host fisico è sovraccarico. Solo il suo amministratore può risolvere il problema.</translation>
    </message>
    <message>
        <source>The processor slows down because it is too hot</source>
        <translation>Il processore rallenta perché è troppo caldo</translation>
    </message>
    <message>
        <source>%1 throttling events in the window</source>
        <translation>%1 eventi di throttling nella finestra</translation>
    </message>
    <message>
        <source>Clean the fans, renew the thermal paste or lower the power limits. No software setting replaces a working cooling system.</source>
        <translation>Pulisci le ventole, rinnova la pasta termica o abbassa i limiti di potenza. Nessuna impostazione software sostituisce un raffreddamento funzionante.</translation>
    </message>
    <message>
        <source>Interrupts saturate one processor</source>
        <translation>Gli interrupt saturano un processore</translation>
    </message>
    <message>
        <source>CPU %1 spends %2 of its time in interrupts</source>
        <translation>La CPU %1 passa il %2 del suo tempo negli interrupt</translation>
    </message>
    <message>
        <source>Spread the interrupts with irqbalance, with their affinity, or with RPS for a network adapter that has a single queue.</source>
        <translation>Distribuisci gli interrupt con irqbalance, con la loro affinità, o con RPS per un adattatore di rete con una sola coda.</translation>
    </message>
    <message>
        <source>The rate of context switches is very high</source>
        <translation>La frequenza dei context switch è molto alta</translation>
    </message>
    <message>
        <source>%1 per second and per CPU</source>
        <translation>%1 al secondo e per CPU</translation>
    </message>
    <message>
        <source>Threads wake each other up too often: lock contention, small messages or timers. Sort the processes by context switches to find them.</source>
        <translation>I thread si risvegliano a vicenda troppo spesso: contesa sui lock, messaggi piccoli o timer. Ordina i processi per context switch per trovarli.</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>Memoria</translation>
    </message>
    <message>
        <source>The memory is nearly exhausted</source>
        <translation>La memoria è quasi esaurita</translation>
    </message>
    <message>
        <source>%1 used, tasks waited for memory %2 of the time</source>
        <translation>%1 usato, i task hanno atteso memoria per il %2 del tempo</translation>
    </message>
    <message>
        <source>The kernel spends time to free memory. Close programs or add memory. Compare the PSS of the processes, not their RSS.</source>
        <translation>Il kernel impiega tempo per liberare memoria. Chiudi dei programmi o aggiungi memoria. Confronta il PSS dei processi, non il loro RSS.</translation>
    </message>
    <message>
        <source>The system swaps continuously</source>
        <translation>Il sistema usa lo swap di continuo</translation>
    </message>
    <message>
        <source>%1/s read, %2/s written</source>
        <translation>%1/s letti, %2/s scritti</translation>
    </message>
    <message>
        <source>The working set does not fit in memory. Swap in is the most harmful part, because a program waits for each page.</source>
        <translation>Il working set non sta in memoria. Lo swap in è la parte più dannosa, perché il programma attende ogni pagina.</translation>
    </message>
    <message>
        <source>The kernel killed a process to recover memory</source>
        <translation>Il kernel ha terminato un processo per recuperare memoria</translation>
    </message>
    <message>
        <source>%1 processes killed in the window</source>
        <translation>%1 processi terminati nella finestra</translation>
    </message>
    <message>
        <source>Search is:oom in the kernel log to know which one, and which memory cgroup or zone was full.</source>
        <translation>Cerca is:oom nel log del kernel per sapere quale, e quale memory cgroup o zona era pieno.</translation>
    </message>
    <message>
        <source>Programs wait for the defragmentation of the memory</source>
        <translation>I programmi attendono la deframmentazione della memoria</translation>
    </message>
    <message>
        <source>%1 direct compactions per second</source>
        <translation>%1 compattazioni dirette al secondo</translation>
    </message>
    <message>
        <source>Huge pages are requested, but the free memory is fragmented. Use the madvise mode of transparent huge pages, or reserve huge pages at boot.</source>
        <translation>Vengono richieste huge page, ma la memoria libera è frammentata. Usa la modalità madvise delle transparent huge page o riserva huge page all&apos;avvio.</translation>
    </message>
    <message>
        <source>Disk</source>
        <translation>Disco</translation>
    </message>
    <message>
        <source>The disk %1 limits the system</source>
        <translation>Il disco %1 limita il sistema</translation>
    </message>
    <message>
        <source>%1 busy, %2 ms per request, %3 requests queued, tasks waited for I/O %4 of the time</source>
        <translation>%1 occupato, %2 ms per richiesta, %3 richieste in coda, i task hanno atteso I/O per il %4 del tempo</translation>
    </message>
    <message>
        <source>Reduce the simultaneous accesses, use an I/O scheduler such as bfq or mq-deadline for a slow disk, or write dirty pages earlier.</source>
        <translation>Riduci gli accessi simultanei, usa uno scheduler I/O come bfq o mq-deadline per un disco lento, o scrivi prima le pagine sporche.</translation>
    </message>
    <message>
        <source>Network</source>
        <translation>Rete</translation>
    </message>
    <message>
        <source>The link %1 is saturated</source>
        <translation>Il collegamento %1 è saturo</translation>
    </message>
    <message>
        <source>%1 of the capacity</source>
        <translation>%1 della capacità</translation>
    </message>
    <message>
        <source>The link speed is the limit. The fq and bbr pair keeps the latency low while it is full.</source>
        <translation>Il limite è la velocità del collegamento. La coppia fq e bbr mantiene bassa la latenza quando è pieno.</translation>
    </message>
    <message>
        <source>Network packets are lost by this machine</source>
        <translation>Questa macchina perde pacchetti di rete</translation>
    </message>
    <message>
        <source>%1 dropped and %2 in error per second</source>
        <translation>%1 scartati e %2 in errore al secondo</translation>
    </message>
    <message>
        <source>The processors do not empty the receive queues fast enough, or the cable is faulty. Raise the backlog and the budget, and spread the interrupts.</source>
        <translation>I processori non svuotano abbastanza in fretta le code di ricezione, o il cavo è difettoso. Aumenta il backlog e il budget e distribuisci gli interrupt.</translation>
    </message>
    <message>
        <source>TCP sends many segments again</source>
        <translation>TCP ritrasmette molti segmenti</translation>
    </message>
    <message>
        <source>%1 of the segments</source>
        <translation>%1 dei segmenti</translation>
    </message>
    <message>
        <source>The path is congested or loses packets. Check the Wi-Fi signal and the cable first.</source>
        <translation>Il percorso è congestionato o perde pacchetti. Controlla prima il segnale Wi-Fi e il cavo.</translation>
    </message>
    <message>
        <source>A server refuses connections because its queue is full</source>
        <translation>Un server rifiuta connessioni perché la sua coda è piena</translation>
    </message>
    <message>
        <source>%1 connections per second</source>
        <translation>%1 connessioni al secondo</translation>
    </message>
    <message>
        <source>The program accepts connections too slowly, or its queue is too short. Raise somaxconn and the backlog of the program.</source>
        <translation>Il programma accetta le connessioni troppo lentamente, o la sua coda è troppo corta. Aumenta somaxconn e il backlog del programma.</translation>
    </message>
    <message>
        <source>The connection tracking table is nearly full</source>
        <translation>La tabella di connection tracking è quasi piena</translation>
    </message>
    <message>
        <source>New connections will be dropped. Raise the limit, or shorten the timeouts.</source>
        <translation>Le nuove connessioni verranno scartate. Aumenta il limite o accorcia i timeout.</translation>
    </message>
    <message>
        <source>Files</source>
        <translation>File</translation>
    </message>
    <message>
        <source>The limit of open files is nearly reached</source>
        <translation>Il limite di file aperti è quasi raggiunto</translation>
    </message>
    <message>
        <source>Programs will fail to open files. Look for a program that leaks descriptors before you raise the limit.</source>
        <translation>I programmi non riusciranno ad aprire file. Cerca un programma che perde descrittori prima di aumentare il limite.</translation>
    </message>
    <message>
        <source>The graphics processor is the limit</source>
        <translation>Il limite è il processore grafico</translation>
    </message>
    <message>
        <source>%1 busy</source>
        <translation>%1 occupato</translation>
    </message>
    <message>
        <source>This is the normal state of a game or of a computation. To raise the frame rate, lower the resolution or the quality.</source>
        <translation>È lo stato normale di un gioco o di un calcolo. Per aumentare il frame rate, riduci la risoluzione o la qualità.</translation>
    </message>
    <message>
        <source>The memory of the graphics processor is full</source>
        <translation>La memoria del processore grafico è piena</translation>
    </message>
    <message>
        <source>Data moves through PCI Express, which is much slower. Lower the texture quality or the size of the model.</source>
        <translation>I dati passano da PCI Express, che è molto più lento. Riduci la qualità delle texture o la dimensione del modello.</translation>
    </message>
    <message>
        <source>%1, %2 running</source>
        <translation>%1, %2 in esecuzione</translation>
    </message>
    <message>
        <source>%1 throttling events</source>
        <translation>%1 eventi di throttling</translation>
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
        <translation>Disco %1</translation>
    </message>
    <message>
        <source>%1 queued, %2 ms</source>
        <translation>%1 in coda, %2 ms</translation>
    </message>
    <message>
        <source>Network %1</source>
        <translation>Rete %1</translation>
    </message>
    <message>
        <source>%1 drops/s</source>
        <translation>%1 scarti/s</translation>
    </message>
    <message>
        <source>%1 errors/s</source>
        <translation>%1 errori/s</translation>
    </message>
    <message>
        <source>memory %1</source>
        <translation>memoria %1</translation>
    </message>
    <message>
        <source>Nothing limits the machine</source>
        <translation>Nulla limita la macchina</translation>
    </message>
    <message>
        <source>Limited by the GPU</source>
        <translation>Limitata dalla GPU</translation>
    </message>
    <message>
        <source>Limited by one thread</source>
        <translation>Limitata da un thread</translation>
    </message>
    <message>
        <source>Limited by the CPU</source>
        <translation>Limitata dalla CPU</translation>
    </message>
    <message>
        <source>Limited by the memory</source>
        <translation>Limitata dalla memoria</translation>
    </message>
    <message>
        <source>Limited by the disk</source>
        <translation>Limitata dal disco</translation>
    </message>
    <message>
        <source>Limited by the temperature</source>
        <translation>Limitata dalla temperatura</translation>
    </message>
    <message>
        <source>Frequency governor</source>
        <translation>Governor di frequenza</translation>
    </message>
    <message>
        <source>The performance governor avoids the delay of the frequency changes. It uses more energy: apply it only while it is useful, as GameMode does.</source>
        <translation>Il governor performance evita il ritardo dei cambi di frequenza. Consuma più energia: applicalo solo finché è utile, come fa GameMode.</translation>
    </message>
    <message>
        <source>not managed by the kernel</source>
        <translation>non gestito dal kernel</translation>
    </message>
    <message>
        <source>not supported by this kernel</source>
        <translation>non supportato da questo kernel</translation>
    </message>
    <message>
        <source>installed</source>
        <translation>installato</translation>
    </message>
    <message>
        <source>not installed</source>
        <translation>non installato</translation>
    </message>
    <message>
        <source>PCI Express link of %1</source>
        <translation>Collegamento PCI Express di %1</translation>
    </message>
    <message>
        <source>A card that uses fewer lanes than it supports is in the wrong slot, or badly inserted.</source>
        <translation>Una scheda che usa meno lane di quelle supportate è nello slot sbagliato o è inserita male.</translation>
    </message>
    <message>
        <source>Clock source</source>
        <translation>Clocksource</translation>
    </message>
    <message>
        <source>The TSC is read in a few nanoseconds. hpet and acpi_pm need more than one microsecond, and slow down every program that measures time.</source>
        <translation>Il TSC si legge in pochi nanosecondi. hpet e acpi_pm richiedono più di un microsecondo e rallentano ogni programma che misura il tempo.</translation>
    </message>
    <message>
        <source>Memory maps</source>
        <translation>Mappe di memoria</translation>
    </message>
    <message>
        <source>Several Windows games crash under Proton with the old limit of 65530.</source>
        <translation>Diversi giochi Windows vanno in crash sotto Proton con il vecchio limite di 65530.</translation>
    </message>
    <message>
        <source>Split lock penalty</source>
        <translation>Penalità split lock</translation>
    </message>
    <message>
        <source>The penalty slows down games that lock two cache lines at once.</source>
        <translation>La penalità rallenta i giochi che bloccano due linee di cache contemporaneamente.</translation>
    </message>
    <message>
        <source>Transparent huge pages</source>
        <translation>Transparent huge page</translation>
    </message>
    <message>
        <source>The madvise mode lets each program choose, and avoids pauses.</source>
        <translation>La modalità madvise lascia scegliere a ogni programma ed evita le pause.</translation>
    </message>
    <message>
        <source>GameMode (Feral Interactive) applies the performance settings only while a game runs.</source>
        <translation>GameMode (Feral Interactive) applica le impostazioni di prestazioni solo mentre un gioco è in esecuzione.</translation>
    </message>
    <message>
        <source>MangoHud displays the frame times and what limits them inside the game.</source>
        <translation>MangoHud mostra dentro il gioco i tempi dei frame e cosa li limita.</translation>
    </message>
    <message>
        <source>Gamescope (Valve) isolates the game in its own compositor and scales the image.</source>
        <translation>Gamescope (Valve) isola il gioco in un proprio compositor e ridimensiona l&apos;immagine.</translation>
    </message>
    <message>
        <source>Preemptible kernel</source>
        <translation>Kernel preemptible</translation>
    </message>
    <message>
        <source>standard kernel</source>
        <translation>kernel standard</translation>
    </message>
    <message>
        <source>PREEMPT_RT bounds the latency. A standard kernel only improves the average.</source>
        <translation>PREEMPT_RT limita la latenza massima. Un kernel standard migliora solo la media.</translation>
    </message>
    <message>
        <source>Isolated CPUs</source>
        <translation>CPU isolate</translation>
    </message>
    <message>
        <source>none</source>
        <translation>nessuna</translation>
    </message>
    <message>
        <source>Reserve CPUs with isolcpus, nohz_full and rcu_nocbs on the kernel command line.</source>
        <translation>Riserva delle CPU con isolcpus, nohz_full e rcu_nocbs sulla riga di comando del kernel.</translation>
    </message>
    <message>
        <source>Timer migration</source>
        <translation>Migrazione dei timer</translation>
    </message>
    <message>
        <source>Timers stay on the CPU that armed them.</source>
        <translation>I timer restano sulla CPU che li ha armati.</translation>
    </message>
    <message>
        <source>NUMA balancing</source>
        <translation>Bilanciamento NUMA</translation>
    </message>
    <message>
        <source>The sampling page faults add latency.</source>
        <translation>I page fault di campionamento aggiungono latenza.</translation>
    </message>
    <message>
        <source>Hard lockup detector</source>
        <translation>Rilevatore di hard lockup</translation>
    </message>
    <message>
        <source>It interrupts every CPU periodically.</source>
        <translation>Interrompe periodicamente tutte le CPU.</translation>
    </message>
    <message>
        <source>Their background defragmentation causes unexpected page faults.</source>
        <translation>La loro deframmentazione in background causa page fault imprevisti.</translation>
    </message>
    <message>
        <source>Background compaction</source>
        <translation>Compattazione in background</translation>
    </message>
    <message>
        <source>It moves pages, and their next access causes a fault.</source>
        <translation>Sposta le pagine, e il loro accesso successivo causa un fault.</translation>
    </message>
    <message>
        <source>Simultaneous multithreading</source>
        <translation>Simultaneous multithreading</translation>
    </message>
    <message>
        <source>active</source>
        <translation>attivo</translation>
    </message>
    <message>
        <source>inactive</source>
        <translation>inattivo</translation>
    </message>
    <message>
        <source>Two threads of one core disturb each other. Leave the sibling of a real-time CPU empty.</source>
        <translation>Due thread di uno stesso core si disturbano. Lascia vuoto il sibling di una CPU real-time.</translation>
    </message>
    <message>
        <source>Deepest idle state</source>
        <translation>Stato di idle più profondo</translation>
    </message>
    <message>
        <source>exit latency %1 µs</source>
        <translation>latenza di uscita %1 µs</translation>
    </message>
    <message>
        <source>Deep idle states wake up slowly. The application can hold /dev/cpu_dma_latency open to avoid them.</source>
        <translation>Gli stati di idle profondi si risvegliano lentamente. L&apos;applicazione può tenere aperto /dev/cpu_dma_latency per evitarli.</translation>
    </message>
    <message>
        <source>cyclictest (rt-tests) is the reference to measure the latency for hours under load.</source>
        <translation>cyclictest (rt-tests) è il riferimento per misurare la latenza per ore sotto carico.</translation>
    </message>
    <message>
        <source>rtla finds which kernel function caused a latency.</source>
        <translation>rtla trova quale funzione del kernel ha causato una latenza.</translation>
    </message>
    <message>
        <source>Connection queue</source>
        <translation>Coda delle connessioni</translation>
    </message>
    <message>
        <source>A short queue refuses connections during peaks.</source>
        <translation>Una coda corta rifiuta connessioni durante i picchi.</translation>
    </message>
    <message>
        <source>Receive buffer</source>
        <translation>Buffer di ricezione</translation>
    </message>
    <message>
        <source>Needed for one fast connection over a long distance.</source>
        <translation>Necessario per una connessione veloce su lunga distanza.</translation>
    </message>
    <message>
        <source>Send buffer</source>
        <translation>Buffer di invio</translation>
    </message>
    <message>
        <source>Automatic groups</source>
        <translation>Gruppi automatici</translation>
    </message>
    <message>
        <source>They are designed for desktops, and distort the priorities of services.</source>
        <translation>Sono pensati per i desktop e distorcono le priorità dei servizi.</translation>
    </message>
    <message>
        <source>SYN flood protection</source>
        <translation>Protezione da SYN flood</translation>
    </message>
    <message>
        <source>Keeps a public server reachable during an attack.</source>
        <translation>Mantiene raggiungibile un server pubblico durante un attacco.</translation>
    </message>
    <message>
        <source>Pressure stall information</source>
        <translation>Pressure stall information</translation>
    </message>
    <message>
        <source>available</source>
        <translation>disponibile</translation>
    </message>
    <message>
        <source>missing</source>
        <translation>mancante</translation>
    </message>
    <message>
        <source>Add psi=1 to the kernel command line to measure the saturation.</source>
        <translation>Aggiungi psi=1 alla riga di comando del kernel per misurare la saturazione.</translation>
    </message>
    <message>
        <source>TuneD applies complete profiles, and changes them according to the load.</source>
        <translation>TuneD applica profili completi e li cambia in base al carico.</translation>
    </message>
    <message>
        <source>irqbalance spreads the interrupts over the processors.</source>
        <translation>irqbalance distribuisce gli interrupt sui processori.</translation>
    </message>
    <message>
        <source>Gaming</source>
        <translation>Gaming</translation>
    </message>
    <message>
        <source>Low latency</source>
        <translation>Bassa latenza</translation>
    </message>
    <message>
        <source>Real time</source>
        <translation>Real-time</translation>
    </message>
    <message>
        <source>Server</source>
        <translation>Server</translation>
    </message>
    <message>
        <source>%1 uses the highest real-time priority</source>
        <translation>%1 usa la priorità real-time più alta</translation>
    </message>
    <message>
        <source>The priority 99 belongs to the kernel threads that migrate tasks and detect lockups. An application should stay below.</source>
        <translation>La priorità 99 appartiene ai thread del kernel che migrano i task e rilevano i lockup. Un&apos;applicazione dovrebbe restare al di sotto.</translation>
    </message>
    <message>
        <source>The real-time task %1 waits for a processor</source>
        <translation>Il task real-time %1 attende un processore</translation>
    </message>
    <message>
        <source>%1 ms of delay per second</source>
        <translation>%1 ms di ritardo al secondo</translation>
    </message>
    <message>
        <source>A task of equal or higher priority occupies its processor. Raise its priority, or give it a processor of its own.</source>
        <translation>Un task di priorità uguale o superiore occupa il suo processore. Aumentane la priorità o assegnagli un processore dedicato.</translation>
    </message>
    <message>
        <source>The real-time task %1 does not use the isolated processors</source>
        <translation>Il task real-time %1 non usa i processori isolati</translation>
    </message>
    <message>
        <source>processors allowed: %1, isolated: %2</source>
        <translation>processori consentiti: %1, isolati: %2</translation>
    </message>
    <message>
        <source>The scheduler never moves a task to an isolated processor: the affinity must be set explicitly.</source>
        <translation>Lo scheduler non sposta mai un task su un processore isolato: l&apos;affinità va impostata esplicitamente.</translation>
    </message>
    <message>
        <source>Several SCHED_FIFO tasks share the processor %1</source>
        <translation>Diversi task SCHED_FIFO condividono il processore %1</translation>
    </message>
    <message>
        <source>With SCHED_FIFO, a task keeps the processor until it sleeps. Separate them, or order their priorities by period (rate monotonic).</source>
        <translation>Con SCHED_FIFO, un task tiene il processore finché non va in sleep. Separali o ordina le loro priorità per periodo (rate monotonic).</translation>
    </message>
    <message>
        <source>No processor is reserved for the real-time tasks</source>
        <translation>Nessun processore è riservato ai task real-time</translation>
    </message>
    <message>
        <source>Any task or interrupt can delay a control loop. Reserve processors on the kernel command line, for example: isolcpus=managed_irq,domain,2-3 nohz_full=2-3 rcu_nocbs=2-3.</source>
        <translation>Qualsiasi task o interrupt può ritardare un ciclo di controllo. Riserva dei processori sulla riga di comando del kernel, per esempio: isolcpus=managed_irq,domain,2-3 nohz_full=2-3 rcu_nocbs=2-3.</translation>
    </message>
    <message>
        <source>Interrupts reach the isolated processors</source>
        <translation>Gli interrupt raggiungono i processori isolati</translation>
    </message>
    <message>
        <source>%1 interrupt lines</source>
        <translation>%1 linee di interrupt</translation>
    </message>
    <message>
        <source>Each interrupt delays the real-time task. Move them to the other processors. Interrupts managed by the driver, such as those of NVMe queues, refuse the change.</source>
        <translation>Ogni interrupt ritarda il task real-time. Spostali sugli altri processori. Gli interrupt gestiti dal driver, come quelli delle code NVMe, rifiutano la modifica.</translation>
    </message>
    <message>
        <source>Ordinary tasks run on the isolated processors</source>
        <translation>Task ordinari girano sui processori isolati</translation>
    </message>
    <message>
        <source>Their affinity contains an isolated processor. Restrict it to: %1.</source>
        <translation>La loro affinità contiene un processore isolato. Limitala a: %1.</translation>
    </message>
    <message>
        <source>%1 waits for a processor</source>
        <translation>%1 attende un processore</translation>
    </message>
    <message>
        <source>The process is ready, but other tasks run instead: this is what causes irregular frame times and audio dropouts. A higher priority shortens the wait.</source>
        <translation>Il processo è pronto, ma girano altri task: è la causa di tempi di frame irregolari e interruzioni dell&apos;audio. Una priorità più alta accorcia l&apos;attesa.</translation>
    </message>
    <message>
        <source>The thread %1 of %2 saturates a processor</source>
        <translation>Il thread %1 di %2 satura un processore</translation>
    </message>
    <message>
        <source>%1 of CPU %2</source>
        <translation>%1 della CPU %2</translation>
    </message>
    <message>
        <source>The speed depends on this thread only. Give it the fastest cores and the highest frequency. In a game, reduce the settings that load the CPU: view distance, simulation, number of characters.</source>
        <translation>La velocità dipende solo da questo thread. Assegnagli i core più veloci e la frequenza più alta. In un gioco, riduci le impostazioni che caricano la CPU: distanza visiva, simulazione, numero di personaggi.</translation>
    </message>
    <message>
        <source>%1 runs partly on the efficient cores</source>
        <translation>%1 gira in parte sugli efficiency core</translation>
    </message>
    <message>
        <source>%1 busy threads</source>
        <translation>%1 thread occupati</translation>
    </message>
    <message>
        <source>This processor has two types of cores. Keeping a latency-sensitive process on the performance cores (%1) avoids slow frames.</source>
        <translation>Questo processore ha due tipi di core. Tenere un processo sensibile alla latenza sui performance core (%1) evita frame lenti.</translation>
    </message>
    <message>
        <source>%1 is often interrupted by other tasks</source>
        <translation>%1 viene spesso interrotto da altri task</translation>
    </message>
    <message>
        <source>%1 of its context switches are involuntary</source>
        <translation>%1 dei suoi context switch sono involontari</translation>
    </message>
    <message>
        <source>The process uses its whole time slice, or a task of higher priority takes its place. A longer slice (base_slice_ns) or SCHED_BATCH improves computations; a higher priority improves latency.</source>
        <translation>Il processo usa tutto il suo time slice, oppure un task di priorità più alta prende il suo posto. Uno slice più lungo (base_slice_ns) o SCHED_BATCH migliora i calcoli; una priorità più alta migliora la latenza.</translation>
    </message>
    <message>
        <source>Background tasks compete with the interactive ones</source>
        <translation>I task in background competono con quelli interattivi</translation>
    </message>
    <message>
        <source>SCHED_BATCH and a nice value of 10 leave the processor to the interactive tasks, without stopping the others.</source>
        <translation>SCHED_BATCH e un valore nice di 10 lasciano il processore ai task interattivi, senza fermare gli altri.</translation>
    </message>
    <message>
        <source>The eBPF scheduler %1 is active</source>
        <translation>Lo scheduler eBPF %1 è attivo</translation>
    </message>
    <message>
        <source>It replaces the default policy for ordinary tasks. Real-time and deadline tasks keep their classes.</source>
        <translation>Sostituisce la policy predefinita per i task ordinari. I task real-time e deadline mantengono le loro classi.</translation>
    </message>
    <message>
        <source>This kernel accepts an eBPF scheduler</source>
        <translation>Questo kernel accetta uno scheduler eBPF</translation>
    </message>
    <message>
        <source>The scx project provides schedulers for this use: scx_lavd was designed for games, and scx_bpfland for interactive tasks under load. Compare them with the measurements of this program.</source>
        <translation>Il progetto scx fornisce scheduler per questo uso: scx_lavd è stato pensato per i giochi e scx_bpfland per i task interattivi sotto carico. Confrontali con le misure di questo programma.</translation>
    </message>
    <message>
        <source>The real-time bandwidth safeguard is disabled</source>
        <translation>La protezione della banda real-time è disattivata</translation>
    </message>
    <message>
        <source>A real-time task that loops freezes its processor. This is acceptable only for a proven application on isolated processors.</source>
        <translation>Un task real-time in loop blocca il suo processore. È accettabile solo per un&apos;applicazione collaudata su processori isolati.</translation>
    </message>
    <message>
        <source>The frequency of the processors follows the load with a delay</source>
        <translation>La frequenza dei processori segue il carico con ritardo</translation>
    </message>
    <message>
        <source>Median latency</source>
        <translation>Latenza mediana</translation>
    </message>
    <message>
        <source>Latency (99 %)</source>
        <translation>Latenza (99 %)</translation>
    </message>
    <message>
        <source>Latency under load (99 %)</source>
        <translation>Latenza sotto carico (99 %)</translation>
    </message>
    <message>
        <source>Operations</source>
        <translation>Operazioni</translation>
    </message>
    <message>
        <source>Bandwidth</source>
        <translation>Banda</translation>
    </message>
    <message>
        <source>The original settings could not be restored after the trial %1. Undo the last change in the history.</source>
        <translation>Non è stato possibile ripristinare le impostazioni originali dopo la prova %1. Annulla l&apos;ultima modifica nella cronologia.</translation>
    </message>
    <message>
        <source>Nothing can be compared: only %1 configuration could be measured.</source>
        <translation>Nulla da confrontare: è stato possibile misurare solo %1 configurazione.</translation>
    </message>
    <message>
        <source>Keep the current configuration: %1 has the best result.</source>
        <translation>Mantieni la configurazione attuale: %1 ha il risultato migliore.</translation>
    </message>
    <message>
        <source>%1 is %2 % better than the current configuration.</source>
        <translation>%1 è migliore del %2 % rispetto alla configurazione attuale.</translation>
    </message>
    <message>
        <source>Keep the current configuration: the difference with %1 is within the noise.</source>
        <translation>Mantieni la configurazione attuale: la differenza con %1 rientra nel rumore.</translation>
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
        <translation>Il test richiede 1 GiB di spazio libero.</translation>
    </message>
    <message>
        <source>Direct I/O is not possible in %1: %2</source>
        <translation>L&apos;I/O diretto non è possibile in %1: %2</translation>
    </message>
    <message>
        <source>The test file could not be written.</source>
        <translation>Non è stato possibile scrivere il file di test.</translation>
    </message>
    <message>
        <source>The measurement was interrupted.</source>
        <translation>La misurazione è stata interrotta.</translation>
    </message>
    <message>
        <source>Real-time policies need a privilege. Run: sudo lke-cli bench-process</source>
        <translation>Le policy real-time richiedono un privilegio. Esegui: sudo lke-cli bench-process</translation>
    </message>
    <message>
        <source>Processor</source>
        <translation>Processore</translation>
    </message>
    <message>
        <source>Processes</source>
        <translation>Processi</translation>
    </message>
    <message>
        <source>Storage</source>
        <translation>Archiviazione</translation>
    </message>
    <message>
        <source>Limits</source>
        <translation>Limiti</translation>
    </message>
    <message>
        <source>Security</source>
        <translation>Sicurezza</translation>
    </message>
    <message>
        <source>The turbo frequencies are disabled</source>
        <translation>Le frequenze turbo sono disattivate</translation>
    </message>
    <message>
        <source>One busy thread can lose a third of its speed. The setting is useful only for constant timings or less heat.</source>
        <translation>Un thread occupato può perdere un terzo della sua velocità. L&apos;impostazione è utile solo per tempi costanti o meno calore.</translation>
    </message>
    <message>
        <source>NUMA balancing runs on a machine with one memory node</source>
        <translation>Il bilanciamento NUMA è attivo su una macchina con un solo nodo di memoria</translation>
    </message>
    <message>
        <source>It causes page faults to find a better node, and there is none.</source>
        <translation>Causa page fault per trovare un nodo migliore, e non ce n&apos;è nessuno.</translation>
    </message>
    <message>
        <source>Automatic task groups are disabled</source>
        <translation>I gruppi automatici di task sono disattivati</translation>
    </message>
    <message>
        <source>With them, a build with many jobs in a terminal counts as one task against the game.</source>
        <translation>Con essi, una build con molti job in un terminale conta come un solo task rispetto al gioco.</translation>
    </message>
    <message>
        <source>The settings do not suit a compressed swap</source>
        <translation>Le impostazioni non sono adatte a uno swap compresso</translation>
    </message>
    <message>
        <source>Swapping to compressed memory is much faster than reading a file again, and reading several pages in advance has no benefit.</source>
        <translation>Lo swap in memoria compressa è molto più veloce della rilettura di un file, e leggere in anticipo diverse pagine non porta vantaggi.</translation>
    </message>
    <message>
        <source>The system has no swap</source>
        <translation>Il sistema non ha swap</translation>
    </message>
    <message>
        <source>Without swap, unused anonymous pages stay in memory, and the system freezes for a longer time before the OOM killer acts.</source>
        <translation>Senza swap, le pagine anonime inutilizzate restano in memoria e il sistema si blocca più a lungo prima che intervenga l&apos;OOM killer.</translation>
    </message>
    <message>
        <source>Install zram-generator or zram-tools, or create a swap file.</source>
        <translation>Installa zram-generator o zram-tools, oppure crea un file di swap.</translation>
    </message>
    <message>
        <source>Programs are read back from the swap</source>
        <translation>I programmi vengono riletti dallo swap</translation>
    </message>
    <message>
        <source>%1/s read from the swap, vm.swappiness = %2</source>
        <translation>%1/s letti dallo swap, vm.swappiness = %2</translation>
    </message>
    <message>
        <source>Each access to a swapped page stops the program during a disk read. A lower value frees the file cache first.</source>
        <translation>Ogni accesso a una pagina in swap ferma il programma per una lettura da disco. Un valore più basso libera prima la cache dei file.</translation>
    </message>
    <message>
        <source>Programs have to free memory themselves</source>
        <translation>I programmi devono liberare memoria da soli</translation>
    </message>
    <message>
        <source>%1 direct reclaims per hour since the boot</source>
        <translation>%1 direct reclaim all&apos;ora dall&apos;avvio</translation>
    </message>
    <message>
        <source>kswapd starts too late. A higher watermark starts it earlier, and keeps about 1 % of the memory free.</source>
        <translation>kswapd parte troppo tardi. Un watermark più alto lo avvia prima e mantiene libero circa l&apos;1 % della memoria.</translation>
    </message>
    <message>
        <source>Up to %1 can wait to be written to the disk</source>
        <translation>Fino a %1 possono attendere di essere scritti su disco</translation>
    </message>
    <message>
        <source>When this amount is reached, every program that writes stops until the disk catches up. Smaller and more frequent writes avoid long pauses, and lose less data after a power failure.</source>
        <translation>Quando si raggiunge questa quantità, ogni programma che scrive si ferma finché il disco non recupera. Scritture più piccole e frequenti evitano lunghe pause e fanno perdere meno dati in caso di interruzione di corrente.</translation>
    </message>
    <message>
        <source>Reserved huge pages are not used</source>
        <translation>Le huge page riservate non sono usate</translation>
    </message>
    <message>
        <source>No other program can use this memory. Keep it if a database or a virtual machine will start later.</source>
        <translation>Nessun altro programma può usare questa memoria. Tienila se più tardi partirà un database o una macchina virtuale.</translation>
    </message>
    <message>
        <source>The I/O scheduler of %1 can be improved</source>
        <translation>Lo scheduler I/O di %1 può essere migliorato</translation>
    </message>
    <message>
        <source>%1 instead of %2</source>
        <translation>%1 invece di %2</translation>
    </message>
    <message>
        <source>An NVMe disk has its own parallel queues: sorting the requests only costs processor time.</source>
        <translation>Un disco NVMe ha code parallele proprie: ordinare le richieste costa solo tempo di processore.</translation>
    </message>
    <message>
        <source>This choice suits most disks of this type. Confirm it with the comparison of the I/O schedulers.</source>
        <translation>Questa scelta è adatta alla maggior parte dei dischi di questo tipo. Confermala con il confronto degli scheduler I/O.</translation>
    </message>
    <message>
        <source>The read-ahead of the hard disk %1 is short</source>
        <translation>Il read-ahead del disco rigido %1 è corto</translation>
    </message>
    <message>
        <source>A longer read-ahead reduces the head movements when large files are read.</source>
        <translation>Un read-ahead più lungo riduce i movimenti delle testine durante la lettura di file grandi.</translation>
    </message>
    <message>
        <source>Every read of a file in %1 causes a write</source>
        <translation>Ogni lettura di un file in %1 causa una scrittura</translation>
    </message>
    <message>
        <source>The access time is updated at each read.</source>
        <translation>L&apos;ora di accesso viene aggiornata a ogni lettura.</translation>
    </message>
    <message>
        <source>Add the option noatime to this file system in /etc/fstab.</source>
        <translation>Aggiungi l&apos;opzione noatime a questo file system in /etc/fstab.</translation>
    </message>
    <message>
        <source>The TCP buffers are too small for this link</source>
        <translation>I buffer TCP sono troppo piccoli per questo collegamento</translation>
    </message>
    <message>
        <source>%1 Mbit/s needs %2 for a peer at 100 ms</source>
        <translation>%1 Mbit/s richiedono %2 per un peer a 100 ms</translation>
    </message>
    <message>
        <source>One connection cannot use the whole link over a long distance. The kernel only allocates what a connection needs.</source>
        <translation>Una connessione non può usare l&apos;intero collegamento su lunga distanza. Il kernel alloca solo ciò che serve alla connessione.</translation>
    </message>
    <message>
        <source>BBR can replace the congestion control</source>
        <translation>BBR può sostituire il controllo di congestione</translation>
    </message>
    <message>
        <source>%1 of the segments are sent again</source>
        <translation>Il %1 dei segmenti viene ritrasmesso</translation>
    </message>
    <message>
        <source>BBR measures the bandwidth instead of waiting for losses. It helps on long or lossy links, and takes more than its share from other algorithms.</source>
        <translation>BBR misura la banda invece di attendere le perdite. Aiuta sui collegamenti lunghi o con perdite e prende più della sua quota rispetto ad altri algoritmi.</translation>
    </message>
    <message>
        <source>Load the module first: modprobe tcp_bbr, and add it to /etc/modules-load.d to keep it.</source>
        <translation>Carica prima il modulo: modprobe tcp_bbr, e aggiungilo a /etc/modules-load.d per mantenerlo.</translation>
    </message>
    <message>
        <source>The kernel dropped received packets</source>
        <translation>Il kernel ha scartato pacchetti ricevuti</translation>
    </message>
    <message>
        <source>%1 packets since the boot</source>
        <translation>%1 pacchetti dall&apos;avvio</translation>
    </message>
    <message>
        <source>The queue between the network card and the protocols was full.</source>
        <translation>La coda tra la scheda di rete e i protocolli era piena.</translation>
    </message>
    <message>
        <source>The reception of packets runs out of time</source>
        <translation>La ricezione dei pacchetti esaurisce il tempo</translation>
    </message>
    <message>
        <source>%1 interruptions since the boot</source>
        <translation>%1 interruzioni dall&apos;avvio</translation>
    </message>
    <message>
        <source>The softirq stopped while packets were still waiting. A larger budget increases the throughput and the latency of the other tasks.</source>
        <translation>La softirq si è fermata con pacchetti ancora in attesa. Un budget maggiore aumenta il throughput e la latenza degli altri task.</translation>
    </message>
    <message>
        <source>A server refused connections</source>
        <translation>Un server ha rifiutato connessioni</translation>
    </message>
    <message>
        <source>%1 since the boot</source>
        <translation>%1 dall&apos;avvio</translation>
    </message>
    <message>
        <source>The queue of accepted connections was full. The program must also ask for a longer queue in listen(2), and restart.</source>
        <translation>La coda delle connessioni accettate era piena. Anche il programma deve chiedere una coda più lunga in listen(2) e riavviarsi.</translation>
    </message>
    <message>
        <source>The connection tracking table is almost full</source>
        <translation>La tabella di connection tracking è quasi piena</translation>
    </message>
    <message>
        <source>New connections are dropped when it is full. Each entry uses about 320 bytes.</source>
        <translation>Quando è piena, le nuove connessioni vengono scartate. Ogni voce usa circa 320 byte.</translation>
    </message>
    <message>
        <source>The system is close to its limit of open files</source>
        <translation>Il sistema è vicino al limite di file aperti</translation>
    </message>
    <message>
        <source>Every program fails to open files when the limit is reached.</source>
        <translation>Quando si raggiunge il limite, nessun programma riesce ad aprire file.</translation>
    </message>
    <message>
        <source>The system is close to its limit of tasks</source>
        <translation>Il sistema è vicino al limite di task</translation>
    </message>
    <message>
        <source>No program can start when the limit is reached. Look for a program that creates threads without end.</source>
        <translation>Quando si raggiunge il limite, nessun programma può avviarsi. Cerca un programma che crea thread senza fine.</translation>
    </message>
    <message>
        <source>Few files can be watched</source>
        <translation>Si possono sorvegliare pochi file</translation>
    </message>
    <message>
        <source>Development environments and synchronization tools stop detecting changes. An unused watch costs nothing.</source>
        <translation>Gli ambienti di sviluppo e gli strumenti di sincronizzazione smettono di rilevare le modifiche. Un watch inutilizzato non costa nulla.</translation>
    </message>
    <message>
        <source>The setting ends with the process. If it is a systemd service, keep it with: %1</source>
        <translation>L&apos;impostazione termina con il processo. Se è un servizio systemd, mantienila con: %1</translation>
    </message>
    <message>
        <source>Related parameters: %1</source>
        <translation>Parametri correlati: %1</translation>
    </message>
    <message>
        <source>The system bus is not available.</source>
        <translation>Il bus di sistema non è disponibile.</translation>
    </message>
    <message>
        <source>The privileged helper is not available. Install the program, or run it as root.</source>
        <translation>L&apos;helper con privilegi non è disponibile. Installa il programma o eseguilo come root.</translation>
    </message>
    <message>
        <source>System</source>
        <translation>Sistema</translation>
    </message>
    <message>
        <source>Firmware</source>
        <translation>Firmware</translation>
    </message>
    <message>
        <source>Graphics</source>
        <translation>Grafica</translation>
    </message>
    <message>
        <source>Display</source>
        <translation>Schermo</translation>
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
        <translation>Fotocamera</translation>
    </message>
    <message>
        <source>Bridges and controllers</source>
        <translation>Bridge e controller</translation>
    </message>
    <message>
        <source>Buses</source>
        <translation>Bus</translation>
    </message>
    <message>
        <source>Power</source>
        <translation>Alimentazione</translation>
    </message>
    <message>
        <source>Sensors</source>
        <translation>Sensori</translation>
    </message>
    <message>
        <source>Other</source>
        <translation>Altro</translation>
    </message>
    <message>
        <source>Date</source>
        <translation>Data</translation>
    </message>
    <message>
        <source>Motherboard %1 %2</source>
        <translation>Scheda madre %1 %2</translation>
    </message>
    <message>
        <source>Version</source>
        <translation>Versione</translation>
    </message>
    <message>
        <source>Serial number</source>
        <translation>Numero di serie</translation>
    </message>
    <message>
        <source>Socket %1</source>
        <translation>Socket %1</translation>
    </message>
    <message>
        <source>Model</source>
        <translation>Modello</translation>
    </message>
    <message>
        <source>Maximum frequency</source>
        <translation>Frequenza massima</translation>
    </message>
    <message>
        <source>Current frequency</source>
        <translation>Frequenza attuale</translation>
    </message>
    <message>
        <source>External clock</source>
        <translation>Clock esterno</translation>
    </message>
    <message>
        <source>Memory array</source>
        <translation>Array di memoria</translation>
    </message>
    <message>
        <source>Maximum capacity</source>
        <translation>Capacità massima</translation>
    </message>
    <message>
        <source>Slots</source>
        <translation>Slot</translation>
    </message>
    <message>
        <source>yes</source>
        <translation>sì</translation>
    </message>
    <message>
        <source>no</source>
        <translation>no</translation>
    </message>
    <message>
        <source>Empty slot %1</source>
        <translation>Slot vuoto %1</translation>
    </message>
    <message>
        <source>Manufacturer</source>
        <translation>Produttore</translation>
    </message>
    <message>
        <source>Part number</source>
        <translation>Codice componente</translation>
    </message>
    <message>
        <source>Form factor</source>
        <translation>Fattore di forma</translation>
    </message>
    <message>
        <source>Maximum speed</source>
        <translation>Velocità massima</translation>
    </message>
    <message>
        <source>Configured speed</source>
        <translation>Velocità configurata</translation>
    </message>
    <message>
        <source>Voltage</source>
        <translation>Tensione</translation>
    </message>
    <message>
        <source>Bank</source>
        <translation>Banco</translation>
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
        <translation>Tipo</translation>
    </message>
    <message>
        <source>State</source>
        <translation>Stato</translation>
    </message>
    <message>
        <source>in use</source>
        <translation>in uso</translation>
    </message>
    <message>
        <source>Architecture</source>
        <translation>Architettura</translation>
    </message>
    <message>
        <source>Chassis</source>
        <translation>Chassis</translation>
    </message>
    <message>
        <source>Family</source>
        <translation>Famiglia</translation>
    </message>
    <message>
        <source>Reference</source>
        <translation>Riferimento</translation>
    </message>
    <message>
        <source>Motherboard</source>
        <translation>Scheda madre</translation>
    </message>
    <message>
        <source>Release</source>
        <translation>Release</translation>
    </message>
    <message>
        <source>Controller firmware</source>
        <translation>Firmware del controller</translation>
    </message>
    <message>
        <source>Boot mode</source>
        <translation>Modalità di avvio</translation>
    </message>
    <message>
        <source>ACPI tables</source>
        <translation>Tabelle ACPI</translation>
    </message>
    <message>
        <source>Vendor</source>
        <translation>Vendor</translation>
    </message>
    <message>
        <source>Family, model, stepping</source>
        <translation>Famiglia, modello, stepping</translation>
    </message>
    <message>
        <source>Microcode</source>
        <translation>Microcode</translation>
    </message>
    <message>
        <source>Address sizes</source>
        <translation>Dimensioni degli indirizzi</translation>
    </message>
    <message>
        <source>Notable features</source>
        <translation>Funzionalità principali</translation>
    </message>
    <message>
        <source>Hardware bugs</source>
        <translation>Bug hardware</translation>
    </message>
    <message>
        <source>All flags</source>
        <translation>Tutti i flag</translation>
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
        <translation>Efficiency core</translation>
    </message>
    <message>
        <source>Processors</source>
        <translation>Processori</translation>
    </message>
    <message>
        <source>Cache L%1 %2, %3</source>
        <translation>Cache L%1 %2, %3</translation>
    </message>
    <message>
        <source>Associativity</source>
        <translation>Associatività</translation>
    </message>
    <message>
        <source>Sets</source>
        <translation>Set</translation>
    </message>
    <message>
        <source>Line</source>
        <translation>Linea</translation>
    </message>
    <message>
        <source>NUMA node %1</source>
        <translation>Nodo NUMA %1</translation>
    </message>
    <message>
        <source>Capacity</source>
        <translation>Capacità</translation>
    </message>
    <message>
        <source>Distances</source>
        <translation>Distanze</translation>
    </message>
    <message>
        <source>Memory controller %1</source>
        <translation>Controller di memoria %1</translation>
    </message>
    <message>
        <source>Corrected errors</source>
        <translation>Errori corretti</translation>
    </message>
    <message>
        <source>Uncorrected errors</source>
        <translation>Errori non corretti</translation>
    </message>
    <message>
        <source>Class</source>
        <translation>Classe</translation>
    </message>
    <message>
        <source>Identifier</source>
        <translation>Identificatore</translation>
    </message>
    <message>
        <source>Subsystem</source>
        <translation>Sottosistema</translation>
    </message>
    <message>
        <source>PCI Express link</source>
        <translation>Collegamento PCI Express</translation>
    </message>
    <message>
        <source>%1 x%2 (maximum: %3 x%4)</source>
        <translation>%1 x%2 (massimo: %3 x%4)</translation>
    </message>
    <message>
        <source>%1 vectors</source>
        <translation>%1 vettori</translation>
    </message>
    <message>
        <source>IOMMU group</source>
        <translation>Gruppo IOMMU</translation>
    </message>
    <message>
        <source>NUMA node</source>
        <translation>Nodo NUMA</translation>
    </message>
    <message>
        <source>Power state</source>
        <translation>Power state</translation>
    </message>
    <message>
        <source>Memory regions</source>
        <translation>Regioni di memoria</translation>
    </message>
    <message>
        <source>Corrected PCIe errors</source>
        <translation>Errori PCIe corretti</translation>
    </message>
    <message>
        <source>Declared name</source>
        <translation>Nome dichiarato</translation>
    </message>
    <message>
        <source>USB version</source>
        <translation>Versione USB</translation>
    </message>
    <message>
        <source>Speed</source>
        <translation>Velocità</translation>
    </message>
    <message>
        <source>Maximum power</source>
        <translation>Potenza massima</translation>
    </message>
    <message>
        <source>Power management</source>
        <translation>Gestione energetica</translation>
    </message>
    <message>
        <source>Interface %1</source>
        <translation>Interfaccia %1</translation>
    </message>
    <message>
        <source>class %1, driver %2</source>
        <translation>classe %1, driver %2</translation>
    </message>
    <message>
        <source>Technology</source>
        <translation>Tecnologia</translation>
    </message>
    <message>
        <source>rotating disk</source>
        <translation>disco rotante</translation>
    </message>
    <message>
        <source>solid state</source>
        <translation>stato solido</translation>
    </message>
    <message>
        <source>Removable</source>
        <translation>Rimovibile</translation>
    </message>
    <message>
        <source>Sectors</source>
        <translation>Settori</translation>
    </message>
    <message>
        <source>%1 B logical, %2 B physical</source>
        <translation>%1 B logici, %2 B fisici</translation>
    </message>
    <message>
        <source>I/O scheduler</source>
        <translation>Scheduler I/O</translation>
    </message>
    <message>
        <source>Hardware queues</source>
        <translation>Code hardware</translation>
    </message>
    <message>
        <source>Queue depth</source>
        <translation>Profondità coda</translation>
    </message>
    <message>
        <source>Write cache</source>
        <translation>Cache di scrittura</translation>
    </message>
    <message>
        <source>Partitions</source>
        <translation>Partizioni</translation>
    </message>
    <message>
        <source>Built on</source>
        <translation>Costruito su</translation>
    </message>
    <message>
        <source>virtual</source>
        <translation>virtuale</translation>
    </message>
    <message>
        <source>wireless</source>
        <translation>wireless</translation>
    </message>
    <message>
        <source>wired</source>
        <translation>cablata</translation>
    </message>
    <message>
        <source>Address</source>
        <translation>Indirizzo</translation>
    </message>
    <message>
        <source>Queues</source>
        <translation>Code</translation>
    </message>
    <message>
        <source>Transmit queue length</source>
        <translation>Lunghezza coda di trasmissione</translation>
    </message>
    <message>
        <source>Preferred mode</source>
        <translation>Modalità preferita</translation>
    </message>
    <message>
        <source>Year</source>
        <translation>Anno</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Dimensione</translation>
    </message>
    <message>
        <source>Sound card %1</source>
        <translation>Scheda audio %1</translation>
    </message>
    <message>
        <source>Physical location</source>
        <translation>Posizione fisica</translation>
    </message>
    <message>
        <source>Event nodes</source>
        <translation>Nodi evento</translation>
    </message>
    <message>
        <source>Connected</source>
        <translation>Collegato</translation>
    </message>
    <message>
        <source>Charge</source>
        <translation>Carica</translation>
    </message>
    <message>
        <source>Cycles</source>
        <translation>Cicli</translation>
    </message>
    <message>
        <source>Battery health</source>
        <translation>Salute della batteria</translation>
    </message>
    <message>
        <source>Chemistry</source>
        <translation>Chimica</translation>
    </message>
    <message>
        <source>Power limits %1</source>
        <translation>Limiti di potenza %1</translation>
    </message>
    <message>
        <source>Thermal zone %1</source>
        <translation>Zona termica %1</translation>
    </message>
    <message>
        <source>Temperature</source>
        <translation>Temperatura</translation>
    </message>
    <message>
        <source>Policy</source>
        <translation>Policy</translation>
    </message>
    <message>
        <source>Description</source>
        <translation>Descrizione</translation>
    </message>
    <message>
        <source>Random number generator</source>
        <translation>Generatore di numeri casuali</translation>
    </message>
    <message>
        <source>Current source</source>
        <translation>Sorgente attuale</translation>
    </message>
    <message>
        <source>Available sources</source>
        <translation>Sorgenti disponibili</translation>
    </message>
    <message>
        <source>Groups</source>
        <translation>Gruppi</translation>
    </message>
    <message>
        <source>Bus</source>
        <translation>Bus</translation>
    </message>
    <message>
        <source>Hardware inventory</source>
        <translation>Inventario hardware</translation>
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
        <translation>Warning del kernel</translation>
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
        <translation>Hung task</translation>
    </message>
    <message>
        <source>RCU stall</source>
        <translation>RCU stall</translation>
    </message>
    <message>
        <source>Out of memory</source>
        <translation>Memoria esaurita</translation>
    </message>
    <message>
        <source>I/O error</source>
        <translation>Errore di I/O</translation>
    </message>
    <message>
        <source>File system error</source>
        <translation>Errore del file system</translation>
    </message>
    <message>
        <source>Hardware error</source>
        <translation>Errore hardware</translation>
    </message>
    <message>
        <source>Program crash</source>
        <translation>Crash di un programma</translation>
    </message>
    <message>
        <source>Thermal throttling</source>
        <translation>Thermal throttling</translation>
    </message>
    <message>
        <source>Firmware problem</source>
        <translation>Problema del firmware</translation>
    </message>
    <message>
        <source>Network link down</source>
        <translation>Link di rete inattivo</translation>
    </message>
    <message>
        <source>USB error</source>
        <translation>Errore USB</translation>
    </message>
    <message>
        <source>Access denied by the LSM</source>
        <translation>Accesso negato dall&apos;LSM</translation>
    </message>
    <message>
        <source>Invalid regular expression: %1</source>
        <translation>Espressione regolare non valida: %1</translation>
    </message>
    <message>
        <source>Unknown level: %1</source>
        <translation>Livello sconosciuto: %1</translation>
    </message>
    <message>
        <source>Unknown problem: %1</source>
        <translation>Problema sconosciuto: %1</translation>
    </message>
    <message>
        <source>A number of seconds is expected: %1</source>
        <translation>È previsto un numero di secondi: %1</translation>
    </message>
    <message>
        <source>journald is not used by this system</source>
        <translation>journald non è usato da questo sistema</translation>
    </message>
    <message>
        <source>Kernel messages of this boot (journald)</source>
        <translation>Messaggi del kernel di questo avvio (journald)</translation>
    </message>
    <message>
        <source>Kernel messages of the previous boot (journald)</source>
        <translation>Messaggi del kernel dell&apos;avvio precedente (journald)</translation>
    </message>
    <message>
        <source>Services started during this boot (journald)</source>
        <translation>Servizi avviati durante questo avvio (journald)</translation>
    </message>
    <message>
        <source>Boot duration by service (systemd-analyze)</source>
        <translation>Durata dell&apos;avvio per servizio (systemd-analyze)</translation>
    </message>
    <message>
        <source>systemd is not used by this system</source>
        <translation>systemd non è usato da questo sistema</translation>
    </message>
    <message>
        <source>Kernel messages saved at boot (Debian, Ubuntu, Mint, Gentoo)</source>
        <translation>Messaggi del kernel salvati all&apos;avvio (Debian, Ubuntu, Mint, Gentoo)</translation>
    </message>
    <message>
        <source>Console messages of the boot (Fedora, Red Hat, Ubuntu)</source>
        <translation>Messaggi di console dell&apos;avvio (Fedora, Red Hat, Ubuntu)</translation>
    </message>
    <message>
        <source>Services started by OpenRC (Gentoo)</source>
        <translation>Servizi avviati da OpenRC (Gentoo)</translation>
    </message>
    <message>
        <source>only root can read this file</source>
        <translation>solo root può leggere questo file</translation>
    </message>
    <message>
        <source>the file is empty</source>
        <translation>il file è vuoto</translation>
    </message>
    <message>
        <source>the file does not exist</source>
        <translation>il file non esiste</translation>
    </message>
    <message>
        <source>The journal could not be read.</source>
        <translation>Non è stato possibile leggere il journal.</translation>
    </message>
    <message>
        <source>(root only)</source>
        <translation>(solo root)</translation>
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
        <translation>Anonima</translation>
    </message>
    <message>
        <source>Program</source>
        <translation>Programma</translation>
    </message>
    <message>
        <source>Library</source>
        <translation>Libreria</translation>
    </message>
    <message>
        <source>File</source>
        <translation>File</translation>
    </message>
    <message>
        <source>Shared memory</source>
        <translation>Memoria condivisa</translation>
    </message>
    <message>
        <source>Device</source>
        <translation>Dispositivo</translation>
    </message>
    <message>
        <source>Kernel</source>
        <translation>Kernel</translation>
    </message>
    <message>
        <source>This file blocks, or reading it consumes its content.</source>
        <translation>Questo file è bloccante, oppure leggerlo ne consuma il contenuto.</translation>
    </message>
    <message>
        <source>This file gives access to raw memory.</source>
        <translation>Questo file dà accesso alla memoria raw.</translation>
    </message>
    <message>
        <source>voluntary or none</source>
        <translation>volontaria o nessuna</translation>
    </message>
    <message>
        <source>Mandatory access control with labels and a type enforcement policy</source>
        <translation>Controllo di accesso obbligatorio con etichette e una policy di type enforcement</translation>
    </message>
    <message>
        <source>Mode</source>
        <translation>Modalità</translation>
    </message>
    <message>
        <source>Policy version</source>
        <translation>Versione della policy</translation>
    </message>
    <message>
        <source>Mandatory access control with one profile per program</source>
        <translation>Controllo di accesso obbligatorio con un profilo per programma</translation>
    </message>
    <message>
        <source>Profiles in enforce mode</source>
        <translation>Profili in modalità enforce</translation>
    </message>
    <message>
        <source>Profiles in complain mode</source>
        <translation>Profili in modalità complain</translation>
    </message>
    <message>
        <source>Profiles</source>
        <translation>Profili</translation>
    </message>
    <message>
        <source>Simplified mandatory access control with labels, used by embedded systems</source>
        <translation>Controllo di accesso obbligatorio semplificato con etichette, usato nei sistemi embedded</translation>
    </message>
    <message>
        <source>Rules</source>
        <translation>Regole</translation>
    </message>
    <message>
        <source>Ambient label</source>
        <translation>Etichetta ambient</translation>
    </message>
    <message>
        <source>Mandatory access control based on the path of the programs</source>
        <translation>Controllo di accesso obbligatorio basato sul percorso dei programmi</translation>
    </message>
    <message>
        <source>Out-of-tree hardening patch: RBAC, memory protections, restrictions of chroot</source>
        <translation>Patch di hardening out-of-tree: RBAC, protezioni della memoria, restrizioni di chroot</translation>
    </message>
    <message>
        <source>Configuration locked</source>
        <translation>Configurazione bloccata</translation>
    </message>
    <message>
        <source>Restricts ptrace between the processes of a user</source>
        <translation>Limita ptrace tra i processi di un utente</translation>
    </message>
    <message>
        <source>Sandbox that a program without privilege applies to itself</source>
        <translation>Sandbox che un programma senza privilegi applica a se stesso</translation>
    </message>
    <message>
        <source>Prevents root from modifying the running kernel</source>
        <translation>Impedisce a root di modificare il kernel in esecuzione</translation>
    </message>
    <message>
        <source>Level</source>
        <translation>Livello</translation>
    </message>
    <message>
        <source>Security policies written as eBPF programs</source>
        <translation>Policy di sicurezza scritte come programmi eBPF</translation>
    </message>
    <message>
        <source>Restricts the identity changes allowed by CAP_SETUID</source>
        <translation>Limita i cambi di identità consentiti da CAP_SETUID</translation>
    </message>
    <message>
        <source>Kernel files are only loaded from one trusted file system</source>
        <translation>I file del kernel vengono caricati solo da un file system fidato</translation>
    </message>
    <message>
        <source>Integrity policy: only verified files can be executed</source>
        <translation>Policy di integrità: possono essere eseguiti solo file verificati</translation>
    </message>
    <message>
        <source>Measures and verifies the integrity of files</source>
        <translation>Misura e verifica l&apos;integrità dei file</translation>
    </message>
    <message>
        <source>Capabilities</source>
        <translation>Capability</translation>
    </message>
    <message>
        <source>Splits the power of root in independent privileges</source>
        <translation>Divide il potere di root in privilegi indipendenti</translation>
    </message>
    <message>
        <source>The firmware only starts signed boot loaders and kernels.</source>
        <translation>Il firmware avvia solo boot loader e kernel firmati.</translation>
    </message>
    <message>
        <source>Signed modules only</source>
        <translation>Solo moduli firmati</translation>
    </message>
    <message>
        <source>An unsigned module cannot be loaded.</source>
        <translation>Un modulo non firmato non può essere caricato.</translation>
    </message>
    <message>
        <source>Address space layout randomization of the processes.</source>
        <translation>Randomizzazione del layout dello spazio di indirizzamento dei processi.</translation>
    </message>
    <message>
        <source>Hides the addresses of the kernel.</source>
        <translation>Nasconde gli indirizzi del kernel.</translation>
    </message>
    <message>
        <source>Reserves the kernel log to administrators.</source>
        <translation>Riserva il log del kernel agli amministratori.</translation>
    </message>
    <message>
        <source>Restricts performance counters for regular users.</source>
        <translation>Limita i contatori di prestazioni per gli utenti normali.</translation>
    </message>
    <message>
        <source>Regular users cannot load eBPF programs.</source>
        <translation>Gli utenti normali non possono caricare programmi eBPF.</translation>
    </message>
    <message>
        <source>Protects the eBPF compiler against JIT spraying.</source>
        <translation>Protegge il compilatore eBPF dal JIT spraying.</translation>
    </message>
    <message>
        <source>A process cannot read the memory of its siblings.</source>
        <translation>Un processo non può leggere la memoria dei suoi fratelli.</translation>
    </message>
    <message>
        <source>The running kernel cannot be replaced.</source>
        <translation>Il kernel in esecuzione non può essere sostituito.</translation>
    </message>
    <message>
        <source>Blocks symbolic link attacks in shared directories.</source>
        <translation>Blocca gli attacchi con link simbolici nelle directory condivise.</translation>
    </message>
    <message>
        <source>Blocks hard link attacks.</source>
        <translation>Blocca gli attacchi con hard link.</translation>
    </message>
    <message>
        <source>Blocks attacks on FIFOs in shared directories.</source>
        <translation>Blocca gli attacchi alle FIFO nelle directory condivise.</translation>
    </message>
    <message>
        <source>Blocks attacks on files in shared directories.</source>
        <translation>Blocca gli attacchi ai file nelle directory condivise.</translation>
    </message>
    <message>
        <source>Memory of privileged programs is not dumped.</source>
        <translation>Non viene eseguito il dump della memoria dei programmi privilegiati.</translation>
    </message>
    <message>
        <source>Resists SYN flood attacks.</source>
        <translation>Resiste agli attacchi SYN flood.</translation>
    </message>
    <message>
        <source>Drops packets with a forged source address.</source>
        <translation>Scarta i pacchetti con indirizzo di origine falsificato.</translation>
    </message>
    <message>
        <source>not supported</source>
        <translation>non supportato</translation>
    </message>
    <message numerus="yes">
        <source>%n device(s)</source>
        <translation>
            <numerusform>%n dispositivo</numerusform>
            <numerusform>%n dispositivi</numerusform>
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
        <translation>In esecuzione</translation>
    </message>
    <message>
        <source>Blocked on I/O</source>
        <translation>Bloccati su I/O</translation>
    </message>
    <message>
        <source>Created since the boot</source>
        <translation>Creati dall&apos;avvio</translation>
    </message>
    <message>
        <source>CPU pressure</source>
        <translation>Pressione CPU</translation>
    </message>
    <message>
        <source>Context switches</source>
        <translation>Context switch</translation>
    </message>
    <message>
        <source>Longest run queue delay</source>
        <translation>Ritardo massimo in run queue</translation>
    </message>
    <message>
        <source>Load average</source>
        <translation>Carico medio</translation>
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
        <translation>%1 file aperti</translation>
    </message>
    <message>
        <source>Open files</source>
        <translation>File aperti</translation>
    </message>
    <message>
        <source>Cached directory entries</source>
        <translation>Voci di directory in cache</translation>
    </message>
    <message>
        <source>%1 segments</source>
        <translation>%1 segmenti</translation>
    </message>
    <message>
        <source>Shared memory segments</source>
        <translation>Segmenti di memoria condivisa</translation>
    </message>
    <message>
        <source>Semaphore arrays</source>
        <translation>Array di semafori</translation>
    </message>
    <message>
        <source>Message queues</source>
        <translation>Code di messaggi</translation>
    </message>
    <message numerus="yes">
        <source>%n module(s)</source>
        <translation>
            <numerusform>%n modulo</numerusform>
            <numerusform>%n moduli</numerusform>
        </translation>
    </message>
    <message>
        <source>Tainted</source>
        <translation>Tainted</translation>
    </message>
    <message>
        <source>%1 algorithms</source>
        <translation>%1 algoritmi</translation>
    </message>
    <message>
        <source>Registered algorithms</source>
        <translation>Algoritmi registrati</translation>
    </message>
    <message>
        <source>Accelerated</source>
        <translation>Accelerati</translation>
    </message>
    <message>
        <source>%1 used</source>
        <translation>%1 usato</translation>
    </message>
    <message>
        <source>Memory pressure</source>
        <translation>Pressione memoria</translation>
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
        <translation>Frammentazione della zona %1</translation>
    </message>
    <message>
        <source>Share of the free memory that cannot provide a 2 MiB page.</source>
        <translation>Quota della memoria libera che non può fornire una pagina da 2 MiB.</translation>
    </message>
    <message>
        <source>Registered disk file systems</source>
        <translation>File system su disco registrati</translation>
    </message>
    <message>
        <source>%1 TCP connections</source>
        <translation>%1 connessioni TCP</translation>
    </message>
    <message>
        <source>Retransmissions</source>
        <translation>Ritrasmissioni</translation>
    </message>
    <message>
        <source>Listen queue overflows</source>
        <translation>Overflow della coda di listen</translation>
    </message>
    <message>
        <source>Congestion control</source>
        <translation>Controllo di congestione</translation>
    </message>
    <message>
        <source>%1 flows</source>
        <translation>%1 flussi</translation>
    </message>
    <message>
        <source>Tracked connections</source>
        <translation>Connessioni tracciate</translation>
    </message>
    <message>
        <source>Clock event device</source>
        <translation>Dispositivo clock event</translation>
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
        <translation>Interrupt software</translation>
    </message>
    <message>
        <source>CPU time in interrupts</source>
        <translation>Tempo CPU negli interrupt</translation>
    </message>
    <message>
        <source>Default affinity</source>
        <translation>Affinità predefinita</translation>
    </message>
    <message>
        <source>%1 read, %2 written, %3 busy, %4 ms wait</source>
        <translation>%1 letti, %2 scritti, %3 occupato, %4 ms di attesa</translation>
    </message>
    <message>
        <source>I/O pressure</source>
        <translation>Pressione I/O</translation>
    </message>
    <message>
        <source>Packets dropped by the backlog</source>
        <translation>Pacchetti scartati dal backlog</translation>
    </message>
    <message>
        <source>Exhausted budgets</source>
        <translation>Budget esauriti</translation>
    </message>
    <message>
        <source>%1 modules</source>
        <translation>%1 moduli</translation>
    </message>
    <message>
        <source>Loaded modules</source>
        <translation>Moduli caricati</translation>
    </message>
    <message>
        <source>Classes</source>
        <translation>Classi</translation>
    </message>
    <message>
        <source>fixed</source>
        <translation>fisso</translation>
    </message>
    <message>
        <source>Frequency driver</source>
        <translation>Driver di frequenza</translation>
    </message>
    <message>
        <source>Governor</source>
        <translation>Governor</translation>
    </message>
    <message>
        <source>Energy preference</source>
        <translation>Preferenza energetica</translation>
    </message>
    <message>
        <source>Idle driver</source>
        <translation>Driver di idle</translation>
    </message>
    <message>
        <source>Thermal throttling events</source>
        <translation>Eventi di thermal throttling</translation>
    </message>
    <message>
        <source>Sleep modes</source>
        <translation>Modalità di sospensione</translation>
    </message>
    <message>
        <source>Idle state %1</source>
        <translation>Stato di idle %1</translation>
    </message>
    <message>
        <source>Pseudo terminals</source>
        <translation>Pseudo terminali</translation>
    </message>
    <message>
        <source>Consoles</source>
        <translation>Console</translation>
    </message>
    <message>
        <source>Line disciplines</source>
        <translation>Discipline di linea</translation>
    </message>
    <message>
        <source>User</source>
        <translation>Utente</translation>
    </message>
    <message>
        <source>I/O wait</source>
        <translation>I/O wait</translation>
    </message>
    <message>
        <source>Stolen</source>
        <translation>Sottratto</translation>
    </message>
    <message>
        <source>Online</source>
        <translation>Online</translation>
    </message>
    <message>
        <source>NUMA nodes</source>
        <translation>Nodi NUMA</translation>
    </message>
    <message numerus="yes">
        <source>%n disk(s)</source>
        <translation>
            <numerusform>%n disco</numerusform>
            <numerusform>%n dischi</numerusform>
        </translation>
    </message>
    <message>
        <source>%1 received, %2 sent</source>
        <translation>%1 ricevuti, %2 inviati</translation>
    </message>
    <message>
        <source>suspended</source>
        <translation>sospeso</translation>
    </message>
    <message>
        <source>load unknown</source>
        <translation>carico sconosciuto</translation>
    </message>
    <message>
        <source>PCI devices</source>
        <translation>Dispositivi PCI</translation>
    </message>
    <message>
        <source>USB devices</source>
        <translation>Dispositivi USB</translation>
    </message>
    <message>
        <source>IOMMU groups</source>
        <translation>Gruppi IOMMU</translation>
    </message>
    <message>
        <source>User space interfaces</source>
        <translation>Interfacce per lo spazio utente</translation>
    </message>
    <message>
        <source>Core subsystems</source>
        <translation>Sottosistemi core</translation>
    </message>
    <message>
        <source>Internal services</source>
        <translation>Servizi interni</translation>
    </message>
    <message>
        <source>Hardware abstraction</source>
        <translation>Astrazione hardware</translation>
    </message>
    <message>
        <source>Device drivers</source>
        <translation>Driver dei dispositivi</translation>
    </message>
    <message>
        <source>Hardware</source>
        <translation>Hardware</translation>
    </message>
    <message>
        <source>Processing</source>
        <translation>Elaborazione</translation>
    </message>
    <message>
        <source>Devices</source>
        <translation>Dispositivi</translation>
    </message>
    <message>
        <source>Pseudo file systems that expose the kernel to user space.</source>
        <translation>Pseudo file system che espongono il kernel allo spazio utente.</translation>
    </message>
    <message>
        <source>System calls</source>
        <translation>Chiamate di sistema</translation>
    </message>
    <message>
        <source>Entry point of every request made by a program.</source>
        <translation>Punto di ingresso di ogni richiesta fatta da un programma.</translation>
    </message>
    <message>
        <source>Virtual memory</source>
        <translation>Memoria virtuale</translation>
    </message>
    <message>
        <source>Address space of each process: mmap, page tables and page faults.</source>
        <translation>Spazio di indirizzamento di ogni processo: mmap, tabelle delle pagine e page fault.</translation>
    </message>
    <message>
        <source>Common interface of every file system: open, read, write and their caches.</source>
        <translation>Interfaccia comune di ogni file system: open, read, write e le loro cache.</translation>
    </message>
    <message>
        <source>Programming interface of the network.</source>
        <translation>Interfaccia di programmazione della rete.</translation>
    </message>
    <message>
        <source>Terminals</source>
        <translation>Terminali</translation>
    </message>
    <message>
        <source>Consoles, serial lines, pseudo terminals and their line disciplines.</source>
        <translation>Console, linee seriali, pseudo terminali e le loro discipline di linea.</translation>
    </message>
    <message>
        <source>Linux Security Modules: every sensitive operation asks for their approval.</source>
        <translation>Linux Security Modules: ogni operazione sensibile richiede la loro approvazione.</translation>
    </message>
    <message>
        <source>Creation, signals and end of processes and threads.</source>
        <translation>Creazione, segnali e terminazione di processi e thread.</translation>
    </message>
    <message>
        <source>Paging and reclaim</source>
        <translation>Paging e reclaim</translation>
    </message>
    <message>
        <source>Finds free memory: page replacement, swap, compaction and the OOM killer.</source>
        <translation>Trova memoria libera: sostituzione delle pagine, swap, compattazione e OOM killer.</translation>
    </message>
    <message>
        <source>File systems</source>
        <translation>File system</translation>
    </message>
    <message>
        <source>Organization of the files on the disks, or on the network.</source>
        <translation>Organizzazione dei file sui dischi o in rete.</translation>
    </message>
    <message>
        <source>Protocols</source>
        <translation>Protocolli</translation>
    </message>
    <message>
        <source>TCP, UDP, IP and their congestion control.</source>
        <translation>TCP, UDP, IP e il loro controllo di congestione.</translation>
    </message>
    <message>
        <source>Communication between processes: shared memory, semaphores, queues, futexes.</source>
        <translation>Comunicazione tra processi: memoria condivisa, semafori, code, futex.</translation>
    </message>
    <message>
        <source>Tracing and eBPF</source>
        <translation>Tracing ed eBPF</translation>
    </message>
    <message>
        <source>ftrace, perf events, kprobes and eBPF programs.</source>
        <translation>ftrace, perf events, kprobe e programmi eBPF.</translation>
    </message>
    <message>
        <source>Process scheduler</source>
        <translation>Scheduler dei processi</translation>
    </message>
    <message>
        <source>Chooses the task of each CPU: EEVDF or CFS, real-time and deadline classes.</source>
        <translation>Sceglie il task di ogni CPU: EEVDF o CFS, classi real-time e deadline.</translation>
    </message>
    <message>
        <source>Page cache</source>
        <translation>Page cache</translation>
    </message>
    <message>
        <source>Keeps the content of files in memory and writes it back later.</source>
        <translation>Tiene in memoria il contenuto dei file e lo riscrive in seguito.</translation>
    </message>
    <message>
        <source>Cryptography</source>
        <translation>Crittografia</translation>
    </message>
    <message>
        <source>Algorithms used by dm-crypt, IPsec, WireGuard and module signatures.</source>
        <translation>Algoritmi usati da dm-crypt, IPsec, WireGuard e dalle firme dei moduli.</translation>
    </message>
    <message>
        <source>Packet filtering, address translation and connection tracking.</source>
        <translation>Filtraggio dei pacchetti, traduzione degli indirizzi e connection tracking.</translation>
    </message>
    <message>
        <source>Device model</source>
        <translation>Device model</translation>
    </message>
    <message>
        <source>Buses, classes, drivers and loadable modules.</source>
        <translation>Bus, classi, driver e moduli caricabili.</translation>
    </message>
    <message>
        <source>Time</source>
        <translation>Tempo</translation>
    </message>
    <message>
        <source>Clock sources, high resolution timers and the tick.</source>
        <translation>Clocksource, timer ad alta risoluzione e tick.</translation>
    </message>
    <message>
        <source>Hardware interrupts, software interrupts and workqueues.</source>
        <translation>Interrupt hardware, interrupt software e workqueue.</translation>
    </message>
    <message>
        <source>Allocators</source>
        <translation>Allocatori</translation>
    </message>
    <message>
        <source>Buddy allocator of physical pages and SLUB allocator of objects.</source>
        <translation>Buddy allocator delle pagine fisiche e allocatore SLUB degli oggetti.</translation>
    </message>
    <message>
        <source>Block layer</source>
        <translation>Block layer</translation>
    </message>
    <message>
        <source>Merges and dispatches disk requests to the hardware queues.</source>
        <translation>Unisce le richieste su disco e le invia alle code hardware.</translation>
    </message>
    <message>
        <source>Packet scheduler</source>
        <translation>Packet scheduler</translation>
    </message>
    <message>
        <source>Queues packets before the adapter, and processes the received ones.</source>
        <translation>Accoda i pacchetti prima dell&apos;adattatore ed elabora quelli ricevuti.</translation>
    </message>
    <message>
        <source>Frequencies, idle states, sleep and temperature limits.</source>
        <translation>Frequenze, stati di idle, sospensione e limiti di temperatura.</translation>
    </message>
    <message>
        <source>Universal Serial Bus stack and its class drivers.</source>
        <translation>Stack Universal Serial Bus e relativi driver di classe.</translation>
    </message>
    <message>
        <source>Sound cards and codecs.</source>
        <translation>Schede audio e codec.</translation>
    </message>
    <message>
        <source>Order of the disk requests: none, mq-deadline, kyber or bfq.</source>
        <translation>Ordine delle richieste su disco: none, mq-deadline, kyber o bfq.</translation>
    </message>
    <message>
        <source>Disk drivers</source>
        <translation>Driver dei dischi</translation>
    </message>
    <message>
        <source>NVMe, SATA, SCSI, MMC and virtio drivers.</source>
        <translation>Driver NVMe, SATA, SCSI, MMC e virtio.</translation>
    </message>
    <message>
        <source>Network drivers</source>
        <translation>Driver di rete</translation>
    </message>
    <message>
        <source>Ethernet, Wi-Fi and virtual interfaces.</source>
        <translation>Ethernet, Wi-Fi e interfacce virtuali.</translation>
    </message>
    <message>
        <source>Direct Rendering Manager: displays and graphics processors.</source>
        <translation>Direct Rendering Manager: schermi e processori grafici.</translation>
    </message>
    <message>
        <source>Buses and sensors</source>
        <translation>Bus e sensori</translation>
    </message>
    <message>
        <source>PCI Express, USB controllers, IOMMU and temperature sensors.</source>
        <translation>PCI Express, controller USB, IOMMU e sensori di temperatura.</translation>
    </message>
    <message>
        <source>Cores, threads, registers and caches.</source>
        <translation>Core, thread, registri e cache.</translation>
    </message>
    <message>
        <source>Physical memory, address translation and TLB.</source>
        <translation>Memoria fisica, traduzione degli indirizzi e TLB.</translation>
    </message>
    <message>
        <source>Disks</source>
        <translation>Dischi</translation>
    </message>
    <message>
        <source>Physical storage devices.</source>
        <translation>Dispositivi fisici di archiviazione.</translation>
    </message>
    <message>
        <source>Network adapters</source>
        <translation>Adattatori di rete</translation>
    </message>
    <message>
        <source>Physical network devices and their traffic.</source>
        <translation>Dispositivi di rete fisici e il loro traffico.</translation>
    </message>
    <message>
        <source>GPU and inputs</source>
        <translation>GPU e input</translation>
    </message>
    <message>
        <source>Graphics processors and input devices.</source>
        <translation>Processori grafici e dispositivi di input.</translation>
    </message>
    <message>
        <source>modprobe refused the operation.</source>
        <translation>modprobe ha rifiutato l&apos;operazione.</translation>
    </message>
    <message>
        <source>Invalid module name.</source>
        <translation>Nome del modulo non valido.</translation>
    </message>
    <message>
        <source>Invalid module parameter: %1</source>
        <translation>Parametro del modulo non valido: %1</translation>
    </message>
    <message>
        <source>Invalid parameter name: %1</source>
        <translation>Nome del parametro non valido: %1</translation>
    </message>
    <message>
        <source>The value of %1 must be a single line that is not empty.</source>
        <translation>Il valore di %1 deve essere una sola riga non vuota.</translation>
    </message>
    <message>
        <source>%1 expects a whole number, not &quot;%2&quot;.</source>
        <translation>%1 richiede un numero intero, non &quot;%2&quot;.</translation>
    </message>
    <message>
        <source>%1 must be between %2 and %3.</source>
        <translation>%1 deve essere compreso tra %2 e %3.</translation>
    </message>
    <message>
        <source>%1 only accepts 0 or 1.</source>
        <translation>%1 accetta solo 0 o 1.</translation>
    </message>
    <message>
        <source>%1 only accepts: %2.</source>
        <translation>%1 accetta solo: %2.</translation>
    </message>
    <message>
        <source>The process is not identified.</source>
        <translation>Il processo non è identificato.</translation>
    </message>
    <message>
        <source>The nice value must be between -20 and 19.</source>
        <translation>Il valore nice deve essere compreso tra -20 e 19.</translation>
    </message>
    <message>
        <source>The real-time priority must be between 1 and 99.</source>
        <translation>La priorità real-time deve essere compresa tra 1 e 99.</translation>
    </message>
    <message>
        <source>SCHED_DEADLINE needs: 1024 ns ≤ runtime ≤ deadline ≤ period.</source>
        <translation>SCHED_DEADLINE richiede: 1024 ns ≤ runtime ≤ deadline ≤ period.</translation>
    </message>
    <message>
        <source>SCHED_DEADLINE applies to a single thread.</source>
        <translation>SCHED_DEADLINE si applica a un solo thread.</translation>
    </message>
    <message>
        <source>The kernel does not accept an affinity with SCHED_DEADLINE.</source>
        <translation>Il kernel non accetta un&apos;affinità con SCHED_DEADLINE.</translation>
    </message>
    <message>
        <source>This scheduling policy cannot be selected.</source>
        <translation>Questa policy di scheduling non può essere selezionata.</translation>
    </message>
    <message>
        <source>The process %1 does not exist anymore.</source>
        <translation>Il processo %1 non esiste più.</translation>
    </message>
    <message>
        <source>The processors of the task %1 could not be changed: %2</source>
        <translation>Non è stato possibile modificare i processori del task %1: %2</translation>
    </message>
    <message>
        <source>The policy of the task %1 could not be changed: %2</source>
        <translation>Non è stato possibile modificare la policy del task %1: %2</translation>
    </message>
    <message>
        <source>%1 is not in the list of the settings that can be changed.</source>
        <translation>%1 non è nell&apos;elenco delle impostazioni modificabili.</translation>
    </message>
    <message>
        <source>Unknown transaction: %1</source>
        <translation>Transazione sconosciuta: %1</translation>
    </message>
    <message>
        <source>The transaction %1 is damaged.</source>
        <translation>La transazione %1 è danneggiata.</translation>
    </message>
    <message>
        <source>The number of changes is not valid.</source>
        <translation>Il numero di modifiche non è valido.</translation>
    </message>
    <message>
        <source>%1 is protected, because it can run programs as root or has no lasting value.</source>
        <translation>%1 è protetto, perché può eseguire programmi come root o non ha un valore duraturo.</translation>
    </message>
    <message>
        <source>%1 cannot be kept after a reboot, because its name can change.</source>
        <translation>%1 non può essere mantenuto dopo un riavvio, perché il suo nome può cambiare.</translation>
    </message>
    <message>
        <source>%1 appears twice.</source>
        <translation>%1 compare due volte.</translation>
    </message>
    <message>
        <source>The kernel ignored the new value of %1.</source>
        <translation>Il kernel ha ignorato il nuovo valore di %1.</translation>
    </message>
    <message>
        <source>The previous values could not all be restored: %1</source>
        <translation>Non è stato possibile ripristinare tutti i valori precedenti: %1</translation>
    </message>
    <message>
        <source>This transaction was already undone.</source>
        <translation>Questa transazione è già stata annullata.</translation>
    </message>
</context>
<context>
    <name>QObject</name>
    <message>
        <source>Critical</source>
        <translation>Critico</translation>
    </message>
    <message>
        <source>Warning</source>
        <translation>Avviso</translation>
    </message>
    <message>
        <source>Information</source>
        <translation>Informazione</translation>
    </message>
    <message>
        <source>Use of the computer</source>
        <translation>Uso del computer</translation>
    </message>
    <message>
        <source>Apply the settings</source>
        <translation>Applica le impostazioni</translation>
    </message>
    <message>
        <source>The changes are applied together, verified and recorded. They can be undone in the history.</source>
        <translation>Le modifiche vengono applicate insieme, verificate e registrate. Si possono annullare dalla cronologia.</translation>
    </message>
    <message>
        <source>High</source>
        <translation>Alto</translation>
    </message>
    <message>
        <source>Medium</source>
        <translation>Medio</translation>
    </message>
    <message>
        <source>Low</source>
        <translation>Basso</translation>
    </message>
    <message>
        <source>yes</source>
        <translation>sì</translation>
    </message>
    <message>
        <source>no: its name can change</source>
        <translation>no: il nome può cambiare</translation>
    </message>
    <message>
        <source>no: ends with the process</source>
        <translation>no: termina con il processo</translation>
    </message>
    <message>
        <source>Setting</source>
        <translation>Impostazione</translation>
    </message>
    <message>
        <source>Current</source>
        <translation>Attuale</translation>
    </message>
    <message>
        <source>New</source>
        <translation>Nuovo</translation>
    </message>
    <message>
        <source>Risk</source>
        <translation>Rischio</translation>
    </message>
    <message>
        <source>Can be kept</source>
        <translation>Mantenibile</translation>
    </message>
    <message>
        <source>Attention: one of these settings cannot be undone before the next reboot.</source>
        <translation>Attenzione: una di queste impostazioni non può essere annullata prima del prossimo riavvio.</translation>
    </message>
    <message>
        <source>Keep these settings after a reboot</source>
        <translation>Mantieni queste impostazioni dopo un riavvio</translation>
    </message>
    <message>
        <source>Writes them to /etc/sysctl.d and /etc/tmpfiles.d. Try them for some time first.</source>
        <translation>Le scrive in /etc/sysctl.d e /etc/tmpfiles.d. Provale prima per un po&apos;.</translation>
    </message>
    <message>
        <source>Apply</source>
        <translation>Applica</translation>
    </message>
    <message>
        <source>The settings were applied.</source>
        <translation>Le impostazioni sono state applicate.</translation>
    </message>
    <message>
        <source>Scheduling of %1</source>
        <translation>Scheduling di %1</translation>
    </message>
    <message>
        <source>Every thread of the process</source>
        <translation>Tutti i thread del processo</translation>
    </message>
    <message>
        <source>Policy</source>
        <translation>Policy</translation>
    </message>
    <message>
        <source>Nice value</source>
        <translation>Valore nice</translation>
    </message>
    <message>
        <source>Real-time priority</source>
        <translation>Priorità real-time</translation>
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
        <translation>Periodo</translation>
    </message>
    <message>
        <source>Allowed CPUs</source>
        <translation>CPU consentite</translation>
    </message>
    <message>
        <source>Fair sharing between ordinary tasks.</source>
        <translation>Ripartizione equa tra i task ordinari.</translation>
    </message>
    <message>
        <source>For long computations: fewer preemptions, and slower reactions.</source>
        <translation>Per calcoli lunghi: meno preemption e reazioni più lente.</translation>
    </message>
    <message>
        <source>Runs only when nothing else needs the processor.</source>
        <translation>Gira solo quando nient&apos;altro richiede il processore.</translation>
    </message>
    <message>
        <source>Real time: runs until it sleeps. An endless loop freezes its processor.</source>
        <translation>Real-time: gira finché non va in sleep. Un loop infinito blocca il suo processore.</translation>
    </message>
    <message>
        <source>Real time: tasks of the same priority take turns.</source>
        <translation>Real-time: i task della stessa priorità si alternano.</translation>
    </message>
    <message>
        <source>Real time: the kernel guarantees the runtime in each period, and refuses an impossible load.</source>
        <translation>Real-time: il kernel garantisce il runtime in ogni periodo e rifiuta un carico impossibile.</translation>
    </message>
    <message>
        <source>The list of CPUs is not valid. Example: 0-3,8</source>
        <translation>L&apos;elenco delle CPU non è valido. Esempio: 0-3,8</translation>
    </message>
    <message>
        <source>The scheduling was changed until the process ends.</source>
        <translation>Lo scheduling è stato modificato fino al termine del processo.</translation>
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
        <translation>Informazioni su Linux Kernel Explorer</translation>
    </message>
    <message>
        <source>Version %1</source>
        <translation>Versione %1</translation>
    </message>
    <message>
        <source>Observes, analyzes and tunes the Linux kernel.</source>
        <translation>Osserva, analizza e regola il kernel Linux.</translation>
    </message>
    <message>
        <source>Source code on GitHub</source>
        <translation>Codice sorgente su GitHub</translation>
    </message>
    <message>
        <source>MIT license</source>
        <translation>Licenza MIT</translation>
    </message>
    <message>
        <source>Tux, the Linux mascot, was drawn by Larry Ewing with The GIMP.</source>
        <translation>Tux, la mascotte di Linux, è stato disegnato da Larry Ewing con The GIMP.</translation>
    </message>
</context>
<context>
    <name>lke::AuditPage</name>
    <message>
        <source>System audit</source>
        <translation>Audit del sistema</translation>
    </message>
    <message>
        <source>Looks at the processes, the memory, the disks and the network, then proposes settings adapted to this computer.</source>
        <translation>Esamina i processi, la memoria, i dischi e la rete, poi propone impostazioni adatte a questo computer.</translation>
    </message>
    <message>
        <source>Setting</source>
        <translation>Impostazione</translation>
    </message>
    <message>
        <source>Current</source>
        <translation>Attuale</translation>
    </message>
    <message>
        <source>Proposed</source>
        <translation>Proposto</translation>
    </message>
    <message>
        <source>Kept after a reboot</source>
        <translation>Mantenuto dopo il riavvio</translation>
    </message>
    <message>
        <source>Apply the selection…</source>
        <translation>Applica la selezione…</translation>
    </message>
    <message>
        <source>Audit again</source>
        <translation>Ripeti l&apos;audit</translation>
    </message>
    <message>
        <source>Repeats the audit with the present activity</source>
        <translation>Ripete l&apos;audit con l&apos;attività attuale</translation>
    </message>
    <message>
        <source>Recommendation</source>
        <translation>Raccomandazione</translation>
    </message>
    <message>
        <source>Measured</source>
        <translation>Misurato</translation>
    </message>
    <message>
        <source>Recommendations</source>
        <translation>Raccomandazioni</translation>
    </message>
    <message>
        <source>Nothing is changed without your confirmation. You can choose to keep the settings after a reboot.</source>
        <translation>Nulla viene modificato senza la tua conferma. Puoi scegliere di mantenere le impostazioni dopo un riavvio.</translation>
    </message>
    <message>
        <source>Audit in progress…</source>
        <translation>Audit in corso…</translation>
    </message>
    <message>
        <source>%1 recommendations, %2 of which can be applied here.</source>
        <translation>%1 raccomandazioni, %2 delle quali applicabili qui.</translation>
    </message>
    <message>
        <source>possible</source>
        <translation>possibile</translation>
    </message>
    <message>
        <source>impossible: its name can change</source>
        <translation>impossibile: il nome può cambiare</translation>
    </message>
    <message>
        <source>Process %1</source>
        <translation>Processo %1</translation>
    </message>
    <message>
        <source>until the process ends</source>
        <translation>fino al termine del processo</translation>
    </message>
</context>
<context>
    <name>lke::BottlenecksPage</name>
    <message>
        <source>Bottlenecks</source>
        <translation>Colli di bottiglia</translation>
    </message>
    <message>
        <source>What limits the computer now, for games, for real time and for servers.</source>
        <translation>Cosa limita ora il computer, per i giochi, il real-time e i server.</translation>
    </message>
    <message>
        <source>Resource</source>
        <translation>Risorsa</translation>
    </message>
    <message>
        <source>Utilization</source>
        <translation>Utilizzo</translation>
    </message>
    <message>
        <source>Saturation</source>
        <translation>Saturazione</translation>
    </message>
    <message>
        <source>Errors</source>
        <translation>Errori</translation>
    </message>
    <message>
        <source>Check</source>
        <translation>Verifica</translation>
    </message>
    <message>
        <source>State</source>
        <translation>Stato</translation>
    </message>
    <message>
        <source>Advice</source>
        <translation>Consiglio</translation>
    </message>
    <message>
        <source>Measure</source>
        <translation>Misura</translation>
    </message>
    <message>
        <source>USE method</source>
        <translation>Metodo USE</translation>
    </message>
    <message>
        <source>Utilization, saturation and errors of every resource.</source>
        <translation>Utilizzo, saturazione ed errori di ogni risorsa.</translation>
    </message>
    <message>
        <source>Live analysis</source>
        <translation>Analisi in tempo reale</translation>
    </message>
    <message>
        <source>Correct…</source>
        <translation>Correggi…</translation>
    </message>
    <message>
        <source>Readiness</source>
        <translation>Idoneità</translation>
    </message>
    <message>
        <source>Measures the wake-up latency, the context switches, the memory and the processors for about six seconds. Close the other programs for a reliable result.</source>
        <translation>Misura la latenza di wake-up, i context switch, la memoria e i processori per circa sei secondi. Chiudi gli altri programmi per un risultato affidabile.</translation>
    </message>
    <message>
        <source>Measurements</source>
        <translation>Misure</translation>
    </message>
    <message>
        <source>Limiting factor: %1</source>
        <translation>Fattore limitante: %1</translation>
    </message>
    <message>
        <source>No bottleneck at the moment</source>
        <translation>Nessun collo di bottiglia al momento</translation>
    </message>
    <message>
        <source>Open this parameter</source>
        <translation>Apri questo parametro</translation>
    </message>
    <message>
        <source>%1 % of the checks are satisfied</source>
        <translation>Il %1 % delle verifiche è soddisfatto</translation>
    </message>
    <message>
        <source>Wake-up latency, median</source>
        <translation>Latenza di wake-up, mediana</translation>
    </message>
    <message>
        <source>Wake-up latency, 99 %</source>
        <translation>Latenza di wake-up, 99 %</translation>
    </message>
    <message>
        <source>A frame lasts 16.7 ms at 60 Hz, and 6.9 ms at 144 Hz.</source>
        <translation>Un frame dura 16,7 ms a 60 Hz e 6,9 ms a 144 Hz.</translation>
    </message>
    <message>
        <source>Wake-up latency, maximum</source>
        <translation>Latenza di wake-up, massima</translation>
    </message>
    <message>
        <source>Policy of the measurement</source>
        <translation>Policy della misura</translation>
    </message>
    <message>
        <source>Context switch</source>
        <translation>Context switch</translation>
    </message>
    <message>
        <source>Memory copy, one thread</source>
        <translation>Copia in memoria, un thread</translation>
    </message>
    <message>
        <source>Speed with %1 threads</source>
        <translation>Velocità con %1 thread</translation>
    </message>
    <message>
        <source>%1 times one thread</source>
        <translation>%1 volte un thread</translation>
    </message>
</context>
<context>
    <name>lke::Chart</name>
    <message>
        <source>Waiting for data</source>
        <translation>In attesa dei dati</translation>
    </message>
</context>
<context>
    <name>lke::DevicesPage</name>
    <message>
        <source>Devices</source>
        <translation>Dispositivi</translation>
    </message>
    <message>
        <source>Nodes of /dev: the driver behind each one, and the udev rules that configure it.</source>
        <translation>Nodi di /dev: il driver dietro ciascuno e le regole udev che lo configurano.</translation>
    </message>
    <message>
        <source>Device</source>
        <translation>Dispositivo</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>Tipo</translation>
    </message>
    <message>
        <source>Number</source>
        <translation>Numero</translation>
    </message>
    <message>
        <source>Subsystem</source>
        <translation>Sottosistema</translation>
    </message>
    <message>
        <source>Driver</source>
        <translation>Driver</translation>
    </message>
    <message>
        <source>Module</source>
        <translation>Modulo</translation>
    </message>
    <message>
        <source>Owner</source>
        <translation>Proprietario</translation>
    </message>
    <message>
        <source>Mode</source>
        <translation>Modalità</translation>
    </message>
    <message>
        <source>Rule</source>
        <translation>Regola</translation>
    </message>
    <message>
        <source>Applies</source>
        <translation>Si applica</translation>
    </message>
    <message>
        <source>Content</source>
        <translation>Contenuto</translation>
    </message>
    <message>
        <source>Open the module</source>
        <translation>Apri il modulo</translation>
    </message>
    <message>
        <source>Refresh</source>
        <translation>Aggiorna</translation>
    </message>
    <message>
        <source>udev rules</source>
        <translation>Regole udev</translation>
    </message>
    <message>
        <source>udev properties</source>
        <translation>Proprietà udev</translation>
    </message>
    <message>
        <source>block</source>
        <translation>blocchi</translation>
    </message>
    <message>
        <source>character</source>
        <translation>caratteri</translation>
    </message>
    <message>
        <source>built in the kernel, or virtual device</source>
        <translation>integrato nel kernel o dispositivo virtuale</translation>
    </message>
    <message>
        <source>The major number selects the driver, and the minor number the device.</source>
        <translation>Il major number seleziona il driver, il minor number il dispositivo.</translation>
    </message>
    <message>
        <source>Links</source>
        <translation>Link</translation>
    </message>
    <message>
        <source>yes</source>
        <translation>sì</translation>
    </message>
    <message>
        <source>perhaps</source>
        <translation>forse</translation>
    </message>
    <message>
        <source>One condition runs a program or depends on the event: only udev can evaluate it.</source>
        <translation>Una condizione esegue un programma o dipende dall&apos;evento: solo udev può valutarla.</translation>
    </message>
</context>
<context>
    <name>lke::ExplorerPage</name>
    <message>
        <source>Explorer</source>
        <translation>Esplora</translation>
    </message>
    <message>
        <source>Walk through /proc and /sys: each file is explained, and its changes are highlighted.</source>
        <translation>Percorri /proc e /sys: ogni file è spiegato e le sue modifiche sono evidenziate.</translation>
    </message>
    <message>
        <source>Result</source>
        <translation>Risultato</translation>
    </message>
    <message>
        <source>Follow the changes</source>
        <translation>Segui le modifiche</translation>
    </message>
    <message>
        <source>Change this parameter</source>
        <translation>Modifica questo parametro</translation>
    </message>
    <message>
        <source>Open this parameter</source>
        <translation>Apri questo parametro</translation>
    </message>
    <message>
        <source>Surprise me</source>
        <translation>Sorprendimi</translation>
    </message>
    <message>
        <source>Shows a file that you may not know</source>
        <translation>Mostra un file che forse non conosci</translation>
    </message>
    <message>
        <source>Path</source>
        <translation>Percorso</translation>
    </message>
    <message>
        <source>Find a name below the selected directory</source>
        <translation>Trova un nome nella directory selezionata</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>Cerca</translation>
    </message>
    <message>
        <source>Directories</source>
        <translation>Directory</translation>
    </message>
    <message>
        <source>Processes and state of the kernel</source>
        <translation>Processi e stato del kernel</translation>
    </message>
    <message>
        <source>Devices, drivers and modules</source>
        <translation>Dispositivi, driver e moduli</translation>
    </message>
    <message>
        <source>What is it?</source>
        <translation>Che cos&apos;è?</translation>
    </message>
    <message>
        <source>%1 does not exist on this computer.</source>
        <translation>%1 non esiste su questo computer.</translation>
    </message>
    <message>
        <source>No explanation is available for this file.</source>
        <translation>Nessuna spiegazione disponibile per questo file.</translation>
    </message>
    <message>
        <source>Directory, %1 entries</source>
        <translation>Directory, %1 voci</translation>
    </message>
    <message>
        <source>%1 read, mode %2%3</source>
        <translation>%1 letti, modo %2%3</translation>
    </message>
    <message>
        <source>, shortened</source>
        <translation>, abbreviato</translation>
    </message>
    <message>
        <source>Search in %1…</source>
        <translation>Cerca in %1…</translation>
    </message>
    <message>
        <source>%1 results</source>
        <translation>%1 risultati</translation>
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
        <translation>Tutti i componenti noti al kernel, con il loro driver e il loro modulo.</translation>
    </message>
    <message>
        <source>Open the module</source>
        <translation>Apri il modulo</translation>
    </message>
    <message>
        <source>Explore in /sys</source>
        <translation>Esplora in /sys</translation>
    </message>
    <message>
        <source>By component</source>
        <translation>Per componente</translation>
    </message>
    <message>
        <source>By kernel module</source>
        <translation>Per modulo del kernel</translation>
    </message>
    <message>
        <source>Grouping</source>
        <translation>Raggruppamento</translation>
    </message>
    <message>
        <source>Export</source>
        <translation>Esporta</translation>
    </message>
    <message>
        <source>Saves the complete inventory as Markdown</source>
        <translation>Salva l&apos;inventario completo in formato Markdown</translation>
    </message>
    <message>
        <source>Read the firmware tables</source>
        <translation>Leggi le tabelle del firmware</translation>
    </message>
    <message>
        <source>The memory slots and serial numbers need administrator rights</source>
        <translation>Gli slot di memoria e i numeri di serie richiedono i diritti di amministratore</translation>
    </message>
    <message>
        <source>Search in the names and properties</source>
        <translation>Cerca in nomi e proprietà</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>Cerca</translation>
    </message>
    <message>
        <source>Component</source>
        <translation>Componente</translation>
    </message>
    <message>
        <source>Driver</source>
        <translation>Driver</translation>
    </message>
    <message>
        <source>Address</source>
        <translation>Indirizzo</translation>
    </message>
    <message>
        <source>The file could not be written.</source>
        <translation>Non è stato possibile scrivere il file.</translation>
    </message>
    <message>
        <source>Without driver</source>
        <translation>Senza driver</translation>
    </message>
    <message>
        <source>%1 (built in the kernel)</source>
        <translation>%1 (integrato nel kernel)</translation>
    </message>
    <message>
        <source>Module</source>
        <translation>Modulo</translation>
    </message>
</context>
<context>
    <name>lke::KernelMap</name>
    <message>
        <source>Map of the kernel</source>
        <translation>Mappa del kernel</translation>
    </message>
</context>
<context>
    <name>lke::LogPage</name>
    <message>
        <source>Kernel log</source>
        <translation>Log del kernel</translation>
    </message>
    <message>
        <source>Messages in real time, as dmesg -w, and messages of the boot.</source>
        <translation>Messaggi in tempo reale, come dmesg -w, e messaggi dell&apos;avvio.</translation>
    </message>
    <message>
        <source>Pause</source>
        <translation>Pausa</translation>
    </message>
    <message>
        <source>Stops the scrolling</source>
        <translation>Ferma lo scorrimento</translation>
    </message>
    <message>
        <source>Time (s)</source>
        <translation>Tempo (s)</translation>
    </message>
    <message>
        <source>Level</source>
        <translation>Livello</translation>
    </message>
    <message>
        <source>Source</source>
        <translation>Origine</translation>
    </message>
    <message>
        <source>Recognized</source>
        <translation>Riconosciuto</translation>
    </message>
    <message>
        <source>Message</source>
        <translation>Messaggio</translation>
    </message>
    <message>
        <source>Live</source>
        <translation>In diretta</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>Cerca</translation>
    </message>
    <message>
        <source>word, &quot;exact words&quot;, -excluded, /regular expression/, level&lt;=warn, source:usb, is:oom, after:12.5, before:60</source>
        <translation>parola, &quot;parole esatte&quot;, -esclusa, /espressione regolare/, level&lt;=warn, source:usb, is:oom, after:12.5, before:60</translation>
    </message>
    <message>
        <source>Errors</source>
        <translation>Errori</translation>
    </message>
    <message>
        <source>Warnings</source>
        <translation>Avvisi</translation>
    </message>
    <message>
        <source>Out of memory</source>
        <translation>Memoria esaurita</translation>
    </message>
    <message>
        <source>Firmware</source>
        <translation>Firmware</translation>
    </message>
    <message>
        <source>Denied</source>
        <translation>Negati</translation>
    </message>
    <message>
        <source>Everything</source>
        <translation>Tutto</translation>
    </message>
    <message>
        <source>The kernel log is reserved to the administrator on this computer. Add your account to the group adm or systemd-journal, or run this program as an administrator.</source>
        <translation>Su questo computer il log del kernel è riservato all&apos;amministratore. Aggiungi il tuo account al gruppo adm o systemd-journal, oppure esegui questo programma come amministratore.</translation>
    </message>
</context>
<context>
    <name>lke::MainWindow</name>
    <message>
        <source>Overview</source>
        <translation>Panoramica</translation>
    </message>
    <message>
        <source>System audit</source>
        <translation>Audit del sistema</translation>
    </message>
    <message>
        <source>Bottlenecks</source>
        <translation>Colli di bottiglia</translation>
    </message>
    <message>
        <source>Performance</source>
        <translation>Prestazioni</translation>
    </message>
    <message>
        <source>Processes</source>
        <translation>Processi</translation>
    </message>
    <message>
        <source>Scheduler</source>
        <translation>Scheduler</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>Memoria</translation>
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
        <translation>Dispositivi</translation>
    </message>
    <message>
        <source>Modules</source>
        <translation>Moduli</translation>
    </message>
    <message>
        <source>Explorer</source>
        <translation>Esplora</translation>
    </message>
    <message>
        <source>Kernel log</source>
        <translation>Log del kernel</translation>
    </message>
    <message>
        <source>Tracing</source>
        <translation>Tracing</translation>
    </message>
    <message>
        <source>Security</source>
        <translation>Sicurezza</translation>
    </message>
    <message>
        <source>Settings</source>
        <translation>Impostazioni</translation>
    </message>
    <message>
        <source>Navigation</source>
        <translation>Navigazione</translation>
    </message>
    <message>
        <source>About</source>
        <translation>Informazioni</translation>
    </message>
    <message>
        <source>Version, license and source code</source>
        <translation>Versione, licenza e codice sorgente</translation>
    </message>
</context>
<context>
    <name>lke::MemoryPage</name>
    <message>
        <source>Memory</source>
        <translation>Memoria</translation>
    </message>
    <message>
        <source>Physical memory, virtual memory, MMU and allocators of the kernel.</source>
        <translation>Memoria fisica, memoria virtuale, MMU e allocatori del kernel.</translation>
    </message>
    <message>
        <source>Node</source>
        <translation>Nodo</translation>
    </message>
    <message>
        <source>Zone</source>
        <translation>Zona</translation>
    </message>
    <message>
        <source>Free</source>
        <translation>Libera</translation>
    </message>
    <message>
        <source>Largest block</source>
        <translation>Blocco più grande</translation>
    </message>
    <message>
        <source>Fragmentation for 2 MiB</source>
        <translation>Frammentazione per 2 MiB</translation>
    </message>
    <message>
        <source>Free blocks by size (4 KiB, 8 KiB, …)</source>
        <translation>Blocchi liberi per dimensione (4 KiB, 8 KiB, …)</translation>
    </message>
    <message>
        <source>PID</source>
        <translation>PID</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Nome</translation>
    </message>
    <message>
        <source>User</source>
        <translation>Utente</translation>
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
        <translation>Oggetti attivi</translation>
    </message>
    <message>
        <source>Objects</source>
        <translation>Oggetti</translation>
    </message>
    <message>
        <source>Object size</source>
        <translation>Dimensione oggetto</translation>
    </message>
    <message>
        <source>Read as administrator</source>
        <translation>Leggi come amministratore</translation>
    </message>
    <message>
        <source>Use of the physical memory</source>
        <translation>Uso della memoria fisica</translation>
    </message>
    <message>
        <source>Activity</source>
        <translation>Attività</translation>
    </message>
    <message>
        <source>Virtual memory and swap</source>
        <translation>Memoria virtuale e swap</translation>
    </message>
    <message>
        <source>MMU and pages</source>
        <translation>MMU e pagine</translation>
    </message>
    <message>
        <source>Buddy allocator</source>
        <translation>Buddy allocator</translation>
    </message>
    <message>
        <source>The kernel needs contiguous blocks. A high fragmentation prevents huge pages.</source>
        <translation>Il kernel ha bisogno di blocchi contigui. Un&apos;alta frammentazione impedisce le huge page.</translation>
    </message>
    <message>
        <source>Synthesis</source>
        <translation>Sintesi</translation>
    </message>
    <message>
        <source>Refresh</source>
        <translation>Aggiorna</translation>
    </message>
    <message>
        <source>Processes</source>
        <translation>Processi</translation>
    </message>
    <message>
        <source>Caches of the objects of the kernel: inodes, directory entries, sockets… Only the administrator can read them.</source>
        <translation>Cache degli oggetti del kernel: inode, voci di directory, socket… Solo l&apos;amministratore può leggerle.</translation>
    </message>
    <message>
        <source>Kernel objects</source>
        <translation>Oggetti del kernel</translation>
    </message>
    <message>
        <source>Programs</source>
        <translation>Programmi</translation>
    </message>
    <message>
        <source>Files in cache</source>
        <translation>File in cache</translation>
    </message>
    <message>
        <source>Shared memory</source>
        <translation>Memoria condivisa</translation>
    </message>
    <message>
        <source>Buffers</source>
        <translation>Buffer</translation>
    </message>
    <message>
        <source>Page tables</source>
        <translation>Tabelle delle pagine</translation>
    </message>
    <message>
        <source>Kernel stacks</source>
        <translation>Stack del kernel</translation>
    </message>
    <message>
        <source>Available</source>
        <translation>Disponibile</translation>
    </message>
    <message>
        <source>Total</source>
        <translation>Totale</translation>
    </message>
    <message>
        <source>Page faults</source>
        <translation>Page fault</translation>
    </message>
    <message>
        <source>Normal: the memory is given at the first access.</source>
        <translation>Normale: la memoria viene assegnata al primo accesso.</translation>
    </message>
    <message>
        <source>Major faults</source>
        <translation>Major fault</translation>
    </message>
    <message>
        <source>The page had to be read from a disk.</source>
        <translation>La pagina è stata letta da un disco.</translation>
    </message>
    <message>
        <source>Read from the swap</source>
        <translation>Letti dallo swap</translation>
    </message>
    <message>
        <source>Written to the swap</source>
        <translation>Scritti nello swap</translation>
    </message>
    <message>
        <source>Waiting to be written</source>
        <translation>In attesa di scrittura</translation>
    </message>
    <message>
        <source>Pressure, 10 s</source>
        <translation>Pressione, 10 s</translation>
    </message>
    <message>
        <source>not available</source>
        <translation>non disponibile</translation>
    </message>
    <message>
        <source>Processes killed (OOM)</source>
        <translation>Processi terminati (OOM)</translation>
    </message>
    <message>
        <source>Since the boot.</source>
        <translation>Dall&apos;avvio.</translation>
    </message>
    <message>
        <source>Swap used</source>
        <translation>Swap usato</translation>
    </message>
    <message>
        <source>Also in memory</source>
        <translation>Anche in memoria</translation>
    </message>
    <message>
        <source>Promised memory</source>
        <translation>Memoria promessa</translation>
    </message>
    <message>
        <source>Memory that the programs asked for, and the limit when vm.overcommit_memory is 2.</source>
        <translation>Memoria richiesta dai programmi, e il limite quando vm.overcommit_memory è 2.</translation>
    </message>
    <message>
        <source>vmalloc</source>
        <translation>vmalloc</translation>
    </message>
    <message>
        <source>Active / inactive programs</source>
        <translation>Programmi attivi / inattivi</translation>
    </message>
    <message>
        <source>Active / inactive files</source>
        <translation>File attivi / inattivi</translation>
    </message>
    <message>
        <source>Locked</source>
        <translation>Bloccata</translation>
    </message>
    <message>
        <source>Address sizes</source>
        <translation>Dimensioni degli indirizzi</translation>
    </message>
    <message>
        <source>The virtual size gives the number of levels: 48 bits use 4 levels, and 57 bits use 5.</source>
        <translation>La dimensione virtuale determina il numero di livelli: 48 bit usano 4 livelli, 57 bit ne usano 5.</translation>
    </message>
    <message>
        <source>TLB</source>
        <translation>TLB</translation>
    </message>
    <message>
        <source>Mapped with 4 KiB</source>
        <translation>Mappata con 4 KiB</translation>
    </message>
    <message>
        <source>Linear mapping of the physical memory by the kernel. Larger pages need fewer TLB entries.</source>
        <translation>Mappatura lineare della memoria fisica da parte del kernel. Pagine più grandi richiedono meno voci TLB.</translation>
    </message>
    <message>
        <source>Mapped with 2 MiB</source>
        <translation>Mappata con 2 MiB</translation>
    </message>
    <message>
        <source>Mapped with 1 GiB</source>
        <translation>Mappata con 1 GiB</translation>
    </message>
    <message>
        <source>Transparent huge pages</source>
        <translation>Transparent huge page</translation>
    </message>
    <message>
        <source>Reserved huge pages</source>
        <translation>Huge page riservate</translation>
    </message>
    <message>
        <source>%1, of which %2 free</source>
        <translation>%1, di cui %2 libere</translation>
    </message>
    <message>
        <source>Reading…</source>
        <translation>Lettura…</translation>
    </message>
    <message>
        <source>Real use of these processes (sum of the PSS): %1. %2 processes of other users are not readable.</source>
        <translation>Uso reale di questi processi (somma del PSS): %1. %2 processi di altri utenti non sono leggibili.</translation>
    </message>
</context>
<context>
    <name>lke::ModuleGraph</name>
    <message>
        <source>Dependency graph</source>
        <translation>Grafo delle dipendenze</translation>
    </message>
</context>
<context>
    <name>lke::ModulesPage</name>
    <message>
        <source>Modules</source>
        <translation>Moduli</translation>
    </message>
    <message>
        <source>Loaded modules, with their parameters and their dependencies.</source>
        <translation>Moduli caricati, con i loro parametri e le loro dipendenze.</translation>
    </message>
    <message>
        <source>Module</source>
        <translation>Modulo</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Dimensione</translation>
    </message>
    <message>
        <source>Uses</source>
        <translation>Usi</translation>
    </message>
    <message>
        <source>Needs</source>
        <translation>Richiede</translation>
    </message>
    <message>
        <source>Used by</source>
        <translation>Usato da</translation>
    </message>
    <message>
        <source>State</source>
        <translation>Stato</translation>
    </message>
    <message>
        <source>Parameter</source>
        <translation>Parametro</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>Valore</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>Tipo</translation>
    </message>
    <message>
        <source>Can be changed</source>
        <translation>Modificabile</translation>
    </message>
    <message>
        <source>Description</source>
        <translation>Descrizione</translation>
    </message>
    <message>
        <source>Every module</source>
        <translation>Tutti i moduli</translation>
    </message>
    <message>
        <source>Refresh</source>
        <translation>Aggiorna</translation>
    </message>
    <message>
        <source>Load a module…</source>
        <translation>Carica un modulo…</translation>
    </message>
    <message>
        <source>Unload…</source>
        <translation>Rimuovi…</translation>
    </message>
    <message>
        <source>An arrow goes from a module to the one it needs. Drag to move, use the wheel to zoom, and double-click to select.</source>
        <translation>Una freccia va da un modulo a quello di cui ha bisogno. Trascina per spostare, usa la rotella per lo zoom e fai doppio clic per selezionare.</translation>
    </message>
    <message>
        <source>Dependency graph</source>
        <translation>Grafo delle dipendenze</translation>
    </message>
    <message>
        <source>Parameters</source>
        <translation>Parametri</translation>
    </message>
    <message>
        <source>Information</source>
        <translation>Informazione</translation>
    </message>
    <message>
        <source>O: outside of the kernel tree, P: proprietary, E: not signed</source>
        <translation>O: fuori dall&apos;albero del kernel, P: proprietario, E: non firmato</translation>
    </message>
    <message>
        <source>while loaded</source>
        <translation>a modulo caricato</translation>
    </message>
    <message>
        <source>at the load</source>
        <translation>al caricamento</translation>
    </message>
    <message>
        <source>File</source>
        <translation>File</translation>
    </message>
    <message>
        <source>Version</source>
        <translation>Versione</translation>
    </message>
    <message>
        <source>License</source>
        <translation>Licenza</translation>
    </message>
    <message>
        <source>Author</source>
        <translation>Autore</translation>
    </message>
    <message>
        <source>Signed by</source>
        <translation>Firmato da</translation>
    </message>
    <message>
        <source>Firmware</source>
        <translation>Firmware</translation>
    </message>
    <message>
        <source>Load options</source>
        <translation>Opzioni di caricamento</translation>
    </message>
    <message>
        <source>Devices</source>
        <translation>Dispositivi</translation>
    </message>
    <message>
        <source>Load a module</source>
        <translation>Carica un modulo</translation>
    </message>
    <message>
        <source>Name of the module, then its parameters if necessary:</source>
        <translation>Nome del modulo, poi i suoi parametri se necessario:</translation>
    </message>
    <message>
        <source>%1 is in use, so the kernel would refuse.</source>
        <translation>%1 è in uso, quindi il kernel rifiuterebbe.</translation>
    </message>
    <message>
        <source>Unload a module</source>
        <translation>Rimuovi un modulo</translation>
    </message>
    <message>
        <source>The devices driven by %1 will stop working until the module is loaded again.</source>
        <translation>I dispositivi gestiti da %1 smetteranno di funzionare finché il modulo non sarà ricaricato.</translation>
    </message>
</context>
<context>
    <name>lke::OverviewPage</name>
    <message>
        <source>Overview</source>
        <translation>Panoramica</translation>
    </message>
    <message>
        <source>Map of the running kernel. Select a brick to inspect it, and double-click to open its page.</source>
        <translation>Mappa del kernel in esecuzione. Seleziona un blocco per esaminarlo e fai doppio clic per aprirne la pagina.</translation>
    </message>
    <message>
        <source>Processor</source>
        <translation>Processore</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>Memoria</translation>
    </message>
    <message>
        <source>Busiest disk</source>
        <translation>Disco più occupato</translation>
    </message>
    <message>
        <source>Graphics</source>
        <translation>Grafica</translation>
    </message>
    <message>
        <source>Context switches</source>
        <translation>Context switch</translation>
    </message>
    <message>
        <source>Limiting factor</source>
        <translation>Fattore limitante</translation>
    </message>
    <message>
        <source>Kernel sources: %1</source>
        <translation>Sorgenti del kernel: %1</translation>
    </message>
    <message>
        <source>Details</source>
        <translation>Dettagli</translation>
    </message>
    <message>
        <source>Parameters</source>
        <translation>Parametri</translation>
    </message>
    <message>
        <source>load %1</source>
        <translation>carico %1</translation>
    </message>
    <message>
        <source>of %1</source>
        <translation>di %1</translation>
    </message>
    <message>
        <source>not detected</source>
        <translation>non rilevato</translation>
    </message>
    <message>
        <source>%1 running</source>
        <translation>%1 in esecuzione</translation>
    </message>
    <message>
        <source>no bottleneck</source>
        <translation>nessun collo di bottiglia</translation>
    </message>
    <message>
        <source>%1 bottleneck(s)</source>
        <translation>Colli di bottiglia: %1</translation>
    </message>
</context>
<context>
    <name>lke::PerformancePage</name>
    <message>
        <source>Performance</source>
        <translation>Prestazioni</translation>
    </message>
    <message>
        <source>Live activity of the processors, the memory, the disks, the network and the graphics.</source>
        <translation>Attività in tempo reale di processori, memoria, dischi, rete e grafica.</translation>
    </message>
    <message>
        <source>Processor</source>
        <translation>Processore</translation>
    </message>
    <message>
        <source>User</source>
        <translation>Utente</translation>
    </message>
    <message>
        <source>System</source>
        <translation>Sistema</translation>
    </message>
    <message>
        <source>I/O wait</source>
        <translation>I/O wait</translation>
    </message>
    <message>
        <source>Pressure: time lost waiting</source>
        <translation>Pressione: tempo perso in attesa</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>Memoria</translation>
    </message>
    <message>
        <source>Disk</source>
        <translation>Disco</translation>
    </message>
    <message>
        <source>Used</source>
        <translation>Usato</translation>
    </message>
    <message>
        <source>Swap</source>
        <translation>Swap</translation>
    </message>
    <message>
        <source>Scheduler and interrupts</source>
        <translation>Scheduler e interrupt</translation>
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
        <translation>Throughput disco</translation>
    </message>
    <message>
        <source>Read</source>
        <translation>Lettura</translation>
    </message>
    <message>
        <source>Write</source>
        <translation>Scrittura</translation>
    </message>
    <message>
        <source>Disk latency</source>
        <translation>Latenza disco</translation>
    </message>
    <message>
        <source>Slowest disk</source>
        <translation>Disco più lento</translation>
    </message>
    <message>
        <source>Network throughput</source>
        <translation>Throughput di rete</translation>
    </message>
    <message>
        <source>Received</source>
        <translation>Ricevuti</translation>
    </message>
    <message>
        <source>Sent</source>
        <translation>Inviati</translation>
    </message>
    <message>
        <source>Graphics</source>
        <translation>Grafica</translation>
    </message>
    <message>
        <source>Load of each processor</source>
        <translation>Carico di ogni processore</translation>
    </message>
    <message>
        <source>Temperatures</source>
        <translation>Temperature</translation>
    </message>
    <message>
        <source>Live</source>
        <translation>In diretta</translation>
    </message>
    <message>
        <source>Last hour</source>
        <translation>Ultima ora</translation>
    </message>
    <message>
        <source>Last 6 hours</source>
        <translation>Ultime 6 ore</translation>
    </message>
    <message>
        <source>Last day</source>
        <translation>Ultimo giorno</translation>
    </message>
    <message>
        <source>Last week</source>
        <translation>Ultima settimana</translation>
    </message>
    <message>
        <source>Period</source>
        <translation>Periodo</translation>
    </message>
    <message>
        <source>Load</source>
        <translation>Carico</translation>
    </message>
    <message>
        <source>Throughput</source>
        <translation>Throughput</translation>
    </message>
    <message>
        <source>Network</source>
        <translation>Rete</translation>
    </message>
    <message>
        <source>History</source>
        <translation>Cronologia</translation>
    </message>
</context>
<context>
    <name>lke::ProcessesPage</name>
    <message>
        <source>Processes</source>
        <translation>Processi</translation>
    </message>
    <message>
        <source>Activity, scheduling and memory of every process.</source>
        <translation>Attività, scheduling e memoria di ogni processo.</translation>
    </message>
    <message>
        <source>PID</source>
        <translation>PID</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Nome</translation>
    </message>
    <message>
        <source>User</source>
        <translation>Utente</translation>
    </message>
    <message>
        <source>CPU %</source>
        <translation>CPU %</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>Memoria</translation>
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
        <translation>Stato</translation>
    </message>
    <message>
        <source>Policy</source>
        <translation>Policy</translation>
    </message>
    <message>
        <source>Priority</source>
        <translation>Priorità</translation>
    </message>
    <message>
        <source>Switches/s</source>
        <translation>Switch/s</translation>
    </message>
    <message>
        <source>Wait ms/s</source>
        <translation>Attesa ms/s</translation>
    </message>
    <message>
        <source>Command</source>
        <translation>Comando</translation>
    </message>
    <message>
        <source>Address</source>
        <translation>Indirizzo</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Dimensione</translation>
    </message>
    <message>
        <source>Shared clean</source>
        <translation>Condivisa pulita</translation>
    </message>
    <message>
        <source>Shared dirty</source>
        <translation>Condivisa sporca</translation>
    </message>
    <message>
        <source>Private clean</source>
        <translation>Privata pulita</translation>
    </message>
    <message>
        <source>Private dirty</source>
        <translation>Privata sporca</translation>
    </message>
    <message>
        <source>Anonymous</source>
        <translation>Anonima</translation>
    </message>
    <message>
        <source>Huge pages</source>
        <translation>Huge page</translation>
    </message>
    <message>
        <source>Locked</source>
        <translation>Bloccata</translation>
    </message>
    <message>
        <source>Rights</source>
        <translation>Permessi</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>Tipo</translation>
    </message>
    <message>
        <source>Mapping</source>
        <translation>Mappatura</translation>
    </message>
    <message>
        <source>Voluntary switches</source>
        <translation>Switch volontari</translation>
    </message>
    <message>
        <source>Forced switches</source>
        <translation>Switch forzati</translation>
    </message>
    <message>
        <source>Allowed CPUs</source>
        <translation>CPU consentite</translation>
    </message>
    <message>
        <source>Kernel threads</source>
        <translation>Thread del kernel</translation>
    </message>
    <message>
        <source>Read as administrator</source>
        <translation>Leggi come amministratore</translation>
    </message>
    <message>
        <source>Scheduling…</source>
        <translation>Scheduling…</translation>
    </message>
    <message>
        <source>Memory summary</source>
        <translation>Riepilogo memoria</translation>
    </message>
    <message>
        <source>Memory areas</source>
        <translation>Aree di memoria</translation>
    </message>
    <message>
        <source>Scheduling</source>
        <translation>Scheduling</translation>
    </message>
    <message>
        <source>The MMU walks one table for each level, then adds the offset. Select a memory area, or type an address.</source>
        <translation>La MMU percorre una tabella per ogni livello, poi aggiunge l&apos;offset. Seleziona un&apos;area di memoria o digita un indirizzo.</translation>
    </message>
    <message>
        <source>Virtual address</source>
        <translation>Indirizzo virtuale</translation>
    </message>
    <message>
        <source>Address translation</source>
        <translation>Traduzione degli indirizzi</translation>
    </message>
    <message>
        <source>Nice value</source>
        <translation>Valore nice</translation>
    </message>
    <message>
        <source>From -20, the most favorable, to 19.</source>
        <translation>Da -20, il più favorevole, a 19.</translation>
    </message>
    <message>
        <source>Real-time priority</source>
        <translation>Priorità real-time</translation>
    </message>
    <message>
        <source>none</source>
        <translation>nessuna</translation>
    </message>
    <message>
        <source>Last CPU</source>
        <translation>Ultima CPU</translation>
    </message>
    <message>
        <source>The process waited for something.</source>
        <translation>Il processo ha atteso qualcosa.</translation>
    </message>
    <message>
        <source>The scheduler took the processor away.</source>
        <translation>Lo scheduler ha tolto il processore.</translation>
    </message>
    <message>
        <source>Total time spent waiting</source>
        <translation>Tempo totale di attesa</translation>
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
        <translation>Un thread del kernel non ha memoria propria.</translation>
    </message>
    <message>
        <source>VSS: virtual size</source>
        <translation>VSS: dimensione virtuale</translation>
    </message>
    <message>
        <source>Reserved addresses. Most of them may have no memory.</source>
        <translation>Indirizzi riservati. La maggior parte può non avere memoria.</translation>
    </message>
    <message>
        <source>RSS: resident size</source>
        <translation>RSS: dimensione residente</translation>
    </message>
    <message>
        <source>Physical memory, with the shared pages counted in full.</source>
        <translation>Memoria fisica, con le pagine condivise contate per intero.</translation>
    </message>
    <message>
        <source>PSS: proportional size</source>
        <translation>PSS: dimensione proporzionale</translation>
    </message>
    <message>
        <source>Shared pages are divided by the number of processes. The sum over the processes is the real use.</source>
        <translation>Le pagine condivise sono divise per il numero di processi. La somma sui processi è l&apos;uso reale.</translation>
    </message>
    <message>
        <source>USS: unique size</source>
        <translation>USS: dimensione unica</translation>
    </message>
    <message>
        <source>Memory that would be freed if the process ended.</source>
        <translation>Memoria che verrebbe liberata se il processo terminasse.</translation>
    </message>
    <message>
        <source>Shared clean / dirty</source>
        <translation>Condivisa pulita / sporca</translation>
    </message>
    <message>
        <source>Private clean / dirty</source>
        <translation>Privata pulita / sporca</translation>
    </message>
    <message>
        <source>Not backed by a file.</source>
        <translation>Senza file di supporto.</translation>
    </message>
    <message>
        <source>mlock(2): never sent to the swap.</source>
        <translation>mlock(2): mai inviata allo swap.</translation>
    </message>
    <message>
        <source>Peak resident size</source>
        <translation>Picco della dimensione residente</translation>
    </message>
    <message>
        <source>Heap and data</source>
        <translation>Heap e dati</translation>
    </message>
    <message>
        <source>Stack</source>
        <translation>Stack</translation>
    </message>
    <message>
        <source>Program code</source>
        <translation>Codice del programma</translation>
    </message>
    <message>
        <source>Libraries</source>
        <translation>Librerie</translation>
    </message>
    <message>
        <source>Page tables</source>
        <translation>Tabelle delle pagine</translation>
    </message>
    <message>
        <source>Memory used by the MMU for this process.</source>
        <translation>Memoria usata dalla MMU per questo processo.</translation>
    </message>
    <message>
        <source>entry %1 (bits %2 to %3)</source>
        <translation>voce %1 (bit da %2 a %3)</translation>
    </message>
    <message>
        <source>Offset in the page</source>
        <translation>Offset nella pagina</translation>
    </message>
    <message>
        <source>State of the page</source>
        <translation>Stato della pagina</translation>
    </message>
    <message>
        <source>in memory</source>
        <translation>in memoria</translation>
    </message>
    <message>
        <source>in the swap</source>
        <translation>nello swap</translation>
    </message>
    <message>
        <source>not allocated</source>
        <translation>non allocata</translation>
    </message>
    <message>
        <source>Physical frame</source>
        <translation>Frame fisico</translation>
    </message>
    <message>
        <source>hidden without administrator rights</source>
        <translation>nascosto senza diritti di amministratore</translation>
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
        <translation>Run queue, policy e interrupt, con consigli e confronti per scegliere la configurazione migliore.</translation>
    </message>
    <message>
        <source>State</source>
        <translation>Stato</translation>
    </message>
    <message>
        <source>Advice</source>
        <translation>Consiglio</translation>
    </message>
    <message>
        <source>Compare process schedulers</source>
        <translation>Confronta gli scheduler dei processi</translation>
    </message>
    <message>
        <source>Compare I/O schedulers</source>
        <translation>Confronta gli scheduler I/O</translation>
    </message>
    <message>
        <source>Tasks</source>
        <translation>Task</translation>
    </message>
    <message>
        <source>Configuration</source>
        <translation>Configurazione</translation>
    </message>
    <message>
        <source>Change the parameters</source>
        <translation>Modifica i parametri</translation>
    </message>
    <message>
        <source>Busy</source>
        <translation>Occupato</translation>
    </message>
    <message>
        <source>Wait ms/s</source>
        <translation>Attesa ms/s</translation>
    </message>
    <message>
        <source>Slices/s</source>
        <translation>Slice/s</translation>
    </message>
    <message>
        <source>Mean slice</source>
        <translation>Slice medio</translation>
    </message>
    <message>
        <source>Interrupt</source>
        <translation>Interrupt</translation>
    </message>
    <message>
        <source>Total</source>
        <translation>Totale</translation>
    </message>
    <message>
        <source>Main CPU</source>
        <translation>CPU principale</translation>
    </message>
    <message>
        <source>Description</source>
        <translation>Descrizione</translation>
    </message>
    <message>
        <source>Choose the use of the computer, and the program that must be fast: a game, an audio engine or a control loop.</source>
        <translation>Scegli l&apos;uso del computer e il programma che deve essere veloce: un gioco, un motore audio o un ciclo di controllo.</translation>
    </message>
    <message>
        <source>Program</source>
        <translation>Programma</translation>
    </message>
    <message>
        <source>Correct…</source>
        <translation>Correggi…</translation>
    </message>
    <message>
        <source>Importance</source>
        <translation>Importanza</translation>
    </message>
    <message>
        <source>Measured</source>
        <translation>Misurato</translation>
    </message>
    <message>
        <source>Tries each I/O scheduler of the disk with direct reads and writes on a temporary file of 256 MiB, then restores the present one.</source>
        <translation>Prova ogni scheduler I/O del disco con letture e scritture dirette su un file temporaneo di 256 MiB, poi ripristina quello attuale.</translation>
    </message>
    <message>
        <source>Loads every processor, and measures how late a task wakes up with each policy, preemption model, time slice and governor. The present settings are restored after each trial.</source>
        <translation>Carica tutti i processori e misura con quanto ritardo si risveglia un task con ogni policy, modello di preemption, time slice e governor. Le impostazioni attuali vengono ripristinate dopo ogni prova.</translation>
    </message>
    <message>
        <source>Directory on the disk to test</source>
        <translation>Directory sul disco da testare</translation>
    </message>
    <message>
        <source>Compare</source>
        <translation>Confronta</translation>
    </message>
    <message>
        <source>Score</source>
        <translation>Punteggio</translation>
    </message>
    <message>
        <source>Remark</source>
        <translation>Nota</translation>
    </message>
    <message>
        <source>Use the best one…</source>
        <translation>Usa il migliore…</translation>
    </message>
    <message>
        <source>not available</source>
        <translation>non disponibile</translation>
    </message>
    <message>
        <source>Real-time bandwidth</source>
        <translation>Banda real-time</translation>
    </message>
    <message>
        <source>unlimited</source>
        <translation>illimitata</translation>
    </message>
    <message>
        <source>Time that the real-time tasks can use in each period.</source>
        <translation>Tempo che i task real-time possono usare in ogni periodo.</translation>
    </message>
    <message>
        <source>Round-robin slice</source>
        <translation>Slice round-robin</translation>
    </message>
    <message>
        <source>Automatic groups</source>
        <translation>Gruppi automatici</translation>
    </message>
    <message>
        <source>NUMA balancing</source>
        <translation>Bilanciamento NUMA</translation>
    </message>
    <message>
        <source>Scheduler statistics</source>
        <translation>Statistiche dello scheduler</translation>
    </message>
    <message>
        <source>eBPF scheduler (sched_ext)</source>
        <translation>Scheduler eBPF (sched_ext)</translation>
    </message>
    <message>
        <source>supported, not used</source>
        <translation>supportato, non usato</translation>
    </message>
    <message>
        <source>not supported by this kernel</source>
        <translation>non supportato da questo kernel</translation>
    </message>
    <message>
        <source>Isolated CPUs</source>
        <translation>CPU isolate</translation>
    </message>
    <message>
        <source>none</source>
        <translation>nessuna</translation>
    </message>
    <message>
        <source>Performance / efficient cores</source>
        <translation>Performance / efficiency core</translation>
    </message>
    <message>
        <source>Context switches</source>
        <translation>Context switch</translation>
    </message>
    <message>
        <source>Since the boot</source>
        <translation>Dall&apos;avvio</translation>
    </message>
    <message>
        <source>Processes and threads</source>
        <translation>Processi e thread</translation>
    </message>
    <message>
        <source>%1 processes, %2 threads</source>
        <translation>%1 processi, %2 thread</translation>
    </message>
    <message>
        <source>Kernel threads</source>
        <translation>Thread del kernel</translation>
    </message>
    <message>
        <source>Running / waiting for a disk</source>
        <translation>In esecuzione / in attesa del disco</translation>
    </message>
    <message>
        <source>Zombies</source>
        <translation>Zombie</translation>
    </message>
    <message>
        <source>Ended, but not yet acknowledged by their parent.</source>
        <translation>Terminati, ma non ancora raccolti dal processo padre.</translation>
    </message>
    <message>
        <source>New processes</source>
        <translation>Nuovi processi</translation>
    </message>
    <message>
        <source>Policies</source>
        <translation>Policy</translation>
    </message>
    <message>
        <source>No program in particular</source>
        <translation>Nessun programma in particolare</translation>
    </message>
    <message>
        <source>No problem was found for this use.</source>
        <translation>Nessun problema rilevato per questo uso.</translation>
    </message>
    <message>
        <source>This directory is not on a physical disk of this computer.</source>
        <translation>Questa directory non si trova su un disco fisico di questo computer.</translation>
    </message>
    <message>
        <source>Measurement in progress…</source>
        <translation>Misurazione in corso…</translation>
    </message>
    <message>
        <source>current configuration</source>
        <translation>configurazione attuale</translation>
    </message>
</context>
<context>
    <name>lke::SecurityPage</name>
    <message>
        <source>Security</source>
        <translation>Sicurezza</translation>
    </message>
    <message>
        <source>Security modules in action, protections, and how the kernel was built and started.</source>
        <translation>Moduli di sicurezza in azione, protezioni e come il kernel è stato compilato e avviato.</translation>
    </message>
    <message>
        <source>Option</source>
        <translation>Opzione</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>Valore</translation>
    </message>
    <message>
        <source>Security modules</source>
        <translation>Moduli di sicurezza</translation>
    </message>
    <message>
        <source>Hardening</source>
        <translation>Hardening</translation>
    </message>
    <message>
        <source>Vulnerabilities of the processor</source>
        <translation>Vulnerabilità del processore</translation>
    </message>
    <message>
        <source>Protections</source>
        <translation>Protezioni</translation>
    </message>
    <message>
        <source>Kernel</source>
        <translation>Kernel</translation>
    </message>
    <message>
        <source>Kernel and command line</source>
        <translation>Kernel e riga di comando</translation>
    </message>
    <message>
        <source>Build options</source>
        <translation>Opzioni di compilazione</translation>
    </message>
    <message>
        <source>Active</source>
        <translation>Attivo</translation>
    </message>
    <message>
        <source>Not active</source>
        <translation>Non attivo</translation>
    </message>
    <message>
        <source>Release</source>
        <translation>Release</translation>
    </message>
    <message>
        <source>Distribution</source>
        <translation>Distribuzione</translation>
    </message>
    <message>
        <source>Preemption</source>
        <translation>Preemption</translation>
    </message>
    <message>
        <source>Version</source>
        <translation>Versione</translation>
    </message>
    <message>
        <source>Taint</source>
        <translation>Taint</translation>
    </message>
    <message>
        <source>none</source>
        <translation>nessuna</translation>
    </message>
    <message>
        <source>The kernel developers do not accept the bug reports of a tainted kernel.</source>
        <translation>Gli sviluppatori del kernel non accettano le segnalazioni di bug di un kernel tainted.</translation>
    </message>
</context>
<context>
    <name>lke::SettingsPage</name>
    <message>
        <source>Settings</source>
        <translation>Impostazioni</translation>
    </message>
    <message>
        <source>Preferences of this program. The settings of the kernel are in the Tuning page.</source>
        <translation>Preferenze di questo programma. Le impostazioni del kernel sono nella pagina Tuning.</translation>
    </message>
    <message>
        <source>Preferences</source>
        <translation>Preferenze</translation>
    </message>
    <message>
        <source>As the desktop</source>
        <translation>Come il desktop</translation>
    </message>
    <message>
        <source>Light</source>
        <translation>Chiaro</translation>
    </message>
    <message>
        <source>Dark</source>
        <translation>Scuro</translation>
    </message>
    <message>
        <source>%1 s</source>
        <translation>%1 s</translation>
    </message>
    <message>
        <source>Language</source>
        <translation>Lingua</translation>
    </message>
    <message>
        <source>Appearance</source>
        <translation>Aspetto</translation>
    </message>
    <message>
        <source>Sampling</source>
        <translation>Campionamento</translation>
    </message>
    <message>
        <source>A short interval gives precise curves, and uses a little more processor time.</source>
        <translation>Un intervallo breve dà curve precise e usa un po&apos; più di tempo di processore.</translation>
    </message>
    <message>
        <source>Observes, analyzes and tunes the Linux kernel. MIT license.</source>
        <translation>Osserva, analizza e ottimizza il kernel Linux. Licenza MIT.</translation>
    </message>
    <message>
        <source>The interface runs without privileges. A separate helper, started on demand, asks for a password to change a setting. Nothing is sent over the network.</source>
        <translation>L&apos;interfaccia gira senza privilegi. Un helper separato, avviato su richiesta, chiede una password per modificare un&apos;impostazione. Nulla viene inviato in rete.</translation>
    </message>
</context>
<context>
    <name>lke::Table</name>
    <message>
        <source>Search</source>
        <translation>Cerca</translation>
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
        <translation>Programmi eBPF in esecuzione nel kernel e function tracer. L&apos;amministratore deve autorizzare l&apos;accesso.</translation>
    </message>
    <message>
        <source>List the programs</source>
        <translation>Elenca i programmi</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Nome</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>Tipo</translation>
    </message>
    <message>
        <source>Attached to</source>
        <translation>Agganciato a</translation>
    </message>
    <message>
        <source>Runs</source>
        <translation>Esecuzioni</translation>
    </message>
    <message>
        <source>Mean time</source>
        <translation>Tempo medio</translation>
    </message>
    <message>
        <source>Instructions</source>
        <translation>Istruzioni</translation>
    </message>
    <message>
        <source>Held by</source>
        <translation>Trattenuto da</translation>
    </message>
    <message>
        <source>What it can do</source>
        <translation>Cosa può fare</translation>
    </message>
    <message>
        <source>Key</source>
        <translation>Chiave</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>Valore</translation>
    </message>
    <message>
        <source>Entries</source>
        <translation>Voci</translation>
    </message>
    <message>
        <source>Maps: data shared with the programs</source>
        <translation>Mappe: dati condivisi con i programmi</translation>
    </message>
    <message>
        <source>The number of runs and the time need kernel.bpf_stats_enabled = 1.</source>
        <translation>Il numero di esecuzioni e il tempo richiedono kernel.bpf_stats_enabled = 1.</translation>
    </message>
    <message>
        <source>Read the state</source>
        <translation>Leggi lo stato</translation>
    </message>
    <message>
        <source>State</source>
        <translation>Stato</translation>
    </message>
    <message>
        <source>Record</source>
        <translation>Registra</translation>
    </message>
    <message>
        <source>Tracer</source>
        <translation>Tracer</translation>
    </message>
    <message>
        <source>Functions, for example: vfs_* schedule</source>
        <translation>Funzioni, per esempio: vfs_* schedule</translation>
    </message>
    <message>
        <source>Functions</source>
        <translation>Funzioni</translation>
    </message>
    <message>
        <source>Find an event</source>
        <translation>Trova un evento</translation>
    </message>
    <message>
        <source>Events</source>
        <translation>Eventi</translation>
    </message>
    <message>
        <source>Start</source>
        <translation>Avvia</translation>
    </message>
    <message>
        <source>Stop</source>
        <translation>Ferma</translation>
    </message>
    <message>
        <source>Reset everything</source>
        <translation>Azzera tutto</translation>
    </message>
    <message>
        <source>Also stops the traces started by other tools</source>
        <translation>Ferma anche le tracce avviate da altri strumenti</translation>
    </message>
    <message>
        <source>Trace</source>
        <translation>Traccia</translation>
    </message>
    <message>
        <source>Read the trace</source>
        <translation>Leggi la traccia</translation>
    </message>
    <message>
        <source>none</source>
        <translation>nessuna</translation>
    </message>
    <message>
        <source>Recording</source>
        <translation>Registrazione</translation>
    </message>
    <message>
        <source>yes</source>
        <translation>sì</translation>
    </message>
    <message>
        <source>no</source>
        <translation>no</translation>
    </message>
    <message>
        <source>Clock</source>
        <translation>Clock</translation>
    </message>
    <message>
        <source>Buffer of each CPU</source>
        <translation>Buffer di ogni CPU</translation>
    </message>
    <message>
        <source>Active events</source>
        <translation>Eventi attivi</translation>
    </message>
    <message>
        <source>Function filter</source>
        <translation>Filtro funzioni</translation>
    </message>
    <message>
        <source>Dynamic probes</source>
        <translation>Sonde dinamiche</translation>
    </message>
    <message>
        <source>kprobe and uprobe points.</source>
        <translation>Punti kprobe e uprobe.</translation>
    </message>
    <message>
        <source>Instances</source>
        <translation>Istanze</translation>
    </message>
    <message>
        <source>Separate buffers created by other tools.</source>
        <translation>Buffer separati creati da altri strumenti.</translation>
    </message>
    <message>
        <source>Traced functions</source>
        <translation>Funzioni tracciate</translation>
    </message>
    <message>
        <source>Functions of the kernel that call ftrace, live patching or eBPF now.</source>
        <translation>Funzioni del kernel che ora chiamano ftrace, live patching o eBPF.</translation>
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
        <translation>Modifica il comportamento del kernel. Ogni modifica è controllata, registrata e reversibile.</translation>
    </message>
    <message>
        <source>Parameters</source>
        <translation>Parametri</translation>
    </message>
    <message>
        <source>Profiles</source>
        <translation>Profili</translation>
    </message>
    <message>
        <source>History</source>
        <translation>Cronologia</translation>
    </message>
    <message>
        <source>Parameter</source>
        <translation>Parametro</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>Valore</translation>
    </message>
    <message>
        <source>Default</source>
        <translation>Predefinito</translation>
    </message>
    <message>
        <source>Group</source>
        <translation>Gruppo</translation>
    </message>
    <message>
        <source>Summary</source>
        <translation>Riepilogo</translation>
    </message>
    <message>
        <source>New value</source>
        <translation>Nuovo valore</translation>
    </message>
    <message>
        <source>Add to the changes</source>
        <translation>Aggiungi alle modifiche</translation>
    </message>
    <message>
        <source>Setting</source>
        <translation>Impostazione</translation>
    </message>
    <message>
        <source>Current</source>
        <translation>Attuale</translation>
    </message>
    <message>
        <source>New</source>
        <translation>Nuovo</translation>
    </message>
    <message>
        <source>Apply…</source>
        <translation>Applica…</translation>
    </message>
    <message>
        <source>Remove</source>
        <translation>Rimuovi</translation>
    </message>
    <message>
        <source>Changes to apply</source>
        <translation>Modifiche da applicare</translation>
    </message>
    <message>
        <source>A profile is a starting point for one use. Only the values that differ from the present ones are listed.</source>
        <translation>Un profilo è un punto di partenza per un uso. Sono elencati solo i valori diversi da quelli attuali.</translation>
    </message>
    <message>
        <source>Profile</source>
        <translation>Profilo</translation>
    </message>
    <message>
        <source>Proposed</source>
        <translation>Proposto</translation>
    </message>
    <message>
        <source>Reason</source>
        <translation>Motivo</translation>
    </message>
    <message>
        <source>The profile was added to the changes. Nothing is applied yet.</source>
        <translation>Il profilo è stato aggiunto alle modifiche. Nulla è ancora applicato.</translation>
    </message>
    <message>
        <source>Date</source>
        <translation>Data</translation>
    </message>
    <message>
        <source>State</source>
        <translation>Stato</translation>
    </message>
    <message>
        <source>Changes</source>
        <translation>Modifiche</translation>
    </message>
    <message>
        <source>Undo this change</source>
        <translation>Annulla questa modifica</translation>
    </message>
    <message>
        <source>(administrator)</source>
        <translation>(amministratore)</translation>
    </message>
    <message>
        <source>Disk</source>
        <translation>Disco</translation>
    </message>
    <message>
        <source>Interrupt</source>
        <translation>Interrupt</translation>
    </message>
    <message>
        <source>Processor</source>
        <translation>Processore</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>Memoria</translation>
    </message>
    <message>
        <source>Current value</source>
        <translation>Valore attuale</translation>
    </message>
    <message>
        <source>Usual default</source>
        <translation>Predefinito abituale</translation>
    </message>
    <message>
        <source>Range</source>
        <translation>Intervallo</translation>
    </message>
    <message>
        <source>Risk</source>
        <translation>Rischio</translation>
    </message>
    <message>
        <source>High</source>
        <translation>Alto</translation>
    </message>
    <message>
        <source>Medium</source>
        <translation>Medio</translation>
    </message>
    <message>
        <source>Low</source>
        <translation>Basso</translation>
    </message>
    <message>
        <source>Attention</source>
        <translation>Attenzione</translation>
    </message>
    <message>
        <source>Cannot be undone before a reboot</source>
        <translation>Non annullabile prima di un riavvio</translation>
    </message>
    <message>
        <source>disabled</source>
        <translation>disattivato</translation>
    </message>
    <message>
        <source>enabled</source>
        <translation>attivato</translation>
    </message>
    <message>
        <source>Protected</source>
        <translation>Protetto</translation>
    </message>
    <message>
        <source>This program never changes this parameter</source>
        <translation>Questo programma non modifica mai questo parametro</translation>
    </message>
    <message>
        <source>undone</source>
        <translation>annullata</translation>
    </message>
    <message>
        <source>kept after a reboot</source>
        <translation>mantenuta dopo il riavvio</translation>
    </message>
    <message>
        <source>until the next reboot</source>
        <translation>fino al prossimo riavvio</translation>
    </message>
</context>
</TS>
