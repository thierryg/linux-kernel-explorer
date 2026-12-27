<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="nl_NL">
<context>
    <name>Core</name>
    <message>
        <source>The processors are saturated</source>
        <translation>De processors zijn verzadigd</translation>
    </message>
    <message>
        <source>%1 busy, tasks waited for a CPU %2 of the time, load average %3 for %4 CPUs</source>
        <translation>%1 bezet, taken wachtten %2 van de tijd op een CPU, gemiddelde belasting %3 voor %4 CPU&apos;s</translation>
    </message>
    <message>
        <source>More tasks are ready to run than there are processors. Find the largest consumers in Processes, lower their priority or limit them with a cgroup.</source>
        <translation>Er zijn meer uitvoerbare taken dan processors. Zoek de grootste verbruikers op in Processen, verlaag hun prioriteit of begrens ze met een cgroup.</translation>
    </message>
    <message>
        <source>One processor is saturated while the others are idle</source>
        <translation>Eén processor is verzadigd terwijl de andere niets doen</translation>
    </message>
    <message>
        <source>busiest CPU: %1, average: %2</source>
        <translation>drukste CPU: %1, gemiddeld: %2</translation>
    </message>
    <message>
        <source>A single thread limits the speed. More cores would not help: a higher frequency, a performance governor or a better parallel program would.</source>
        <translation>Eén thread begrenst de snelheid. Meer cores helpen niet: een hogere frequentie, een performance-governor of een beter parallel programma wel.</translation>
    </message>
    <message>
        <source>The hypervisor takes processor time from this machine</source>
        <translation>De hypervisor neemt processortijd van deze machine af</translation>
    </message>
    <message>
        <source>%1 stolen</source>
        <translation>%1 gestolen</translation>
    </message>
    <message>
        <source>The physical host is overloaded. Only its administrator can solve this.</source>
        <translation>De fysieke host is overbelast. Alleen de beheerder ervan kan dit oplossen.</translation>
    </message>
    <message>
        <source>The processor slows down because it is too hot</source>
        <translation>De processor vertraagt omdat hij te heet is</translation>
    </message>
    <message>
        <source>%1 throttling events in the window</source>
        <translation>%1 throttling-gebeurtenissen in het tijdvenster</translation>
    </message>
    <message>
        <source>Clean the fans, renew the thermal paste or lower the power limits. No software setting replaces a working cooling system.</source>
        <translation>Maak de ventilatoren schoon, vernieuw de koelpasta of verlaag de vermogenslimieten. Geen software-instelling vervangt een werkende koeling.</translation>
    </message>
    <message>
        <source>Interrupts saturate one processor</source>
        <translation>Interrupts verzadigen één processor</translation>
    </message>
    <message>
        <source>CPU %1 spends %2 of its time in interrupts</source>
        <translation>CPU %1 besteedt %2 van zijn tijd aan interrupts</translation>
    </message>
    <message>
        <source>Spread the interrupts with irqbalance, with their affinity, or with RPS for a network adapter that has a single queue.</source>
        <translation>Verdeel de interrupts met irqbalance, met hun affiniteit of met RPS bij een netwerkadapter met slechts één wachtrij.</translation>
    </message>
    <message>
        <source>The rate of context switches is very high</source>
        <translation>Het aantal contextwisselingen is zeer hoog</translation>
    </message>
    <message>
        <source>%1 per second and per CPU</source>
        <translation>%1 per seconde en per CPU</translation>
    </message>
    <message>
        <source>Threads wake each other up too often: lock contention, small messages or timers. Sort the processes by context switches to find them.</source>
        <translation>Threads wekken elkaar te vaak: lock contention, kleine berichten of timers. Sorteer de processen op contextwisselingen om ze te vinden.</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>Geheugen</translation>
    </message>
    <message>
        <source>The memory is nearly exhausted</source>
        <translation>Het geheugen is bijna uitgeput</translation>
    </message>
    <message>
        <source>%1 used, tasks waited for memory %2 of the time</source>
        <translation>%1 gebruikt, taken wachtten %2 van de tijd op geheugen</translation>
    </message>
    <message>
        <source>The kernel spends time to free memory. Close programs or add memory. Compare the PSS of the processes, not their RSS.</source>
        <translation>De kernel besteedt tijd aan het vrijmaken van geheugen. Sluit programma&apos;s of voeg geheugen toe. Vergelijk de PSS van de processen, niet hun RSS.</translation>
    </message>
    <message>
        <source>The system swaps continuously</source>
        <translation>Het systeem swapt voortdurend</translation>
    </message>
    <message>
        <source>%1/s read, %2/s written</source>
        <translation>%1/s gelezen, %2/s geschreven</translation>
    </message>
    <message>
        <source>The working set does not fit in memory. Swap in is the most harmful part, because a program waits for each page.</source>
        <translation>De working set past niet in het geheugen. Swap-in is het schadelijkst, omdat een programma op elke pagina wacht.</translation>
    </message>
    <message>
        <source>The kernel killed a process to recover memory</source>
        <translation>De kernel heeft een proces beëindigd om geheugen terug te winnen</translation>
    </message>
    <message>
        <source>%1 processes killed in the window</source>
        <translation>%1 processen beëindigd in het tijdvenster</translation>
    </message>
    <message>
        <source>Search is:oom in the kernel log to know which one, and which memory cgroup or zone was full.</source>
        <translation>Zoek in het kernellog op is:oom om te zien welk proces het was en welke geheugen-cgroup of zone vol was.</translation>
    </message>
    <message>
        <source>Programs wait for the defragmentation of the memory</source>
        <translation>Programma&apos;s wachten op de defragmentatie van het geheugen</translation>
    </message>
    <message>
        <source>%1 direct compactions per second</source>
        <translation>%1 directe compacties per seconde</translation>
    </message>
    <message>
        <source>Huge pages are requested, but the free memory is fragmented. Use the madvise mode of transparent huge pages, or reserve huge pages at boot.</source>
        <translation>Er worden huge pages gevraagd, maar het vrije geheugen is gefragmenteerd. Gebruik de modus madvise van transparent huge pages, of reserveer huge pages bij het opstarten.</translation>
    </message>
    <message>
        <source>Disk</source>
        <translation>Schijf</translation>
    </message>
    <message>
        <source>The disk %1 limits the system</source>
        <translation>De schijf %1 beperkt het systeem</translation>
    </message>
    <message>
        <source>%1 busy, %2 ms per request, %3 requests queued, tasks waited for I/O %4 of the time</source>
        <translation>%1 bezet, %2 ms per verzoek, %3 verzoeken in de wachtrij, taken wachtten %4 van de tijd op I/O</translation>
    </message>
    <message>
        <source>Reduce the simultaneous accesses, use an I/O scheduler such as bfq or mq-deadline for a slow disk, or write dirty pages earlier.</source>
        <translation>Beperk de gelijktijdige toegang, gebruik voor een trage schijf een I/O-scheduler zoals bfq of mq-deadline, of schrijf dirty pages eerder weg.</translation>
    </message>
    <message>
        <source>Network</source>
        <translation>Netwerk</translation>
    </message>
    <message>
        <source>The link %1 is saturated</source>
        <translation>De verbinding %1 is verzadigd</translation>
    </message>
    <message>
        <source>%1 of the capacity</source>
        <translation>%1 van de capaciteit</translation>
    </message>
    <message>
        <source>The link speed is the limit. The fq and bbr pair keeps the latency low while it is full.</source>
        <translation>De verbindingssnelheid is de grens. De combinatie van fq en bbr houdt de latentie laag terwijl de verbinding vol is.</translation>
    </message>
    <message>
        <source>Network packets are lost by this machine</source>
        <translation>Deze machine verliest netwerkpakketten</translation>
    </message>
    <message>
        <source>%1 dropped and %2 in error per second</source>
        <translation>%1 weggegooid en %2 met fouten per seconde</translation>
    </message>
    <message>
        <source>The processors do not empty the receive queues fast enough, or the cable is faulty. Raise the backlog and the budget, and spread the interrupts.</source>
        <translation>De processors legen de ontvangstwachtrijen niet snel genoeg, of de kabel is defect. Verhoog de backlog en het budget en verdeel de interrupts.</translation>
    </message>
    <message>
        <source>TCP sends many segments again</source>
        <translation>TCP verzendt veel segmenten opnieuw</translation>
    </message>
    <message>
        <source>%1 of the segments</source>
        <translation>%1 van de segmenten</translation>
    </message>
    <message>
        <source>The path is congested or loses packets. Check the Wi-Fi signal and the cable first.</source>
        <translation>Het pad is overbelast of verliest pakketten. Controleer eerst het wifisignaal en de kabel.</translation>
    </message>
    <message>
        <source>A server refuses connections because its queue is full</source>
        <translation>Een server weigert verbindingen omdat zijn wachtrij vol is</translation>
    </message>
    <message>
        <source>%1 connections per second</source>
        <translation>%1 verbindingen per seconde</translation>
    </message>
    <message>
        <source>The program accepts connections too slowly, or its queue is too short. Raise somaxconn and the backlog of the program.</source>
        <translation>Het programma accepteert verbindingen te traag, of zijn wachtrij is te kort. Verhoog somaxconn en de backlog van het programma.</translation>
    </message>
    <message>
        <source>The connection tracking table is nearly full</source>
        <translation>De connection-trackingtabel is bijna vol</translation>
    </message>
    <message>
        <source>New connections will be dropped. Raise the limit, or shorten the timeouts.</source>
        <translation>Nieuwe verbindingen worden geweigerd. Verhoog de limiet of verkort de time-outs.</translation>
    </message>
    <message>
        <source>Files</source>
        <translation>Bestanden</translation>
    </message>
    <message>
        <source>The limit of open files is nearly reached</source>
        <translation>De limiet van open bestanden is bijna bereikt</translation>
    </message>
    <message>
        <source>Programs will fail to open files. Look for a program that leaks descriptors before you raise the limit.</source>
        <translation>Programma&apos;s zullen geen bestanden meer kunnen openen. Zoek een programma dat descriptors lekt voordat u de limiet verhoogt.</translation>
    </message>
    <message>
        <source>The graphics processor is the limit</source>
        <translation>De grafische processor is de beperking</translation>
    </message>
    <message>
        <source>%1 busy</source>
        <translation>%1 bezet</translation>
    </message>
    <message>
        <source>This is the normal state of a game or of a computation. To raise the frame rate, lower the resolution or the quality.</source>
        <translation>Dit is de normale toestand bij een game of een berekening. Verlaag de resolutie of de kwaliteit voor een hogere framerate.</translation>
    </message>
    <message>
        <source>The memory of the graphics processor is full</source>
        <translation>Het geheugen van de grafische processor is vol</translation>
    </message>
    <message>
        <source>Data moves through PCI Express, which is much slower. Lower the texture quality or the size of the model.</source>
        <translation>Gegevens gaan via PCI Express, wat veel trager is. Verlaag de textuurkwaliteit of de grootte van het model.</translation>
    </message>
    <message>
        <source>%1, %2 running</source>
        <translation>%1, %2 actief</translation>
    </message>
    <message>
        <source>%1 throttling events</source>
        <translation>%1 throttling-gebeurtenissen</translation>
    </message>
    <message>
        <source>%1, swap %2/s</source>
        <translation>%1, swap %2/s</translation>
    </message>
    <message>
        <source>%1 OOM kills</source>
        <translation>%1 OOM-kills</translation>
    </message>
    <message>
        <source>Disk %1</source>
        <translation>Schijf %1</translation>
    </message>
    <message>
        <source>%1 queued, %2 ms</source>
        <translation>%1 in wachtrij, %2 ms</translation>
    </message>
    <message>
        <source>Network %1</source>
        <translation>Netwerk %1</translation>
    </message>
    <message>
        <source>%1 drops/s</source>
        <translation>%1 drops/s</translation>
    </message>
    <message>
        <source>%1 errors/s</source>
        <translation>%1 fouten/s</translation>
    </message>
    <message>
        <source>memory %1</source>
        <translation>geheugen %1</translation>
    </message>
    <message>
        <source>Nothing limits the machine</source>
        <translation>Niets beperkt de machine</translation>
    </message>
    <message>
        <source>Limited by the GPU</source>
        <translation>Beperkt door de GPU</translation>
    </message>
    <message>
        <source>Limited by one thread</source>
        <translation>Beperkt door één thread</translation>
    </message>
    <message>
        <source>Limited by the CPU</source>
        <translation>Beperkt door de CPU</translation>
    </message>
    <message>
        <source>Limited by the memory</source>
        <translation>Beperkt door het geheugen</translation>
    </message>
    <message>
        <source>Limited by the disk</source>
        <translation>Beperkt door de schijf</translation>
    </message>
    <message>
        <source>Limited by the temperature</source>
        <translation>Beperkt door de temperatuur</translation>
    </message>
    <message>
        <source>Frequency governor</source>
        <translation>Frequentiegovernor</translation>
    </message>
    <message>
        <source>The performance governor avoids the delay of the frequency changes. It uses more energy: apply it only while it is useful, as GameMode does.</source>
        <translation>De performance-governor vermijdt de vertraging van frequentiewisselingen. Hij verbruikt meer energie: pas hem alleen toe zolang dat nuttig is, zoals GameMode doet.</translation>
    </message>
    <message>
        <source>not managed by the kernel</source>
        <translation>niet beheerd door de kernel</translation>
    </message>
    <message>
        <source>not supported by this kernel</source>
        <translation>niet ondersteund door deze kernel</translation>
    </message>
    <message>
        <source>installed</source>
        <translation>geïnstalleerd</translation>
    </message>
    <message>
        <source>not installed</source>
        <translation>niet geïnstalleerd</translation>
    </message>
    <message>
        <source>PCI Express link of %1</source>
        <translation>PCI Express-link van %1</translation>
    </message>
    <message>
        <source>A card that uses fewer lanes than it supports is in the wrong slot, or badly inserted.</source>
        <translation>Een kaart die minder lanes gebruikt dan ze ondersteunt, zit in het verkeerde slot of is slecht geplaatst.</translation>
    </message>
    <message>
        <source>Clock source</source>
        <translation>Clocksource</translation>
    </message>
    <message>
        <source>The TSC is read in a few nanoseconds. hpet and acpi_pm need more than one microsecond, and slow down every program that measures time.</source>
        <translation>De TSC wordt in enkele nanoseconden gelezen. hpet en acpi_pm hebben meer dan een microseconde nodig en vertragen elk programma dat tijd meet.</translation>
    </message>
    <message>
        <source>Memory maps</source>
        <translation>Memory maps</translation>
    </message>
    <message>
        <source>Several Windows games crash under Proton with the old limit of 65530.</source>
        <translation>Verschillende Windows-games crashen onder Proton met de oude limiet van 65530.</translation>
    </message>
    <message>
        <source>Split lock penalty</source>
        <translation>Split-lockstraf</translation>
    </message>
    <message>
        <source>The penalty slows down games that lock two cache lines at once.</source>
        <translation>De straf vertraagt games die twee cachelines tegelijk vergrendelen.</translation>
    </message>
    <message>
        <source>Transparent huge pages</source>
        <translation>Transparent huge pages</translation>
    </message>
    <message>
        <source>The madvise mode lets each program choose, and avoids pauses.</source>
        <translation>In de modus madvise kiest elk programma zelf, en worden pauzes vermeden.</translation>
    </message>
    <message>
        <source>GameMode (Feral Interactive) applies the performance settings only while a game runs.</source>
        <translation>GameMode (Feral Interactive) past de prestatie-instellingen alleen toe terwijl een game draait.</translation>
    </message>
    <message>
        <source>MangoHud displays the frame times and what limits them inside the game.</source>
        <translation>MangoHud toont in de game de frametijden en wat ze beperkt.</translation>
    </message>
    <message>
        <source>Gamescope (Valve) isolates the game in its own compositor and scales the image.</source>
        <translation>Gamescope (Valve) isoleert de game in een eigen compositor en schaalt het beeld.</translation>
    </message>
    <message>
        <source>Preemptible kernel</source>
        <translation>Preemptible kernel</translation>
    </message>
    <message>
        <source>standard kernel</source>
        <translation>standaardkernel</translation>
    </message>
    <message>
        <source>PREEMPT_RT bounds the latency. A standard kernel only improves the average.</source>
        <translation>PREEMPT_RT begrenst de latentie. Een standaardkernel verbetert alleen het gemiddelde.</translation>
    </message>
    <message>
        <source>Isolated CPUs</source>
        <translation>Geïsoleerde CPU&apos;s</translation>
    </message>
    <message>
        <source>none</source>
        <translation>geen</translation>
    </message>
    <message>
        <source>Reserve CPUs with isolcpus, nohz_full and rcu_nocbs on the kernel command line.</source>
        <translation>Reserveer CPU&apos;s met isolcpus, nohz_full en rcu_nocbs op de kernelopdrachtregel.</translation>
    </message>
    <message>
        <source>Timer migration</source>
        <translation>Timermigratie</translation>
    </message>
    <message>
        <source>Timers stay on the CPU that armed them.</source>
        <translation>Timers blijven op de CPU die ze heeft gestart.</translation>
    </message>
    <message>
        <source>NUMA balancing</source>
        <translation>NUMA-balancing</translation>
    </message>
    <message>
        <source>The sampling page faults add latency.</source>
        <translation>De page faults voor de bemonstering voegen latentie toe.</translation>
    </message>
    <message>
        <source>Hard lockup detector</source>
        <translation>Hard-lockupdetector</translation>
    </message>
    <message>
        <source>It interrupts every CPU periodically.</source>
        <translation>Deze onderbreekt periodiek elke CPU.</translation>
    </message>
    <message>
        <source>Their background defragmentation causes unexpected page faults.</source>
        <translation>Hun defragmentatie op de achtergrond veroorzaakt onverwachte page faults.</translation>
    </message>
    <message>
        <source>Background compaction</source>
        <translation>Compactie op de achtergrond</translation>
    </message>
    <message>
        <source>It moves pages, and their next access causes a fault.</source>
        <translation>Deze verplaatst pagina&apos;s, en de volgende toegang daartoe veroorzaakt een fault.</translation>
    </message>
    <message>
        <source>Simultaneous multithreading</source>
        <translation>Simultaneous multithreading</translation>
    </message>
    <message>
        <source>active</source>
        <translation>actief</translation>
    </message>
    <message>
        <source>inactive</source>
        <translation>inactief</translation>
    </message>
    <message>
        <source>Two threads of one core disturb each other. Leave the sibling of a real-time CPU empty.</source>
        <translation>Twee threads van één core storen elkaar. Laat de sibling van een realtime-CPU leeg.</translation>
    </message>
    <message>
        <source>Deepest idle state</source>
        <translation>Diepste idle-toestand</translation>
    </message>
    <message>
        <source>exit latency %1 µs</source>
        <translation>exitlatentie %1 µs</translation>
    </message>
    <message>
        <source>Deep idle states wake up slowly. The application can hold /dev/cpu_dma_latency open to avoid them.</source>
        <translation>Diepe idle-toestanden ontwaken traag. De applicatie kan /dev/cpu_dma_latency open houden om ze te vermijden.</translation>
    </message>
    <message>
        <source>cyclictest (rt-tests) is the reference to measure the latency for hours under load.</source>
        <translation>cyclictest (rt-tests) is de referentie om de latentie urenlang onder belasting te meten.</translation>
    </message>
    <message>
        <source>rtla finds which kernel function caused a latency.</source>
        <translation>rtla vindt welke kernelfunctie een latentie heeft veroorzaakt.</translation>
    </message>
    <message>
        <source>Connection queue</source>
        <translation>Verbindingswachtrij</translation>
    </message>
    <message>
        <source>A short queue refuses connections during peaks.</source>
        <translation>Een korte wachtrij weigert verbindingen tijdens pieken.</translation>
    </message>
    <message>
        <source>Receive buffer</source>
        <translation>Ontvangstbuffer</translation>
    </message>
    <message>
        <source>Needed for one fast connection over a long distance.</source>
        <translation>Nodig voor één snelle verbinding over een grote afstand.</translation>
    </message>
    <message>
        <source>Send buffer</source>
        <translation>Verzendbuffer</translation>
    </message>
    <message>
        <source>Automatic groups</source>
        <translation>Automatische groepen</translation>
    </message>
    <message>
        <source>They are designed for desktops, and distort the priorities of services.</source>
        <translation>Ze zijn ontworpen voor desktops en verstoren de prioriteiten van services.</translation>
    </message>
    <message>
        <source>SYN flood protection</source>
        <translation>SYN-floodbeveiliging</translation>
    </message>
    <message>
        <source>Keeps a public server reachable during an attack.</source>
        <translation>Houdt een publieke server bereikbaar tijdens een aanval.</translation>
    </message>
    <message>
        <source>Pressure stall information</source>
        <translation>Pressure stall information</translation>
    </message>
    <message>
        <source>available</source>
        <translation>beschikbaar</translation>
    </message>
    <message>
        <source>missing</source>
        <translation>ontbreekt</translation>
    </message>
    <message>
        <source>Add psi=1 to the kernel command line to measure the saturation.</source>
        <translation>Voeg psi=1 toe aan de kernelopdrachtregel om de verzadiging te meten.</translation>
    </message>
    <message>
        <source>TuneD applies complete profiles, and changes them according to the load.</source>
        <translation>TuneD past volledige profielen toe en wisselt ze afhankelijk van de belasting.</translation>
    </message>
    <message>
        <source>irqbalance spreads the interrupts over the processors.</source>
        <translation>irqbalance verdeelt de interrupts over de processors.</translation>
    </message>
    <message>
        <source>Gaming</source>
        <translation>Gaming</translation>
    </message>
    <message>
        <source>Low latency</source>
        <translation>Lage latentie</translation>
    </message>
    <message>
        <source>Real time</source>
        <translation>Realtime</translation>
    </message>
    <message>
        <source>Server</source>
        <translation>Server</translation>
    </message>
    <message>
        <source>%1 uses the highest real-time priority</source>
        <translation>%1 gebruikt de hoogste realtimeprioriteit</translation>
    </message>
    <message>
        <source>The priority 99 belongs to the kernel threads that migrate tasks and detect lockups. An application should stay below.</source>
        <translation>Prioriteit 99 is voor de kernelthreads die taken migreren en lockups detecteren. Een applicatie hoort eronder te blijven.</translation>
    </message>
    <message>
        <source>The real-time task %1 waits for a processor</source>
        <translation>De realtimetaak %1 wacht op een processor</translation>
    </message>
    <message>
        <source>%1 ms of delay per second</source>
        <translation>%1 ms vertraging per seconde</translation>
    </message>
    <message>
        <source>A task of equal or higher priority occupies its processor. Raise its priority, or give it a processor of its own.</source>
        <translation>Een taak met gelijke of hogere prioriteit bezet zijn processor. Verhoog de prioriteit of geef de taak een eigen processor.</translation>
    </message>
    <message>
        <source>The real-time task %1 does not use the isolated processors</source>
        <translation>De realtimetaak %1 gebruikt de geïsoleerde processors niet</translation>
    </message>
    <message>
        <source>processors allowed: %1, isolated: %2</source>
        <translation>toegestane processors: %1, geïsoleerd: %2</translation>
    </message>
    <message>
        <source>The scheduler never moves a task to an isolated processor: the affinity must be set explicitly.</source>
        <translation>De scheduler verplaatst nooit een taak naar een geïsoleerde processor: de affiniteit moet expliciet worden ingesteld.</translation>
    </message>
    <message>
        <source>Several SCHED_FIFO tasks share the processor %1</source>
        <translation>Meerdere SCHED_FIFO-taken delen de processor %1</translation>
    </message>
    <message>
        <source>With SCHED_FIFO, a task keeps the processor until it sleeps. Separate them, or order their priorities by period (rate monotonic).</source>
        <translation>Met SCHED_FIFO houdt een taak de processor vast totdat ze slaapt. Scheid ze, of orden hun prioriteiten volgens de periode (rate monotonic).</translation>
    </message>
    <message>
        <source>No processor is reserved for the real-time tasks</source>
        <translation>Er is geen processor gereserveerd voor de realtimetaken</translation>
    </message>
    <message>
        <source>Any task or interrupt can delay a control loop. Reserve processors on the kernel command line, for example: isolcpus=managed_irq,domain,2-3 nohz_full=2-3 rcu_nocbs=2-3.</source>
        <translation>Elke taak of interrupt kan een regellus vertragen. Reserveer processors op de kernelopdrachtregel, bijvoorbeeld: isolcpus=managed_irq,domain,2-3 nohz_full=2-3 rcu_nocbs=2-3.</translation>
    </message>
    <message>
        <source>Interrupts reach the isolated processors</source>
        <translation>Interrupts bereiken de geïsoleerde processors</translation>
    </message>
    <message>
        <source>%1 interrupt lines</source>
        <translation>%1 interruptlijnen</translation>
    </message>
    <message>
        <source>Each interrupt delays the real-time task. Move them to the other processors. Interrupts managed by the driver, such as those of NVMe queues, refuse the change.</source>
        <translation>Elke interrupt vertraagt de realtimetaak. Verplaats ze naar de andere processors. Door het stuurprogramma beheerde interrupts, zoals die van NVMe-wachtrijen, weigeren de wijziging.</translation>
    </message>
    <message>
        <source>Ordinary tasks run on the isolated processors</source>
        <translation>Gewone taken draaien op de geïsoleerde processors</translation>
    </message>
    <message>
        <source>Their affinity contains an isolated processor. Restrict it to: %1.</source>
        <translation>Hun affiniteit bevat een geïsoleerde processor. Beperk deze tot: %1.</translation>
    </message>
    <message>
        <source>%1 waits for a processor</source>
        <translation>%1 wacht op een processor</translation>
    </message>
    <message>
        <source>The process is ready, but other tasks run instead: this is what causes irregular frame times and audio dropouts. A higher priority shortens the wait.</source>
        <translation>Het proces is uitvoerbaar, maar in plaats daarvan draaien andere taken: dit veroorzaakt onregelmatige frametijden en haperend geluid. Een hogere prioriteit verkort het wachten.</translation>
    </message>
    <message>
        <source>The thread %1 of %2 saturates a processor</source>
        <translation>De thread %1 van %2 verzadigt een processor</translation>
    </message>
    <message>
        <source>%1 of CPU %2</source>
        <translation>%1 van CPU %2</translation>
    </message>
    <message>
        <source>The speed depends on this thread only. Give it the fastest cores and the highest frequency. In a game, reduce the settings that load the CPU: view distance, simulation, number of characters.</source>
        <translation>De snelheid hangt alleen van deze thread af. Geef hem de snelste cores en de hoogste frequentie. Verlaag in een game de instellingen die de CPU belasten: zichtafstand, simulatie, aantal personages.</translation>
    </message>
    <message>
        <source>%1 runs partly on the efficient cores</source>
        <translation>%1 draait deels op de efficiënte cores</translation>
    </message>
    <message>
        <source>%1 busy threads</source>
        <translation>%1 actieve threads</translation>
    </message>
    <message>
        <source>This processor has two types of cores. Keeping a latency-sensitive process on the performance cores (%1) avoids slow frames.</source>
        <translation>Deze processor heeft twee soorten cores. Een latentiegevoelig proces op de prestatiecores (%1) houden voorkomt trage frames.</translation>
    </message>
    <message>
        <source>%1 is often interrupted by other tasks</source>
        <translation>%1 wordt vaak onderbroken door andere taken</translation>
    </message>
    <message>
        <source>%1 of its context switches are involuntary</source>
        <translation>%1 van zijn contextwisselingen is onvrijwillig</translation>
    </message>
    <message>
        <source>The process uses its whole time slice, or a task of higher priority takes its place. A longer slice (base_slice_ns) or SCHED_BATCH improves computations; a higher priority improves latency.</source>
        <translation>Het proces gebruikt zijn hele tijdslot, of een taak met hogere prioriteit neemt zijn plaats in. Een langer tijdslot (base_slice_ns) of SCHED_BATCH versnelt berekeningen; een hogere prioriteit verbetert de latentie.</translation>
    </message>
    <message>
        <source>Background tasks compete with the interactive ones</source>
        <translation>Achtergrondtaken concurreren met de interactieve taken</translation>
    </message>
    <message>
        <source>SCHED_BATCH and a nice value of 10 leave the processor to the interactive tasks, without stopping the others.</source>
        <translation>SCHED_BATCH en een nice-waarde van 10 laten de processor aan de interactieve taken, zonder de andere te stoppen.</translation>
    </message>
    <message>
        <source>The eBPF scheduler %1 is active</source>
        <translation>De eBPF-scheduler %1 is actief</translation>
    </message>
    <message>
        <source>It replaces the default policy for ordinary tasks. Real-time and deadline tasks keep their classes.</source>
        <translation>Hij vervangt het standaardbeleid voor gewone taken. Realtime- en deadlinetaken behouden hun klassen.</translation>
    </message>
    <message>
        <source>This kernel accepts an eBPF scheduler</source>
        <translation>Deze kernel accepteert een eBPF-scheduler</translation>
    </message>
    <message>
        <source>The scx project provides schedulers for this use: scx_lavd was designed for games, and scx_bpfland for interactive tasks under load. Compare them with the measurements of this program.</source>
        <translation>Het scx-project biedt schedulers voor dit gebruik: scx_lavd is ontworpen voor games en scx_bpfland voor interactieve taken onder belasting. Vergelijk ze met de metingen van dit programma.</translation>
    </message>
    <message>
        <source>The real-time bandwidth safeguard is disabled</source>
        <translation>De beveiliging van de realtimebandbreedte is uitgeschakeld</translation>
    </message>
    <message>
        <source>A real-time task that loops freezes its processor. This is acceptable only for a proven application on isolated processors.</source>
        <translation>Een realtimetaak in een eindeloze lus bevriest zijn processor. Dit is alleen aanvaardbaar voor een beproefde applicatie op geïsoleerde processors.</translation>
    </message>
    <message>
        <source>The frequency of the processors follows the load with a delay</source>
        <translation>De frequentie van de processors volgt de belasting met vertraging</translation>
    </message>
    <message>
        <source>Median latency</source>
        <translation>Mediane latentie</translation>
    </message>
    <message>
        <source>Latency (99 %)</source>
        <translation>Latentie (99 %)</translation>
    </message>
    <message>
        <source>Latency under load (99 %)</source>
        <translation>Latentie bij belasting (99 %)</translation>
    </message>
    <message>
        <source>Operations</source>
        <translation>Bewerkingen</translation>
    </message>
    <message>
        <source>Bandwidth</source>
        <translation>Bandbreedte</translation>
    </message>
    <message>
        <source>The original settings could not be restored after the trial %1. Undo the last change in the history.</source>
        <translation>De oorspronkelijke instellingen konden na de proef %1 niet worden hersteld. Maak de laatste wijziging in de geschiedenis ongedaan.</translation>
    </message>
    <message>
        <source>Nothing can be compared: only %1 configuration could be measured.</source>
        <translation>Er valt niets te vergelijken: slechts %1 configuratie kon worden gemeten.</translation>
    </message>
    <message>
        <source>Keep the current configuration: %1 has the best result.</source>
        <translation>Behoud de huidige configuratie: %1 heeft het beste resultaat.</translation>
    </message>
    <message>
        <source>%1 is %2 % better than the current configuration.</source>
        <translation>%1 is %2 % beter dan de huidige configuratie.</translation>
    </message>
    <message>
        <source>Keep the current configuration: the difference with %1 is within the noise.</source>
        <translation>Behoud de huidige configuratie: het verschil met %1 valt binnen de ruis.</translation>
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
        <translation>Tijdslot %1</translation>
    </message>
    <message>
        <source>The test needs 1 GiB of free space.</source>
        <translation>De test heeft 1 GiB vrije ruimte nodig.</translation>
    </message>
    <message>
        <source>Direct I/O is not possible in %1: %2</source>
        <translation>Direct I/O is niet mogelijk in %1: %2</translation>
    </message>
    <message>
        <source>The test file could not be written.</source>
        <translation>Het testbestand kon niet worden geschreven.</translation>
    </message>
    <message>
        <source>The measurement was interrupted.</source>
        <translation>De meting is onderbroken.</translation>
    </message>
    <message>
        <source>Real-time policies need a privilege. Run: sudo lke-cli bench-process</source>
        <translation>Realtimebeleid vereist een privilege. Voer uit: sudo lke-cli bench-process</translation>
    </message>
    <message>
        <source>Processor</source>
        <translation>Processor</translation>
    </message>
    <message>
        <source>Processes</source>
        <translation>Processen</translation>
    </message>
    <message>
        <source>Storage</source>
        <translation>Opslag</translation>
    </message>
    <message>
        <source>Limits</source>
        <translation>Limieten</translation>
    </message>
    <message>
        <source>Security</source>
        <translation>Beveiliging</translation>
    </message>
    <message>
        <source>The turbo frequencies are disabled</source>
        <translation>De turbofrequenties zijn uitgeschakeld</translation>
    </message>
    <message>
        <source>One busy thread can lose a third of its speed. The setting is useful only for constant timings or less heat.</source>
        <translation>Eén drukke thread kan een derde van zijn snelheid verliezen. De instelling is alleen nuttig voor constante timing of minder warmte.</translation>
    </message>
    <message>
        <source>NUMA balancing runs on a machine with one memory node</source>
        <translation>NUMA-balancing draait op een machine met één geheugennode</translation>
    </message>
    <message>
        <source>It causes page faults to find a better node, and there is none.</source>
        <translation>Het veroorzaakt page faults om een betere node te vinden, maar die is er niet.</translation>
    </message>
    <message>
        <source>Automatic task groups are disabled</source>
        <translation>Automatische taakgroepen zijn uitgeschakeld</translation>
    </message>
    <message>
        <source>With them, a build with many jobs in a terminal counts as one task against the game.</source>
        <translation>Hiermee telt een build met veel jobs in een terminal als één taak tegenover de game.</translation>
    </message>
    <message>
        <source>The settings do not suit a compressed swap</source>
        <translation>De instellingen passen niet bij een gecomprimeerde swap</translation>
    </message>
    <message>
        <source>Swapping to compressed memory is much faster than reading a file again, and reading several pages in advance has no benefit.</source>
        <translation>Swappen naar gecomprimeerd geheugen is veel sneller dan een bestand opnieuw lezen, en meerdere pagina&apos;s vooruit lezen levert niets op.</translation>
    </message>
    <message>
        <source>The system has no swap</source>
        <translation>Het systeem heeft geen swap</translation>
    </message>
    <message>
        <source>Without swap, unused anonymous pages stay in memory, and the system freezes for a longer time before the OOM killer acts.</source>
        <translation>Zonder swap blijven ongebruikte anonieme pagina&apos;s in het geheugen, en bevriest het systeem langer voordat de OOM-killer ingrijpt.</translation>
    </message>
    <message>
        <source>Install zram-generator or zram-tools, or create a swap file.</source>
        <translation>Installeer zram-generator of zram-tools, of maak een swapbestand.</translation>
    </message>
    <message>
        <source>Programs are read back from the swap</source>
        <translation>Programma&apos;s worden teruggelezen uit de swap</translation>
    </message>
    <message>
        <source>%1/s read from the swap, vm.swappiness = %2</source>
        <translation>%1/s gelezen uit de swap, vm.swappiness = %2</translation>
    </message>
    <message>
        <source>Each access to a swapped page stops the program during a disk read. A lower value frees the file cache first.</source>
        <translation>Elke toegang tot een uitgeswapte pagina stopt het programma tijdens een leesactie van de schijf. Een lagere waarde maakt eerst de bestandscache vrij.</translation>
    </message>
    <message>
        <source>Programs have to free memory themselves</source>
        <translation>Programma&apos;s moeten zelf geheugen vrijmaken</translation>
    </message>
    <message>
        <source>%1 direct reclaims per hour since the boot</source>
        <translation>%1 direct reclaims per uur sinds het opstarten</translation>
    </message>
    <message>
        <source>kswapd starts too late. A higher watermark starts it earlier, and keeps about 1 % of the memory free.</source>
        <translation>kswapd start te laat. Een hogere watermark laat hem eerder starten en houdt ongeveer 1 % van het geheugen vrij.</translation>
    </message>
    <message>
        <source>Up to %1 can wait to be written to the disk</source>
        <translation>Tot %1 kan wachten om naar de schijf te worden geschreven</translation>
    </message>
    <message>
        <source>When this amount is reached, every program that writes stops until the disk catches up. Smaller and more frequent writes avoid long pauses, and lose less data after a power failure.</source>
        <translation>Als deze hoeveelheid is bereikt, stopt elk schrijvend programma totdat de schijf is bijgebeend. Kleinere en frequentere schrijfacties voorkomen lange pauzes en verliezen minder gegevens na een stroomstoring.</translation>
    </message>
    <message>
        <source>Reserved huge pages are not used</source>
        <translation>Gereserveerde huge pages worden niet gebruikt</translation>
    </message>
    <message>
        <source>No other program can use this memory. Keep it if a database or a virtual machine will start later.</source>
        <translation>Geen ander programma kan dit geheugen gebruiken. Behoud het als later een database of virtuele machine wordt gestart.</translation>
    </message>
    <message>
        <source>The I/O scheduler of %1 can be improved</source>
        <translation>De I/O-scheduler van %1 kan worden verbeterd</translation>
    </message>
    <message>
        <source>%1 instead of %2</source>
        <translation>%1 in plaats van %2</translation>
    </message>
    <message>
        <source>An NVMe disk has its own parallel queues: sorting the requests only costs processor time.</source>
        <translation>Een NVMe-schijf heeft eigen parallelle wachtrijen: het sorteren van de verzoeken kost alleen processortijd.</translation>
    </message>
    <message>
        <source>This choice suits most disks of this type. Confirm it with the comparison of the I/O schedulers.</source>
        <translation>Deze keuze past bij de meeste schijven van dit type. Bevestig dit met de vergelijking van de I/O-schedulers.</translation>
    </message>
    <message>
        <source>The read-ahead of the hard disk %1 is short</source>
        <translation>De read-ahead van de harde schijf %1 is kort</translation>
    </message>
    <message>
        <source>A longer read-ahead reduces the head movements when large files are read.</source>
        <translation>Een langere read-ahead vermindert de kopbewegingen bij het lezen van grote bestanden.</translation>
    </message>
    <message>
        <source>Every read of a file in %1 causes a write</source>
        <translation>Elke keer dat een bestand in %1 wordt gelezen, wordt er geschreven</translation>
    </message>
    <message>
        <source>The access time is updated at each read.</source>
        <translation>De toegangstijd wordt bij elke leesactie bijgewerkt.</translation>
    </message>
    <message>
        <source>Add the option noatime to this file system in /etc/fstab.</source>
        <translation>Voeg de optie noatime toe aan dit bestandssysteem in /etc/fstab.</translation>
    </message>
    <message>
        <source>The TCP buffers are too small for this link</source>
        <translation>De TCP-buffers zijn te klein voor deze verbinding</translation>
    </message>
    <message>
        <source>%1 Mbit/s needs %2 for a peer at 100 ms</source>
        <translation>%1 Mbit/s heeft %2 nodig voor een peer op 100 ms</translation>
    </message>
    <message>
        <source>One connection cannot use the whole link over a long distance. The kernel only allocates what a connection needs.</source>
        <translation>Eén verbinding kan de hele lijn niet benutten over een grote afstand. De kernel wijst alleen toe wat een verbinding nodig heeft.</translation>
    </message>
    <message>
        <source>BBR can replace the congestion control</source>
        <translation>BBR kan de congestiecontrole vervangen</translation>
    </message>
    <message>
        <source>%1 of the segments are sent again</source>
        <translation>%1 van de segmenten wordt opnieuw verzonden</translation>
    </message>
    <message>
        <source>BBR measures the bandwidth instead of waiting for losses. It helps on long or lossy links, and takes more than its share from other algorithms.</source>
        <translation>BBR meet de bandbreedte in plaats van op verlies te wachten. Het helpt op lange verbindingen of verbindingen met verlies, en neemt meer dan zijn deel ten koste van andere algoritmen.</translation>
    </message>
    <message>
        <source>Load the module first: modprobe tcp_bbr, and add it to /etc/modules-load.d to keep it.</source>
        <translation>Laad eerst de module: modprobe tcp_bbr, en voeg deze toe aan /etc/modules-load.d om haar te behouden.</translation>
    </message>
    <message>
        <source>The kernel dropped received packets</source>
        <translation>De kernel heeft ontvangen pakketten weggegooid</translation>
    </message>
    <message>
        <source>%1 packets since the boot</source>
        <translation>%1 pakketten sinds het opstarten</translation>
    </message>
    <message>
        <source>The queue between the network card and the protocols was full.</source>
        <translation>De wachtrij tussen de netwerkkaart en de protocollen was vol.</translation>
    </message>
    <message>
        <source>The reception of packets runs out of time</source>
        <translation>De ontvangst van pakketten komt tijd tekort</translation>
    </message>
    <message>
        <source>%1 interruptions since the boot</source>
        <translation>%1 onderbrekingen sinds het opstarten</translation>
    </message>
    <message>
        <source>The softirq stopped while packets were still waiting. A larger budget increases the throughput and the latency of the other tasks.</source>
        <translation>De softirq stopte terwijl er nog pakketten wachtten. Een groter budget verhoogt de doorvoer en de latentie van de andere taken.</translation>
    </message>
    <message>
        <source>A server refused connections</source>
        <translation>Een server heeft verbindingen geweigerd</translation>
    </message>
    <message>
        <source>%1 since the boot</source>
        <translation>%1 sinds het opstarten</translation>
    </message>
    <message>
        <source>The queue of accepted connections was full. The program must also ask for a longer queue in listen(2), and restart.</source>
        <translation>De wachtrij van geaccepteerde verbindingen was vol. Het programma moet ook een langere wachtrij vragen in listen(2) en opnieuw starten.</translation>
    </message>
    <message>
        <source>The connection tracking table is almost full</source>
        <translation>De connection-trackingtabel is zo goed als vol</translation>
    </message>
    <message>
        <source>New connections are dropped when it is full. Each entry uses about 320 bytes.</source>
        <translation>Als ze vol is, worden nieuwe verbindingen geweigerd. Elk item gebruikt ongeveer 320 bytes.</translation>
    </message>
    <message>
        <source>The system is close to its limit of open files</source>
        <translation>Het systeem zit dicht bij zijn limiet van open bestanden</translation>
    </message>
    <message>
        <source>Every program fails to open files when the limit is reached.</source>
        <translation>Als de limiet is bereikt, kan geen enkel programma nog bestanden openen.</translation>
    </message>
    <message>
        <source>The system is close to its limit of tasks</source>
        <translation>Het systeem zit dicht bij zijn limiet van taken</translation>
    </message>
    <message>
        <source>No program can start when the limit is reached. Look for a program that creates threads without end.</source>
        <translation>Als de limiet is bereikt, kan geen enkel programma starten. Zoek een programma dat eindeloos threads aanmaakt.</translation>
    </message>
    <message>
        <source>Few files can be watched</source>
        <translation>Er kunnen maar weinig bestanden worden bewaakt</translation>
    </message>
    <message>
        <source>Development environments and synchronization tools stop detecting changes. An unused watch costs nothing.</source>
        <translation>Ontwikkelomgevingen en synchronisatietools merken wijzigingen niet meer op. Een ongebruikte watch kost niets.</translation>
    </message>
    <message>
        <source>The setting ends with the process. If it is a systemd service, keep it with: %1</source>
        <translation>De instelling vervalt met het proces. Als het een systemd-service is, behoudt u ze met: %1</translation>
    </message>
    <message>
        <source>Related parameters: %1</source>
        <translation>Verwante parameters: %1</translation>
    </message>
    <message>
        <source>The system bus is not available.</source>
        <translation>De systeembus is niet beschikbaar.</translation>
    </message>
    <message>
        <source>The privileged helper is not available. Install the program, or run it as root.</source>
        <translation>De geprivilegieerde helper is niet beschikbaar. Installeer het programma of voer het uit als root.</translation>
    </message>
    <message>
        <source>System</source>
        <translation>Systeem</translation>
    </message>
    <message>
        <source>Firmware</source>
        <translation>Firmware</translation>
    </message>
    <message>
        <source>Graphics</source>
        <translation>Grafisch</translation>
    </message>
    <message>
        <source>Display</source>
        <translation>Beeldscherm</translation>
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
        <translation>Invoer</translation>
    </message>
    <message>
        <source>Camera</source>
        <translation>Camera</translation>
    </message>
    <message>
        <source>Bridges and controllers</source>
        <translation>Bridges en controllers</translation>
    </message>
    <message>
        <source>Buses</source>
        <translation>Bussen</translation>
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
        <translation>Overige</translation>
    </message>
    <message>
        <source>Date</source>
        <translation>Datum</translation>
    </message>
    <message>
        <source>Motherboard %1 %2</source>
        <translation>Moederbord %1 %2</translation>
    </message>
    <message>
        <source>Version</source>
        <translation>Versie</translation>
    </message>
    <message>
        <source>Serial number</source>
        <translation>Serienummer</translation>
    </message>
    <message>
        <source>Socket %1</source>
        <translation>Socket %1</translation>
    </message>
    <message>
        <source>Model</source>
        <translation>Model</translation>
    </message>
    <message>
        <source>Maximum frequency</source>
        <translation>Maximale frequentie</translation>
    </message>
    <message>
        <source>Current frequency</source>
        <translation>Huidige frequentie</translation>
    </message>
    <message>
        <source>External clock</source>
        <translation>Externe klok</translation>
    </message>
    <message>
        <source>Memory array</source>
        <translation>Geheugenarray</translation>
    </message>
    <message>
        <source>Maximum capacity</source>
        <translation>Maximale capaciteit</translation>
    </message>
    <message>
        <source>Slots</source>
        <translation>Slots</translation>
    </message>
    <message>
        <source>yes</source>
        <translation>ja</translation>
    </message>
    <message>
        <source>no</source>
        <translation>nee</translation>
    </message>
    <message>
        <source>Empty slot %1</source>
        <translation>Leeg slot %1</translation>
    </message>
    <message>
        <source>Manufacturer</source>
        <translation>Fabrikant</translation>
    </message>
    <message>
        <source>Part number</source>
        <translation>Onderdeelnummer</translation>
    </message>
    <message>
        <source>Form factor</source>
        <translation>Vormfactor</translation>
    </message>
    <message>
        <source>Maximum speed</source>
        <translation>Maximale snelheid</translation>
    </message>
    <message>
        <source>Configured speed</source>
        <translation>Ingestelde snelheid</translation>
    </message>
    <message>
        <source>Voltage</source>
        <translation>Spanning</translation>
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
        <translation>Slot %1</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>Type</translation>
    </message>
    <message>
        <source>State</source>
        <translation>Toestand</translation>
    </message>
    <message>
        <source>in use</source>
        <translation>in gebruik</translation>
    </message>
    <message>
        <source>Architecture</source>
        <translation>Architectuur</translation>
    </message>
    <message>
        <source>Chassis</source>
        <translation>Behuizing</translation>
    </message>
    <message>
        <source>Family</source>
        <translation>Familie</translation>
    </message>
    <message>
        <source>Reference</source>
        <translation>Referentie</translation>
    </message>
    <message>
        <source>Motherboard</source>
        <translation>Moederbord</translation>
    </message>
    <message>
        <source>Release</source>
        <translation>Release</translation>
    </message>
    <message>
        <source>Controller firmware</source>
        <translation>Controllerfirmware</translation>
    </message>
    <message>
        <source>Boot mode</source>
        <translation>Opstartmodus</translation>
    </message>
    <message>
        <source>ACPI tables</source>
        <translation>ACPI-tabellen</translation>
    </message>
    <message>
        <source>Vendor</source>
        <translation>Leverancier</translation>
    </message>
    <message>
        <source>Family, model, stepping</source>
        <translation>Familie, model, stepping</translation>
    </message>
    <message>
        <source>Microcode</source>
        <translation>Microcode</translation>
    </message>
    <message>
        <source>Address sizes</source>
        <translation>Adresgroottes</translation>
    </message>
    <message>
        <source>Notable features</source>
        <translation>Opvallende kenmerken</translation>
    </message>
    <message>
        <source>Hardware bugs</source>
        <translation>Hardwarebugs</translation>
    </message>
    <message>
        <source>All flags</source>
        <translation>Alle flags</translation>
    </message>
    <message>
        <source>Cores, threads</source>
        <translation>Cores, threads</translation>
    </message>
    <message>
        <source>%1 cores, %2 threads (%3)</source>
        <translation>%1 cores, %2 threads (%3)</translation>
    </message>
    <message>
        <source>Performance cores</source>
        <translation>Prestatiecores</translation>
    </message>
    <message>
        <source>Efficient cores</source>
        <translation>Efficiënte cores</translation>
    </message>
    <message>
        <source>Processors</source>
        <translation>Processors</translation>
    </message>
    <message>
        <source>Cache L%1 %2, %3</source>
        <translation>Cache L%1 %2, %3</translation>
    </message>
    <message>
        <source>Associativity</source>
        <translation>Associativiteit</translation>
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
        <translation>NUMA-node %1</translation>
    </message>
    <message>
        <source>Capacity</source>
        <translation>Capaciteit</translation>
    </message>
    <message>
        <source>Distances</source>
        <translation>Afstanden</translation>
    </message>
    <message>
        <source>Memory controller %1</source>
        <translation>Geheugencontroller %1</translation>
    </message>
    <message>
        <source>Corrected errors</source>
        <translation>Gecorrigeerde fouten</translation>
    </message>
    <message>
        <source>Uncorrected errors</source>
        <translation>Niet-gecorrigeerde fouten</translation>
    </message>
    <message>
        <source>Class</source>
        <translation>Klasse</translation>
    </message>
    <message>
        <source>Identifier</source>
        <translation>Identificatie</translation>
    </message>
    <message>
        <source>Subsystem</source>
        <translation>Subsysteem</translation>
    </message>
    <message>
        <source>PCI Express link</source>
        <translation>PCI Express-link</translation>
    </message>
    <message>
        <source>%1 x%2 (maximum: %3 x%4)</source>
        <translation>%1 x%2 (maximum: %3 x%4)</translation>
    </message>
    <message>
        <source>%1 vectors</source>
        <translation>%1 vectoren</translation>
    </message>
    <message>
        <source>IOMMU group</source>
        <translation>IOMMU-groep</translation>
    </message>
    <message>
        <source>NUMA node</source>
        <translation>NUMA-node</translation>
    </message>
    <message>
        <source>Power state</source>
        <translation>Energietoestand</translation>
    </message>
    <message>
        <source>Memory regions</source>
        <translation>Geheugengebieden</translation>
    </message>
    <message>
        <source>Corrected PCIe errors</source>
        <translation>Gecorrigeerde PCIe-fouten</translation>
    </message>
    <message>
        <source>Declared name</source>
        <translation>Opgegeven naam</translation>
    </message>
    <message>
        <source>USB version</source>
        <translation>USB-versie</translation>
    </message>
    <message>
        <source>Speed</source>
        <translation>Snelheid</translation>
    </message>
    <message>
        <source>Maximum power</source>
        <translation>Maximaal vermogen</translation>
    </message>
    <message>
        <source>Power management</source>
        <translation>Energiebeheer</translation>
    </message>
    <message>
        <source>Interface %1</source>
        <translation>Interface %1</translation>
    </message>
    <message>
        <source>class %1, driver %2</source>
        <translation>klasse %1, stuurprogramma %2</translation>
    </message>
    <message>
        <source>Technology</source>
        <translation>Technologie</translation>
    </message>
    <message>
        <source>rotating disk</source>
        <translation>draaiende schijf</translation>
    </message>
    <message>
        <source>solid state</source>
        <translation>solid state</translation>
    </message>
    <message>
        <source>Removable</source>
        <translation>Verwijderbaar</translation>
    </message>
    <message>
        <source>Sectors</source>
        <translation>Sectoren</translation>
    </message>
    <message>
        <source>%1 B logical, %2 B physical</source>
        <translation>%1 B logisch, %2 B fysiek</translation>
    </message>
    <message>
        <source>I/O scheduler</source>
        <translation>I/O-scheduler</translation>
    </message>
    <message>
        <source>Hardware queues</source>
        <translation>Hardwarewachtrijen</translation>
    </message>
    <message>
        <source>Queue depth</source>
        <translation>Wachtrijdiepte</translation>
    </message>
    <message>
        <source>Write cache</source>
        <translation>Schrijfcache</translation>
    </message>
    <message>
        <source>Partitions</source>
        <translation>Partities</translation>
    </message>
    <message>
        <source>Built on</source>
        <translation>Gebouwd op</translation>
    </message>
    <message>
        <source>virtual</source>
        <translation>virtueel</translation>
    </message>
    <message>
        <source>wireless</source>
        <translation>draadloos</translation>
    </message>
    <message>
        <source>wired</source>
        <translation>bekabeld</translation>
    </message>
    <message>
        <source>Address</source>
        <translation>Adres</translation>
    </message>
    <message>
        <source>Queues</source>
        <translation>Wachtrijen</translation>
    </message>
    <message>
        <source>Transmit queue length</source>
        <translation>Lengte verzendwachtrij</translation>
    </message>
    <message>
        <source>Preferred mode</source>
        <translation>Voorkeursmodus</translation>
    </message>
    <message>
        <source>Year</source>
        <translation>Jaar</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Grootte</translation>
    </message>
    <message>
        <source>Sound card %1</source>
        <translation>Geluidskaart %1</translation>
    </message>
    <message>
        <source>Physical location</source>
        <translation>Fysieke locatie</translation>
    </message>
    <message>
        <source>Event nodes</source>
        <translation>Event-nodes</translation>
    </message>
    <message>
        <source>Connected</source>
        <translation>Verbonden</translation>
    </message>
    <message>
        <source>Charge</source>
        <translation>Laadniveau</translation>
    </message>
    <message>
        <source>Cycles</source>
        <translation>Cycli</translation>
    </message>
    <message>
        <source>Battery health</source>
        <translation>Accuconditie</translation>
    </message>
    <message>
        <source>Chemistry</source>
        <translation>Chemie</translation>
    </message>
    <message>
        <source>Power limits %1</source>
        <translation>Vermogenslimieten %1</translation>
    </message>
    <message>
        <source>Thermal zone %1</source>
        <translation>Thermische zone %1</translation>
    </message>
    <message>
        <source>Temperature</source>
        <translation>Temperatuur</translation>
    </message>
    <message>
        <source>Policy</source>
        <translation>Beleid</translation>
    </message>
    <message>
        <source>Description</source>
        <translation>Beschrijving</translation>
    </message>
    <message>
        <source>Random number generator</source>
        <translation>Randomgetalgenerator</translation>
    </message>
    <message>
        <source>Current source</source>
        <translation>Huidige bron</translation>
    </message>
    <message>
        <source>Available sources</source>
        <translation>Beschikbare bronnen</translation>
    </message>
    <message>
        <source>Groups</source>
        <translation>Groepen</translation>
    </message>
    <message>
        <source>Bus</source>
        <translation>Bus</translation>
    </message>
    <message>
        <source>Hardware inventory</source>
        <translation>Hardware-inventaris</translation>
    </message>
    <message>
        <source>Driver</source>
        <translation>Stuurprogramma</translation>
    </message>
    <message>
        <source>Kernel panic</source>
        <translation>Kernelpanic</translation>
    </message>
    <message>
        <source>Kernel oops</source>
        <translation>Kernel-oops</translation>
    </message>
    <message>
        <source>Kernel warning</source>
        <translation>Kernelwaarschuwing</translation>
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
        <translation>Hangende taak</translation>
    </message>
    <message>
        <source>RCU stall</source>
        <translation>RCU-stall</translation>
    </message>
    <message>
        <source>Out of memory</source>
        <translation>Geheugen op</translation>
    </message>
    <message>
        <source>I/O error</source>
        <translation>I/O-fout</translation>
    </message>
    <message>
        <source>File system error</source>
        <translation>Bestandssysteemfout</translation>
    </message>
    <message>
        <source>Hardware error</source>
        <translation>Hardwarefout</translation>
    </message>
    <message>
        <source>Program crash</source>
        <translation>Programmacrash</translation>
    </message>
    <message>
        <source>Thermal throttling</source>
        <translation>Thermische throttling</translation>
    </message>
    <message>
        <source>Firmware problem</source>
        <translation>Firmwareprobleem</translation>
    </message>
    <message>
        <source>Network link down</source>
        <translation>Netwerkverbinding verbroken</translation>
    </message>
    <message>
        <source>USB error</source>
        <translation>USB-fout</translation>
    </message>
    <message>
        <source>Access denied by the LSM</source>
        <translation>Toegang geweigerd door de LSM</translation>
    </message>
    <message>
        <source>Invalid regular expression: %1</source>
        <translation>Ongeldige reguliere expressie: %1</translation>
    </message>
    <message>
        <source>Unknown level: %1</source>
        <translation>Onbekend niveau: %1</translation>
    </message>
    <message>
        <source>Unknown problem: %1</source>
        <translation>Onbekend probleem: %1</translation>
    </message>
    <message>
        <source>A number of seconds is expected: %1</source>
        <translation>Er wordt een aantal seconden verwacht: %1</translation>
    </message>
    <message>
        <source>journald is not used by this system</source>
        <translation>journald wordt niet gebruikt door dit systeem</translation>
    </message>
    <message>
        <source>Kernel messages of this boot (journald)</source>
        <translation>Kernelberichten van deze boot (journald)</translation>
    </message>
    <message>
        <source>Kernel messages of the previous boot (journald)</source>
        <translation>Kernelberichten van de vorige boot (journald)</translation>
    </message>
    <message>
        <source>Services started during this boot (journald)</source>
        <translation>Services gestart tijdens deze boot (journald)</translation>
    </message>
    <message>
        <source>Boot duration by service (systemd-analyze)</source>
        <translation>Opstartduur per service (systemd-analyze)</translation>
    </message>
    <message>
        <source>systemd is not used by this system</source>
        <translation>systemd wordt niet gebruikt door dit systeem</translation>
    </message>
    <message>
        <source>Kernel messages saved at boot (Debian, Ubuntu, Mint, Gentoo)</source>
        <translation>Kernelberichten opgeslagen bij het opstarten (Debian, Ubuntu, Mint, Gentoo)</translation>
    </message>
    <message>
        <source>Console messages of the boot (Fedora, Red Hat, Ubuntu)</source>
        <translation>Consoleberichten van het opstarten (Fedora, Red Hat, Ubuntu)</translation>
    </message>
    <message>
        <source>Services started by OpenRC (Gentoo)</source>
        <translation>Services gestart door OpenRC (Gentoo)</translation>
    </message>
    <message>
        <source>only root can read this file</source>
        <translation>alleen root kan dit bestand lezen</translation>
    </message>
    <message>
        <source>the file is empty</source>
        <translation>het bestand is leeg</translation>
    </message>
    <message>
        <source>the file does not exist</source>
        <translation>het bestand bestaat niet</translation>
    </message>
    <message>
        <source>The journal could not be read.</source>
        <translation>Het journal kon niet worden gelezen.</translation>
    </message>
    <message>
        <source>(root only)</source>
        <translation>(alleen root)</translation>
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
        <translation>Anoniem</translation>
    </message>
    <message>
        <source>Program</source>
        <translation>Programma</translation>
    </message>
    <message>
        <source>Library</source>
        <translation>Bibliotheek</translation>
    </message>
    <message>
        <source>File</source>
        <translation>Bestand</translation>
    </message>
    <message>
        <source>Shared memory</source>
        <translation>Gedeeld geheugen</translation>
    </message>
    <message>
        <source>Device</source>
        <translation>Apparaat</translation>
    </message>
    <message>
        <source>Kernel</source>
        <translation>Kernel</translation>
    </message>
    <message>
        <source>This file blocks, or reading it consumes its content.</source>
        <translation>Dit bestand blokkeert, of het lezen verbruikt de inhoud.</translation>
    </message>
    <message>
        <source>This file gives access to raw memory.</source>
        <translation>Dit bestand geeft toegang tot het ruwe geheugen.</translation>
    </message>
    <message>
        <source>voluntary or none</source>
        <translation>voluntary of none</translation>
    </message>
    <message>
        <source>Mandatory access control with labels and a type enforcement policy</source>
        <translation>Mandatory access control met labels en een type-enforcementbeleid</translation>
    </message>
    <message>
        <source>Mode</source>
        <translation>Modus</translation>
    </message>
    <message>
        <source>Policy version</source>
        <translation>Beleidsversie</translation>
    </message>
    <message>
        <source>Mandatory access control with one profile per program</source>
        <translation>Mandatory access control met één profiel per programma</translation>
    </message>
    <message>
        <source>Profiles in enforce mode</source>
        <translation>Profielen in enforce-modus</translation>
    </message>
    <message>
        <source>Profiles in complain mode</source>
        <translation>Profielen in complain-modus</translation>
    </message>
    <message>
        <source>Profiles</source>
        <translation>Profielen</translation>
    </message>
    <message>
        <source>Simplified mandatory access control with labels, used by embedded systems</source>
        <translation>Vereenvoudigde mandatory access control met labels, gebruikt door embedded systemen</translation>
    </message>
    <message>
        <source>Rules</source>
        <translation>Regels</translation>
    </message>
    <message>
        <source>Ambient label</source>
        <translation>Ambient-label</translation>
    </message>
    <message>
        <source>Mandatory access control based on the path of the programs</source>
        <translation>Mandatory access control op basis van het pad van de programma&apos;s</translation>
    </message>
    <message>
        <source>Out-of-tree hardening patch: RBAC, memory protections, restrictions of chroot</source>
        <translation>Hardeningpatch buiten de kerneltree: RBAC, geheugenbescherming, beperkingen van chroot</translation>
    </message>
    <message>
        <source>Configuration locked</source>
        <translation>Configuratie vergrendeld</translation>
    </message>
    <message>
        <source>Restricts ptrace between the processes of a user</source>
        <translation>Beperkt ptrace tussen de processen van een gebruiker</translation>
    </message>
    <message>
        <source>Sandbox that a program without privilege applies to itself</source>
        <translation>Sandbox die een programma zonder privileges op zichzelf toepast</translation>
    </message>
    <message>
        <source>Prevents root from modifying the running kernel</source>
        <translation>Voorkomt dat root de draaiende kernel wijzigt</translation>
    </message>
    <message>
        <source>Level</source>
        <translation>Niveau</translation>
    </message>
    <message>
        <source>Security policies written as eBPF programs</source>
        <translation>Beveiligingsbeleid geschreven als eBPF-programma&apos;s</translation>
    </message>
    <message>
        <source>Restricts the identity changes allowed by CAP_SETUID</source>
        <translation>Beperkt de identiteitswijzigingen die CAP_SETUID toestaat</translation>
    </message>
    <message>
        <source>Kernel files are only loaded from one trusted file system</source>
        <translation>Kernelbestanden worden alleen geladen vanaf één vertrouwd bestandssysteem</translation>
    </message>
    <message>
        <source>Integrity policy: only verified files can be executed</source>
        <translation>Integriteitsbeleid: alleen geverifieerde bestanden kunnen worden uitgevoerd</translation>
    </message>
    <message>
        <source>Measures and verifies the integrity of files</source>
        <translation>Meet en verifieert de integriteit van bestanden</translation>
    </message>
    <message>
        <source>Capabilities</source>
        <translation>Capabilities</translation>
    </message>
    <message>
        <source>Splits the power of root in independent privileges</source>
        <translation>Splitst de macht van root in onafhankelijke privileges</translation>
    </message>
    <message>
        <source>The firmware only starts signed boot loaders and kernels.</source>
        <translation>De firmware start alleen ondertekende bootloaders en kernels.</translation>
    </message>
    <message>
        <source>Signed modules only</source>
        <translation>Alleen ondertekende modules</translation>
    </message>
    <message>
        <source>An unsigned module cannot be loaded.</source>
        <translation>Een niet-ondertekende module kan niet worden geladen.</translation>
    </message>
    <message>
        <source>Address space layout randomization of the processes.</source>
        <translation>Willekeurige indeling van de adresruimte van de processen.</translation>
    </message>
    <message>
        <source>Hides the addresses of the kernel.</source>
        <translation>Verbergt de adressen van de kernel.</translation>
    </message>
    <message>
        <source>Reserves the kernel log to administrators.</source>
        <translation>Reserveert het kernellog voor beheerders.</translation>
    </message>
    <message>
        <source>Restricts performance counters for regular users.</source>
        <translation>Beperkt prestatietellers voor gewone gebruikers.</translation>
    </message>
    <message>
        <source>Regular users cannot load eBPF programs.</source>
        <translation>Gewone gebruikers kunnen geen eBPF-programma&apos;s laden.</translation>
    </message>
    <message>
        <source>Protects the eBPF compiler against JIT spraying.</source>
        <translation>Beschermt de eBPF-compiler tegen JIT-spraying.</translation>
    </message>
    <message>
        <source>A process cannot read the memory of its siblings.</source>
        <translation>Een proces kan het geheugen van zijn zusterprocessen niet lezen.</translation>
    </message>
    <message>
        <source>The running kernel cannot be replaced.</source>
        <translation>De draaiende kernel kan niet worden vervangen.</translation>
    </message>
    <message>
        <source>Blocks symbolic link attacks in shared directories.</source>
        <translation>Blokkeert aanvallen via symbolische links in gedeelde mappen.</translation>
    </message>
    <message>
        <source>Blocks hard link attacks.</source>
        <translation>Blokkeert aanvallen via harde links.</translation>
    </message>
    <message>
        <source>Blocks attacks on FIFOs in shared directories.</source>
        <translation>Blokkeert aanvallen op FIFO&apos;s in gedeelde mappen.</translation>
    </message>
    <message>
        <source>Blocks attacks on files in shared directories.</source>
        <translation>Blokkeert aanvallen op bestanden in gedeelde mappen.</translation>
    </message>
    <message>
        <source>Memory of privileged programs is not dumped.</source>
        <translation>Het geheugen van geprivilegieerde programma&apos;s wordt niet gedumpt.</translation>
    </message>
    <message>
        <source>Resists SYN flood attacks.</source>
        <translation>Weerstaat SYN-floodaanvallen.</translation>
    </message>
    <message>
        <source>Drops packets with a forged source address.</source>
        <translation>Verwerpt pakketten met een vervalst bronadres.</translation>
    </message>
    <message>
        <source>not supported</source>
        <translation>niet ondersteund</translation>
    </message>
    <message numerus="yes">
        <source>%n device(s)</source>
        <translation>
            <numerusform>%n apparaat</numerusform>
            <numerusform>%n apparaten</numerusform>
        </translation>
    </message>
    <message>
        <source>%1 threads</source>
        <translation>%1 threads</translation>
    </message>
    <message>
        <source>%1 mounts</source>
        <translation>%1 mounts</translation>
    </message>
    <message>
        <source>Threads</source>
        <translation>Threads</translation>
    </message>
    <message>
        <source>Running</source>
        <translation>Actief</translation>
    </message>
    <message>
        <source>Blocked on I/O</source>
        <translation>Geblokkeerd op I/O</translation>
    </message>
    <message>
        <source>Created since the boot</source>
        <translation>Gemaakt sinds opstarten</translation>
    </message>
    <message>
        <source>CPU pressure</source>
        <translation>CPU-druk</translation>
    </message>
    <message>
        <source>Context switches</source>
        <translation>Contextwisselingen</translation>
    </message>
    <message>
        <source>Longest run queue delay</source>
        <translation>Langste run-queuevertraging</translation>
    </message>
    <message>
        <source>Load average</source>
        <translation>Gemiddelde belasting</translation>
    </message>
    <message>
        <source>Tickless CPUs</source>
        <translation>Tickless CPU&apos;s</translation>
    </message>
    <message>
        <source>Page faults</source>
        <translation>Page faults</translation>
    </message>
    <message>
        <source>Major faults</source>
        <translation>Major faults</translation>
    </message>
    <message>
        <source>%1 open files</source>
        <translation>%1 open bestanden</translation>
    </message>
    <message>
        <source>Open files</source>
        <translation>Open bestanden</translation>
    </message>
    <message>
        <source>Cached directory entries</source>
        <translation>Gecachte mapitems</translation>
    </message>
    <message>
        <source>%1 segments</source>
        <translation>%1 segmenten</translation>
    </message>
    <message>
        <source>Shared memory segments</source>
        <translation>Gedeeld-geheugensegmenten</translation>
    </message>
    <message>
        <source>Semaphore arrays</source>
        <translation>Semafoorarrays</translation>
    </message>
    <message>
        <source>Message queues</source>
        <translation>Berichtenwachtrijen</translation>
    </message>
    <message numerus="yes">
        <source>%n module(s)</source>
        <translation>
            <numerusform>%n module</numerusform>
            <numerusform>%n modules</numerusform>
        </translation>
    </message>
    <message>
        <source>Tainted</source>
        <translation>Tainted</translation>
    </message>
    <message>
        <source>%1 algorithms</source>
        <translation>%1 algoritmen</translation>
    </message>
    <message>
        <source>Registered algorithms</source>
        <translation>Geregistreerde algoritmen</translation>
    </message>
    <message>
        <source>Accelerated</source>
        <translation>Versneld</translation>
    </message>
    <message>
        <source>%1 used</source>
        <translation>%1 gebruikt</translation>
    </message>
    <message>
        <source>Memory pressure</source>
        <translation>Geheugendruk</translation>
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
        <translation>Fragmentatie van zone %1</translation>
    </message>
    <message>
        <source>Share of the free memory that cannot provide a 2 MiB page.</source>
        <translation>Deel van het vrije geheugen dat geen pagina van 2 MiB kan leveren.</translation>
    </message>
    <message>
        <source>Registered disk file systems</source>
        <translation>Geregistreerde schijfbestandssystemen</translation>
    </message>
    <message>
        <source>%1 TCP connections</source>
        <translation>%1 TCP-verbindingen</translation>
    </message>
    <message>
        <source>Retransmissions</source>
        <translation>Hertransmissies</translation>
    </message>
    <message>
        <source>Listen queue overflows</source>
        <translation>Overlopen van de listen-queue</translation>
    </message>
    <message>
        <source>Congestion control</source>
        <translation>Congestiecontrole</translation>
    </message>
    <message>
        <source>%1 flows</source>
        <translation>%1 flows</translation>
    </message>
    <message>
        <source>Tracked connections</source>
        <translation>Gevolgde verbindingen</translation>
    </message>
    <message>
        <source>Clock event device</source>
        <translation>Clock-eventapparaat</translation>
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
        <translation>Software-interrupts</translation>
    </message>
    <message>
        <source>CPU time in interrupts</source>
        <translation>CPU-tijd in interrupts</translation>
    </message>
    <message>
        <source>Default affinity</source>
        <translation>Standaardaffiniteit</translation>
    </message>
    <message>
        <source>%1 read, %2 written, %3 busy, %4 ms wait</source>
        <translation>%1 gelezen, %2 geschreven, %3 bezet, %4 ms wachttijd</translation>
    </message>
    <message>
        <source>I/O pressure</source>
        <translation>I/O-druk</translation>
    </message>
    <message>
        <source>Packets dropped by the backlog</source>
        <translation>Door de backlog verworpen pakketten</translation>
    </message>
    <message>
        <source>Exhausted budgets</source>
        <translation>Uitgeputte budgetten</translation>
    </message>
    <message>
        <source>%1 modules</source>
        <translation>%1 modules</translation>
    </message>
    <message>
        <source>Loaded modules</source>
        <translation>Geladen modules</translation>
    </message>
    <message>
        <source>Classes</source>
        <translation>Klassen</translation>
    </message>
    <message>
        <source>fixed</source>
        <translation>vast</translation>
    </message>
    <message>
        <source>Frequency driver</source>
        <translation>Frequentiestuurprogramma</translation>
    </message>
    <message>
        <source>Governor</source>
        <translation>Governor</translation>
    </message>
    <message>
        <source>Energy preference</source>
        <translation>Energievoorkeur</translation>
    </message>
    <message>
        <source>Idle driver</source>
        <translation>Idle-stuurprogramma</translation>
    </message>
    <message>
        <source>Thermal throttling events</source>
        <translation>Thermische throttling-events</translation>
    </message>
    <message>
        <source>Sleep modes</source>
        <translation>Slaapstanden</translation>
    </message>
    <message>
        <source>Idle state %1</source>
        <translation>Idle-toestand %1</translation>
    </message>
    <message>
        <source>Pseudo terminals</source>
        <translation>Pseudoterminals</translation>
    </message>
    <message>
        <source>Consoles</source>
        <translation>Consoles</translation>
    </message>
    <message>
        <source>Line disciplines</source>
        <translation>Line disciplines</translation>
    </message>
    <message>
        <source>User</source>
        <translation>User</translation>
    </message>
    <message>
        <source>I/O wait</source>
        <translation>I/O-wachttijd</translation>
    </message>
    <message>
        <source>Stolen</source>
        <translation>Gestolen</translation>
    </message>
    <message>
        <source>Online</source>
        <translation>Online</translation>
    </message>
    <message>
        <source>NUMA nodes</source>
        <translation>NUMA-nodes</translation>
    </message>
    <message numerus="yes">
        <source>%n disk(s)</source>
        <translation>
            <numerusform>%n schijf</numerusform>
            <numerusform>%n schijven</numerusform>
        </translation>
    </message>
    <message>
        <source>%1 received, %2 sent</source>
        <translation>%1 ontvangen, %2 verzonden</translation>
    </message>
    <message>
        <source>suspended</source>
        <translation>in slaapstand</translation>
    </message>
    <message>
        <source>load unknown</source>
        <translation>belasting onbekend</translation>
    </message>
    <message>
        <source>PCI devices</source>
        <translation>PCI-apparaten</translation>
    </message>
    <message>
        <source>USB devices</source>
        <translation>USB-apparaten</translation>
    </message>
    <message>
        <source>IOMMU groups</source>
        <translation>IOMMU-groepen</translation>
    </message>
    <message>
        <source>User space interfaces</source>
        <translation>Userspace-interfaces</translation>
    </message>
    <message>
        <source>Core subsystems</source>
        <translation>Kernsubsystemen</translation>
    </message>
    <message>
        <source>Internal services</source>
        <translation>Interne services</translation>
    </message>
    <message>
        <source>Hardware abstraction</source>
        <translation>Hardware-abstractie</translation>
    </message>
    <message>
        <source>Device drivers</source>
        <translation>Apparaatstuurprogramma&apos;s</translation>
    </message>
    <message>
        <source>Hardware</source>
        <translation>Hardware</translation>
    </message>
    <message>
        <source>Processing</source>
        <translation>Verwerking</translation>
    </message>
    <message>
        <source>Devices</source>
        <translation>Apparaten</translation>
    </message>
    <message>
        <source>Pseudo file systems that expose the kernel to user space.</source>
        <translation>Pseudobestandssystemen die de kernel zichtbaar maken voor userspace.</translation>
    </message>
    <message>
        <source>System calls</source>
        <translation>Systeemaanroepen</translation>
    </message>
    <message>
        <source>Entry point of every request made by a program.</source>
        <translation>Ingangspunt van elk verzoek van een programma.</translation>
    </message>
    <message>
        <source>Virtual memory</source>
        <translation>Virtueel geheugen</translation>
    </message>
    <message>
        <source>Address space of each process: mmap, page tables and page faults.</source>
        <translation>Adresruimte van elk proces: mmap, paginatabellen en page faults.</translation>
    </message>
    <message>
        <source>Common interface of every file system: open, read, write and their caches.</source>
        <translation>Gemeenschappelijke interface van elk bestandssysteem: open, read, write en hun caches.</translation>
    </message>
    <message>
        <source>Programming interface of the network.</source>
        <translation>Programmeerinterface van het netwerk.</translation>
    </message>
    <message>
        <source>Terminals</source>
        <translation>Terminals</translation>
    </message>
    <message>
        <source>Consoles, serial lines, pseudo terminals and their line disciplines.</source>
        <translation>Consoles, seriële lijnen, pseudoterminals en hun line disciplines.</translation>
    </message>
    <message>
        <source>Linux Security Modules: every sensitive operation asks for their approval.</source>
        <translation>Linux Security Modules: elke gevoelige bewerking vraagt hun goedkeuring.</translation>
    </message>
    <message>
        <source>Creation, signals and end of processes and threads.</source>
        <translation>Aanmaak, signalen en einde van processen en threads.</translation>
    </message>
    <message>
        <source>Paging and reclaim</source>
        <translation>Paging en reclaim</translation>
    </message>
    <message>
        <source>Finds free memory: page replacement, swap, compaction and the OOM killer.</source>
        <translation>Vindt vrij geheugen: paginavervanging, swap, compactie en de OOM-killer.</translation>
    </message>
    <message>
        <source>File systems</source>
        <translation>Bestandssystemen</translation>
    </message>
    <message>
        <source>Organization of the files on the disks, or on the network.</source>
        <translation>Organisatie van de bestanden op de schijven of op het netwerk.</translation>
    </message>
    <message>
        <source>Protocols</source>
        <translation>Protocollen</translation>
    </message>
    <message>
        <source>TCP, UDP, IP and their congestion control.</source>
        <translation>TCP, UDP, IP en hun congestiecontrole.</translation>
    </message>
    <message>
        <source>Communication between processes: shared memory, semaphores, queues, futexes.</source>
        <translation>Communicatie tussen processen: gedeeld geheugen, semaforen, wachtrijen, futexes.</translation>
    </message>
    <message>
        <source>Tracing and eBPF</source>
        <translation>Tracing en eBPF</translation>
    </message>
    <message>
        <source>ftrace, perf events, kprobes and eBPF programs.</source>
        <translation>ftrace, perf events, kprobes en eBPF-programma&apos;s.</translation>
    </message>
    <message>
        <source>Process scheduler</source>
        <translation>Processcheduler</translation>
    </message>
    <message>
        <source>Chooses the task of each CPU: EEVDF or CFS, real-time and deadline classes.</source>
        <translation>Kiest de taak van elke CPU: EEVDF of CFS, realtime- en deadlineklassen.</translation>
    </message>
    <message>
        <source>Page cache</source>
        <translation>Page cache</translation>
    </message>
    <message>
        <source>Keeps the content of files in memory and writes it back later.</source>
        <translation>Houdt de inhoud van bestanden in het geheugen en schrijft die later terug.</translation>
    </message>
    <message>
        <source>Cryptography</source>
        <translation>Cryptografie</translation>
    </message>
    <message>
        <source>Algorithms used by dm-crypt, IPsec, WireGuard and module signatures.</source>
        <translation>Algoritmen gebruikt door dm-crypt, IPsec, WireGuard en modulehandtekeningen.</translation>
    </message>
    <message>
        <source>Packet filtering, address translation and connection tracking.</source>
        <translation>Pakketfiltering, adresvertaling en connection tracking.</translation>
    </message>
    <message>
        <source>Device model</source>
        <translation>Apparaatmodel</translation>
    </message>
    <message>
        <source>Buses, classes, drivers and loadable modules.</source>
        <translation>Bussen, klassen, stuurprogramma&apos;s en laadbare modules.</translation>
    </message>
    <message>
        <source>Time</source>
        <translation>Tijd</translation>
    </message>
    <message>
        <source>Clock sources, high resolution timers and the tick.</source>
        <translation>Clocksources, timers met hoge resolutie en de tick.</translation>
    </message>
    <message>
        <source>Hardware interrupts, software interrupts and workqueues.</source>
        <translation>Hardware-interrupts, software-interrupts en workqueues.</translation>
    </message>
    <message>
        <source>Allocators</source>
        <translation>Allocators</translation>
    </message>
    <message>
        <source>Buddy allocator of physical pages and SLUB allocator of objects.</source>
        <translation>Buddy-allocator van fysieke pagina&apos;s en SLUB-allocator van objecten.</translation>
    </message>
    <message>
        <source>Block layer</source>
        <translation>Blocklaag</translation>
    </message>
    <message>
        <source>Merges and dispatches disk requests to the hardware queues.</source>
        <translation>Voegt schijfverzoeken samen en verdeelt ze over de hardwarewachtrijen.</translation>
    </message>
    <message>
        <source>Packet scheduler</source>
        <translation>Pakketscheduler</translation>
    </message>
    <message>
        <source>Queues packets before the adapter, and processes the received ones.</source>
        <translation>Zet pakketten in de wachtrij vóór de adapter en verwerkt de ontvangen pakketten.</translation>
    </message>
    <message>
        <source>Frequencies, idle states, sleep and temperature limits.</source>
        <translation>Frequenties, idle-toestanden, slaapstand en temperatuurlimieten.</translation>
    </message>
    <message>
        <source>Universal Serial Bus stack and its class drivers.</source>
        <translation>Universal Serial Bus-stack en zijn klassenstuurprogramma&apos;s.</translation>
    </message>
    <message>
        <source>Sound cards and codecs.</source>
        <translation>Geluidskaarten en codecs.</translation>
    </message>
    <message>
        <source>Order of the disk requests: none, mq-deadline, kyber or bfq.</source>
        <translation>Volgorde van de schijfverzoeken: none, mq-deadline, kyber of bfq.</translation>
    </message>
    <message>
        <source>Disk drivers</source>
        <translation>Schijfstuurprogramma&apos;s</translation>
    </message>
    <message>
        <source>NVMe, SATA, SCSI, MMC and virtio drivers.</source>
        <translation>NVMe-, SATA-, SCSI-, MMC- en virtio-stuurprogramma&apos;s.</translation>
    </message>
    <message>
        <source>Network drivers</source>
        <translation>Netwerkstuurprogramma&apos;s</translation>
    </message>
    <message>
        <source>Ethernet, Wi-Fi and virtual interfaces.</source>
        <translation>Ethernet, wifi en virtuele interfaces.</translation>
    </message>
    <message>
        <source>Direct Rendering Manager: displays and graphics processors.</source>
        <translation>Direct Rendering Manager: beeldschermen en grafische processors.</translation>
    </message>
    <message>
        <source>Buses and sensors</source>
        <translation>Bussen en sensoren</translation>
    </message>
    <message>
        <source>PCI Express, USB controllers, IOMMU and temperature sensors.</source>
        <translation>PCI Express, USB-controllers, IOMMU en temperatuursensoren.</translation>
    </message>
    <message>
        <source>Cores, threads, registers and caches.</source>
        <translation>Cores, threads, registers en caches.</translation>
    </message>
    <message>
        <source>Physical memory, address translation and TLB.</source>
        <translation>Fysiek geheugen, adresvertaling en TLB.</translation>
    </message>
    <message>
        <source>Disks</source>
        <translation>Schijven</translation>
    </message>
    <message>
        <source>Physical storage devices.</source>
        <translation>Fysieke opslagapparaten.</translation>
    </message>
    <message>
        <source>Network adapters</source>
        <translation>Netwerkadapters</translation>
    </message>
    <message>
        <source>Physical network devices and their traffic.</source>
        <translation>Fysieke netwerkapparaten en hun verkeer.</translation>
    </message>
    <message>
        <source>GPU and inputs</source>
        <translation>GPU en invoer</translation>
    </message>
    <message>
        <source>Graphics processors and input devices.</source>
        <translation>Grafische processors en invoerapparaten.</translation>
    </message>
    <message>
        <source>modprobe refused the operation.</source>
        <translation>modprobe heeft de bewerking geweigerd.</translation>
    </message>
    <message>
        <source>Invalid module name.</source>
        <translation>Ongeldige modulenaam.</translation>
    </message>
    <message>
        <source>Invalid module parameter: %1</source>
        <translation>Ongeldige moduleparameter: %1</translation>
    </message>
    <message>
        <source>Invalid parameter name: %1</source>
        <translation>Ongeldige parameternaam: %1</translation>
    </message>
    <message>
        <source>The value of %1 must be a single line that is not empty.</source>
        <translation>De waarde van %1 moet één niet-lege regel zijn.</translation>
    </message>
    <message>
        <source>%1 expects a whole number, not &quot;%2&quot;.</source>
        <translation>%1 verwacht een geheel getal, niet &quot;%2&quot;.</translation>
    </message>
    <message>
        <source>%1 must be between %2 and %3.</source>
        <translation>%1 moet tussen %2 en %3 liggen.</translation>
    </message>
    <message>
        <source>%1 only accepts 0 or 1.</source>
        <translation>%1 accepteert alleen 0 of 1.</translation>
    </message>
    <message>
        <source>%1 only accepts: %2.</source>
        <translation>%1 accepteert alleen: %2.</translation>
    </message>
    <message>
        <source>The process is not identified.</source>
        <translation>Het proces is niet geïdentificeerd.</translation>
    </message>
    <message>
        <source>The nice value must be between -20 and 19.</source>
        <translation>De nice-waarde moet tussen -20 en 19 liggen.</translation>
    </message>
    <message>
        <source>The real-time priority must be between 1 and 99.</source>
        <translation>De realtimeprioriteit moet tussen 1 en 99 liggen.</translation>
    </message>
    <message>
        <source>SCHED_DEADLINE needs: 1024 ns ≤ runtime ≤ deadline ≤ period.</source>
        <translation>SCHED_DEADLINE vereist: 1024 ns ≤ runtime ≤ deadline ≤ period.</translation>
    </message>
    <message>
        <source>SCHED_DEADLINE applies to a single thread.</source>
        <translation>SCHED_DEADLINE geldt voor één thread.</translation>
    </message>
    <message>
        <source>The kernel does not accept an affinity with SCHED_DEADLINE.</source>
        <translation>De kernel accepteert geen affiniteit met SCHED_DEADLINE.</translation>
    </message>
    <message>
        <source>This scheduling policy cannot be selected.</source>
        <translation>Dit schedulingbeleid kan niet worden gekozen.</translation>
    </message>
    <message>
        <source>The process %1 does not exist anymore.</source>
        <translation>Het proces %1 bestaat niet meer.</translation>
    </message>
    <message>
        <source>The processors of the task %1 could not be changed: %2</source>
        <translation>De processors van de taak %1 konden niet worden gewijzigd: %2</translation>
    </message>
    <message>
        <source>The policy of the task %1 could not be changed: %2</source>
        <translation>Het beleid van de taak %1 kon niet worden gewijzigd: %2</translation>
    </message>
    <message>
        <source>%1 is not in the list of the settings that can be changed.</source>
        <translation>%1 staat niet in de lijst met instellingen die kunnen worden gewijzigd.</translation>
    </message>
    <message>
        <source>Unknown transaction: %1</source>
        <translation>Onbekende transactie: %1</translation>
    </message>
    <message>
        <source>The transaction %1 is damaged.</source>
        <translation>De transactie %1 is beschadigd.</translation>
    </message>
    <message>
        <source>The number of changes is not valid.</source>
        <translation>Het aantal wijzigingen is niet geldig.</translation>
    </message>
    <message>
        <source>%1 is protected, because it can run programs as root or has no lasting value.</source>
        <translation>%1 is beschermd, omdat het programma&apos;s als root kan uitvoeren of geen blijvende waarde heeft.</translation>
    </message>
    <message>
        <source>%1 cannot be kept after a reboot, because its name can change.</source>
        <translation>%1 kan niet na een herstart worden behouden, omdat de naam kan veranderen.</translation>
    </message>
    <message>
        <source>%1 appears twice.</source>
        <translation>%1 komt twee keer voor.</translation>
    </message>
    <message>
        <source>The kernel ignored the new value of %1.</source>
        <translation>De kernel heeft de nieuwe waarde van %1 genegeerd.</translation>
    </message>
    <message>
        <source>The previous values could not all be restored: %1</source>
        <translation>Niet alle vorige waarden konden worden hersteld: %1</translation>
    </message>
    <message>
        <source>This transaction was already undone.</source>
        <translation>Deze transactie is al ongedaan gemaakt.</translation>
    </message>
</context>
<context>
    <name>QObject</name>
    <message>
        <source>Critical</source>
        <translation>Kritiek</translation>
    </message>
    <message>
        <source>Warning</source>
        <translation>Waarschuwing</translation>
    </message>
    <message>
        <source>Information</source>
        <translation>Informatie</translation>
    </message>
    <message>
        <source>Use of the computer</source>
        <translation>Gebruik van de computer</translation>
    </message>
    <message>
        <source>Apply the settings</source>
        <translation>De instellingen toepassen</translation>
    </message>
    <message>
        <source>The changes are applied together, verified and recorded. They can be undone in the history.</source>
        <translation>De wijzigingen worden samen toegepast, gecontroleerd en vastgelegd. Ze kunnen in de geschiedenis ongedaan worden gemaakt.</translation>
    </message>
    <message>
        <source>High</source>
        <translation>Hoog</translation>
    </message>
    <message>
        <source>Medium</source>
        <translation>Gemiddeld</translation>
    </message>
    <message>
        <source>Low</source>
        <translation>Laag</translation>
    </message>
    <message>
        <source>yes</source>
        <translation>ja</translation>
    </message>
    <message>
        <source>no: its name can change</source>
        <translation>nee: naam kan veranderen</translation>
    </message>
    <message>
        <source>no: ends with the process</source>
        <translation>nee: vervalt met het proces</translation>
    </message>
    <message>
        <source>Setting</source>
        <translation>Instelling</translation>
    </message>
    <message>
        <source>Current</source>
        <translation>Huidig</translation>
    </message>
    <message>
        <source>New</source>
        <translation>Nieuw</translation>
    </message>
    <message>
        <source>Risk</source>
        <translation>Risico</translation>
    </message>
    <message>
        <source>Can be kept</source>
        <translation>Te behouden</translation>
    </message>
    <message>
        <source>Attention: one of these settings cannot be undone before the next reboot.</source>
        <translation>Let op: een van deze instellingen kan niet vóór de volgende herstart ongedaan worden gemaakt.</translation>
    </message>
    <message>
        <source>Keep these settings after a reboot</source>
        <translation>Instellingen behouden na herstart</translation>
    </message>
    <message>
        <source>Writes them to /etc/sysctl.d and /etc/tmpfiles.d. Try them for some time first.</source>
        <translation>Schrijft ze naar /etc/sysctl.d en /etc/tmpfiles.d. Probeer ze eerst een tijdje uit.</translation>
    </message>
    <message>
        <source>Apply</source>
        <translation>Toepassen</translation>
    </message>
    <message>
        <source>The settings were applied.</source>
        <translation>De instellingen zijn toegepast.</translation>
    </message>
    <message>
        <source>Scheduling of %1</source>
        <translation>Scheduling van %1</translation>
    </message>
    <message>
        <source>Every thread of the process</source>
        <translation>Elke thread van het proces</translation>
    </message>
    <message>
        <source>Policy</source>
        <translation>Beleid</translation>
    </message>
    <message>
        <source>Nice value</source>
        <translation>Nice-waarde</translation>
    </message>
    <message>
        <source>Real-time priority</source>
        <translation>Realtimeprioriteit</translation>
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
        <translation>Toegestane CPU&apos;s</translation>
    </message>
    <message>
        <source>Fair sharing between ordinary tasks.</source>
        <translation>Eerlijke verdeling tussen gewone taken.</translation>
    </message>
    <message>
        <source>For long computations: fewer preemptions, and slower reactions.</source>
        <translation>Voor lange berekeningen: minder preempties en tragere reacties.</translation>
    </message>
    <message>
        <source>Runs only when nothing else needs the processor.</source>
        <translation>Draait alleen wanneer niets anders de processor nodig heeft.</translation>
    </message>
    <message>
        <source>Real time: runs until it sleeps. An endless loop freezes its processor.</source>
        <translation>Realtime: draait totdat ze slaapt. Een eindeloze lus bevriest zijn processor.</translation>
    </message>
    <message>
        <source>Real time: tasks of the same priority take turns.</source>
        <translation>Realtime: taken met dezelfde prioriteit komen om de beurt aan bod.</translation>
    </message>
    <message>
        <source>Real time: the kernel guarantees the runtime in each period, and refuses an impossible load.</source>
        <translation>Realtime: de kernel garandeert de runtime in elke periode en weigert een onmogelijke belasting.</translation>
    </message>
    <message>
        <source>The list of CPUs is not valid. Example: 0-3,8</source>
        <translation>De lijst met CPU&apos;s is niet geldig. Voorbeeld: 0-3,8</translation>
    </message>
    <message>
        <source>The scheduling was changed until the process ends.</source>
        <translation>De scheduling is gewijzigd totdat het proces eindigt.</translation>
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
        <translation>Over Linux Kernel Explorer</translation>
    </message>
    <message>
        <source>Version %1</source>
        <translation>Versie %1</translation>
    </message>
    <message>
        <source>Observes, analyzes and tunes the Linux kernel.</source>
        <translation>Observeert, analyseert en stelt de Linux-kernel af.</translation>
    </message>
    <message>
        <source>Source code on GitHub</source>
        <translation>Broncode op GitHub</translation>
    </message>
    <message>
        <source>MIT license</source>
        <translation>MIT-licentie</translation>
    </message>
    <message>
        <source>Tux, the Linux mascot, was drawn by Larry Ewing with The GIMP.</source>
        <translation>Tux, de Linux-mascotte, is door Larry Ewing getekend met The GIMP.</translation>
    </message>
</context>
<context>
    <name>lke::AuditPage</name>
    <message>
        <source>System audit</source>
        <translation>Systeemaudit</translation>
    </message>
    <message>
        <source>Looks at the processes, the memory, the disks and the network, then proposes settings adapted to this computer.</source>
        <translation>Bekijkt de processen, het geheugen, de schijven en het netwerk en stelt daarna instellingen voor die bij deze computer passen.</translation>
    </message>
    <message>
        <source>Setting</source>
        <translation>Instelling</translation>
    </message>
    <message>
        <source>Current</source>
        <translation>Huidig</translation>
    </message>
    <message>
        <source>Proposed</source>
        <translation>Voorgesteld</translation>
    </message>
    <message>
        <source>Kept after a reboot</source>
        <translation>Behouden na herstart</translation>
    </message>
    <message>
        <source>Apply the selection…</source>
        <translation>Selectie toepassen…</translation>
    </message>
    <message>
        <source>Audit again</source>
        <translation>Opnieuw controleren</translation>
    </message>
    <message>
        <source>Repeats the audit with the present activity</source>
        <translation>Herhaalt de audit met de huidige activiteit</translation>
    </message>
    <message>
        <source>Recommendation</source>
        <translation>Aanbeveling</translation>
    </message>
    <message>
        <source>Measured</source>
        <translation>Gemeten</translation>
    </message>
    <message>
        <source>Recommendations</source>
        <translation>Aanbevelingen</translation>
    </message>
    <message>
        <source>Nothing is changed without your confirmation. You can choose to keep the settings after a reboot.</source>
        <translation>Zonder uw bevestiging wordt niets gewijzigd. U kunt ervoor kiezen de instellingen na een herstart te behouden.</translation>
    </message>
    <message>
        <source>Audit in progress…</source>
        <translation>Audit bezig…</translation>
    </message>
    <message>
        <source>%1 recommendations, %2 of which can be applied here.</source>
        <translation>%1 aanbevelingen, waarvan %2 hier kunnen worden toegepast.</translation>
    </message>
    <message>
        <source>possible</source>
        <translation>mogelijk</translation>
    </message>
    <message>
        <source>impossible: its name can change</source>
        <translation>onmogelijk: naam kan veranderen</translation>
    </message>
    <message>
        <source>Process %1</source>
        <translation>Proces %1</translation>
    </message>
    <message>
        <source>until the process ends</source>
        <translation>totdat het proces eindigt</translation>
    </message>
</context>
<context>
    <name>lke::BottlenecksPage</name>
    <message>
        <source>Bottlenecks</source>
        <translation>Knelpunten</translation>
    </message>
    <message>
        <source>What limits the computer now, for games, for real time and for servers.</source>
        <translation>Wat de computer nu beperkt, voor games, realtime en servers.</translation>
    </message>
    <message>
        <source>Resource</source>
        <translation>Resource</translation>
    </message>
    <message>
        <source>Utilization</source>
        <translation>Benutting</translation>
    </message>
    <message>
        <source>Saturation</source>
        <translation>Verzadiging</translation>
    </message>
    <message>
        <source>Errors</source>
        <translation>Fouten</translation>
    </message>
    <message>
        <source>Check</source>
        <translation>Controle</translation>
    </message>
    <message>
        <source>State</source>
        <translation>Toestand</translation>
    </message>
    <message>
        <source>Advice</source>
        <translation>Advies</translation>
    </message>
    <message>
        <source>Measure</source>
        <translation>Meten</translation>
    </message>
    <message>
        <source>USE method</source>
        <translation>USE-methode</translation>
    </message>
    <message>
        <source>Utilization, saturation and errors of every resource.</source>
        <translation>Benutting, verzadiging en fouten van elke resource.</translation>
    </message>
    <message>
        <source>Live analysis</source>
        <translation>Live-analyse</translation>
    </message>
    <message>
        <source>Correct…</source>
        <translation>Corrigeren…</translation>
    </message>
    <message>
        <source>Readiness</source>
        <translation>Gereedheid</translation>
    </message>
    <message>
        <source>Measures the wake-up latency, the context switches, the memory and the processors for about six seconds. Close the other programs for a reliable result.</source>
        <translation>Meet ongeveer zes seconden lang de wake-uplatentie, de contextwisselingen, het geheugen en de processors. Sluit de andere programma&apos;s voor een betrouwbaar resultaat.</translation>
    </message>
    <message>
        <source>Measurements</source>
        <translation>Metingen</translation>
    </message>
    <message>
        <source>Limiting factor: %1</source>
        <translation>Beperkende factor: %1</translation>
    </message>
    <message>
        <source>No bottleneck at the moment</source>
        <translation>Momenteel geen knelpunt</translation>
    </message>
    <message>
        <source>Open this parameter</source>
        <translation>Deze parameter openen</translation>
    </message>
    <message>
        <source>%1 % of the checks are satisfied</source>
        <translation>%1 % van de controles is in orde</translation>
    </message>
    <message>
        <source>Wake-up latency, median</source>
        <translation>Wake-uplatentie, mediaan</translation>
    </message>
    <message>
        <source>Wake-up latency, 99 %</source>
        <translation>Wake-uplatentie, 99 %</translation>
    </message>
    <message>
        <source>A frame lasts 16.7 ms at 60 Hz, and 6.9 ms at 144 Hz.</source>
        <translation>Een frame duurt 16,7 ms bij 60 Hz en 6,9 ms bij 144 Hz.</translation>
    </message>
    <message>
        <source>Wake-up latency, maximum</source>
        <translation>Wake-uplatentie, maximum</translation>
    </message>
    <message>
        <source>Policy of the measurement</source>
        <translation>Beleid van de meting</translation>
    </message>
    <message>
        <source>Context switch</source>
        <translation>Contextwisseling</translation>
    </message>
    <message>
        <source>Memory copy, one thread</source>
        <translation>Geheugenkopie, één thread</translation>
    </message>
    <message>
        <source>Speed with %1 threads</source>
        <translation>Snelheid met %1 threads</translation>
    </message>
    <message>
        <source>%1 times one thread</source>
        <translation>%1 keer één thread</translation>
    </message>
</context>
<context>
    <name>lke::Chart</name>
    <message>
        <source>Waiting for data</source>
        <translation>Wachten op gegevens</translation>
    </message>
</context>
<context>
    <name>lke::DevicesPage</name>
    <message>
        <source>Devices</source>
        <translation>Apparaten</translation>
    </message>
    <message>
        <source>Nodes of /dev: the driver behind each one, and the udev rules that configure it.</source>
        <translation>Nodes van /dev: het stuurprogramma achter elke node en de udev-regels die hem configureren.</translation>
    </message>
    <message>
        <source>Device</source>
        <translation>Apparaat</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>Type</translation>
    </message>
    <message>
        <source>Number</source>
        <translation>Nummer</translation>
    </message>
    <message>
        <source>Subsystem</source>
        <translation>Subsysteem</translation>
    </message>
    <message>
        <source>Driver</source>
        <translation>Stuurprogramma</translation>
    </message>
    <message>
        <source>Module</source>
        <translation>Module</translation>
    </message>
    <message>
        <source>Owner</source>
        <translation>Eigenaar</translation>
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
        <translation>Van toepassing</translation>
    </message>
    <message>
        <source>Content</source>
        <translation>Inhoud</translation>
    </message>
    <message>
        <source>Open the module</source>
        <translation>Module openen</translation>
    </message>
    <message>
        <source>Refresh</source>
        <translation>Vernieuwen</translation>
    </message>
    <message>
        <source>udev rules</source>
        <translation>udev-regels</translation>
    </message>
    <message>
        <source>udev properties</source>
        <translation>udev-eigenschappen</translation>
    </message>
    <message>
        <source>block</source>
        <translation>blok</translation>
    </message>
    <message>
        <source>character</source>
        <translation>teken</translation>
    </message>
    <message>
        <source>built in the kernel, or virtual device</source>
        <translation>ingebouwd in de kernel, of virtueel apparaat</translation>
    </message>
    <message>
        <source>The major number selects the driver, and the minor number the device.</source>
        <translation>Het major-nummer kiest het stuurprogramma, en het minor-nummer het apparaat.</translation>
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
        <translation>misschien</translation>
    </message>
    <message>
        <source>One condition runs a program or depends on the event: only udev can evaluate it.</source>
        <translation>Een voorwaarde voert een programma uit of hangt af van de gebeurtenis: alleen udev kan ze evalueren.</translation>
    </message>
</context>
<context>
    <name>lke::ExplorerPage</name>
    <message>
        <source>Explorer</source>
        <translation>Verkenner</translation>
    </message>
    <message>
        <source>Walk through /proc and /sys: each file is explained, and its changes are highlighted.</source>
        <translation>Blader door /proc en /sys: elk bestand wordt uitgelegd en de wijzigingen worden gemarkeerd.</translation>
    </message>
    <message>
        <source>Result</source>
        <translation>Resultaat</translation>
    </message>
    <message>
        <source>Follow the changes</source>
        <translation>Wijzigingen volgen</translation>
    </message>
    <message>
        <source>Change this parameter</source>
        <translation>Parameter wijzigen</translation>
    </message>
    <message>
        <source>Open this parameter</source>
        <translation>Deze parameter openen</translation>
    </message>
    <message>
        <source>Surprise me</source>
        <translation>Verras me</translation>
    </message>
    <message>
        <source>Shows a file that you may not know</source>
        <translation>Toont een bestand dat u misschien niet kent</translation>
    </message>
    <message>
        <source>Path</source>
        <translation>Pad</translation>
    </message>
    <message>
        <source>Find a name below the selected directory</source>
        <translation>Zoek een naam onder de geselecteerde map</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>Zoeken</translation>
    </message>
    <message>
        <source>Directories</source>
        <translation>Mappen</translation>
    </message>
    <message>
        <source>Processes and state of the kernel</source>
        <translation>Processen en toestand van de kernel</translation>
    </message>
    <message>
        <source>Devices, drivers and modules</source>
        <translation>Apparaten, stuurprogramma&apos;s en modules</translation>
    </message>
    <message>
        <source>What is it?</source>
        <translation>Wat is dit?</translation>
    </message>
    <message>
        <source>%1 does not exist on this computer.</source>
        <translation>%1 bestaat niet op deze computer.</translation>
    </message>
    <message>
        <source>No explanation is available for this file.</source>
        <translation>Er is geen uitleg beschikbaar voor dit bestand.</translation>
    </message>
    <message>
        <source>Directory, %1 entries</source>
        <translation>Map, %1 items</translation>
    </message>
    <message>
        <source>%1 read, mode %2%3</source>
        <translation>%1 gelezen, modus %2%3</translation>
    </message>
    <message>
        <source>, shortened</source>
        <translation>, ingekort</translation>
    </message>
    <message>
        <source>Search in %1…</source>
        <translation>Zoeken in %1…</translation>
    </message>
    <message>
        <source>%1 results</source>
        <translation>%1 resultaten</translation>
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
        <translation>Elk onderdeel dat de kernel kent, met zijn stuurprogramma en module.</translation>
    </message>
    <message>
        <source>Open the module</source>
        <translation>Module openen</translation>
    </message>
    <message>
        <source>Explore in /sys</source>
        <translation>Bekijken in /sys</translation>
    </message>
    <message>
        <source>By component</source>
        <translation>Per onderdeel</translation>
    </message>
    <message>
        <source>By kernel module</source>
        <translation>Per kernelmodule</translation>
    </message>
    <message>
        <source>Grouping</source>
        <translation>Groepering</translation>
    </message>
    <message>
        <source>Export</source>
        <translation>Exporteren</translation>
    </message>
    <message>
        <source>Saves the complete inventory as Markdown</source>
        <translation>Slaat de volledige inventaris op als Markdown</translation>
    </message>
    <message>
        <source>Read the firmware tables</source>
        <translation>Firmwaretabellen lezen</translation>
    </message>
    <message>
        <source>The memory slots and serial numbers need administrator rights</source>
        <translation>De geheugenslots en serienummers vereisen beheerdersrechten</translation>
    </message>
    <message>
        <source>Search in the names and properties</source>
        <translation>Zoeken in de namen en eigenschappen</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>Zoeken</translation>
    </message>
    <message>
        <source>Component</source>
        <translation>Onderdeel</translation>
    </message>
    <message>
        <source>Driver</source>
        <translation>Stuurprogramma</translation>
    </message>
    <message>
        <source>Address</source>
        <translation>Adres</translation>
    </message>
    <message>
        <source>The file could not be written.</source>
        <translation>Het bestand kon niet worden geschreven.</translation>
    </message>
    <message>
        <source>Without driver</source>
        <translation>Zonder stuurprogramma</translation>
    </message>
    <message>
        <source>%1 (built in the kernel)</source>
        <translation>%1 (ingebouwd in de kernel)</translation>
    </message>
    <message>
        <source>Module</source>
        <translation>Module</translation>
    </message>
</context>
<context>
    <name>lke::KernelMap</name>
    <message>
        <source>Map of the kernel</source>
        <translation>Kaart van de kernel</translation>
    </message>
</context>
<context>
    <name>lke::LogPage</name>
    <message>
        <source>Kernel log</source>
        <translation>Kernellog</translation>
    </message>
    <message>
        <source>Messages in real time, as dmesg -w, and messages of the boot.</source>
        <translation>Berichten in realtime, zoals dmesg -w, en berichten van het opstarten.</translation>
    </message>
    <message>
        <source>Pause</source>
        <translation>Pauzeren</translation>
    </message>
    <message>
        <source>Stops the scrolling</source>
        <translation>Stopt het scrollen</translation>
    </message>
    <message>
        <source>Time (s)</source>
        <translation>Tijd (s)</translation>
    </message>
    <message>
        <source>Level</source>
        <translation>Niveau</translation>
    </message>
    <message>
        <source>Source</source>
        <translation>Bron</translation>
    </message>
    <message>
        <source>Recognized</source>
        <translation>Herkend</translation>
    </message>
    <message>
        <source>Message</source>
        <translation>Bericht</translation>
    </message>
    <message>
        <source>Live</source>
        <translation>Live</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>Zoeken</translation>
    </message>
    <message>
        <source>word, &quot;exact words&quot;, -excluded, /regular expression/, level&lt;=warn, source:usb, is:oom, after:12.5, before:60</source>
        <translation>word, &quot;exact words&quot;, -excluded, /regular expression/, level&lt;=warn, source:usb, is:oom, after:12.5, before:60</translation>
    </message>
    <message>
        <source>Errors</source>
        <translation>Fouten</translation>
    </message>
    <message>
        <source>Warnings</source>
        <translation>Waarschuwingen</translation>
    </message>
    <message>
        <source>Out of memory</source>
        <translation>Geheugen op</translation>
    </message>
    <message>
        <source>Firmware</source>
        <translation>Firmware</translation>
    </message>
    <message>
        <source>Denied</source>
        <translation>Geweigerd</translation>
    </message>
    <message>
        <source>Everything</source>
        <translation>Alles</translation>
    </message>
    <message>
        <source>The kernel log is reserved to the administrator on this computer. Add your account to the group adm or systemd-journal, or run this program as an administrator.</source>
        <translation>Het kernellog is op deze computer voorbehouden aan de beheerder. Voeg uw account toe aan de groep adm of systemd-journal, of voer dit programma uit als beheerder.</translation>
    </message>
</context>
<context>
    <name>lke::MainWindow</name>
    <message>
        <source>Overview</source>
        <translation>Overzicht</translation>
    </message>
    <message>
        <source>System audit</source>
        <translation>Systeemaudit</translation>
    </message>
    <message>
        <source>Bottlenecks</source>
        <translation>Knelpunten</translation>
    </message>
    <message>
        <source>Performance</source>
        <translation>Prestaties</translation>
    </message>
    <message>
        <source>Processes</source>
        <translation>Processen</translation>
    </message>
    <message>
        <source>Scheduler</source>
        <translation>Scheduler</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>Geheugen</translation>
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
        <translation>Apparaten</translation>
    </message>
    <message>
        <source>Modules</source>
        <translation>Modules</translation>
    </message>
    <message>
        <source>Explorer</source>
        <translation>Verkenner</translation>
    </message>
    <message>
        <source>Kernel log</source>
        <translation>Kernellog</translation>
    </message>
    <message>
        <source>Tracing</source>
        <translation>Tracing</translation>
    </message>
    <message>
        <source>Security</source>
        <translation>Beveiliging</translation>
    </message>
    <message>
        <source>Settings</source>
        <translation>Instellingen</translation>
    </message>
    <message>
        <source>Navigation</source>
        <translation>Navigatie</translation>
    </message>
    <message>
        <source>About</source>
        <translation>Over</translation>
    </message>
    <message>
        <source>Version, license and source code</source>
        <translation>Versie, licentie en broncode</translation>
    </message>
</context>
<context>
    <name>lke::MemoryPage</name>
    <message>
        <source>Memory</source>
        <translation>Geheugen</translation>
    </message>
    <message>
        <source>Physical memory, virtual memory, MMU and allocators of the kernel.</source>
        <translation>Fysiek geheugen, virtueel geheugen, MMU en allocators van de kernel.</translation>
    </message>
    <message>
        <source>Node</source>
        <translation>Node</translation>
    </message>
    <message>
        <source>Zone</source>
        <translation>Zone</translation>
    </message>
    <message>
        <source>Free</source>
        <translation>Vrij</translation>
    </message>
    <message>
        <source>Largest block</source>
        <translation>Grootste blok</translation>
    </message>
    <message>
        <source>Fragmentation for 2 MiB</source>
        <translation>Fragmentatie voor 2 MiB</translation>
    </message>
    <message>
        <source>Free blocks by size (4 KiB, 8 KiB, …)</source>
        <translation>Vrije blokken per grootte (4 KiB, 8 KiB, …)</translation>
    </message>
    <message>
        <source>PID</source>
        <translation>PID</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Naam</translation>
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
        <translation>Actieve objecten</translation>
    </message>
    <message>
        <source>Objects</source>
        <translation>Objecten</translation>
    </message>
    <message>
        <source>Object size</source>
        <translation>Objectgrootte</translation>
    </message>
    <message>
        <source>Read as administrator</source>
        <translation>Als beheerder lezen</translation>
    </message>
    <message>
        <source>Use of the physical memory</source>
        <translation>Gebruik van het fysieke geheugen</translation>
    </message>
    <message>
        <source>Activity</source>
        <translation>Activiteit</translation>
    </message>
    <message>
        <source>Virtual memory and swap</source>
        <translation>Virtueel geheugen en swap</translation>
    </message>
    <message>
        <source>MMU and pages</source>
        <translation>MMU en pagina&apos;s</translation>
    </message>
    <message>
        <source>Buddy allocator</source>
        <translation>Buddy-allocator</translation>
    </message>
    <message>
        <source>The kernel needs contiguous blocks. A high fragmentation prevents huge pages.</source>
        <translation>De kernel heeft aaneengesloten blokken nodig. Een hoge fragmentatie verhindert huge pages.</translation>
    </message>
    <message>
        <source>Synthesis</source>
        <translation>Samenvatting</translation>
    </message>
    <message>
        <source>Refresh</source>
        <translation>Vernieuwen</translation>
    </message>
    <message>
        <source>Processes</source>
        <translation>Processen</translation>
    </message>
    <message>
        <source>Caches of the objects of the kernel: inodes, directory entries, sockets… Only the administrator can read them.</source>
        <translation>Caches van de kernelobjecten: inodes, mapitems, sockets… Alleen de beheerder kan ze lezen.</translation>
    </message>
    <message>
        <source>Kernel objects</source>
        <translation>Kernelobjecten</translation>
    </message>
    <message>
        <source>Programs</source>
        <translation>Programma&apos;s</translation>
    </message>
    <message>
        <source>Files in cache</source>
        <translation>Bestanden in cache</translation>
    </message>
    <message>
        <source>Shared memory</source>
        <translation>Gedeeld geheugen</translation>
    </message>
    <message>
        <source>Buffers</source>
        <translation>Buffers</translation>
    </message>
    <message>
        <source>Page tables</source>
        <translation>Paginatabellen</translation>
    </message>
    <message>
        <source>Kernel stacks</source>
        <translation>Kernelstacks</translation>
    </message>
    <message>
        <source>Available</source>
        <translation>Beschikbaar</translation>
    </message>
    <message>
        <source>Total</source>
        <translation>Totaal</translation>
    </message>
    <message>
        <source>Page faults</source>
        <translation>Page faults</translation>
    </message>
    <message>
        <source>Normal: the memory is given at the first access.</source>
        <translation>Normaal: het geheugen wordt bij de eerste toegang toegewezen.</translation>
    </message>
    <message>
        <source>Major faults</source>
        <translation>Major faults</translation>
    </message>
    <message>
        <source>The page had to be read from a disk.</source>
        <translation>De pagina moest van een schijf worden gelezen.</translation>
    </message>
    <message>
        <source>Read from the swap</source>
        <translation>Gelezen uit de swap</translation>
    </message>
    <message>
        <source>Written to the swap</source>
        <translation>Geschreven naar de swap</translation>
    </message>
    <message>
        <source>Waiting to be written</source>
        <translation>Wacht op schrijven</translation>
    </message>
    <message>
        <source>Pressure, 10 s</source>
        <translation>Druk, 10 s</translation>
    </message>
    <message>
        <source>not available</source>
        <translation>niet beschikbaar</translation>
    </message>
    <message>
        <source>Processes killed (OOM)</source>
        <translation>Beëindigde processen (OOM)</translation>
    </message>
    <message>
        <source>Since the boot.</source>
        <translation>Sinds het opstarten.</translation>
    </message>
    <message>
        <source>Swap used</source>
        <translation>Gebruikte swap</translation>
    </message>
    <message>
        <source>Also in memory</source>
        <translation>Ook in geheugen</translation>
    </message>
    <message>
        <source>Promised memory</source>
        <translation>Toegezegd geheugen</translation>
    </message>
    <message>
        <source>Memory that the programs asked for, and the limit when vm.overcommit_memory is 2.</source>
        <translation>Geheugen waar de programma&apos;s om hebben gevraagd, en de limiet wanneer vm.overcommit_memory 2 is.</translation>
    </message>
    <message>
        <source>vmalloc</source>
        <translation>vmalloc</translation>
    </message>
    <message>
        <source>Active / inactive programs</source>
        <translation>Actieve / inactieve programma&apos;s</translation>
    </message>
    <message>
        <source>Active / inactive files</source>
        <translation>Actieve / inactieve bestanden</translation>
    </message>
    <message>
        <source>Locked</source>
        <translation>Vergrendeld</translation>
    </message>
    <message>
        <source>Address sizes</source>
        <translation>Adresgroottes</translation>
    </message>
    <message>
        <source>The virtual size gives the number of levels: 48 bits use 4 levels, and 57 bits use 5.</source>
        <translation>De virtuele grootte bepaalt het aantal niveaus: 48 bits gebruiken 4 niveaus en 57 bits gebruiken er 5.</translation>
    </message>
    <message>
        <source>TLB</source>
        <translation>TLB</translation>
    </message>
    <message>
        <source>Mapped with 4 KiB</source>
        <translation>Gemapt met 4 KiB</translation>
    </message>
    <message>
        <source>Linear mapping of the physical memory by the kernel. Larger pages need fewer TLB entries.</source>
        <translation>Lineaire mapping van het fysieke geheugen door de kernel. Grotere pagina&apos;s vragen minder TLB-items.</translation>
    </message>
    <message>
        <source>Mapped with 2 MiB</source>
        <translation>Gemapt met 2 MiB</translation>
    </message>
    <message>
        <source>Mapped with 1 GiB</source>
        <translation>Gemapt met 1 GiB</translation>
    </message>
    <message>
        <source>Transparent huge pages</source>
        <translation>Transparent huge pages</translation>
    </message>
    <message>
        <source>Reserved huge pages</source>
        <translation>Gereserveerde huge pages</translation>
    </message>
    <message>
        <source>%1, of which %2 free</source>
        <translation>%1, waarvan %2 vrij</translation>
    </message>
    <message>
        <source>Reading…</source>
        <translation>Bezig met lezen…</translation>
    </message>
    <message>
        <source>Real use of these processes (sum of the PSS): %1. %2 processes of other users are not readable.</source>
        <translation>Werkelijk gebruik van deze processen (som van de PSS): %1. %2 processen van andere gebruikers zijn niet leesbaar.</translation>
    </message>
</context>
<context>
    <name>lke::ModuleGraph</name>
    <message>
        <source>Dependency graph</source>
        <translation>Afhankelijkheidsgraaf</translation>
    </message>
</context>
<context>
    <name>lke::ModulesPage</name>
    <message>
        <source>Modules</source>
        <translation>Modules</translation>
    </message>
    <message>
        <source>Loaded modules, with their parameters and their dependencies.</source>
        <translation>Geladen modules, met hun parameters en afhankelijkheden.</translation>
    </message>
    <message>
        <source>Module</source>
        <translation>Module</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Grootte</translation>
    </message>
    <message>
        <source>Uses</source>
        <translation>Gebruikt</translation>
    </message>
    <message>
        <source>Needs</source>
        <translation>Vereist</translation>
    </message>
    <message>
        <source>Used by</source>
        <translation>Gebruikt door</translation>
    </message>
    <message>
        <source>State</source>
        <translation>Toestand</translation>
    </message>
    <message>
        <source>Parameter</source>
        <translation>Parameter</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>Waarde</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>Type</translation>
    </message>
    <message>
        <source>Can be changed</source>
        <translation>Wijzigbaar</translation>
    </message>
    <message>
        <source>Description</source>
        <translation>Beschrijving</translation>
    </message>
    <message>
        <source>Every module</source>
        <translation>Alle modules</translation>
    </message>
    <message>
        <source>Refresh</source>
        <translation>Vernieuwen</translation>
    </message>
    <message>
        <source>Load a module…</source>
        <translation>Module laden…</translation>
    </message>
    <message>
        <source>Unload…</source>
        <translation>Ontladen…</translation>
    </message>
    <message>
        <source>An arrow goes from a module to the one it needs. Drag to move, use the wheel to zoom, and double-click to select.</source>
        <translation>Een pijl loopt van een module naar de module die ze nodig heeft. Sleep om te verplaatsen, gebruik het wiel om te zoomen en dubbelklik om te selecteren.</translation>
    </message>
    <message>
        <source>Dependency graph</source>
        <translation>Afhankelijkheidsgraaf</translation>
    </message>
    <message>
        <source>Parameters</source>
        <translation>Parameters</translation>
    </message>
    <message>
        <source>Information</source>
        <translation>Informatie</translation>
    </message>
    <message>
        <source>O: outside of the kernel tree, P: proprietary, E: not signed</source>
        <translation>O: buiten de kerneltree, P: propriëtair, E: niet ondertekend</translation>
    </message>
    <message>
        <source>while loaded</source>
        <translation>terwijl geladen</translation>
    </message>
    <message>
        <source>at the load</source>
        <translation>bij het laden</translation>
    </message>
    <message>
        <source>File</source>
        <translation>Bestand</translation>
    </message>
    <message>
        <source>Version</source>
        <translation>Versie</translation>
    </message>
    <message>
        <source>License</source>
        <translation>Licentie</translation>
    </message>
    <message>
        <source>Author</source>
        <translation>Auteur</translation>
    </message>
    <message>
        <source>Signed by</source>
        <translation>Ondertekend door</translation>
    </message>
    <message>
        <source>Firmware</source>
        <translation>Firmware</translation>
    </message>
    <message>
        <source>Load options</source>
        <translation>Laadopties</translation>
    </message>
    <message>
        <source>Devices</source>
        <translation>Apparaten</translation>
    </message>
    <message>
        <source>Load a module</source>
        <translation>Een module laden</translation>
    </message>
    <message>
        <source>Name of the module, then its parameters if necessary:</source>
        <translation>Naam van de module, en zo nodig de parameters:</translation>
    </message>
    <message>
        <source>%1 is in use, so the kernel would refuse.</source>
        <translation>%1 is in gebruik, dus de kernel zou weigeren.</translation>
    </message>
    <message>
        <source>Unload a module</source>
        <translation>Een module ontladen</translation>
    </message>
    <message>
        <source>The devices driven by %1 will stop working until the module is loaded again.</source>
        <translation>De apparaten die door %1 worden aangestuurd, werken niet meer totdat de module opnieuw wordt geladen.</translation>
    </message>
</context>
<context>
    <name>lke::OverviewPage</name>
    <message>
        <source>Overview</source>
        <translation>Overzicht</translation>
    </message>
    <message>
        <source>Map of the running kernel. Select a brick to inspect it, and double-click to open its page.</source>
        <translation>Kaart van de draaiende kernel. Selecteer een bouwsteen om hem te inspecteren en dubbelklik om zijn pagina te openen.</translation>
    </message>
    <message>
        <source>Processor</source>
        <translation>Processor</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>Geheugen</translation>
    </message>
    <message>
        <source>Busiest disk</source>
        <translation>Drukste schijf</translation>
    </message>
    <message>
        <source>Graphics</source>
        <translation>Grafisch</translation>
    </message>
    <message>
        <source>Context switches</source>
        <translation>Contextwisselingen</translation>
    </message>
    <message>
        <source>Limiting factor</source>
        <translation>Beperkende factor</translation>
    </message>
    <message>
        <source>Kernel sources: %1</source>
        <translation>Kernelbronnen: %1</translation>
    </message>
    <message>
        <source>Details</source>
        <translation>Details</translation>
    </message>
    <message>
        <source>Parameters</source>
        <translation>Parameters</translation>
    </message>
    <message>
        <source>load %1</source>
        <translation>belasting %1</translation>
    </message>
    <message>
        <source>of %1</source>
        <translation>van %1</translation>
    </message>
    <message>
        <source>not detected</source>
        <translation>niet gedetecteerd</translation>
    </message>
    <message>
        <source>%1 running</source>
        <translation>%1 actief</translation>
    </message>
    <message>
        <source>no bottleneck</source>
        <translation>geen knelpunt</translation>
    </message>
    <message>
        <source>%1 bottleneck(s)</source>
        <translation>%1 knelpunt(en)</translation>
    </message>
</context>
<context>
    <name>lke::PerformancePage</name>
    <message>
        <source>Performance</source>
        <translation>Prestaties</translation>
    </message>
    <message>
        <source>Live activity of the processors, the memory, the disks, the network and the graphics.</source>
        <translation>Live-activiteit van de processors, het geheugen, de schijven, het netwerk en de grafische kaart.</translation>
    </message>
    <message>
        <source>Processor</source>
        <translation>Processor</translation>
    </message>
    <message>
        <source>User</source>
        <translation>User</translation>
    </message>
    <message>
        <source>System</source>
        <translation>Systeem</translation>
    </message>
    <message>
        <source>I/O wait</source>
        <translation>I/O-wachttijd</translation>
    </message>
    <message>
        <source>Pressure: time lost waiting</source>
        <translation>Druk: tijd verloren door wachten</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>Geheugen</translation>
    </message>
    <message>
        <source>Disk</source>
        <translation>Schijf</translation>
    </message>
    <message>
        <source>Used</source>
        <translation>Gebruikt</translation>
    </message>
    <message>
        <source>Swap</source>
        <translation>Swap</translation>
    </message>
    <message>
        <source>Scheduler and interrupts</source>
        <translation>Scheduler en interrupts</translation>
    </message>
    <message>
        <source>Context switches</source>
        <translation>Contextwisselingen</translation>
    </message>
    <message>
        <source>Interrupts</source>
        <translation>Interrupts</translation>
    </message>
    <message>
        <source>Disk throughput</source>
        <translation>Schijfdoorvoer</translation>
    </message>
    <message>
        <source>Read</source>
        <translation>Lezen</translation>
    </message>
    <message>
        <source>Write</source>
        <translation>Schrijven</translation>
    </message>
    <message>
        <source>Disk latency</source>
        <translation>Schijflatentie</translation>
    </message>
    <message>
        <source>Slowest disk</source>
        <translation>Traagste schijf</translation>
    </message>
    <message>
        <source>Network throughput</source>
        <translation>Netwerkdoorvoer</translation>
    </message>
    <message>
        <source>Received</source>
        <translation>Ontvangen</translation>
    </message>
    <message>
        <source>Sent</source>
        <translation>Verzonden</translation>
    </message>
    <message>
        <source>Graphics</source>
        <translation>Grafisch</translation>
    </message>
    <message>
        <source>Load of each processor</source>
        <translation>Belasting per processor</translation>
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
        <translation>Laatste uur</translation>
    </message>
    <message>
        <source>Last 6 hours</source>
        <translation>Laatste 6 uur</translation>
    </message>
    <message>
        <source>Last day</source>
        <translation>Laatste dag</translation>
    </message>
    <message>
        <source>Last week</source>
        <translation>Laatste week</translation>
    </message>
    <message>
        <source>Period</source>
        <translation>Periode</translation>
    </message>
    <message>
        <source>Load</source>
        <translation>Belasting</translation>
    </message>
    <message>
        <source>Throughput</source>
        <translation>Doorvoer</translation>
    </message>
    <message>
        <source>Network</source>
        <translation>Netwerk</translation>
    </message>
    <message>
        <source>History</source>
        <translation>Geschiedenis</translation>
    </message>
</context>
<context>
    <name>lke::ProcessesPage</name>
    <message>
        <source>Processes</source>
        <translation>Processen</translation>
    </message>
    <message>
        <source>Activity, scheduling and memory of every process.</source>
        <translation>Activiteit, scheduling en geheugen van elk proces.</translation>
    </message>
    <message>
        <source>PID</source>
        <translation>PID</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Naam</translation>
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
        <translation>Geheugen</translation>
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
        <translation>Toestand</translation>
    </message>
    <message>
        <source>Policy</source>
        <translation>Beleid</translation>
    </message>
    <message>
        <source>Priority</source>
        <translation>Prioriteit</translation>
    </message>
    <message>
        <source>Switches/s</source>
        <translation>Wissel./s</translation>
    </message>
    <message>
        <source>Wait ms/s</source>
        <translation>Wacht ms/s</translation>
    </message>
    <message>
        <source>Command</source>
        <translation>Opdracht</translation>
    </message>
    <message>
        <source>Address</source>
        <translation>Adres</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Grootte</translation>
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
        <translation>Anoniem</translation>
    </message>
    <message>
        <source>Huge pages</source>
        <translation>Huge pages</translation>
    </message>
    <message>
        <source>Locked</source>
        <translation>Vergrendeld</translation>
    </message>
    <message>
        <source>Rights</source>
        <translation>Rechten</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>Type</translation>
    </message>
    <message>
        <source>Mapping</source>
        <translation>Mapping</translation>
    </message>
    <message>
        <source>Voluntary switches</source>
        <translation>Vrijwillige wissels</translation>
    </message>
    <message>
        <source>Forced switches</source>
        <translation>Gedwongen wissels</translation>
    </message>
    <message>
        <source>Allowed CPUs</source>
        <translation>Toegestane CPU&apos;s</translation>
    </message>
    <message>
        <source>Kernel threads</source>
        <translation>Kernelthreads</translation>
    </message>
    <message>
        <source>Read as administrator</source>
        <translation>Als beheerder lezen</translation>
    </message>
    <message>
        <source>Scheduling…</source>
        <translation>Scheduling…</translation>
    </message>
    <message>
        <source>Memory summary</source>
        <translation>Geheugenoverzicht</translation>
    </message>
    <message>
        <source>Memory areas</source>
        <translation>Geheugengebieden</translation>
    </message>
    <message>
        <source>Scheduling</source>
        <translation>Scheduling</translation>
    </message>
    <message>
        <source>The MMU walks one table for each level, then adds the offset. Select a memory area, or type an address.</source>
        <translation>De MMU doorloopt één tabel per niveau en telt daarna de offset erbij op. Selecteer een geheugengebied of typ een adres.</translation>
    </message>
    <message>
        <source>Virtual address</source>
        <translation>Virtueel adres</translation>
    </message>
    <message>
        <source>Address translation</source>
        <translation>Adresvertaling</translation>
    </message>
    <message>
        <source>Nice value</source>
        <translation>Nice-waarde</translation>
    </message>
    <message>
        <source>From -20, the most favorable, to 19.</source>
        <translation>Van -20, de gunstigste, tot 19.</translation>
    </message>
    <message>
        <source>Real-time priority</source>
        <translation>Realtimeprioriteit</translation>
    </message>
    <message>
        <source>none</source>
        <translation>geen</translation>
    </message>
    <message>
        <source>Last CPU</source>
        <translation>Laatste CPU</translation>
    </message>
    <message>
        <source>The process waited for something.</source>
        <translation>Het proces wachtte op iets.</translation>
    </message>
    <message>
        <source>The scheduler took the processor away.</source>
        <translation>De scheduler nam de processor af.</translation>
    </message>
    <message>
        <source>Total time spent waiting</source>
        <translation>Totale wachttijd</translation>
    </message>
    <message>
        <source>Page faults</source>
        <translation>Page faults</translation>
    </message>
    <message>
        <source>%1 minor, %2 major</source>
        <translation>%1 minor, %2 major</translation>
    </message>
    <message>
        <source>A kernel thread has no memory of its own.</source>
        <translation>Een kernelthread heeft geen eigen geheugen.</translation>
    </message>
    <message>
        <source>VSS: virtual size</source>
        <translation>VSS: virtuele grootte</translation>
    </message>
    <message>
        <source>Reserved addresses. Most of them may have no memory.</source>
        <translation>Gereserveerde adressen. De meeste hebben mogelijk geen geheugen.</translation>
    </message>
    <message>
        <source>RSS: resident size</source>
        <translation>RSS: residente grootte</translation>
    </message>
    <message>
        <source>Physical memory, with the shared pages counted in full.</source>
        <translation>Fysiek geheugen, met de gedeelde pagina&apos;s volledig meegeteld.</translation>
    </message>
    <message>
        <source>PSS: proportional size</source>
        <translation>PSS: proportionele grootte</translation>
    </message>
    <message>
        <source>Shared pages are divided by the number of processes. The sum over the processes is the real use.</source>
        <translation>Gedeelde pagina&apos;s worden gedeeld door het aantal processen. De som over de processen is het werkelijke gebruik.</translation>
    </message>
    <message>
        <source>USS: unique size</source>
        <translation>USS: unieke grootte</translation>
    </message>
    <message>
        <source>Memory that would be freed if the process ended.</source>
        <translation>Geheugen dat vrij zou komen als het proces eindigde.</translation>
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
        <translation>Niet aan een bestand gekoppeld.</translation>
    </message>
    <message>
        <source>mlock(2): never sent to the swap.</source>
        <translation>mlock(2): nooit naar de swap gestuurd.</translation>
    </message>
    <message>
        <source>Peak resident size</source>
        <translation>Piek residente grootte</translation>
    </message>
    <message>
        <source>Heap and data</source>
        <translation>Heap en data</translation>
    </message>
    <message>
        <source>Stack</source>
        <translation>Stack</translation>
    </message>
    <message>
        <source>Program code</source>
        <translation>Programmacode</translation>
    </message>
    <message>
        <source>Libraries</source>
        <translation>Bibliotheken</translation>
    </message>
    <message>
        <source>Page tables</source>
        <translation>Paginatabellen</translation>
    </message>
    <message>
        <source>Memory used by the MMU for this process.</source>
        <translation>Geheugen dat de MMU voor dit proces gebruikt.</translation>
    </message>
    <message>
        <source>entry %1 (bits %2 to %3)</source>
        <translation>item %1 (bits %2 tot %3)</translation>
    </message>
    <message>
        <source>Offset in the page</source>
        <translation>Offset in de pagina</translation>
    </message>
    <message>
        <source>State of the page</source>
        <translation>Toestand van de pagina</translation>
    </message>
    <message>
        <source>in memory</source>
        <translation>in geheugen</translation>
    </message>
    <message>
        <source>in the swap</source>
        <translation>in de swap</translation>
    </message>
    <message>
        <source>not allocated</source>
        <translation>niet toegewezen</translation>
    </message>
    <message>
        <source>Physical frame</source>
        <translation>Fysiek frame</translation>
    </message>
    <message>
        <source>hidden without administrator rights</source>
        <translation>verborgen zonder beheerdersrechten</translation>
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
        <translation>Run-queues, beleid en interrupts, met advies en vergelijkingen om de beste configuratie te kiezen.</translation>
    </message>
    <message>
        <source>State</source>
        <translation>Toestand</translation>
    </message>
    <message>
        <source>Advice</source>
        <translation>Advies</translation>
    </message>
    <message>
        <source>Compare process schedulers</source>
        <translation>Processchedulers vergelijken</translation>
    </message>
    <message>
        <source>Compare I/O schedulers</source>
        <translation>I/O-schedulers vergelijken</translation>
    </message>
    <message>
        <source>Tasks</source>
        <translation>Taken</translation>
    </message>
    <message>
        <source>Configuration</source>
        <translation>Configuratie</translation>
    </message>
    <message>
        <source>Change the parameters</source>
        <translation>Parameters wijzigen</translation>
    </message>
    <message>
        <source>Busy</source>
        <translation>Bezet</translation>
    </message>
    <message>
        <source>Wait ms/s</source>
        <translation>Wacht ms/s</translation>
    </message>
    <message>
        <source>Slices/s</source>
        <translation>Tijdslots/s</translation>
    </message>
    <message>
        <source>Mean slice</source>
        <translation>Gemiddeld tijdslot</translation>
    </message>
    <message>
        <source>Interrupt</source>
        <translation>Interrupt</translation>
    </message>
    <message>
        <source>Total</source>
        <translation>Totaal</translation>
    </message>
    <message>
        <source>Main CPU</source>
        <translation>Hoofd-CPU</translation>
    </message>
    <message>
        <source>Description</source>
        <translation>Beschrijving</translation>
    </message>
    <message>
        <source>Choose the use of the computer, and the program that must be fast: a game, an audio engine or a control loop.</source>
        <translation>Kies het gebruik van de computer en het programma dat snel moet zijn: een game, een audio-engine of een regellus.</translation>
    </message>
    <message>
        <source>Program</source>
        <translation>Programma</translation>
    </message>
    <message>
        <source>Correct…</source>
        <translation>Corrigeren…</translation>
    </message>
    <message>
        <source>Importance</source>
        <translation>Belang</translation>
    </message>
    <message>
        <source>Measured</source>
        <translation>Gemeten</translation>
    </message>
    <message>
        <source>Tries each I/O scheduler of the disk with direct reads and writes on a temporary file of 256 MiB, then restores the present one.</source>
        <translation>Probeert elke I/O-scheduler van de schijf met directe lees- en schrijfacties op een tijdelijk bestand van 256 MiB en herstelt daarna de huidige.</translation>
    </message>
    <message>
        <source>Loads every processor, and measures how late a task wakes up with each policy, preemption model, time slice and governor. The present settings are restored after each trial.</source>
        <translation>Belast elke processor en meet hoe laat een taak ontwaakt met elk beleid, preemptiemodel, tijdslot en governor. De huidige instellingen worden na elke proef hersteld.</translation>
    </message>
    <message>
        <source>Directory on the disk to test</source>
        <translation>Map op de te testen schijf</translation>
    </message>
    <message>
        <source>Compare</source>
        <translation>Vergelijken</translation>
    </message>
    <message>
        <source>Score</source>
        <translation>Score</translation>
    </message>
    <message>
        <source>Remark</source>
        <translation>Opmerking</translation>
    </message>
    <message>
        <source>Use the best one…</source>
        <translation>Beste gebruiken…</translation>
    </message>
    <message>
        <source>not available</source>
        <translation>niet beschikbaar</translation>
    </message>
    <message>
        <source>Real-time bandwidth</source>
        <translation>Realtimebandbreedte</translation>
    </message>
    <message>
        <source>unlimited</source>
        <translation>onbeperkt</translation>
    </message>
    <message>
        <source>Time that the real-time tasks can use in each period.</source>
        <translation>Tijd die de realtimetaken in elke periode kunnen gebruiken.</translation>
    </message>
    <message>
        <source>Round-robin slice</source>
        <translation>Round-robin-tijdslot</translation>
    </message>
    <message>
        <source>Automatic groups</source>
        <translation>Automatische groepen</translation>
    </message>
    <message>
        <source>NUMA balancing</source>
        <translation>NUMA-balancing</translation>
    </message>
    <message>
        <source>Scheduler statistics</source>
        <translation>Schedulerstatistieken</translation>
    </message>
    <message>
        <source>eBPF scheduler (sched_ext)</source>
        <translation>eBPF-scheduler (sched_ext)</translation>
    </message>
    <message>
        <source>supported, not used</source>
        <translation>ondersteund, ongebruikt</translation>
    </message>
    <message>
        <source>not supported by this kernel</source>
        <translation>niet ondersteund door deze kernel</translation>
    </message>
    <message>
        <source>Isolated CPUs</source>
        <translation>Geïsoleerde CPU&apos;s</translation>
    </message>
    <message>
        <source>none</source>
        <translation>geen</translation>
    </message>
    <message>
        <source>Performance / efficient cores</source>
        <translation>Prestatie- / efficiënte cores</translation>
    </message>
    <message>
        <source>Context switches</source>
        <translation>Contextwisselingen</translation>
    </message>
    <message>
        <source>Since the boot</source>
        <translation>Sinds het opstarten</translation>
    </message>
    <message>
        <source>Processes and threads</source>
        <translation>Processen en threads</translation>
    </message>
    <message>
        <source>%1 processes, %2 threads</source>
        <translation>%1 processen, %2 threads</translation>
    </message>
    <message>
        <source>Kernel threads</source>
        <translation>Kernelthreads</translation>
    </message>
    <message>
        <source>Running / waiting for a disk</source>
        <translation>Actief / wachtend op schijf</translation>
    </message>
    <message>
        <source>Zombies</source>
        <translation>Zombies</translation>
    </message>
    <message>
        <source>Ended, but not yet acknowledged by their parent.</source>
        <translation>Beëindigd, maar nog niet bevestigd door hun ouderproces.</translation>
    </message>
    <message>
        <source>New processes</source>
        <translation>Nieuwe processen</translation>
    </message>
    <message>
        <source>Policies</source>
        <translation>Beleid</translation>
    </message>
    <message>
        <source>No program in particular</source>
        <translation>Geen specifiek programma</translation>
    </message>
    <message>
        <source>No problem was found for this use.</source>
        <translation>Er is geen probleem gevonden voor dit gebruik.</translation>
    </message>
    <message>
        <source>This directory is not on a physical disk of this computer.</source>
        <translation>Deze map staat niet op een fysieke schijf van deze computer.</translation>
    </message>
    <message>
        <source>Measurement in progress…</source>
        <translation>Bezig met meten…</translation>
    </message>
    <message>
        <source>current configuration</source>
        <translation>huidige configuratie</translation>
    </message>
</context>
<context>
    <name>lke::SecurityPage</name>
    <message>
        <source>Security</source>
        <translation>Beveiliging</translation>
    </message>
    <message>
        <source>Security modules in action, protections, and how the kernel was built and started.</source>
        <translation>Actieve beveiligingsmodules, beschermingen en hoe de kernel is gebouwd en opgestart.</translation>
    </message>
    <message>
        <source>Option</source>
        <translation>Optie</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>Waarde</translation>
    </message>
    <message>
        <source>Security modules</source>
        <translation>Beveiligingsmodules</translation>
    </message>
    <message>
        <source>Hardening</source>
        <translation>Hardening</translation>
    </message>
    <message>
        <source>Vulnerabilities of the processor</source>
        <translation>Kwetsbaarheden van de processor</translation>
    </message>
    <message>
        <source>Protections</source>
        <translation>Beschermingen</translation>
    </message>
    <message>
        <source>Kernel</source>
        <translation>Kernel</translation>
    </message>
    <message>
        <source>Kernel and command line</source>
        <translation>Kernel en opdrachtregel</translation>
    </message>
    <message>
        <source>Build options</source>
        <translation>Buildopties</translation>
    </message>
    <message>
        <source>Active</source>
        <translation>Actief</translation>
    </message>
    <message>
        <source>Not active</source>
        <translation>Niet actief</translation>
    </message>
    <message>
        <source>Release</source>
        <translation>Release</translation>
    </message>
    <message>
        <source>Distribution</source>
        <translation>Distributie</translation>
    </message>
    <message>
        <source>Preemption</source>
        <translation>Preemption</translation>
    </message>
    <message>
        <source>Version</source>
        <translation>Versie</translation>
    </message>
    <message>
        <source>Taint</source>
        <translation>Taint</translation>
    </message>
    <message>
        <source>none</source>
        <translation>geen</translation>
    </message>
    <message>
        <source>The kernel developers do not accept the bug reports of a tainted kernel.</source>
        <translation>De kernelontwikkelaars accepteren geen bugrapporten van een tainted kernel.</translation>
    </message>
</context>
<context>
    <name>lke::SettingsPage</name>
    <message>
        <source>Settings</source>
        <translation>Instellingen</translation>
    </message>
    <message>
        <source>Preferences of this program. The settings of the kernel are in the Tuning page.</source>
        <translation>Voorkeuren van dit programma. De instellingen van de kernel staan op de pagina Tuning.</translation>
    </message>
    <message>
        <source>Preferences</source>
        <translation>Voorkeuren</translation>
    </message>
    <message>
        <source>As the desktop</source>
        <translation>Zoals desktop</translation>
    </message>
    <message>
        <source>Light</source>
        <translation>Licht</translation>
    </message>
    <message>
        <source>Dark</source>
        <translation>Donker</translation>
    </message>
    <message>
        <source>%1 s</source>
        <translation>%1 s</translation>
    </message>
    <message>
        <source>Language</source>
        <translation>Taal</translation>
    </message>
    <message>
        <source>Appearance</source>
        <translation>Uiterlijk</translation>
    </message>
    <message>
        <source>Sampling</source>
        <translation>Bemonstering</translation>
    </message>
    <message>
        <source>A short interval gives precise curves, and uses a little more processor time.</source>
        <translation>Een kort interval geeft nauwkeurige curven en gebruikt iets meer processortijd.</translation>
    </message>
    <message>
        <source>Observes, analyzes and tunes the Linux kernel. MIT license.</source>
        <translation>Observeert, analyseert en tunet de Linux-kernel. MIT-licentie.</translation>
    </message>
    <message>
        <source>The interface runs without privileges. A separate helper, started on demand, asks for a password to change a setting. Nothing is sent over the network.</source>
        <translation>De interface draait zonder privileges. Een aparte helper, die op aanvraag wordt gestart, vraagt een wachtwoord om een instelling te wijzigen. Er wordt niets over het netwerk verzonden.</translation>
    </message>
</context>
<context>
    <name>lke::Table</name>
    <message>
        <source>Search</source>
        <translation>Zoeken</translation>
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
        <translation>eBPF-programma&apos;s die in de kernel draaien, en functietracer. De beheerder moet de toegang toestaan.</translation>
    </message>
    <message>
        <source>List the programs</source>
        <translation>Programma&apos;s tonen</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Naam</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>Type</translation>
    </message>
    <message>
        <source>Attached to</source>
        <translation>Gekoppeld aan</translation>
    </message>
    <message>
        <source>Runs</source>
        <translation>Uitvoeringen</translation>
    </message>
    <message>
        <source>Mean time</source>
        <translation>Gemiddelde tijd</translation>
    </message>
    <message>
        <source>Instructions</source>
        <translation>Instructies</translation>
    </message>
    <message>
        <source>Held by</source>
        <translation>Vastgehouden door</translation>
    </message>
    <message>
        <source>What it can do</source>
        <translation>Wat het kan doen</translation>
    </message>
    <message>
        <source>Key</source>
        <translation>Sleutel</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>Waarde</translation>
    </message>
    <message>
        <source>Entries</source>
        <translation>Items</translation>
    </message>
    <message>
        <source>Maps: data shared with the programs</source>
        <translation>Maps: data gedeeld met de programma&apos;s</translation>
    </message>
    <message>
        <source>The number of runs and the time need kernel.bpf_stats_enabled = 1.</source>
        <translation>Het aantal uitvoeringen en de tijd vereisen kernel.bpf_stats_enabled = 1.</translation>
    </message>
    <message>
        <source>Read the state</source>
        <translation>Status lezen</translation>
    </message>
    <message>
        <source>State</source>
        <translation>Toestand</translation>
    </message>
    <message>
        <source>Record</source>
        <translation>Opnemen</translation>
    </message>
    <message>
        <source>Tracer</source>
        <translation>Tracer</translation>
    </message>
    <message>
        <source>Functions, for example: vfs_* schedule</source>
        <translation>Functies, bijvoorbeeld: vfs_* schedule</translation>
    </message>
    <message>
        <source>Functions</source>
        <translation>Functies</translation>
    </message>
    <message>
        <source>Find an event</source>
        <translation>Zoek een event</translation>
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
        <translation>Alles resetten</translation>
    </message>
    <message>
        <source>Also stops the traces started by other tools</source>
        <translation>Stopt ook de traces die door andere tools zijn gestart</translation>
    </message>
    <message>
        <source>Trace</source>
        <translation>Trace</translation>
    </message>
    <message>
        <source>Read the trace</source>
        <translation>Trace lezen</translation>
    </message>
    <message>
        <source>none</source>
        <translation>geen</translation>
    </message>
    <message>
        <source>Recording</source>
        <translation>Opname</translation>
    </message>
    <message>
        <source>yes</source>
        <translation>ja</translation>
    </message>
    <message>
        <source>no</source>
        <translation>nee</translation>
    </message>
    <message>
        <source>Clock</source>
        <translation>Klok</translation>
    </message>
    <message>
        <source>Buffer of each CPU</source>
        <translation>Buffer per CPU</translation>
    </message>
    <message>
        <source>Active events</source>
        <translation>Actieve events</translation>
    </message>
    <message>
        <source>Function filter</source>
        <translation>Functiefilter</translation>
    </message>
    <message>
        <source>Dynamic probes</source>
        <translation>Dynamische probes</translation>
    </message>
    <message>
        <source>kprobe and uprobe points.</source>
        <translation>kprobe- en uprobe-punten.</translation>
    </message>
    <message>
        <source>Instances</source>
        <translation>Instanties</translation>
    </message>
    <message>
        <source>Separate buffers created by other tools.</source>
        <translation>Aparte buffers die door andere tools zijn gemaakt.</translation>
    </message>
    <message>
        <source>Traced functions</source>
        <translation>Getracete functies</translation>
    </message>
    <message>
        <source>Functions of the kernel that call ftrace, live patching or eBPF now.</source>
        <translation>Functies van de kernel die nu ftrace, live patching of eBPF aanroepen.</translation>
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
        <translation>Wijzigt het gedrag van de kernel. Elke wijziging wordt gecontroleerd, vastgelegd en is omkeerbaar.</translation>
    </message>
    <message>
        <source>Parameters</source>
        <translation>Parameters</translation>
    </message>
    <message>
        <source>Profiles</source>
        <translation>Profielen</translation>
    </message>
    <message>
        <source>History</source>
        <translation>Geschiedenis</translation>
    </message>
    <message>
        <source>Parameter</source>
        <translation>Parameter</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>Waarde</translation>
    </message>
    <message>
        <source>Default</source>
        <translation>Standaard</translation>
    </message>
    <message>
        <source>Group</source>
        <translation>Groep</translation>
    </message>
    <message>
        <source>Summary</source>
        <translation>Samenvatting</translation>
    </message>
    <message>
        <source>New value</source>
        <translation>Nieuwe waarde</translation>
    </message>
    <message>
        <source>Add to the changes</source>
        <translation>Aan wijzigingen toevoegen</translation>
    </message>
    <message>
        <source>Setting</source>
        <translation>Instelling</translation>
    </message>
    <message>
        <source>Current</source>
        <translation>Huidig</translation>
    </message>
    <message>
        <source>New</source>
        <translation>Nieuw</translation>
    </message>
    <message>
        <source>Apply…</source>
        <translation>Toepassen…</translation>
    </message>
    <message>
        <source>Remove</source>
        <translation>Verwijderen</translation>
    </message>
    <message>
        <source>Changes to apply</source>
        <translation>Toe te passen wijzigingen</translation>
    </message>
    <message>
        <source>A profile is a starting point for one use. Only the values that differ from the present ones are listed.</source>
        <translation>Een profiel is een startpunt voor één gebruik. Alleen de waarden die van de huidige afwijken, worden vermeld.</translation>
    </message>
    <message>
        <source>Profile</source>
        <translation>Profiel</translation>
    </message>
    <message>
        <source>Proposed</source>
        <translation>Voorgesteld</translation>
    </message>
    <message>
        <source>Reason</source>
        <translation>Reden</translation>
    </message>
    <message>
        <source>The profile was added to the changes. Nothing is applied yet.</source>
        <translation>Het profiel is aan de wijzigingen toegevoegd. Er is nog niets toegepast.</translation>
    </message>
    <message>
        <source>Date</source>
        <translation>Datum</translation>
    </message>
    <message>
        <source>State</source>
        <translation>Toestand</translation>
    </message>
    <message>
        <source>Changes</source>
        <translation>Wijzigingen</translation>
    </message>
    <message>
        <source>Undo this change</source>
        <translation>Deze wijziging terugdraaien</translation>
    </message>
    <message>
        <source>(administrator)</source>
        <translation>(beheerder)</translation>
    </message>
    <message>
        <source>Disk</source>
        <translation>Schijf</translation>
    </message>
    <message>
        <source>Interrupt</source>
        <translation>Interrupt</translation>
    </message>
    <message>
        <source>Processor</source>
        <translation>Processor</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>Geheugen</translation>
    </message>
    <message>
        <source>Current value</source>
        <translation>Huidige waarde</translation>
    </message>
    <message>
        <source>Usual default</source>
        <translation>Gebruikelijke standaard</translation>
    </message>
    <message>
        <source>Range</source>
        <translation>Bereik</translation>
    </message>
    <message>
        <source>Risk</source>
        <translation>Risico</translation>
    </message>
    <message>
        <source>High</source>
        <translation>Hoog</translation>
    </message>
    <message>
        <source>Medium</source>
        <translation>Gemiddeld</translation>
    </message>
    <message>
        <source>Low</source>
        <translation>Laag</translation>
    </message>
    <message>
        <source>Attention</source>
        <translation>Let op</translation>
    </message>
    <message>
        <source>Cannot be undone before a reboot</source>
        <translation>Niet ongedaan te maken vóór een herstart</translation>
    </message>
    <message>
        <source>disabled</source>
        <translation>uitgeschakeld</translation>
    </message>
    <message>
        <source>enabled</source>
        <translation>ingeschakeld</translation>
    </message>
    <message>
        <source>Protected</source>
        <translation>Beschermd</translation>
    </message>
    <message>
        <source>This program never changes this parameter</source>
        <translation>Dit programma wijzigt deze parameter nooit</translation>
    </message>
    <message>
        <source>undone</source>
        <translation>ongedaan gemaakt</translation>
    </message>
    <message>
        <source>kept after a reboot</source>
        <translation>behouden na herstart</translation>
    </message>
    <message>
        <source>until the next reboot</source>
        <translation>tot de volgende herstart</translation>
    </message>
</context>
</TS>
