<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="fr_FR">
<context>
    <name>Core</name>
    <message>
        <source>The processors are saturated</source>
        <translation>Les processeurs sont saturés</translation>
    </message>
    <message>
        <source>%1 busy, tasks waited for a CPU %2 of the time, load average %3 for %4 CPUs</source>
        <translation>%1 occupés, des tâches ont attendu un CPU %2 du temps, charge moyenne %3 pour %4 CPU</translation>
    </message>
    <message>
        <source>More tasks are ready to run than there are processors. Find the largest consumers in Processes, lower their priority or limit them with a cgroup.</source>
        <translation>Il y a plus de tâches prêtes à s&apos;exécuter que de processeurs. Recherchez les plus gros consommateurs dans Processus, baissez leur priorité ou limitez-les avec un cgroup.</translation>
    </message>
    <message>
        <source>One processor is saturated while the others are idle</source>
        <translation>Un processeur est saturé alors que les autres sont inactifs</translation>
    </message>
    <message>
        <source>busiest CPU: %1, average: %2</source>
        <translation>CPU le plus occupé : %1, moyenne : %2</translation>
    </message>
    <message>
        <source>A single thread limits the speed. More cores would not help: a higher frequency, a performance governor or a better parallel program would.</source>
        <translation>Un seul thread limite la vitesse. Davantage de cœurs n&apos;aideraient pas : une fréquence plus élevée, un gouverneur performance ou un programme mieux parallélisé, oui.</translation>
    </message>
    <message>
        <source>The hypervisor takes processor time from this machine</source>
        <translation>L&apos;hyperviseur prend du temps processeur à cette machine</translation>
    </message>
    <message>
        <source>%1 stolen</source>
        <translation>%1 volés</translation>
    </message>
    <message>
        <source>The physical host is overloaded. Only its administrator can solve this.</source>
        <translation>L&apos;hôte physique est surchargé. Seul son administrateur peut résoudre ce problème.</translation>
    </message>
    <message>
        <source>The processor slows down because it is too hot</source>
        <translation>Le processeur ralentit parce qu&apos;il est trop chaud</translation>
    </message>
    <message>
        <source>%1 throttling events in the window</source>
        <translation>%1 événements de bridage sur la période</translation>
    </message>
    <message>
        <source>Clean the fans, renew the thermal paste or lower the power limits. No software setting replaces a working cooling system.</source>
        <translation>Nettoyez les ventilateurs, renouvelez la pâte thermique ou baissez les limites de puissance. Aucun réglage logiciel ne remplace un système de refroidissement en état de marche.</translation>
    </message>
    <message>
        <source>Interrupts saturate one processor</source>
        <translation>Les interruptions saturent un processeur</translation>
    </message>
    <message>
        <source>CPU %1 spends %2 of its time in interrupts</source>
        <translation>Le CPU %1 passe %2 de son temps dans les interruptions</translation>
    </message>
    <message>
        <source>Spread the interrupts with irqbalance, with their affinity, or with RPS for a network adapter that has a single queue.</source>
        <translation>Répartissez les interruptions avec irqbalance, avec leur affinité, ou avec RPS pour une carte réseau qui n&apos;a qu&apos;une seule file.</translation>
    </message>
    <message>
        <source>The rate of context switches is very high</source>
        <translation>Le taux de changements de contexte est très élevé</translation>
    </message>
    <message>
        <source>%1 per second and per CPU</source>
        <translation>%1 par seconde et par CPU</translation>
    </message>
    <message>
        <source>Threads wake each other up too often: lock contention, small messages or timers. Sort the processes by context switches to find them.</source>
        <translation>Les threads se réveillent trop souvent les uns les autres : contention de verrous, petits messages ou temporisateurs. Triez les processus par changements de contexte pour les trouver.</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>Mémoire</translation>
    </message>
    <message>
        <source>The memory is nearly exhausted</source>
        <translation>La mémoire est presque épuisée</translation>
    </message>
    <message>
        <source>%1 used, tasks waited for memory %2 of the time</source>
        <translation>%1 utilisés, des tâches ont attendu de la mémoire %2 du temps</translation>
    </message>
    <message>
        <source>The kernel spends time to free memory. Close programs or add memory. Compare the PSS of the processes, not their RSS.</source>
        <translation>Le noyau passe du temps à libérer de la mémoire. Fermez des programmes ou ajoutez de la mémoire. Comparez le PSS des processus, pas leur RSS.</translation>
    </message>
    <message>
        <source>The system swaps continuously</source>
        <translation>Le système utilise le swap en permanence</translation>
    </message>
    <message>
        <source>%1/s read, %2/s written</source>
        <translation>%1/s lus, %2/s écrits</translation>
    </message>
    <message>
        <source>The working set does not fit in memory. Swap in is the most harmful part, because a program waits for each page.</source>
        <translation>L&apos;ensemble de travail ne tient pas en mémoire. La lecture depuis le swap est la plus pénalisante, car un programme attend chaque page.</translation>
    </message>
    <message>
        <source>The kernel killed a process to recover memory</source>
        <translation>Le noyau a tué un processus pour récupérer de la mémoire</translation>
    </message>
    <message>
        <source>%1 processes killed in the window</source>
        <translation>%1 processus tués sur la période</translation>
    </message>
    <message>
        <source>Search is:oom in the kernel log to know which one, and which memory cgroup or zone was full.</source>
        <translation>Recherchez is:oom dans le journal du noyau pour savoir lequel, et quel cgroup mémoire ou quelle zone était saturé.</translation>
    </message>
    <message>
        <source>Programs wait for the defragmentation of the memory</source>
        <translation>Des programmes attendent la défragmentation de la mémoire</translation>
    </message>
    <message>
        <source>%1 direct compactions per second</source>
        <translation>%1 compactions directes par seconde</translation>
    </message>
    <message>
        <source>Huge pages are requested, but the free memory is fragmented. Use the madvise mode of transparent huge pages, or reserve huge pages at boot.</source>
        <translation>Des huge pages sont demandées, mais la mémoire libre est fragmentée. Utilisez le mode madvise des transparent huge pages, ou réservez des huge pages au démarrage.</translation>
    </message>
    <message>
        <source>Disk</source>
        <translation>Disque</translation>
    </message>
    <message>
        <source>The disk %1 limits the system</source>
        <translation>Le disque %1 limite le système</translation>
    </message>
    <message>
        <source>%1 busy, %2 ms per request, %3 requests queued, tasks waited for I/O %4 of the time</source>
        <translation>%1 occupé, %2 ms par requête, %3 requêtes en file, des tâches ont attendu des E/S %4 du temps</translation>
    </message>
    <message>
        <source>Reduce the simultaneous accesses, use an I/O scheduler such as bfq or mq-deadline for a slow disk, or write dirty pages earlier.</source>
        <translation>Réduisez les accès simultanés, utilisez un ordonnanceur d&apos;E/S tel que bfq ou mq-deadline pour un disque lent, ou écrivez les pages modifiées plus tôt.</translation>
    </message>
    <message>
        <source>Network</source>
        <translation>Réseau</translation>
    </message>
    <message>
        <source>The link %1 is saturated</source>
        <translation>La liaison %1 est saturée</translation>
    </message>
    <message>
        <source>%1 of the capacity</source>
        <translation>%1 de la capacité</translation>
    </message>
    <message>
        <source>The link speed is the limit. The fq and bbr pair keeps the latency low while it is full.</source>
        <translation>La vitesse de la liaison est la limite. Le couple fq et bbr maintient une latence faible quand elle est pleine.</translation>
    </message>
    <message>
        <source>Network packets are lost by this machine</source>
        <translation>Cette machine perd des paquets réseau</translation>
    </message>
    <message>
        <source>%1 dropped and %2 in error per second</source>
        <translation>%1 rejetés et %2 en erreur par seconde</translation>
    </message>
    <message>
        <source>The processors do not empty the receive queues fast enough, or the cable is faulty. Raise the backlog and the budget, and spread the interrupts.</source>
        <translation>Les processeurs ne vident pas assez vite les files de réception, ou le câble est défectueux. Augmentez le backlog et le budget, et répartissez les interruptions.</translation>
    </message>
    <message>
        <source>TCP sends many segments again</source>
        <translation>TCP retransmet de nombreux segments</translation>
    </message>
    <message>
        <source>%1 of the segments</source>
        <translation>%1 des segments</translation>
    </message>
    <message>
        <source>The path is congested or loses packets. Check the Wi-Fi signal and the cable first.</source>
        <translation>Le chemin est congestionné ou perd des paquets. Vérifiez d&apos;abord le signal Wi-Fi et le câble.</translation>
    </message>
    <message>
        <source>A server refuses connections because its queue is full</source>
        <translation>Un serveur refuse des connexions parce que sa file est pleine</translation>
    </message>
    <message>
        <source>%1 connections per second</source>
        <translation>%1 connexions par seconde</translation>
    </message>
    <message>
        <source>The program accepts connections too slowly, or its queue is too short. Raise somaxconn and the backlog of the program.</source>
        <translation>Le programme accepte les connexions trop lentement, ou sa file est trop courte. Augmentez somaxconn et le backlog du programme.</translation>
    </message>
    <message>
        <source>The connection tracking table is nearly full</source>
        <translation>La table de suivi des connexions est presque pleine</translation>
    </message>
    <message>
        <source>New connections will be dropped. Raise the limit, or shorten the timeouts.</source>
        <translation>Les nouvelles connexions seront rejetées. Augmentez la limite, ou raccourcissez les délais d&apos;expiration.</translation>
    </message>
    <message>
        <source>Files</source>
        <translation>Fichiers</translation>
    </message>
    <message>
        <source>The limit of open files is nearly reached</source>
        <translation>La limite de fichiers ouverts est presque atteinte</translation>
    </message>
    <message>
        <source>Programs will fail to open files. Look for a program that leaks descriptors before you raise the limit.</source>
        <translation>Des programmes ne pourront plus ouvrir de fichiers. Cherchez un programme qui laisse fuir des descripteurs avant d&apos;augmenter la limite.</translation>
    </message>
    <message>
        <source>The graphics processor is the limit</source>
        <translation>Le processeur graphique est la limite</translation>
    </message>
    <message>
        <source>%1 busy</source>
        <translation>%1 occupé</translation>
    </message>
    <message>
        <source>This is the normal state of a game or of a computation. To raise the frame rate, lower the resolution or the quality.</source>
        <translation>C&apos;est l&apos;état normal d&apos;un jeu ou d&apos;un calcul. Pour augmenter la fréquence d&apos;images, baissez la résolution ou la qualité.</translation>
    </message>
    <message>
        <source>The memory of the graphics processor is full</source>
        <translation>La mémoire du processeur graphique est pleine</translation>
    </message>
    <message>
        <source>Data moves through PCI Express, which is much slower. Lower the texture quality or the size of the model.</source>
        <translation>Les données passent par PCI Express, qui est beaucoup plus lent. Baissez la qualité des textures ou la taille du modèle.</translation>
    </message>
    <message>
        <source>%1, %2 running</source>
        <translation>%1, %2 en cours</translation>
    </message>
    <message>
        <source>%1 throttling events</source>
        <translation>%1 événements de bridage</translation>
    </message>
    <message>
        <source>%1, swap %2/s</source>
        <translation>%1, swap %2/s</translation>
    </message>
    <message>
        <source>%1 OOM kills</source>
        <translation>%1 arrêts OOM</translation>
    </message>
    <message>
        <source>Disk %1</source>
        <translation>Disque %1</translation>
    </message>
    <message>
        <source>%1 queued, %2 ms</source>
        <translation>%1 en file, %2 ms</translation>
    </message>
    <message>
        <source>Network %1</source>
        <translation>Réseau %1</translation>
    </message>
    <message>
        <source>%1 drops/s</source>
        <translation>%1 pertes/s</translation>
    </message>
    <message>
        <source>%1 errors/s</source>
        <translation>%1 erreurs/s</translation>
    </message>
    <message>
        <source>memory %1</source>
        <translation>mémoire %1</translation>
    </message>
    <message>
        <source>Nothing limits the machine</source>
        <translation>Rien ne limite la machine</translation>
    </message>
    <message>
        <source>Limited by the GPU</source>
        <translation>Limité par le GPU</translation>
    </message>
    <message>
        <source>Limited by one thread</source>
        <translation>Limité par un thread</translation>
    </message>
    <message>
        <source>Limited by the CPU</source>
        <translation>Limité par le CPU</translation>
    </message>
    <message>
        <source>Limited by the memory</source>
        <translation>Limité par la mémoire</translation>
    </message>
    <message>
        <source>Limited by the disk</source>
        <translation>Limité par le disque</translation>
    </message>
    <message>
        <source>Limited by the temperature</source>
        <translation>Limité par la température</translation>
    </message>
    <message>
        <source>Frequency governor</source>
        <translation>Gouverneur de fréquence</translation>
    </message>
    <message>
        <source>The performance governor avoids the delay of the frequency changes. It uses more energy: apply it only while it is useful, as GameMode does.</source>
        <translation>Le gouverneur performance évite le délai des changements de fréquence. Il consomme plus d&apos;énergie : ne l&apos;appliquez que tant qu&apos;il est utile, comme le fait GameMode.</translation>
    </message>
    <message>
        <source>not managed by the kernel</source>
        <translation>non géré par le noyau</translation>
    </message>
    <message>
        <source>not supported by this kernel</source>
        <translation>non pris en charge par ce noyau</translation>
    </message>
    <message>
        <source>installed</source>
        <translation>installé</translation>
    </message>
    <message>
        <source>not installed</source>
        <translation>non installé</translation>
    </message>
    <message>
        <source>PCI Express link of %1</source>
        <translation>Liaison PCI Express de %1</translation>
    </message>
    <message>
        <source>A card that uses fewer lanes than it supports is in the wrong slot, or badly inserted.</source>
        <translation>Une carte qui utilise moins de lignes qu&apos;elle n&apos;en prend en charge est dans le mauvais emplacement, ou mal insérée.</translation>
    </message>
    <message>
        <source>Clock source</source>
        <translation>Source d&apos;horloge</translation>
    </message>
    <message>
        <source>The TSC is read in a few nanoseconds. hpet and acpi_pm need more than one microsecond, and slow down every program that measures time.</source>
        <translation>Le TSC se lit en quelques nanosecondes. hpet et acpi_pm demandent plus d&apos;une microseconde, et ralentissent tout programme qui mesure le temps.</translation>
    </message>
    <message>
        <source>Memory maps</source>
        <translation>Projections mémoire</translation>
    </message>
    <message>
        <source>Several Windows games crash under Proton with the old limit of 65530.</source>
        <translation>Plusieurs jeux Windows plantent sous Proton avec l&apos;ancienne limite de 65530.</translation>
    </message>
    <message>
        <source>Split lock penalty</source>
        <translation>Pénalité de split lock</translation>
    </message>
    <message>
        <source>The penalty slows down games that lock two cache lines at once.</source>
        <translation>La pénalité ralentit les jeux qui verrouillent deux lignes de cache à la fois.</translation>
    </message>
    <message>
        <source>Transparent huge pages</source>
        <translation>Transparent huge pages</translation>
    </message>
    <message>
        <source>The madvise mode lets each program choose, and avoids pauses.</source>
        <translation>Le mode madvise laisse chaque programme choisir, et évite les pauses.</translation>
    </message>
    <message>
        <source>GameMode (Feral Interactive) applies the performance settings only while a game runs.</source>
        <translation>GameMode (Feral Interactive) n&apos;applique les réglages de performance que pendant qu&apos;un jeu est en cours.</translation>
    </message>
    <message>
        <source>MangoHud displays the frame times and what limits them inside the game.</source>
        <translation>MangoHud affiche dans le jeu les temps d&apos;image et ce qui les limite.</translation>
    </message>
    <message>
        <source>Gamescope (Valve) isolates the game in its own compositor and scales the image.</source>
        <translation>Gamescope (Valve) isole le jeu dans son propre compositeur et met l&apos;image à l&apos;échelle.</translation>
    </message>
    <message>
        <source>Preemptible kernel</source>
        <translation>Noyau préemptible</translation>
    </message>
    <message>
        <source>standard kernel</source>
        <translation>noyau standard</translation>
    </message>
    <message>
        <source>PREEMPT_RT bounds the latency. A standard kernel only improves the average.</source>
        <translation>PREEMPT_RT borne la latence. Un noyau standard n&apos;améliore que la moyenne.</translation>
    </message>
    <message>
        <source>Isolated CPUs</source>
        <translation>CPU isolés</translation>
    </message>
    <message>
        <source>none</source>
        <translation>aucun</translation>
    </message>
    <message>
        <source>Reserve CPUs with isolcpus, nohz_full and rcu_nocbs on the kernel command line.</source>
        <translation>Réservez des CPU avec isolcpus, nohz_full et rcu_nocbs sur la ligne de commande du noyau.</translation>
    </message>
    <message>
        <source>Timer migration</source>
        <translation>Migration des temporisateurs</translation>
    </message>
    <message>
        <source>Timers stay on the CPU that armed them.</source>
        <translation>Les temporisateurs restent sur le CPU qui les a armés.</translation>
    </message>
    <message>
        <source>NUMA balancing</source>
        <translation>Équilibrage NUMA</translation>
    </message>
    <message>
        <source>The sampling page faults add latency.</source>
        <translation>Les défauts de page d&apos;échantillonnage ajoutent de la latence.</translation>
    </message>
    <message>
        <source>Hard lockup detector</source>
        <translation>Détecteur de hard lockup</translation>
    </message>
    <message>
        <source>It interrupts every CPU periodically.</source>
        <translation>Il interrompt périodiquement chaque CPU.</translation>
    </message>
    <message>
        <source>Their background defragmentation causes unexpected page faults.</source>
        <translation>Leur défragmentation en arrière-plan provoque des défauts de page imprévus.</translation>
    </message>
    <message>
        <source>Background compaction</source>
        <translation>Compaction en arrière-plan</translation>
    </message>
    <message>
        <source>It moves pages, and their next access causes a fault.</source>
        <translation>Elle déplace des pages, et leur prochain accès provoque un défaut.</translation>
    </message>
    <message>
        <source>Simultaneous multithreading</source>
        <translation>Multithreading simultané</translation>
    </message>
    <message>
        <source>active</source>
        <translation>actif</translation>
    </message>
    <message>
        <source>inactive</source>
        <translation>inactif</translation>
    </message>
    <message>
        <source>Two threads of one core disturb each other. Leave the sibling of a real-time CPU empty.</source>
        <translation>Deux threads d&apos;un même cœur se perturbent. Laissez vide le jumeau d&apos;un CPU temps réel.</translation>
    </message>
    <message>
        <source>Deepest idle state</source>
        <translation>État d&apos;inactivité le plus profond</translation>
    </message>
    <message>
        <source>exit latency %1 µs</source>
        <translation>latence de sortie %1 µs</translation>
    </message>
    <message>
        <source>Deep idle states wake up slowly. The application can hold /dev/cpu_dma_latency open to avoid them.</source>
        <translation>Les états d&apos;inactivité profonds se réveillent lentement. L&apos;application peut maintenir /dev/cpu_dma_latency ouvert pour les éviter.</translation>
    </message>
    <message>
        <source>cyclictest (rt-tests) is the reference to measure the latency for hours under load.</source>
        <translation>cyclictest (rt-tests) est la référence pour mesurer la latence pendant des heures sous charge.</translation>
    </message>
    <message>
        <source>rtla finds which kernel function caused a latency.</source>
        <translation>rtla trouve quelle fonction du noyau a causé une latence.</translation>
    </message>
    <message>
        <source>Connection queue</source>
        <translation>File des connexions</translation>
    </message>
    <message>
        <source>A short queue refuses connections during peaks.</source>
        <translation>Une file courte refuse des connexions lors des pics.</translation>
    </message>
    <message>
        <source>Receive buffer</source>
        <translation>Tampon de réception</translation>
    </message>
    <message>
        <source>Needed for one fast connection over a long distance.</source>
        <translation>Nécessaire pour une connexion rapide sur une longue distance.</translation>
    </message>
    <message>
        <source>Send buffer</source>
        <translation>Tampon d&apos;émission</translation>
    </message>
    <message>
        <source>Automatic groups</source>
        <translation>Groupes automatiques</translation>
    </message>
    <message>
        <source>They are designed for desktops, and distort the priorities of services.</source>
        <translation>Ils sont conçus pour les postes de travail, et faussent les priorités des services.</translation>
    </message>
    <message>
        <source>SYN flood protection</source>
        <translation>Protection contre le SYN flood</translation>
    </message>
    <message>
        <source>Keeps a public server reachable during an attack.</source>
        <translation>Maintient un serveur public accessible pendant une attaque.</translation>
    </message>
    <message>
        <source>Pressure stall information</source>
        <translation>Pressure stall information</translation>
    </message>
    <message>
        <source>available</source>
        <translation>disponible</translation>
    </message>
    <message>
        <source>missing</source>
        <translation>absent</translation>
    </message>
    <message>
        <source>Add psi=1 to the kernel command line to measure the saturation.</source>
        <translation>Ajoutez psi=1 à la ligne de commande du noyau pour mesurer la saturation.</translation>
    </message>
    <message>
        <source>TuneD applies complete profiles, and changes them according to the load.</source>
        <translation>TuneD applique des profils complets, et les change selon la charge.</translation>
    </message>
    <message>
        <source>irqbalance spreads the interrupts over the processors.</source>
        <translation>irqbalance répartit les interruptions entre les processeurs.</translation>
    </message>
    <message>
        <source>Gaming</source>
        <translation>Jeux</translation>
    </message>
    <message>
        <source>Low latency</source>
        <translation>Faible latence</translation>
    </message>
    <message>
        <source>Real time</source>
        <translation>Temps réel</translation>
    </message>
    <message>
        <source>Server</source>
        <translation>Serveur</translation>
    </message>
    <message>
        <source>%1 uses the highest real-time priority</source>
        <translation>%1 utilise la priorité temps réel la plus élevée</translation>
    </message>
    <message>
        <source>The priority 99 belongs to the kernel threads that migrate tasks and detect lockups. An application should stay below.</source>
        <translation>La priorité 99 appartient aux threads du noyau qui migrent les tâches et détectent les blocages. Une application doit rester en dessous.</translation>
    </message>
    <message>
        <source>The real-time task %1 waits for a processor</source>
        <translation>La tâche temps réel %1 attend un processeur</translation>
    </message>
    <message>
        <source>%1 ms of delay per second</source>
        <translation>%1 ms de délai par seconde</translation>
    </message>
    <message>
        <source>A task of equal or higher priority occupies its processor. Raise its priority, or give it a processor of its own.</source>
        <translation>Une tâche de priorité égale ou supérieure occupe son processeur. Augmentez sa priorité, ou donnez-lui un processeur dédié.</translation>
    </message>
    <message>
        <source>The real-time task %1 does not use the isolated processors</source>
        <translation>La tâche temps réel %1 n&apos;utilise pas les processeurs isolés</translation>
    </message>
    <message>
        <source>processors allowed: %1, isolated: %2</source>
        <translation>processeurs autorisés : %1, isolés : %2</translation>
    </message>
    <message>
        <source>The scheduler never moves a task to an isolated processor: the affinity must be set explicitly.</source>
        <translation>L&apos;ordonnanceur ne déplace jamais une tâche vers un processeur isolé : l&apos;affinité doit être définie explicitement.</translation>
    </message>
    <message>
        <source>Several SCHED_FIFO tasks share the processor %1</source>
        <translation>Plusieurs tâches SCHED_FIFO partagent le processeur %1</translation>
    </message>
    <message>
        <source>With SCHED_FIFO, a task keeps the processor until it sleeps. Separate them, or order their priorities by period (rate monotonic).</source>
        <translation>Avec SCHED_FIFO, une tâche garde le processeur jusqu&apos;à ce qu&apos;elle s&apos;endorme. Séparez-les, ou ordonnez leurs priorités selon la période (rate monotonic).</translation>
    </message>
    <message>
        <source>No processor is reserved for the real-time tasks</source>
        <translation>Aucun processeur n&apos;est réservé aux tâches temps réel</translation>
    </message>
    <message>
        <source>Any task or interrupt can delay a control loop. Reserve processors on the kernel command line, for example: isolcpus=managed_irq,domain,2-3 nohz_full=2-3 rcu_nocbs=2-3.</source>
        <translation>N&apos;importe quelle tâche ou interruption peut retarder une boucle de contrôle. Réservez des processeurs sur la ligne de commande du noyau, par exemple : isolcpus=managed_irq,domain,2-3 nohz_full=2-3 rcu_nocbs=2-3.</translation>
    </message>
    <message>
        <source>Interrupts reach the isolated processors</source>
        <translation>Des interruptions atteignent les processeurs isolés</translation>
    </message>
    <message>
        <source>%1 interrupt lines</source>
        <translation>%1 lignes d&apos;interruption</translation>
    </message>
    <message>
        <source>Each interrupt delays the real-time task. Move them to the other processors. Interrupts managed by the driver, such as those of NVMe queues, refuse the change.</source>
        <translation>Chaque interruption retarde la tâche temps réel. Déplacez-les vers les autres processeurs. Les interruptions gérées par le pilote, comme celles des files NVMe, refusent le changement.</translation>
    </message>
    <message>
        <source>Ordinary tasks run on the isolated processors</source>
        <translation>Des tâches ordinaires s&apos;exécutent sur les processeurs isolés</translation>
    </message>
    <message>
        <source>Their affinity contains an isolated processor. Restrict it to: %1.</source>
        <translation>Leur affinité contient un processeur isolé. Restreignez-la à : %1.</translation>
    </message>
    <message>
        <source>%1 waits for a processor</source>
        <translation>%1 attend un processeur</translation>
    </message>
    <message>
        <source>The process is ready, but other tasks run instead: this is what causes irregular frame times and audio dropouts. A higher priority shortens the wait.</source>
        <translation>Le processus est prêt, mais d&apos;autres tâches s&apos;exécutent à sa place : c&apos;est ce qui provoque les temps d&apos;image irréguliers et les coupures audio. Une priorité plus élevée raccourcit l&apos;attente.</translation>
    </message>
    <message>
        <source>The thread %1 of %2 saturates a processor</source>
        <translation>Le thread %1 de %2 sature un processeur</translation>
    </message>
    <message>
        <source>%1 of CPU %2</source>
        <translation>%1 du CPU %2</translation>
    </message>
    <message>
        <source>The speed depends on this thread only. Give it the fastest cores and the highest frequency. In a game, reduce the settings that load the CPU: view distance, simulation, number of characters.</source>
        <translation>La vitesse ne dépend que de ce thread. Donnez-lui les cœurs les plus rapides et la fréquence la plus élevée. Dans un jeu, réduisez les réglages qui chargent le CPU : distance d&apos;affichage, simulation, nombre de personnages.</translation>
    </message>
    <message>
        <source>%1 runs partly on the efficient cores</source>
        <translation>%1 s&apos;exécute en partie sur les cœurs efficients</translation>
    </message>
    <message>
        <source>%1 busy threads</source>
        <translation>%1 threads actifs</translation>
    </message>
    <message>
        <source>This processor has two types of cores. Keeping a latency-sensitive process on the performance cores (%1) avoids slow frames.</source>
        <translation>Ce processeur a deux types de cœurs. Garder un processus sensible à la latence sur les cœurs performants (%1) évite les images lentes.</translation>
    </message>
    <message>
        <source>%1 is often interrupted by other tasks</source>
        <translation>%1 est souvent interrompu par d&apos;autres tâches</translation>
    </message>
    <message>
        <source>%1 of its context switches are involuntary</source>
        <translation>%1 de ses changements de contexte sont involontaires</translation>
    </message>
    <message>
        <source>The process uses its whole time slice, or a task of higher priority takes its place. A longer slice (base_slice_ns) or SCHED_BATCH improves computations; a higher priority improves latency.</source>
        <translation>Le processus utilise toute sa tranche de temps, ou une tâche plus prioritaire prend sa place. Une tranche plus longue (base_slice_ns) ou SCHED_BATCH améliore les calculs ; une priorité plus élevée améliore la latence.</translation>
    </message>
    <message>
        <source>Background tasks compete with the interactive ones</source>
        <translation>Des tâches de fond concurrencent les tâches interactives</translation>
    </message>
    <message>
        <source>SCHED_BATCH and a nice value of 10 leave the processor to the interactive tasks, without stopping the others.</source>
        <translation>SCHED_BATCH et une valeur nice de 10 laissent le processeur aux tâches interactives, sans arrêter les autres.</translation>
    </message>
    <message>
        <source>The eBPF scheduler %1 is active</source>
        <translation>L&apos;ordonnanceur eBPF %1 est actif</translation>
    </message>
    <message>
        <source>It replaces the default policy for ordinary tasks. Real-time and deadline tasks keep their classes.</source>
        <translation>Il remplace la politique par défaut des tâches ordinaires. Les tâches temps réel et deadline gardent leurs classes.</translation>
    </message>
    <message>
        <source>This kernel accepts an eBPF scheduler</source>
        <translation>Ce noyau accepte un ordonnanceur eBPF</translation>
    </message>
    <message>
        <source>The scx project provides schedulers for this use: scx_lavd was designed for games, and scx_bpfland for interactive tasks under load. Compare them with the measurements of this program.</source>
        <translation>Le projet scx fournit des ordonnanceurs pour cet usage : scx_lavd a été conçu pour les jeux, et scx_bpfland pour les tâches interactives sous charge. Comparez-les avec les mesures de ce programme.</translation>
    </message>
    <message>
        <source>The real-time bandwidth safeguard is disabled</source>
        <translation>La protection de bande passante temps réel est désactivée</translation>
    </message>
    <message>
        <source>A real-time task that loops freezes its processor. This is acceptable only for a proven application on isolated processors.</source>
        <translation>Une tâche temps réel qui boucle fige son processeur. Cela n&apos;est acceptable que pour une application éprouvée sur des processeurs isolés.</translation>
    </message>
    <message>
        <source>The frequency of the processors follows the load with a delay</source>
        <translation>La fréquence des processeurs suit la charge avec retard</translation>
    </message>
    <message>
        <source>Median latency</source>
        <translation>Latence médiane</translation>
    </message>
    <message>
        <source>Latency (99 %)</source>
        <translation>Latence (99 %)</translation>
    </message>
    <message>
        <source>Latency under load (99 %)</source>
        <translation>Latence en charge (99 %)</translation>
    </message>
    <message>
        <source>Operations</source>
        <translation>Opérations</translation>
    </message>
    <message>
        <source>Bandwidth</source>
        <translation>Bande passante</translation>
    </message>
    <message>
        <source>The original settings could not be restored after the trial %1. Undo the last change in the history.</source>
        <translation>Les réglages d&apos;origine n&apos;ont pas pu être rétablis après l&apos;essai %1. Annulez la dernière modification dans l&apos;historique.</translation>
    </message>
    <message>
        <source>Nothing can be compared: only %1 configuration could be measured.</source>
        <translation>Rien à comparer : une seule configuration (%1) a pu être mesurée.</translation>
    </message>
    <message>
        <source>Keep the current configuration: %1 has the best result.</source>
        <translation>Conservez la configuration actuelle : %1 a le meilleur résultat.</translation>
    </message>
    <message>
        <source>%1 is %2 % better than the current configuration.</source>
        <translation>%1 est %2 % meilleur que la configuration actuelle.</translation>
    </message>
    <message>
        <source>Keep the current configuration: the difference with %1 is within the noise.</source>
        <translation>Conservez la configuration actuelle : l&apos;écart avec %1 est dans le bruit de mesure.</translation>
    </message>
    <message>
        <source>Governor performance</source>
        <translation>Gouverneur performance</translation>
    </message>
    <message>
        <source>Preemption %1</source>
        <translation>Préemption %1</translation>
    </message>
    <message>
        <source>Time slice %1</source>
        <translation>Tranche de temps %1</translation>
    </message>
    <message>
        <source>The test needs 1 GiB of free space.</source>
        <translation>Le test nécessite 1 Gio d&apos;espace libre.</translation>
    </message>
    <message>
        <source>Direct I/O is not possible in %1: %2</source>
        <translation>Les E/S directes sont impossibles dans %1 : %2</translation>
    </message>
    <message>
        <source>The test file could not be written.</source>
        <translation>Le fichier de test n&apos;a pas pu être écrit.</translation>
    </message>
    <message>
        <source>The measurement was interrupted.</source>
        <translation>La mesure a été interrompue.</translation>
    </message>
    <message>
        <source>Real-time policies need a privilege. Run: sudo lke-cli bench-process</source>
        <translation>Les politiques temps réel exigent un privilège. Exécutez : sudo lke-cli bench-process</translation>
    </message>
    <message>
        <source>Processor</source>
        <translation>Processeur</translation>
    </message>
    <message>
        <source>Processes</source>
        <translation>Processus</translation>
    </message>
    <message>
        <source>Storage</source>
        <translation>Stockage</translation>
    </message>
    <message>
        <source>Limits</source>
        <translation>Limites</translation>
    </message>
    <message>
        <source>Security</source>
        <translation>Sécurité</translation>
    </message>
    <message>
        <source>The turbo frequencies are disabled</source>
        <translation>Les fréquences turbo sont désactivées</translation>
    </message>
    <message>
        <source>One busy thread can lose a third of its speed. The setting is useful only for constant timings or less heat.</source>
        <translation>Un thread actif peut perdre un tiers de sa vitesse. Ce réglage n&apos;est utile que pour des durées constantes ou moins de chaleur.</translation>
    </message>
    <message>
        <source>NUMA balancing runs on a machine with one memory node</source>
        <translation>L&apos;équilibrage NUMA fonctionne sur une machine à un seul nœud mémoire</translation>
    </message>
    <message>
        <source>It causes page faults to find a better node, and there is none.</source>
        <translation>Il provoque des défauts de page pour trouver un meilleur nœud, et il n&apos;y en a pas.</translation>
    </message>
    <message>
        <source>Automatic task groups are disabled</source>
        <translation>Les groupes de tâches automatiques sont désactivés</translation>
    </message>
    <message>
        <source>With them, a build with many jobs in a terminal counts as one task against the game.</source>
        <translation>Avec eux, une compilation à nombreux jobs dans un terminal compte pour une seule tâche face au jeu.</translation>
    </message>
    <message>
        <source>The settings do not suit a compressed swap</source>
        <translation>Les réglages ne conviennent pas à un swap compressé</translation>
    </message>
    <message>
        <source>Swapping to compressed memory is much faster than reading a file again, and reading several pages in advance has no benefit.</source>
        <translation>Utiliser un swap en mémoire compressée est bien plus rapide que relire un fichier, et lire plusieurs pages à l&apos;avance n&apos;apporte rien.</translation>
    </message>
    <message>
        <source>The system has no swap</source>
        <translation>Le système n&apos;a pas de swap</translation>
    </message>
    <message>
        <source>Without swap, unused anonymous pages stay in memory, and the system freezes for a longer time before the OOM killer acts.</source>
        <translation>Sans swap, les pages anonymes inutilisées restent en mémoire, et le système se fige plus longtemps avant que l&apos;OOM killer n&apos;agisse.</translation>
    </message>
    <message>
        <source>Install zram-generator or zram-tools, or create a swap file.</source>
        <translation>Installez zram-generator ou zram-tools, ou créez un fichier de swap.</translation>
    </message>
    <message>
        <source>Programs are read back from the swap</source>
        <translation>Des programmes sont relus depuis le swap</translation>
    </message>
    <message>
        <source>%1/s read from the swap, vm.swappiness = %2</source>
        <translation>%1/s lus depuis le swap, vm.swappiness = %2</translation>
    </message>
    <message>
        <source>Each access to a swapped page stops the program during a disk read. A lower value frees the file cache first.</source>
        <translation>Chaque accès à une page envoyée dans le swap arrête le programme le temps d&apos;une lecture disque. Une valeur plus basse libère d&apos;abord le cache de fichiers.</translation>
    </message>
    <message>
        <source>Programs have to free memory themselves</source>
        <translation>Des programmes doivent libérer eux-mêmes de la mémoire</translation>
    </message>
    <message>
        <source>%1 direct reclaims per hour since the boot</source>
        <translation>%1 récupérations directes par heure depuis le démarrage</translation>
    </message>
    <message>
        <source>kswapd starts too late. A higher watermark starts it earlier, and keeps about 1 % of the memory free.</source>
        <translation>kswapd démarre trop tard. Un watermark plus élevé le fait démarrer plus tôt, et garde environ 1 % de la mémoire libre.</translation>
    </message>
    <message>
        <source>Up to %1 can wait to be written to the disk</source>
        <translation>Jusqu&apos;à %1 peuvent attendre d&apos;être écrits sur le disque</translation>
    </message>
    <message>
        <source>When this amount is reached, every program that writes stops until the disk catches up. Smaller and more frequent writes avoid long pauses, and lose less data after a power failure.</source>
        <translation>Quand ce volume est atteint, tout programme qui écrit s&apos;arrête jusqu&apos;à ce que le disque rattrape son retard. Des écritures plus petites et plus fréquentes évitent les longues pauses, et perdent moins de données après une coupure de courant.</translation>
    </message>
    <message>
        <source>Reserved huge pages are not used</source>
        <translation>Des huge pages réservées ne sont pas utilisées</translation>
    </message>
    <message>
        <source>No other program can use this memory. Keep it if a database or a virtual machine will start later.</source>
        <translation>Aucun autre programme ne peut utiliser cette mémoire. Conservez-la si une base de données ou une machine virtuelle doit démarrer plus tard.</translation>
    </message>
    <message>
        <source>The I/O scheduler of %1 can be improved</source>
        <translation>L&apos;ordonnanceur d&apos;E/S de %1 peut être amélioré</translation>
    </message>
    <message>
        <source>%1 instead of %2</source>
        <translation>%1 au lieu de %2</translation>
    </message>
    <message>
        <source>An NVMe disk has its own parallel queues: sorting the requests only costs processor time.</source>
        <translation>Un disque NVMe a ses propres files parallèles : trier les requêtes ne fait que consommer du temps processeur.</translation>
    </message>
    <message>
        <source>This choice suits most disks of this type. Confirm it with the comparison of the I/O schedulers.</source>
        <translation>Ce choix convient à la plupart des disques de ce type. Confirmez-le avec la comparaison des ordonnanceurs d&apos;E/S.</translation>
    </message>
    <message>
        <source>The read-ahead of the hard disk %1 is short</source>
        <translation>La lecture anticipée du disque dur %1 est courte</translation>
    </message>
    <message>
        <source>A longer read-ahead reduces the head movements when large files are read.</source>
        <translation>Une lecture anticipée plus longue réduit les mouvements des têtes lors de la lecture de gros fichiers.</translation>
    </message>
    <message>
        <source>Every read of a file in %1 causes a write</source>
        <translation>Chaque lecture d&apos;un fichier dans %1 provoque une écriture</translation>
    </message>
    <message>
        <source>The access time is updated at each read.</source>
        <translation>La date d&apos;accès est mise à jour à chaque lecture.</translation>
    </message>
    <message>
        <source>Add the option noatime to this file system in /etc/fstab.</source>
        <translation>Ajoutez l&apos;option noatime à ce système de fichiers dans /etc/fstab.</translation>
    </message>
    <message>
        <source>The TCP buffers are too small for this link</source>
        <translation>Les tampons TCP sont trop petits pour cette liaison</translation>
    </message>
    <message>
        <source>%1 Mbit/s needs %2 for a peer at 100 ms</source>
        <translation>%1 Mbit/s nécessite %2 pour un pair à 100 ms</translation>
    </message>
    <message>
        <source>One connection cannot use the whole link over a long distance. The kernel only allocates what a connection needs.</source>
        <translation>Une seule connexion ne peut pas exploiter toute la liaison sur une longue distance. Le noyau n&apos;alloue que ce qu&apos;une connexion nécessite.</translation>
    </message>
    <message>
        <source>BBR can replace the congestion control</source>
        <translation>BBR peut remplacer le contrôle de congestion</translation>
    </message>
    <message>
        <source>%1 of the segments are sent again</source>
        <translation>%1 des segments sont retransmis</translation>
    </message>
    <message>
        <source>BBR measures the bandwidth instead of waiting for losses. It helps on long or lossy links, and takes more than its share from other algorithms.</source>
        <translation>BBR mesure la bande passante au lieu d&apos;attendre les pertes. Il aide sur les liaisons longues ou avec pertes, et prend plus que sa part aux autres algorithmes.</translation>
    </message>
    <message>
        <source>Load the module first: modprobe tcp_bbr, and add it to /etc/modules-load.d to keep it.</source>
        <translation>Chargez d&apos;abord le module : modprobe tcp_bbr, et ajoutez-le à /etc/modules-load.d pour le conserver.</translation>
    </message>
    <message>
        <source>The kernel dropped received packets</source>
        <translation>Le noyau a rejeté des paquets reçus</translation>
    </message>
    <message>
        <source>%1 packets since the boot</source>
        <translation>%1 paquets depuis le démarrage</translation>
    </message>
    <message>
        <source>The queue between the network card and the protocols was full.</source>
        <translation>La file entre la carte réseau et les protocoles était pleine.</translation>
    </message>
    <message>
        <source>The reception of packets runs out of time</source>
        <translation>La réception des paquets manque de temps</translation>
    </message>
    <message>
        <source>%1 interruptions since the boot</source>
        <translation>%1 interruptions depuis le démarrage</translation>
    </message>
    <message>
        <source>The softirq stopped while packets were still waiting. A larger budget increases the throughput and the latency of the other tasks.</source>
        <translation>La softirq s&apos;est arrêtée alors que des paquets attendaient encore. Un budget plus grand augmente le débit et la latence des autres tâches.</translation>
    </message>
    <message>
        <source>A server refused connections</source>
        <translation>Un serveur a refusé des connexions</translation>
    </message>
    <message>
        <source>%1 since the boot</source>
        <translation>%1 depuis le démarrage</translation>
    </message>
    <message>
        <source>The queue of accepted connections was full. The program must also ask for a longer queue in listen(2), and restart.</source>
        <translation>La file des connexions acceptées était pleine. Le programme doit aussi demander une file plus longue dans listen(2), et redémarrer.</translation>
    </message>
    <message>
        <source>The connection tracking table is almost full</source>
        <translation>La table de suivi des connexions est presque pleine</translation>
    </message>
    <message>
        <source>New connections are dropped when it is full. Each entry uses about 320 bytes.</source>
        <translation>Les nouvelles connexions sont rejetées quand elle est pleine. Chaque entrée utilise environ 320 octets.</translation>
    </message>
    <message>
        <source>The system is close to its limit of open files</source>
        <translation>Le système est proche de sa limite de fichiers ouverts</translation>
    </message>
    <message>
        <source>Every program fails to open files when the limit is reached.</source>
        <translation>Aucun programme ne peut plus ouvrir de fichiers quand la limite est atteinte.</translation>
    </message>
    <message>
        <source>The system is close to its limit of tasks</source>
        <translation>Le système est proche de sa limite de tâches</translation>
    </message>
    <message>
        <source>No program can start when the limit is reached. Look for a program that creates threads without end.</source>
        <translation>Aucun programme ne peut démarrer quand la limite est atteinte. Cherchez un programme qui crée des threads sans fin.</translation>
    </message>
    <message>
        <source>Few files can be watched</source>
        <translation>Peu de fichiers peuvent être surveillés</translation>
    </message>
    <message>
        <source>Development environments and synchronization tools stop detecting changes. An unused watch costs nothing.</source>
        <translation>Les environnements de développement et les outils de synchronisation cessent de détecter les changements. Une surveillance inutilisée ne coûte rien.</translation>
    </message>
    <message>
        <source>The setting ends with the process. If it is a systemd service, keep it with: %1</source>
        <translation>Le réglage disparaît avec le processus. S&apos;il s&apos;agit d&apos;un service systemd, conservez-le avec : %1</translation>
    </message>
    <message>
        <source>Related parameters: %1</source>
        <translation>Paramètres associés : %1</translation>
    </message>
    <message>
        <source>The system bus is not available.</source>
        <translation>Le bus système n&apos;est pas disponible.</translation>
    </message>
    <message>
        <source>The privileged helper is not available. Install the program, or run it as root.</source>
        <translation>L&apos;assistant privilégié n&apos;est pas disponible. Installez le programme, ou exécutez-le en tant que root.</translation>
    </message>
    <message>
        <source>System</source>
        <translation>Système</translation>
    </message>
    <message>
        <source>Firmware</source>
        <translation>Firmware</translation>
    </message>
    <message>
        <source>Graphics</source>
        <translation>Graphismes</translation>
    </message>
    <message>
        <source>Display</source>
        <translation>Affichage</translation>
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
        <translation>Saisie</translation>
    </message>
    <message>
        <source>Camera</source>
        <translation>Caméra</translation>
    </message>
    <message>
        <source>Bridges and controllers</source>
        <translation>Ponts et contrôleurs</translation>
    </message>
    <message>
        <source>Buses</source>
        <translation>Bus</translation>
    </message>
    <message>
        <source>Power</source>
        <translation>Alimentation</translation>
    </message>
    <message>
        <source>Sensors</source>
        <translation>Capteurs</translation>
    </message>
    <message>
        <source>Other</source>
        <translation>Autre</translation>
    </message>
    <message>
        <source>Date</source>
        <translation>Date</translation>
    </message>
    <message>
        <source>Motherboard %1 %2</source>
        <translation>Carte mère %1 %2</translation>
    </message>
    <message>
        <source>Version</source>
        <translation>Version</translation>
    </message>
    <message>
        <source>Serial number</source>
        <translation>Numéro de série</translation>
    </message>
    <message>
        <source>Socket %1</source>
        <translation>Socket %1</translation>
    </message>
    <message>
        <source>Model</source>
        <translation>Modèle</translation>
    </message>
    <message>
        <source>Maximum frequency</source>
        <translation>Fréquence maximale</translation>
    </message>
    <message>
        <source>Current frequency</source>
        <translation>Fréquence actuelle</translation>
    </message>
    <message>
        <source>External clock</source>
        <translation>Horloge externe</translation>
    </message>
    <message>
        <source>Memory array</source>
        <translation>Groupe mémoire</translation>
    </message>
    <message>
        <source>Maximum capacity</source>
        <translation>Capacité maximale</translation>
    </message>
    <message>
        <source>Slots</source>
        <translation>Emplacements</translation>
    </message>
    <message>
        <source>yes</source>
        <translation>oui</translation>
    </message>
    <message>
        <source>no</source>
        <translation>non</translation>
    </message>
    <message>
        <source>Empty slot %1</source>
        <translation>Emplacement %1 vide</translation>
    </message>
    <message>
        <source>Manufacturer</source>
        <translation>Fabricant</translation>
    </message>
    <message>
        <source>Part number</source>
        <translation>Référence fabricant</translation>
    </message>
    <message>
        <source>Form factor</source>
        <translation>Format</translation>
    </message>
    <message>
        <source>Maximum speed</source>
        <translation>Vitesse maximale</translation>
    </message>
    <message>
        <source>Configured speed</source>
        <translation>Vitesse configurée</translation>
    </message>
    <message>
        <source>Voltage</source>
        <translation>Tension</translation>
    </message>
    <message>
        <source>Bank</source>
        <translation>Banc</translation>
    </message>
    <message>
        <source>Ranks</source>
        <translation>Rangs</translation>
    </message>
    <message>
        <source>Slot %1</source>
        <translation>Emplacement %1</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>Type</translation>
    </message>
    <message>
        <source>State</source>
        <translation>État</translation>
    </message>
    <message>
        <source>in use</source>
        <translation>utilisé</translation>
    </message>
    <message>
        <source>Architecture</source>
        <translation>Architecture</translation>
    </message>
    <message>
        <source>Chassis</source>
        <translation>Châssis</translation>
    </message>
    <message>
        <source>Family</source>
        <translation>Famille</translation>
    </message>
    <message>
        <source>Reference</source>
        <translation>Référence</translation>
    </message>
    <message>
        <source>Motherboard</source>
        <translation>Carte mère</translation>
    </message>
    <message>
        <source>Release</source>
        <translation>Révision</translation>
    </message>
    <message>
        <source>Controller firmware</source>
        <translation>Firmware du contrôleur</translation>
    </message>
    <message>
        <source>Boot mode</source>
        <translation>Mode de démarrage</translation>
    </message>
    <message>
        <source>ACPI tables</source>
        <translation>Tables ACPI</translation>
    </message>
    <message>
        <source>Vendor</source>
        <translation>Fournisseur</translation>
    </message>
    <message>
        <source>Family, model, stepping</source>
        <translation>Famille, modèle, stepping</translation>
    </message>
    <message>
        <source>Microcode</source>
        <translation>Microcode</translation>
    </message>
    <message>
        <source>Address sizes</source>
        <translation>Tailles d&apos;adresses</translation>
    </message>
    <message>
        <source>Notable features</source>
        <translation>Fonctions notables</translation>
    </message>
    <message>
        <source>Hardware bugs</source>
        <translation>Bogues matériels</translation>
    </message>
    <message>
        <source>All flags</source>
        <translation>Tous les flags</translation>
    </message>
    <message>
        <source>Cores, threads</source>
        <translation>Cœurs, threads</translation>
    </message>
    <message>
        <source>%1 cores, %2 threads (%3)</source>
        <translation>%1 cœurs, %2 threads (%3)</translation>
    </message>
    <message>
        <source>Performance cores</source>
        <translation>Cœurs performants</translation>
    </message>
    <message>
        <source>Efficient cores</source>
        <translation>Cœurs efficients</translation>
    </message>
    <message>
        <source>Processors</source>
        <translation>Processeurs</translation>
    </message>
    <message>
        <source>Cache L%1 %2, %3</source>
        <translation>Cache L%1 %2, %3</translation>
    </message>
    <message>
        <source>Associativity</source>
        <translation>Associativité</translation>
    </message>
    <message>
        <source>Sets</source>
        <translation>Ensembles</translation>
    </message>
    <message>
        <source>Line</source>
        <translation>Ligne</translation>
    </message>
    <message>
        <source>NUMA node %1</source>
        <translation>Nœud NUMA %1</translation>
    </message>
    <message>
        <source>Capacity</source>
        <translation>Capacité</translation>
    </message>
    <message>
        <source>Distances</source>
        <translation>Distances</translation>
    </message>
    <message>
        <source>Memory controller %1</source>
        <translation>Contrôleur mémoire %1</translation>
    </message>
    <message>
        <source>Corrected errors</source>
        <translation>Erreurs corrigées</translation>
    </message>
    <message>
        <source>Uncorrected errors</source>
        <translation>Erreurs non corrigées</translation>
    </message>
    <message>
        <source>Class</source>
        <translation>Classe</translation>
    </message>
    <message>
        <source>Identifier</source>
        <translation>Identifiant</translation>
    </message>
    <message>
        <source>Subsystem</source>
        <translation>Sous-système</translation>
    </message>
    <message>
        <source>PCI Express link</source>
        <translation>Liaison PCI Express</translation>
    </message>
    <message>
        <source>%1 x%2 (maximum: %3 x%4)</source>
        <translation>%1 x%2 (maximum : %3 x%4)</translation>
    </message>
    <message>
        <source>%1 vectors</source>
        <translation>%1 vecteurs</translation>
    </message>
    <message>
        <source>IOMMU group</source>
        <translation>Groupe IOMMU</translation>
    </message>
    <message>
        <source>NUMA node</source>
        <translation>Nœud NUMA</translation>
    </message>
    <message>
        <source>Power state</source>
        <translation>État d&apos;alimentation</translation>
    </message>
    <message>
        <source>Memory regions</source>
        <translation>Régions mémoire</translation>
    </message>
    <message>
        <source>Corrected PCIe errors</source>
        <translation>Erreurs PCIe corrigées</translation>
    </message>
    <message>
        <source>Declared name</source>
        <translation>Nom déclaré</translation>
    </message>
    <message>
        <source>USB version</source>
        <translation>Version USB</translation>
    </message>
    <message>
        <source>Speed</source>
        <translation>Vitesse</translation>
    </message>
    <message>
        <source>Maximum power</source>
        <translation>Puissance maximale</translation>
    </message>
    <message>
        <source>Power management</source>
        <translation>Gestion de l&apos;énergie</translation>
    </message>
    <message>
        <source>Interface %1</source>
        <translation>Interface %1</translation>
    </message>
    <message>
        <source>class %1, driver %2</source>
        <translation>classe %1, pilote %2</translation>
    </message>
    <message>
        <source>Technology</source>
        <translation>Technologie</translation>
    </message>
    <message>
        <source>rotating disk</source>
        <translation>disque rotatif</translation>
    </message>
    <message>
        <source>solid state</source>
        <translation>SSD</translation>
    </message>
    <message>
        <source>Removable</source>
        <translation>Amovible</translation>
    </message>
    <message>
        <source>Sectors</source>
        <translation>Secteurs</translation>
    </message>
    <message>
        <source>%1 B logical, %2 B physical</source>
        <translation>%1 o logiques, %2 o physiques</translation>
    </message>
    <message>
        <source>I/O scheduler</source>
        <translation>Ordonnanceur d&apos;E/S</translation>
    </message>
    <message>
        <source>Hardware queues</source>
        <translation>Files matérielles</translation>
    </message>
    <message>
        <source>Queue depth</source>
        <translation>Profondeur de file</translation>
    </message>
    <message>
        <source>Write cache</source>
        <translation>Cache d&apos;écriture</translation>
    </message>
    <message>
        <source>Partitions</source>
        <translation>Partitions</translation>
    </message>
    <message>
        <source>Built on</source>
        <translation>Construit sur</translation>
    </message>
    <message>
        <source>virtual</source>
        <translation>virtuel</translation>
    </message>
    <message>
        <source>wireless</source>
        <translation>sans fil</translation>
    </message>
    <message>
        <source>wired</source>
        <translation>filaire</translation>
    </message>
    <message>
        <source>Address</source>
        <translation>Adresse</translation>
    </message>
    <message>
        <source>Queues</source>
        <translation>Files</translation>
    </message>
    <message>
        <source>Transmit queue length</source>
        <translation>Longueur de la file d&apos;émission</translation>
    </message>
    <message>
        <source>Preferred mode</source>
        <translation>Mode préféré</translation>
    </message>
    <message>
        <source>Year</source>
        <translation>Année</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Taille</translation>
    </message>
    <message>
        <source>Sound card %1</source>
        <translation>Carte son %1</translation>
    </message>
    <message>
        <source>Physical location</source>
        <translation>Emplacement physique</translation>
    </message>
    <message>
        <source>Event nodes</source>
        <translation>Nœuds d&apos;événements</translation>
    </message>
    <message>
        <source>Connected</source>
        <translation>Connecté</translation>
    </message>
    <message>
        <source>Charge</source>
        <translation>Charge</translation>
    </message>
    <message>
        <source>Cycles</source>
        <translation>Cycles</translation>
    </message>
    <message>
        <source>Battery health</source>
        <translation>Santé de la batterie</translation>
    </message>
    <message>
        <source>Chemistry</source>
        <translation>Chimie</translation>
    </message>
    <message>
        <source>Power limits %1</source>
        <translation>Limites de puissance %1</translation>
    </message>
    <message>
        <source>Thermal zone %1</source>
        <translation>Zone thermique %1</translation>
    </message>
    <message>
        <source>Temperature</source>
        <translation>Température</translation>
    </message>
    <message>
        <source>Policy</source>
        <translation>Politique</translation>
    </message>
    <message>
        <source>Description</source>
        <translation>Description</translation>
    </message>
    <message>
        <source>Random number generator</source>
        <translation>Générateur de nombres aléatoires</translation>
    </message>
    <message>
        <source>Current source</source>
        <translation>Source actuelle</translation>
    </message>
    <message>
        <source>Available sources</source>
        <translation>Sources disponibles</translation>
    </message>
    <message>
        <source>Groups</source>
        <translation>Groupes</translation>
    </message>
    <message>
        <source>Bus</source>
        <translation>Bus</translation>
    </message>
    <message>
        <source>Hardware inventory</source>
        <translation>Inventaire matériel</translation>
    </message>
    <message>
        <source>Driver</source>
        <translation>Pilote</translation>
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
        <translation>Avertissement du noyau</translation>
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
        <translation>Tâche bloquée</translation>
    </message>
    <message>
        <source>RCU stall</source>
        <translation>RCU stall</translation>
    </message>
    <message>
        <source>Out of memory</source>
        <translation>Mémoire épuisée</translation>
    </message>
    <message>
        <source>I/O error</source>
        <translation>Erreur d&apos;E/S</translation>
    </message>
    <message>
        <source>File system error</source>
        <translation>Erreur du système de fichiers</translation>
    </message>
    <message>
        <source>Hardware error</source>
        <translation>Erreur matérielle</translation>
    </message>
    <message>
        <source>Program crash</source>
        <translation>Plantage d&apos;un programme</translation>
    </message>
    <message>
        <source>Thermal throttling</source>
        <translation>Bridage thermique</translation>
    </message>
    <message>
        <source>Firmware problem</source>
        <translation>Problème de firmware</translation>
    </message>
    <message>
        <source>Network link down</source>
        <translation>Liaison réseau coupée</translation>
    </message>
    <message>
        <source>USB error</source>
        <translation>Erreur USB</translation>
    </message>
    <message>
        <source>Access denied by the LSM</source>
        <translation>Accès refusé par le LSM</translation>
    </message>
    <message>
        <source>Invalid regular expression: %1</source>
        <translation>Expression régulière non valide : %1</translation>
    </message>
    <message>
        <source>Unknown level: %1</source>
        <translation>Niveau inconnu : %1</translation>
    </message>
    <message>
        <source>Unknown problem: %1</source>
        <translation>Problème inconnu : %1</translation>
    </message>
    <message>
        <source>A number of seconds is expected: %1</source>
        <translation>Un nombre de secondes est attendu : %1</translation>
    </message>
    <message>
        <source>journald is not used by this system</source>
        <translation>journald n&apos;est pas utilisé par ce système</translation>
    </message>
    <message>
        <source>Kernel messages of this boot (journald)</source>
        <translation>Messages du noyau de ce démarrage (journald)</translation>
    </message>
    <message>
        <source>Kernel messages of the previous boot (journald)</source>
        <translation>Messages du noyau du démarrage précédent (journald)</translation>
    </message>
    <message>
        <source>Services started during this boot (journald)</source>
        <translation>Services lancés pendant ce démarrage (journald)</translation>
    </message>
    <message>
        <source>Boot duration by service (systemd-analyze)</source>
        <translation>Durée de démarrage par service (systemd-analyze)</translation>
    </message>
    <message>
        <source>systemd is not used by this system</source>
        <translation>systemd n&apos;est pas utilisé par ce système</translation>
    </message>
    <message>
        <source>Kernel messages saved at boot (Debian, Ubuntu, Mint, Gentoo)</source>
        <translation>Messages du noyau enregistrés au démarrage (Debian, Ubuntu, Mint, Gentoo)</translation>
    </message>
    <message>
        <source>Console messages of the boot (Fedora, Red Hat, Ubuntu)</source>
        <translation>Messages console du démarrage (Fedora, Red Hat, Ubuntu)</translation>
    </message>
    <message>
        <source>Services started by OpenRC (Gentoo)</source>
        <translation>Services lancés par OpenRC (Gentoo)</translation>
    </message>
    <message>
        <source>only root can read this file</source>
        <translation>seul root peut lire ce fichier</translation>
    </message>
    <message>
        <source>the file is empty</source>
        <translation>le fichier est vide</translation>
    </message>
    <message>
        <source>the file does not exist</source>
        <translation>le fichier n&apos;existe pas</translation>
    </message>
    <message>
        <source>The journal could not be read.</source>
        <translation>Le journal n&apos;a pas pu être lu.</translation>
    </message>
    <message>
        <source>(root only)</source>
        <translation>(root uniquement)</translation>
    </message>
    <message>
        <source>Heap</source>
        <translation>Tas</translation>
    </message>
    <message>
        <source>Stack</source>
        <translation>Pile</translation>
    </message>
    <message>
        <source>Anonymous</source>
        <translation>Anonyme</translation>
    </message>
    <message>
        <source>Program</source>
        <translation>Programme</translation>
    </message>
    <message>
        <source>Library</source>
        <translation>Bibliothèque</translation>
    </message>
    <message>
        <source>File</source>
        <translation>Fichier</translation>
    </message>
    <message>
        <source>Shared memory</source>
        <translation>Mémoire partagée</translation>
    </message>
    <message>
        <source>Device</source>
        <translation>Périphérique</translation>
    </message>
    <message>
        <source>Kernel</source>
        <translation>Noyau</translation>
    </message>
    <message>
        <source>This file blocks, or reading it consumes its content.</source>
        <translation>Ce fichier est bloquant, ou sa lecture consomme son contenu.</translation>
    </message>
    <message>
        <source>This file gives access to raw memory.</source>
        <translation>Ce fichier donne accès à la mémoire brute.</translation>
    </message>
    <message>
        <source>voluntary or none</source>
        <translation>voluntary ou none</translation>
    </message>
    <message>
        <source>Mandatory access control with labels and a type enforcement policy</source>
        <translation>Contrôle d&apos;accès obligatoire avec des étiquettes et une politique de type enforcement</translation>
    </message>
    <message>
        <source>Mode</source>
        <translation>Mode</translation>
    </message>
    <message>
        <source>Policy version</source>
        <translation>Version de la politique</translation>
    </message>
    <message>
        <source>Mandatory access control with one profile per program</source>
        <translation>Contrôle d&apos;accès obligatoire avec un profil par programme</translation>
    </message>
    <message>
        <source>Profiles in enforce mode</source>
        <translation>Profils en mode enforce</translation>
    </message>
    <message>
        <source>Profiles in complain mode</source>
        <translation>Profils en mode complain</translation>
    </message>
    <message>
        <source>Profiles</source>
        <translation>Profils</translation>
    </message>
    <message>
        <source>Simplified mandatory access control with labels, used by embedded systems</source>
        <translation>Contrôle d&apos;accès obligatoire simplifié avec des étiquettes, utilisé par les systèmes embarqués</translation>
    </message>
    <message>
        <source>Rules</source>
        <translation>Règles</translation>
    </message>
    <message>
        <source>Ambient label</source>
        <translation>Étiquette ambiante</translation>
    </message>
    <message>
        <source>Mandatory access control based on the path of the programs</source>
        <translation>Contrôle d&apos;accès obligatoire fondé sur le chemin des programmes</translation>
    </message>
    <message>
        <source>Out-of-tree hardening patch: RBAC, memory protections, restrictions of chroot</source>
        <translation>Correctif de durcissement hors arbre : RBAC, protections mémoire, restrictions de chroot</translation>
    </message>
    <message>
        <source>Configuration locked</source>
        <translation>Configuration verrouillée</translation>
    </message>
    <message>
        <source>Restricts ptrace between the processes of a user</source>
        <translation>Restreint ptrace entre les processus d&apos;un utilisateur</translation>
    </message>
    <message>
        <source>Sandbox that a program without privilege applies to itself</source>
        <translation>Bac à sable qu&apos;un programme sans privilège s&apos;applique à lui-même</translation>
    </message>
    <message>
        <source>Prevents root from modifying the running kernel</source>
        <translation>Empêche root de modifier le noyau en cours d&apos;exécution</translation>
    </message>
    <message>
        <source>Level</source>
        <translation>Niveau</translation>
    </message>
    <message>
        <source>Security policies written as eBPF programs</source>
        <translation>Politiques de sécurité écrites sous forme de programmes eBPF</translation>
    </message>
    <message>
        <source>Restricts the identity changes allowed by CAP_SETUID</source>
        <translation>Restreint les changements d&apos;identité autorisés par CAP_SETUID</translation>
    </message>
    <message>
        <source>Kernel files are only loaded from one trusted file system</source>
        <translation>Les fichiers du noyau ne sont chargés que depuis un système de fichiers de confiance</translation>
    </message>
    <message>
        <source>Integrity policy: only verified files can be executed</source>
        <translation>Politique d&apos;intégrité : seuls les fichiers vérifiés peuvent être exécutés</translation>
    </message>
    <message>
        <source>Measures and verifies the integrity of files</source>
        <translation>Mesure et vérifie l&apos;intégrité des fichiers</translation>
    </message>
    <message>
        <source>Capabilities</source>
        <translation>Capabilities</translation>
    </message>
    <message>
        <source>Splits the power of root in independent privileges</source>
        <translation>Divise le pouvoir de root en privilèges indépendants</translation>
    </message>
    <message>
        <source>The firmware only starts signed boot loaders and kernels.</source>
        <translation>Le firmware ne démarre que des chargeurs d&apos;amorçage et des noyaux signés.</translation>
    </message>
    <message>
        <source>Signed modules only</source>
        <translation>Modules signés uniquement</translation>
    </message>
    <message>
        <source>An unsigned module cannot be loaded.</source>
        <translation>Un module non signé ne peut pas être chargé.</translation>
    </message>
    <message>
        <source>Address space layout randomization of the processes.</source>
        <translation>Distribution aléatoire de l&apos;espace d&apos;adressage des processus.</translation>
    </message>
    <message>
        <source>Hides the addresses of the kernel.</source>
        <translation>Masque les adresses du noyau.</translation>
    </message>
    <message>
        <source>Reserves the kernel log to administrators.</source>
        <translation>Réserve le journal du noyau aux administrateurs.</translation>
    </message>
    <message>
        <source>Restricts performance counters for regular users.</source>
        <translation>Restreint les compteurs de performance pour les utilisateurs ordinaires.</translation>
    </message>
    <message>
        <source>Regular users cannot load eBPF programs.</source>
        <translation>Les utilisateurs ordinaires ne peuvent pas charger de programmes eBPF.</translation>
    </message>
    <message>
        <source>Protects the eBPF compiler against JIT spraying.</source>
        <translation>Protège le compilateur eBPF contre le JIT spraying.</translation>
    </message>
    <message>
        <source>A process cannot read the memory of its siblings.</source>
        <translation>Un processus ne peut pas lire la mémoire de ses processus frères.</translation>
    </message>
    <message>
        <source>The running kernel cannot be replaced.</source>
        <translation>Le noyau en cours d&apos;exécution ne peut pas être remplacé.</translation>
    </message>
    <message>
        <source>Blocks symbolic link attacks in shared directories.</source>
        <translation>Bloque les attaques par lien symbolique dans les répertoires partagés.</translation>
    </message>
    <message>
        <source>Blocks hard link attacks.</source>
        <translation>Bloque les attaques par lien physique.</translation>
    </message>
    <message>
        <source>Blocks attacks on FIFOs in shared directories.</source>
        <translation>Bloque les attaques sur les FIFO dans les répertoires partagés.</translation>
    </message>
    <message>
        <source>Blocks attacks on files in shared directories.</source>
        <translation>Bloque les attaques sur les fichiers dans les répertoires partagés.</translation>
    </message>
    <message>
        <source>Memory of privileged programs is not dumped.</source>
        <translation>La mémoire des programmes privilégiés n&apos;est pas vidée dans un dump.</translation>
    </message>
    <message>
        <source>Resists SYN flood attacks.</source>
        <translation>Résiste aux attaques par SYN flood.</translation>
    </message>
    <message>
        <source>Drops packets with a forged source address.</source>
        <translation>Rejette les paquets dont l&apos;adresse source est falsifiée.</translation>
    </message>
    <message>
        <source>not supported</source>
        <translation>non pris en charge</translation>
    </message>
    <message numerus="yes">
        <source>%n device(s)</source>
        <translation>
            <numerusform>%n périphérique</numerusform>
            <numerusform>%n périphériques</numerusform>
        </translation>
    </message>
    <message>
        <source>%1 threads</source>
        <translation>%1 threads</translation>
    </message>
    <message>
        <source>%1 mounts</source>
        <translation>%1 montages</translation>
    </message>
    <message>
        <source>Threads</source>
        <translation>Threads</translation>
    </message>
    <message>
        <source>Running</source>
        <translation>En cours d&apos;exécution</translation>
    </message>
    <message>
        <source>Blocked on I/O</source>
        <translation>Bloqués en E/S</translation>
    </message>
    <message>
        <source>Created since the boot</source>
        <translation>Créés depuis le démarrage</translation>
    </message>
    <message>
        <source>CPU pressure</source>
        <translation>Pression CPU</translation>
    </message>
    <message>
        <source>Context switches</source>
        <translation>Changements de contexte</translation>
    </message>
    <message>
        <source>Longest run queue delay</source>
        <translation>Plus long délai en file d&apos;exécution</translation>
    </message>
    <message>
        <source>Load average</source>
        <translation>Charge moyenne</translation>
    </message>
    <message>
        <source>Tickless CPUs</source>
        <translation>CPU sans tick</translation>
    </message>
    <message>
        <source>Page faults</source>
        <translation>Défauts de page</translation>
    </message>
    <message>
        <source>Major faults</source>
        <translation>Défauts majeurs</translation>
    </message>
    <message>
        <source>%1 open files</source>
        <translation>%1 fichiers ouverts</translation>
    </message>
    <message>
        <source>Open files</source>
        <translation>Fichiers ouverts</translation>
    </message>
    <message>
        <source>Cached directory entries</source>
        <translation>Entrées de répertoire en cache</translation>
    </message>
    <message>
        <source>%1 segments</source>
        <translation>%1 segments</translation>
    </message>
    <message>
        <source>Shared memory segments</source>
        <translation>Segments de mémoire partagée</translation>
    </message>
    <message>
        <source>Semaphore arrays</source>
        <translation>Tableaux de sémaphores</translation>
    </message>
    <message>
        <source>Message queues</source>
        <translation>Files de messages</translation>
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
        <translation>%1 algorithmes</translation>
    </message>
    <message>
        <source>Registered algorithms</source>
        <translation>Algorithmes enregistrés</translation>
    </message>
    <message>
        <source>Accelerated</source>
        <translation>Accélérés</translation>
    </message>
    <message>
        <source>%1 used</source>
        <translation>%1 utilisés</translation>
    </message>
    <message>
        <source>Memory pressure</source>
        <translation>Pression mémoire</translation>
    </message>
    <message>
        <source>Swap in</source>
        <translation>Lecture du swap</translation>
    </message>
    <message>
        <source>Swap out</source>
        <translation>Écriture du swap</translation>
    </message>
    <message>
        <source>Fragmentation of zone %1</source>
        <translation>Fragmentation de la zone %1</translation>
    </message>
    <message>
        <source>Share of the free memory that cannot provide a 2 MiB page.</source>
        <translation>Part de la mémoire libre qui ne peut pas fournir une page de 2 Mio.</translation>
    </message>
    <message>
        <source>Registered disk file systems</source>
        <translation>Systèmes de fichiers sur disque enregistrés</translation>
    </message>
    <message>
        <source>%1 TCP connections</source>
        <translation>%1 connexions TCP</translation>
    </message>
    <message>
        <source>Retransmissions</source>
        <translation>Retransmissions</translation>
    </message>
    <message>
        <source>Listen queue overflows</source>
        <translation>Débordements de la file d&apos;écoute</translation>
    </message>
    <message>
        <source>Congestion control</source>
        <translation>Contrôle de congestion</translation>
    </message>
    <message>
        <source>%1 flows</source>
        <translation>%1 flux</translation>
    </message>
    <message>
        <source>Tracked connections</source>
        <translation>Connexions suivies</translation>
    </message>
    <message>
        <source>Clock event device</source>
        <translation>Périphérique d&apos;événements d&apos;horloge</translation>
    </message>
    <message>
        <source>Uptime</source>
        <translation>Temps de fonctionnement</translation>
    </message>
    <message>
        <source>Interrupts</source>
        <translation>Interruptions</translation>
    </message>
    <message>
        <source>Software interrupts</source>
        <translation>Interruptions logicielles</translation>
    </message>
    <message>
        <source>CPU time in interrupts</source>
        <translation>Temps CPU en interruptions</translation>
    </message>
    <message>
        <source>Default affinity</source>
        <translation>Affinité par défaut</translation>
    </message>
    <message>
        <source>%1 read, %2 written, %3 busy, %4 ms wait</source>
        <translation>%1 lus, %2 écrits, %3 occupé, %4 ms d&apos;attente</translation>
    </message>
    <message>
        <source>I/O pressure</source>
        <translation>Pression E/S</translation>
    </message>
    <message>
        <source>Packets dropped by the backlog</source>
        <translation>Paquets rejetés par le backlog</translation>
    </message>
    <message>
        <source>Exhausted budgets</source>
        <translation>Budgets épuisés</translation>
    </message>
    <message>
        <source>%1 modules</source>
        <translation>%1 modules</translation>
    </message>
    <message>
        <source>Loaded modules</source>
        <translation>Modules chargés</translation>
    </message>
    <message>
        <source>Classes</source>
        <translation>Classes</translation>
    </message>
    <message>
        <source>fixed</source>
        <translation>fixe</translation>
    </message>
    <message>
        <source>Frequency driver</source>
        <translation>Pilote de fréquence</translation>
    </message>
    <message>
        <source>Governor</source>
        <translation>Gouverneur</translation>
    </message>
    <message>
        <source>Energy preference</source>
        <translation>Préférence énergétique</translation>
    </message>
    <message>
        <source>Idle driver</source>
        <translation>Pilote d&apos;inactivité</translation>
    </message>
    <message>
        <source>Thermal throttling events</source>
        <translation>Événements de bridage thermique</translation>
    </message>
    <message>
        <source>Sleep modes</source>
        <translation>Modes de veille</translation>
    </message>
    <message>
        <source>Idle state %1</source>
        <translation>État d&apos;inactivité %1</translation>
    </message>
    <message>
        <source>Pseudo terminals</source>
        <translation>Pseudo-terminaux</translation>
    </message>
    <message>
        <source>Consoles</source>
        <translation>Consoles</translation>
    </message>
    <message>
        <source>Line disciplines</source>
        <translation>Disciplines de ligne</translation>
    </message>
    <message>
        <source>User</source>
        <translation>Utilisateur</translation>
    </message>
    <message>
        <source>I/O wait</source>
        <translation>Attente E/S</translation>
    </message>
    <message>
        <source>Stolen</source>
        <translation>Volé</translation>
    </message>
    <message>
        <source>Online</source>
        <translation>En ligne</translation>
    </message>
    <message>
        <source>NUMA nodes</source>
        <translation>Nœuds NUMA</translation>
    </message>
    <message numerus="yes">
        <source>%n disk(s)</source>
        <translation>
            <numerusform>%n disque</numerusform>
            <numerusform>%n disques</numerusform>
        </translation>
    </message>
    <message>
        <source>%1 received, %2 sent</source>
        <translation>%1 reçus, %2 envoyés</translation>
    </message>
    <message>
        <source>suspended</source>
        <translation>suspendu</translation>
    </message>
    <message>
        <source>load unknown</source>
        <translation>charge inconnue</translation>
    </message>
    <message>
        <source>PCI devices</source>
        <translation>Périphériques PCI</translation>
    </message>
    <message>
        <source>USB devices</source>
        <translation>Périphériques USB</translation>
    </message>
    <message>
        <source>IOMMU groups</source>
        <translation>Groupes IOMMU</translation>
    </message>
    <message>
        <source>User space interfaces</source>
        <translation>Interfaces vers l&apos;espace utilisateur</translation>
    </message>
    <message>
        <source>Core subsystems</source>
        <translation>Sous-systèmes centraux</translation>
    </message>
    <message>
        <source>Internal services</source>
        <translation>Services internes</translation>
    </message>
    <message>
        <source>Hardware abstraction</source>
        <translation>Abstraction matérielle</translation>
    </message>
    <message>
        <source>Device drivers</source>
        <translation>Pilotes de périphériques</translation>
    </message>
    <message>
        <source>Hardware</source>
        <translation>Matériel</translation>
    </message>
    <message>
        <source>Processing</source>
        <translation>Traitement</translation>
    </message>
    <message>
        <source>Devices</source>
        <translation>Périphériques</translation>
    </message>
    <message>
        <source>Pseudo file systems that expose the kernel to user space.</source>
        <translation>Pseudo-systèmes de fichiers qui exposent le noyau à l&apos;espace utilisateur.</translation>
    </message>
    <message>
        <source>System calls</source>
        <translation>Appels système</translation>
    </message>
    <message>
        <source>Entry point of every request made by a program.</source>
        <translation>Point d&apos;entrée de toute requête faite par un programme.</translation>
    </message>
    <message>
        <source>Virtual memory</source>
        <translation>Mémoire virtuelle</translation>
    </message>
    <message>
        <source>Address space of each process: mmap, page tables and page faults.</source>
        <translation>Espace d&apos;adressage de chaque processus : mmap, tables de pages et défauts de page.</translation>
    </message>
    <message>
        <source>Common interface of every file system: open, read, write and their caches.</source>
        <translation>Interface commune à tous les systèmes de fichiers : open, read, write et leurs caches.</translation>
    </message>
    <message>
        <source>Programming interface of the network.</source>
        <translation>Interface de programmation du réseau.</translation>
    </message>
    <message>
        <source>Terminals</source>
        <translation>Terminaux</translation>
    </message>
    <message>
        <source>Consoles, serial lines, pseudo terminals and their line disciplines.</source>
        <translation>Consoles, liaisons série, pseudo-terminaux et leurs disciplines de ligne.</translation>
    </message>
    <message>
        <source>Linux Security Modules: every sensitive operation asks for their approval.</source>
        <translation>Linux Security Modules : chaque opération sensible demande leur accord.</translation>
    </message>
    <message>
        <source>Creation, signals and end of processes and threads.</source>
        <translation>Création, signaux et fin des processus et des threads.</translation>
    </message>
    <message>
        <source>Paging and reclaim</source>
        <translation>Pagination et récupération</translation>
    </message>
    <message>
        <source>Finds free memory: page replacement, swap, compaction and the OOM killer.</source>
        <translation>Trouve de la mémoire libre : remplacement de pages, swap, compaction et OOM killer.</translation>
    </message>
    <message>
        <source>File systems</source>
        <translation>Systèmes de fichiers</translation>
    </message>
    <message>
        <source>Organization of the files on the disks, or on the network.</source>
        <translation>Organisation des fichiers sur les disques, ou sur le réseau.</translation>
    </message>
    <message>
        <source>Protocols</source>
        <translation>Protocoles</translation>
    </message>
    <message>
        <source>TCP, UDP, IP and their congestion control.</source>
        <translation>TCP, UDP, IP et leur contrôle de congestion.</translation>
    </message>
    <message>
        <source>Communication between processes: shared memory, semaphores, queues, futexes.</source>
        <translation>Communication entre processus : mémoire partagée, sémaphores, files, futex.</translation>
    </message>
    <message>
        <source>Tracing and eBPF</source>
        <translation>Traçage et eBPF</translation>
    </message>
    <message>
        <source>ftrace, perf events, kprobes and eBPF programs.</source>
        <translation>ftrace, événements perf, kprobes et programmes eBPF.</translation>
    </message>
    <message>
        <source>Process scheduler</source>
        <translation>Ordonnanceur de processus</translation>
    </message>
    <message>
        <source>Chooses the task of each CPU: EEVDF or CFS, real-time and deadline classes.</source>
        <translation>Choisit la tâche de chaque CPU : EEVDF ou CFS, classes temps réel et deadline.</translation>
    </message>
    <message>
        <source>Page cache</source>
        <translation>Page cache</translation>
    </message>
    <message>
        <source>Keeps the content of files in memory and writes it back later.</source>
        <translation>Garde le contenu des fichiers en mémoire et le réécrit plus tard.</translation>
    </message>
    <message>
        <source>Cryptography</source>
        <translation>Cryptographie</translation>
    </message>
    <message>
        <source>Algorithms used by dm-crypt, IPsec, WireGuard and module signatures.</source>
        <translation>Algorithmes utilisés par dm-crypt, IPsec, WireGuard et les signatures de modules.</translation>
    </message>
    <message>
        <source>Packet filtering, address translation and connection tracking.</source>
        <translation>Filtrage de paquets, traduction d&apos;adresses et suivi des connexions.</translation>
    </message>
    <message>
        <source>Device model</source>
        <translation>Modèle de périphériques</translation>
    </message>
    <message>
        <source>Buses, classes, drivers and loadable modules.</source>
        <translation>Bus, classes, pilotes et modules chargeables.</translation>
    </message>
    <message>
        <source>Time</source>
        <translation>Temps</translation>
    </message>
    <message>
        <source>Clock sources, high resolution timers and the tick.</source>
        <translation>Sources d&apos;horloge, temporisateurs haute résolution et tick.</translation>
    </message>
    <message>
        <source>Hardware interrupts, software interrupts and workqueues.</source>
        <translation>Interruptions matérielles, interruptions logicielles et workqueues.</translation>
    </message>
    <message>
        <source>Allocators</source>
        <translation>Allocateurs</translation>
    </message>
    <message>
        <source>Buddy allocator of physical pages and SLUB allocator of objects.</source>
        <translation>Allocateur buddy de pages physiques et allocateur SLUB d&apos;objets.</translation>
    </message>
    <message>
        <source>Block layer</source>
        <translation>Couche bloc</translation>
    </message>
    <message>
        <source>Merges and dispatches disk requests to the hardware queues.</source>
        <translation>Fusionne les requêtes disque et les distribue aux files matérielles.</translation>
    </message>
    <message>
        <source>Packet scheduler</source>
        <translation>Ordonnanceur de paquets</translation>
    </message>
    <message>
        <source>Queues packets before the adapter, and processes the received ones.</source>
        <translation>Met les paquets en file avant la carte, et traite ceux reçus.</translation>
    </message>
    <message>
        <source>Frequencies, idle states, sleep and temperature limits.</source>
        <translation>Fréquences, états d&apos;inactivité, veille et limites de température.</translation>
    </message>
    <message>
        <source>Universal Serial Bus stack and its class drivers.</source>
        <translation>Pile Universal Serial Bus et ses pilotes de classe.</translation>
    </message>
    <message>
        <source>Sound cards and codecs.</source>
        <translation>Cartes son et codecs.</translation>
    </message>
    <message>
        <source>Order of the disk requests: none, mq-deadline, kyber or bfq.</source>
        <translation>Ordre des requêtes disque : none, mq-deadline, kyber ou bfq.</translation>
    </message>
    <message>
        <source>Disk drivers</source>
        <translation>Pilotes de disques</translation>
    </message>
    <message>
        <source>NVMe, SATA, SCSI, MMC and virtio drivers.</source>
        <translation>Pilotes NVMe, SATA, SCSI, MMC et virtio.</translation>
    </message>
    <message>
        <source>Network drivers</source>
        <translation>Pilotes réseau</translation>
    </message>
    <message>
        <source>Ethernet, Wi-Fi and virtual interfaces.</source>
        <translation>Ethernet, Wi-Fi et interfaces virtuelles.</translation>
    </message>
    <message>
        <source>Direct Rendering Manager: displays and graphics processors.</source>
        <translation>Direct Rendering Manager : écrans et processeurs graphiques.</translation>
    </message>
    <message>
        <source>Buses and sensors</source>
        <translation>Bus et capteurs</translation>
    </message>
    <message>
        <source>PCI Express, USB controllers, IOMMU and temperature sensors.</source>
        <translation>PCI Express, contrôleurs USB, IOMMU et capteurs de température.</translation>
    </message>
    <message>
        <source>Cores, threads, registers and caches.</source>
        <translation>Cœurs, threads, registres et caches.</translation>
    </message>
    <message>
        <source>Physical memory, address translation and TLB.</source>
        <translation>Mémoire physique, traduction d&apos;adresses et TLB.</translation>
    </message>
    <message>
        <source>Disks</source>
        <translation>Disques</translation>
    </message>
    <message>
        <source>Physical storage devices.</source>
        <translation>Périphériques de stockage physiques.</translation>
    </message>
    <message>
        <source>Network adapters</source>
        <translation>Cartes réseau</translation>
    </message>
    <message>
        <source>Physical network devices and their traffic.</source>
        <translation>Périphériques réseau physiques et leur trafic.</translation>
    </message>
    <message>
        <source>GPU and inputs</source>
        <translation>GPU et entrées</translation>
    </message>
    <message>
        <source>Graphics processors and input devices.</source>
        <translation>Processeurs graphiques et périphériques de saisie.</translation>
    </message>
    <message>
        <source>modprobe refused the operation.</source>
        <translation>modprobe a refusé l&apos;opération.</translation>
    </message>
    <message>
        <source>Invalid module name.</source>
        <translation>Nom de module non valide.</translation>
    </message>
    <message>
        <source>Invalid module parameter: %1</source>
        <translation>Paramètre de module non valide : %1</translation>
    </message>
    <message>
        <source>Invalid parameter name: %1</source>
        <translation>Nom de paramètre non valide : %1</translation>
    </message>
    <message>
        <source>The value of %1 must be a single line that is not empty.</source>
        <translation>La valeur de %1 doit être une seule ligne non vide.</translation>
    </message>
    <message>
        <source>%1 expects a whole number, not &quot;%2&quot;.</source>
        <translation>%1 attend un nombre entier, pas « %2 ».</translation>
    </message>
    <message>
        <source>%1 must be between %2 and %3.</source>
        <translation>%1 doit être compris entre %2 et %3.</translation>
    </message>
    <message>
        <source>%1 only accepts 0 or 1.</source>
        <translation>%1 n&apos;accepte que 0 ou 1.</translation>
    </message>
    <message>
        <source>%1 only accepts: %2.</source>
        <translation>%1 n&apos;accepte que : %2.</translation>
    </message>
    <message>
        <source>The process is not identified.</source>
        <translation>Le processus n&apos;est pas identifié.</translation>
    </message>
    <message>
        <source>The nice value must be between -20 and 19.</source>
        <translation>La valeur nice doit être comprise entre -20 et 19.</translation>
    </message>
    <message>
        <source>The real-time priority must be between 1 and 99.</source>
        <translation>La priorité temps réel doit être comprise entre 1 et 99.</translation>
    </message>
    <message>
        <source>SCHED_DEADLINE needs: 1024 ns ≤ runtime ≤ deadline ≤ period.</source>
        <translation>SCHED_DEADLINE exige : 1024 ns ≤ runtime ≤ deadline ≤ period.</translation>
    </message>
    <message>
        <source>SCHED_DEADLINE applies to a single thread.</source>
        <translation>SCHED_DEADLINE s&apos;applique à un seul thread.</translation>
    </message>
    <message>
        <source>The kernel does not accept an affinity with SCHED_DEADLINE.</source>
        <translation>Le noyau n&apos;accepte pas d&apos;affinité avec SCHED_DEADLINE.</translation>
    </message>
    <message>
        <source>This scheduling policy cannot be selected.</source>
        <translation>Cette politique d&apos;ordonnancement ne peut pas être sélectionnée.</translation>
    </message>
    <message>
        <source>The process %1 does not exist anymore.</source>
        <translation>Le processus %1 n&apos;existe plus.</translation>
    </message>
    <message>
        <source>The processors of the task %1 could not be changed: %2</source>
        <translation>Les processeurs de la tâche %1 n&apos;ont pas pu être changés : %2</translation>
    </message>
    <message>
        <source>The policy of the task %1 could not be changed: %2</source>
        <translation>La politique de la tâche %1 n&apos;a pas pu être changée : %2</translation>
    </message>
    <message>
        <source>%1 is not in the list of the settings that can be changed.</source>
        <translation>%1 ne figure pas dans la liste des réglages modifiables.</translation>
    </message>
    <message>
        <source>Unknown transaction: %1</source>
        <translation>Transaction inconnue : %1</translation>
    </message>
    <message>
        <source>The transaction %1 is damaged.</source>
        <translation>La transaction %1 est endommagée.</translation>
    </message>
    <message>
        <source>The number of changes is not valid.</source>
        <translation>Le nombre de modifications n&apos;est pas valide.</translation>
    </message>
    <message>
        <source>%1 is protected, because it can run programs as root or has no lasting value.</source>
        <translation>%1 est protégé, car il peut exécuter des programmes en tant que root ou n&apos;a pas de valeur durable.</translation>
    </message>
    <message>
        <source>%1 cannot be kept after a reboot, because its name can change.</source>
        <translation>%1 ne peut pas être conservé après un redémarrage, car son nom peut changer.</translation>
    </message>
    <message>
        <source>%1 appears twice.</source>
        <translation>%1 apparaît deux fois.</translation>
    </message>
    <message>
        <source>The kernel ignored the new value of %1.</source>
        <translation>Le noyau a ignoré la nouvelle valeur de %1.</translation>
    </message>
    <message>
        <source>The previous values could not all be restored: %1</source>
        <translation>Les valeurs précédentes n&apos;ont pas toutes pu être rétablies : %1</translation>
    </message>
    <message>
        <source>This transaction was already undone.</source>
        <translation>Cette transaction a déjà été annulée.</translation>
    </message>
</context>
<context>
    <name>QObject</name>
    <message>
        <source>Critical</source>
        <translation>Critique</translation>
    </message>
    <message>
        <source>Warning</source>
        <translation>Avertissement</translation>
    </message>
    <message>
        <source>Information</source>
        <translation>Information</translation>
    </message>
    <message>
        <source>Use of the computer</source>
        <translation>Usage de l&apos;ordinateur</translation>
    </message>
    <message>
        <source>Apply the settings</source>
        <translation>Appliquer les réglages</translation>
    </message>
    <message>
        <source>The changes are applied together, verified and recorded. They can be undone in the history.</source>
        <translation>Les modifications sont appliquées ensemble, vérifiées et enregistrées. Elles peuvent être annulées dans l&apos;historique.</translation>
    </message>
    <message>
        <source>High</source>
        <translation>Élevé</translation>
    </message>
    <message>
        <source>Medium</source>
        <translation>Moyen</translation>
    </message>
    <message>
        <source>Low</source>
        <translation>Faible</translation>
    </message>
    <message>
        <source>yes</source>
        <translation>oui</translation>
    </message>
    <message>
        <source>no: its name can change</source>
        <translation>non : son nom peut changer</translation>
    </message>
    <message>
        <source>no: ends with the process</source>
        <translation>non : disparaît avec le processus</translation>
    </message>
    <message>
        <source>Setting</source>
        <translation>Réglage</translation>
    </message>
    <message>
        <source>Current</source>
        <translation>Actuel</translation>
    </message>
    <message>
        <source>New</source>
        <translation>Nouveau</translation>
    </message>
    <message>
        <source>Risk</source>
        <translation>Risque</translation>
    </message>
    <message>
        <source>Can be kept</source>
        <translation>Conservable</translation>
    </message>
    <message>
        <source>Attention: one of these settings cannot be undone before the next reboot.</source>
        <translation>Attention : un de ces réglages ne peut pas être annulé avant le prochain redémarrage.</translation>
    </message>
    <message>
        <source>Keep these settings after a reboot</source>
        <translation>Conserver ces réglages après un redémarrage</translation>
    </message>
    <message>
        <source>Writes them to /etc/sysctl.d and /etc/tmpfiles.d. Try them for some time first.</source>
        <translation>Les écrit dans /etc/sysctl.d et /etc/tmpfiles.d. Essayez-les d&apos;abord un certain temps.</translation>
    </message>
    <message>
        <source>Apply</source>
        <translation>Appliquer</translation>
    </message>
    <message>
        <source>The settings were applied.</source>
        <translation>Les réglages ont été appliqués.</translation>
    </message>
    <message>
        <source>Scheduling of %1</source>
        <translation>Ordonnancement de %1</translation>
    </message>
    <message>
        <source>Every thread of the process</source>
        <translation>Tous les threads du processus</translation>
    </message>
    <message>
        <source>Policy</source>
        <translation>Politique</translation>
    </message>
    <message>
        <source>Nice value</source>
        <translation>Valeur nice</translation>
    </message>
    <message>
        <source>Real-time priority</source>
        <translation>Priorité temps réel</translation>
    </message>
    <message>
        <source>Runtime</source>
        <translation>Durée d&apos;exécution</translation>
    </message>
    <message>
        <source>Deadline</source>
        <translation>Échéance</translation>
    </message>
    <message>
        <source>Period</source>
        <translation>Période</translation>
    </message>
    <message>
        <source>Allowed CPUs</source>
        <translation>CPU autorisés</translation>
    </message>
    <message>
        <source>Fair sharing between ordinary tasks.</source>
        <translation>Partage équitable entre les tâches ordinaires.</translation>
    </message>
    <message>
        <source>For long computations: fewer preemptions, and slower reactions.</source>
        <translation>Pour les longs calculs : moins de préemptions, et des réactions plus lentes.</translation>
    </message>
    <message>
        <source>Runs only when nothing else needs the processor.</source>
        <translation>Ne s&apos;exécute que si rien d&apos;autre n&apos;a besoin du processeur.</translation>
    </message>
    <message>
        <source>Real time: runs until it sleeps. An endless loop freezes its processor.</source>
        <translation>Temps réel : s&apos;exécute jusqu&apos;à ce qu&apos;elle s&apos;endorme. Une boucle sans fin fige son processeur.</translation>
    </message>
    <message>
        <source>Real time: tasks of the same priority take turns.</source>
        <translation>Temps réel : les tâches de même priorité s&apos;exécutent à tour de rôle.</translation>
    </message>
    <message>
        <source>Real time: the kernel guarantees the runtime in each period, and refuses an impossible load.</source>
        <translation>Temps réel : le noyau garantit la durée d&apos;exécution à chaque période, et refuse une charge impossible.</translation>
    </message>
    <message>
        <source>The list of CPUs is not valid. Example: 0-3,8</source>
        <translation>La liste des CPU n&apos;est pas valide. Exemple : 0-3,8</translation>
    </message>
    <message>
        <source>The scheduling was changed until the process ends.</source>
        <translation>L&apos;ordonnancement a été modifié jusqu&apos;à la fin du processus.</translation>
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
        <translation>À propos de Linux Kernel Explorer</translation>
    </message>
    <message>
        <source>Version %1</source>
        <translation>Version %1</translation>
    </message>
    <message>
        <source>Observes, analyzes and tunes the Linux kernel.</source>
        <translation>Observe, analyse et règle le noyau Linux.</translation>
    </message>
    <message>
        <source>Source code on GitHub</source>
        <translation>Code source sur GitHub</translation>
    </message>
    <message>
        <source>MIT license</source>
        <translation>Licence MIT</translation>
    </message>
    <message>
        <source>Tux, the Linux mascot, was drawn by Larry Ewing with The GIMP.</source>
        <translation>Tux, la mascotte de Linux, a été dessiné par Larry Ewing avec The GIMP.</translation>
    </message>
</context>
<context>
    <name>lke::AuditPage</name>
    <message>
        <source>System audit</source>
        <translation>Audit du système</translation>
    </message>
    <message>
        <source>Looks at the processes, the memory, the disks and the network, then proposes settings adapted to this computer.</source>
        <translation>Examine les processus, la mémoire, les disques et le réseau, puis propose des réglages adaptés à cet ordinateur.</translation>
    </message>
    <message>
        <source>Setting</source>
        <translation>Réglage</translation>
    </message>
    <message>
        <source>Current</source>
        <translation>Actuel</translation>
    </message>
    <message>
        <source>Proposed</source>
        <translation>Proposé</translation>
    </message>
    <message>
        <source>Kept after a reboot</source>
        <translation>Conservé après redémarrage</translation>
    </message>
    <message>
        <source>Apply the selection…</source>
        <translation>Appliquer la sélection…</translation>
    </message>
    <message>
        <source>Audit again</source>
        <translation>Relancer l&apos;audit</translation>
    </message>
    <message>
        <source>Repeats the audit with the present activity</source>
        <translation>Répète l&apos;audit avec l&apos;activité actuelle</translation>
    </message>
    <message>
        <source>Recommendation</source>
        <translation>Recommandation</translation>
    </message>
    <message>
        <source>Measured</source>
        <translation>Mesuré</translation>
    </message>
    <message>
        <source>Recommendations</source>
        <translation>Recommandations</translation>
    </message>
    <message>
        <source>Nothing is changed without your confirmation. You can choose to keep the settings after a reboot.</source>
        <translation>Rien n&apos;est modifié sans votre confirmation. Vous pouvez choisir de conserver les réglages après un redémarrage.</translation>
    </message>
    <message>
        <source>Audit in progress…</source>
        <translation>Audit en cours…</translation>
    </message>
    <message>
        <source>%1 recommendations, %2 of which can be applied here.</source>
        <translation>%1 recommandations, dont %2 applicables ici.</translation>
    </message>
    <message>
        <source>possible</source>
        <translation>possible</translation>
    </message>
    <message>
        <source>impossible: its name can change</source>
        <translation>impossible : son nom peut changer</translation>
    </message>
    <message>
        <source>Process %1</source>
        <translation>Processus %1</translation>
    </message>
    <message>
        <source>until the process ends</source>
        <translation>jusqu&apos;à la fin du processus</translation>
    </message>
</context>
<context>
    <name>lke::BottlenecksPage</name>
    <message>
        <source>Bottlenecks</source>
        <translation>Goulots</translation>
    </message>
    <message>
        <source>What limits the computer now, for games, for real time and for servers.</source>
        <translation>Ce qui limite l&apos;ordinateur en ce moment, pour les jeux, le temps réel et les serveurs.</translation>
    </message>
    <message>
        <source>Resource</source>
        <translation>Ressource</translation>
    </message>
    <message>
        <source>Utilization</source>
        <translation>Utilisation</translation>
    </message>
    <message>
        <source>Saturation</source>
        <translation>Saturation</translation>
    </message>
    <message>
        <source>Errors</source>
        <translation>Erreurs</translation>
    </message>
    <message>
        <source>Check</source>
        <translation>Vérification</translation>
    </message>
    <message>
        <source>State</source>
        <translation>État</translation>
    </message>
    <message>
        <source>Advice</source>
        <translation>Conseil</translation>
    </message>
    <message>
        <source>Measure</source>
        <translation>Mesurer</translation>
    </message>
    <message>
        <source>USE method</source>
        <translation>Méthode USE</translation>
    </message>
    <message>
        <source>Utilization, saturation and errors of every resource.</source>
        <translation>Utilisation, saturation et erreurs de chaque ressource.</translation>
    </message>
    <message>
        <source>Live analysis</source>
        <translation>Analyse en direct</translation>
    </message>
    <message>
        <source>Correct…</source>
        <translation>Corriger…</translation>
    </message>
    <message>
        <source>Readiness</source>
        <translation>Préparation</translation>
    </message>
    <message>
        <source>Measures the wake-up latency, the context switches, the memory and the processors for about six seconds. Close the other programs for a reliable result.</source>
        <translation>Mesure la latence de réveil, les changements de contexte, la mémoire et les processeurs pendant environ six secondes. Fermez les autres programmes pour un résultat fiable.</translation>
    </message>
    <message>
        <source>Measurements</source>
        <translation>Mesures</translation>
    </message>
    <message>
        <source>Limiting factor: %1</source>
        <translation>Facteur limitant : %1</translation>
    </message>
    <message>
        <source>No bottleneck at the moment</source>
        <translation>Aucun goulot d&apos;étranglement pour le moment</translation>
    </message>
    <message>
        <source>Open this parameter</source>
        <translation>Ouvrir ce paramètre</translation>
    </message>
    <message>
        <source>%1 % of the checks are satisfied</source>
        <translation>%1 % des vérifications sont satisfaites</translation>
    </message>
    <message>
        <source>Wake-up latency, median</source>
        <translation>Latence de réveil, médiane</translation>
    </message>
    <message>
        <source>Wake-up latency, 99 %</source>
        <translation>Latence de réveil, 99 %</translation>
    </message>
    <message>
        <source>A frame lasts 16.7 ms at 60 Hz, and 6.9 ms at 144 Hz.</source>
        <translation>Une image dure 16,7 ms à 60 Hz, et 6,9 ms à 144 Hz.</translation>
    </message>
    <message>
        <source>Wake-up latency, maximum</source>
        <translation>Latence de réveil, maximum</translation>
    </message>
    <message>
        <source>Policy of the measurement</source>
        <translation>Politique de la mesure</translation>
    </message>
    <message>
        <source>Context switch</source>
        <translation>Changement de contexte</translation>
    </message>
    <message>
        <source>Memory copy, one thread</source>
        <translation>Copie mémoire, un thread</translation>
    </message>
    <message>
        <source>Speed with %1 threads</source>
        <translation>Vitesse avec %1 threads</translation>
    </message>
    <message>
        <source>%1 times one thread</source>
        <translation>%1 fois un thread</translation>
    </message>
</context>
<context>
    <name>lke::Chart</name>
    <message>
        <source>Waiting for data</source>
        <translation>Attente des données</translation>
    </message>
</context>
<context>
    <name>lke::DevicesPage</name>
    <message>
        <source>Devices</source>
        <translation>Périphériques</translation>
    </message>
    <message>
        <source>Nodes of /dev: the driver behind each one, and the udev rules that configure it.</source>
        <translation>Nœuds de /dev : le pilote derrière chacun, et les règles udev qui le configurent.</translation>
    </message>
    <message>
        <source>Device</source>
        <translation>Périphérique</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>Type</translation>
    </message>
    <message>
        <source>Number</source>
        <translation>Numéro</translation>
    </message>
    <message>
        <source>Subsystem</source>
        <translation>Sous-système</translation>
    </message>
    <message>
        <source>Driver</source>
        <translation>Pilote</translation>
    </message>
    <message>
        <source>Module</source>
        <translation>Module</translation>
    </message>
    <message>
        <source>Owner</source>
        <translation>Propriétaire</translation>
    </message>
    <message>
        <source>Mode</source>
        <translation>Mode</translation>
    </message>
    <message>
        <source>Rule</source>
        <translation>Règle</translation>
    </message>
    <message>
        <source>Applies</source>
        <translation>S&apos;applique</translation>
    </message>
    <message>
        <source>Content</source>
        <translation>Contenu</translation>
    </message>
    <message>
        <source>Open the module</source>
        <translation>Ouvrir le module</translation>
    </message>
    <message>
        <source>Refresh</source>
        <translation>Actualiser</translation>
    </message>
    <message>
        <source>udev rules</source>
        <translation>Règles udev</translation>
    </message>
    <message>
        <source>udev properties</source>
        <translation>Propriétés udev</translation>
    </message>
    <message>
        <source>block</source>
        <translation>bloc</translation>
    </message>
    <message>
        <source>character</source>
        <translation>caractère</translation>
    </message>
    <message>
        <source>built in the kernel, or virtual device</source>
        <translation>intégré au noyau, ou périphérique virtuel</translation>
    </message>
    <message>
        <source>The major number selects the driver, and the minor number the device.</source>
        <translation>Le numéro majeur sélectionne le pilote, et le numéro mineur le périphérique.</translation>
    </message>
    <message>
        <source>Links</source>
        <translation>Liens</translation>
    </message>
    <message>
        <source>yes</source>
        <translation>oui</translation>
    </message>
    <message>
        <source>perhaps</source>
        <translation>peut-être</translation>
    </message>
    <message>
        <source>One condition runs a program or depends on the event: only udev can evaluate it.</source>
        <translation>Une condition exécute un programme ou dépend de l&apos;événement : seul udev peut l&apos;évaluer.</translation>
    </message>
</context>
<context>
    <name>lke::ExplorerPage</name>
    <message>
        <source>Explorer</source>
        <translation>Explorateur</translation>
    </message>
    <message>
        <source>Walk through /proc and /sys: each file is explained, and its changes are highlighted.</source>
        <translation>Parcourez /proc et /sys : chaque fichier est expliqué, et ses changements sont mis en évidence.</translation>
    </message>
    <message>
        <source>Result</source>
        <translation>Résultat</translation>
    </message>
    <message>
        <source>Follow the changes</source>
        <translation>Suivre les changements</translation>
    </message>
    <message>
        <source>Change this parameter</source>
        <translation>Modifier ce paramètre</translation>
    </message>
    <message>
        <source>Open this parameter</source>
        <translation>Ouvrir ce paramètre</translation>
    </message>
    <message>
        <source>Surprise me</source>
        <translation>Surprenez-moi</translation>
    </message>
    <message>
        <source>Shows a file that you may not know</source>
        <translation>Affiche un fichier que vous ne connaissez peut-être pas</translation>
    </message>
    <message>
        <source>Path</source>
        <translation>Chemin</translation>
    </message>
    <message>
        <source>Find a name below the selected directory</source>
        <translation>Trouver un nom sous le répertoire sélectionné</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>Rechercher</translation>
    </message>
    <message>
        <source>Directories</source>
        <translation>Répertoires</translation>
    </message>
    <message>
        <source>Processes and state of the kernel</source>
        <translation>Processus et état du noyau</translation>
    </message>
    <message>
        <source>Devices, drivers and modules</source>
        <translation>Périphériques, pilotes et modules</translation>
    </message>
    <message>
        <source>What is it?</source>
        <translation>Qu&apos;est-ce que c&apos;est ?</translation>
    </message>
    <message>
        <source>%1 does not exist on this computer.</source>
        <translation>%1 n&apos;existe pas sur cet ordinateur.</translation>
    </message>
    <message>
        <source>No explanation is available for this file.</source>
        <translation>Aucune explication n&apos;est disponible pour ce fichier.</translation>
    </message>
    <message>
        <source>Directory, %1 entries</source>
        <translation>Répertoire, %1 entrées</translation>
    </message>
    <message>
        <source>%1 read, mode %2%3</source>
        <translation>%1 lus, mode %2%3</translation>
    </message>
    <message>
        <source>, shortened</source>
        <translation>, tronqué</translation>
    </message>
    <message>
        <source>Search in %1…</source>
        <translation>Rechercher dans %1…</translation>
    </message>
    <message>
        <source>%1 results</source>
        <translation>%1 résultats</translation>
    </message>
</context>
<context>
    <name>lke::HardwarePage</name>
    <message>
        <source>Hardware</source>
        <translation>Matériel</translation>
    </message>
    <message>
        <source>Every component that the kernel knows, with its driver and its module.</source>
        <translation>Tous les composants connus du noyau, avec leur pilote et leur module.</translation>
    </message>
    <message>
        <source>Open the module</source>
        <translation>Ouvrir le module</translation>
    </message>
    <message>
        <source>Explore in /sys</source>
        <translation>Explorer dans /sys</translation>
    </message>
    <message>
        <source>By component</source>
        <translation>Par composant</translation>
    </message>
    <message>
        <source>By kernel module</source>
        <translation>Par module du noyau</translation>
    </message>
    <message>
        <source>Grouping</source>
        <translation>Regroupement</translation>
    </message>
    <message>
        <source>Export</source>
        <translation>Exporter</translation>
    </message>
    <message>
        <source>Saves the complete inventory as Markdown</source>
        <translation>Enregistre l&apos;inventaire complet en Markdown</translation>
    </message>
    <message>
        <source>Read the firmware tables</source>
        <translation>Lire les tables du firmware</translation>
    </message>
    <message>
        <source>The memory slots and serial numbers need administrator rights</source>
        <translation>Les emplacements mémoire et les numéros de série exigent les droits d&apos;administrateur</translation>
    </message>
    <message>
        <source>Search in the names and properties</source>
        <translation>Rechercher dans les noms et les propriétés</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>Rechercher</translation>
    </message>
    <message>
        <source>Component</source>
        <translation>Composant</translation>
    </message>
    <message>
        <source>Driver</source>
        <translation>Pilote</translation>
    </message>
    <message>
        <source>Address</source>
        <translation>Adresse</translation>
    </message>
    <message>
        <source>The file could not be written.</source>
        <translation>Le fichier n&apos;a pas pu être écrit.</translation>
    </message>
    <message>
        <source>Without driver</source>
        <translation>Sans pilote</translation>
    </message>
    <message>
        <source>%1 (built in the kernel)</source>
        <translation>%1 (intégré au noyau)</translation>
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
        <translation>Carte du noyau</translation>
    </message>
</context>
<context>
    <name>lke::LogPage</name>
    <message>
        <source>Kernel log</source>
        <translation>Journal du noyau</translation>
    </message>
    <message>
        <source>Messages in real time, as dmesg -w, and messages of the boot.</source>
        <translation>Messages en temps réel, comme dmesg -w, et messages du démarrage.</translation>
    </message>
    <message>
        <source>Pause</source>
        <translation>Pause</translation>
    </message>
    <message>
        <source>Stops the scrolling</source>
        <translation>Arrête le défilement</translation>
    </message>
    <message>
        <source>Time (s)</source>
        <translation>Temps (s)</translation>
    </message>
    <message>
        <source>Level</source>
        <translation>Niveau</translation>
    </message>
    <message>
        <source>Source</source>
        <translation>Source</translation>
    </message>
    <message>
        <source>Recognized</source>
        <translation>Reconnu</translation>
    </message>
    <message>
        <source>Message</source>
        <translation>Message</translation>
    </message>
    <message>
        <source>Live</source>
        <translation>En direct</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>Rechercher</translation>
    </message>
    <message>
        <source>word, &quot;exact words&quot;, -excluded, /regular expression/, level&lt;=warn, source:usb, is:oom, after:12.5, before:60</source>
        <translation>mot, &quot;mots exacts&quot;, -exclu, /expression régulière/, level&lt;=warn, source:usb, is:oom, after:12.5, before:60</translation>
    </message>
    <message>
        <source>Errors</source>
        <translation>Erreurs</translation>
    </message>
    <message>
        <source>Warnings</source>
        <translation>Avertissements</translation>
    </message>
    <message>
        <source>Out of memory</source>
        <translation>Mémoire épuisée</translation>
    </message>
    <message>
        <source>Firmware</source>
        <translation>Firmware</translation>
    </message>
    <message>
        <source>Denied</source>
        <translation>Refus</translation>
    </message>
    <message>
        <source>Everything</source>
        <translation>Tout</translation>
    </message>
    <message>
        <source>The kernel log is reserved to the administrator on this computer. Add your account to the group adm or systemd-journal, or run this program as an administrator.</source>
        <translation>Le journal du noyau est réservé à l&apos;administrateur sur cet ordinateur. Ajoutez votre compte au groupe adm ou systemd-journal, ou exécutez ce programme en tant qu&apos;administrateur.</translation>
    </message>
</context>
<context>
    <name>lke::MainWindow</name>
    <message>
        <source>Overview</source>
        <translation>Vue d&apos;ensemble</translation>
    </message>
    <message>
        <source>System audit</source>
        <translation>Audit du système</translation>
    </message>
    <message>
        <source>Bottlenecks</source>
        <translation>Goulots</translation>
    </message>
    <message>
        <source>Performance</source>
        <translation>Performances</translation>
    </message>
    <message>
        <source>Processes</source>
        <translation>Processus</translation>
    </message>
    <message>
        <source>Scheduler</source>
        <translation>Ordonnanceur</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>Mémoire</translation>
    </message>
    <message>
        <source>Tuning</source>
        <translation>Réglages</translation>
    </message>
    <message>
        <source>Hardware</source>
        <translation>Matériel</translation>
    </message>
    <message>
        <source>Devices</source>
        <translation>Périphériques</translation>
    </message>
    <message>
        <source>Modules</source>
        <translation>Modules</translation>
    </message>
    <message>
        <source>Explorer</source>
        <translation>Explorateur</translation>
    </message>
    <message>
        <source>Kernel log</source>
        <translation>Journal du noyau</translation>
    </message>
    <message>
        <source>Tracing</source>
        <translation>Traçage</translation>
    </message>
    <message>
        <source>Security</source>
        <translation>Sécurité</translation>
    </message>
    <message>
        <source>Settings</source>
        <translation>Paramètres</translation>
    </message>
    <message>
        <source>Navigation</source>
        <translation>Navigation</translation>
    </message>
    <message>
        <source>About</source>
        <translation>À propos</translation>
    </message>
    <message>
        <source>Version, license and source code</source>
        <translation>Version, licence et code source</translation>
    </message>
</context>
<context>
    <name>lke::MemoryPage</name>
    <message>
        <source>Memory</source>
        <translation>Mémoire</translation>
    </message>
    <message>
        <source>Physical memory, virtual memory, MMU and allocators of the kernel.</source>
        <translation>Mémoire physique, mémoire virtuelle, MMU et allocateurs du noyau.</translation>
    </message>
    <message>
        <source>Node</source>
        <translation>Nœud</translation>
    </message>
    <message>
        <source>Zone</source>
        <translation>Zone</translation>
    </message>
    <message>
        <source>Free</source>
        <translation>Libre</translation>
    </message>
    <message>
        <source>Largest block</source>
        <translation>Plus grand bloc</translation>
    </message>
    <message>
        <source>Fragmentation for 2 MiB</source>
        <translation>Fragmentation pour 2 Mio</translation>
    </message>
    <message>
        <source>Free blocks by size (4 KiB, 8 KiB, …)</source>
        <translation>Blocs libres par taille (4 Kio, 8 Kio, …)</translation>
    </message>
    <message>
        <source>PID</source>
        <translation>PID</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Nom</translation>
    </message>
    <message>
        <source>User</source>
        <translation>Utilisateur</translation>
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
        <translation>Objets actifs</translation>
    </message>
    <message>
        <source>Objects</source>
        <translation>Objets</translation>
    </message>
    <message>
        <source>Object size</source>
        <translation>Taille d&apos;objet</translation>
    </message>
    <message>
        <source>Read as administrator</source>
        <translation>Lire en administrateur</translation>
    </message>
    <message>
        <source>Use of the physical memory</source>
        <translation>Utilisation de la mémoire physique</translation>
    </message>
    <message>
        <source>Activity</source>
        <translation>Activité</translation>
    </message>
    <message>
        <source>Virtual memory and swap</source>
        <translation>Mémoire virtuelle et swap</translation>
    </message>
    <message>
        <source>MMU and pages</source>
        <translation>MMU et pages</translation>
    </message>
    <message>
        <source>Buddy allocator</source>
        <translation>Allocateur buddy</translation>
    </message>
    <message>
        <source>The kernel needs contiguous blocks. A high fragmentation prevents huge pages.</source>
        <translation>Le noyau a besoin de blocs contigus. Une forte fragmentation empêche les huge pages.</translation>
    </message>
    <message>
        <source>Synthesis</source>
        <translation>Synthèse</translation>
    </message>
    <message>
        <source>Refresh</source>
        <translation>Actualiser</translation>
    </message>
    <message>
        <source>Processes</source>
        <translation>Processus</translation>
    </message>
    <message>
        <source>Caches of the objects of the kernel: inodes, directory entries, sockets… Only the administrator can read them.</source>
        <translation>Caches des objets du noyau : inodes, entrées de répertoire, sockets… Seul l&apos;administrateur peut les lire.</translation>
    </message>
    <message>
        <source>Kernel objects</source>
        <translation>Objets du noyau</translation>
    </message>
    <message>
        <source>Programs</source>
        <translation>Programmes</translation>
    </message>
    <message>
        <source>Files in cache</source>
        <translation>Fichiers en cache</translation>
    </message>
    <message>
        <source>Shared memory</source>
        <translation>Mémoire partagée</translation>
    </message>
    <message>
        <source>Buffers</source>
        <translation>Buffers</translation>
    </message>
    <message>
        <source>Page tables</source>
        <translation>Tables de pages</translation>
    </message>
    <message>
        <source>Kernel stacks</source>
        <translation>Piles du noyau</translation>
    </message>
    <message>
        <source>Available</source>
        <translation>Disponible</translation>
    </message>
    <message>
        <source>Total</source>
        <translation>Total</translation>
    </message>
    <message>
        <source>Page faults</source>
        <translation>Défauts de page</translation>
    </message>
    <message>
        <source>Normal: the memory is given at the first access.</source>
        <translation>Normal : la mémoire est attribuée au premier accès.</translation>
    </message>
    <message>
        <source>Major faults</source>
        <translation>Défauts majeurs</translation>
    </message>
    <message>
        <source>The page had to be read from a disk.</source>
        <translation>La page a dû être lue depuis un disque.</translation>
    </message>
    <message>
        <source>Read from the swap</source>
        <translation>Lu depuis le swap</translation>
    </message>
    <message>
        <source>Written to the swap</source>
        <translation>Écrit dans le swap</translation>
    </message>
    <message>
        <source>Waiting to be written</source>
        <translation>En attente d&apos;écriture</translation>
    </message>
    <message>
        <source>Pressure, 10 s</source>
        <translation>Pression, 10 s</translation>
    </message>
    <message>
        <source>not available</source>
        <translation>non disponible</translation>
    </message>
    <message>
        <source>Processes killed (OOM)</source>
        <translation>Processus tués (OOM)</translation>
    </message>
    <message>
        <source>Since the boot.</source>
        <translation>Depuis le démarrage.</translation>
    </message>
    <message>
        <source>Swap used</source>
        <translation>Swap utilisé</translation>
    </message>
    <message>
        <source>Also in memory</source>
        <translation>Aussi en mémoire</translation>
    </message>
    <message>
        <source>Promised memory</source>
        <translation>Mémoire promise</translation>
    </message>
    <message>
        <source>Memory that the programs asked for, and the limit when vm.overcommit_memory is 2.</source>
        <translation>Mémoire demandée par les programmes, et la limite quand vm.overcommit_memory vaut 2.</translation>
    </message>
    <message>
        <source>vmalloc</source>
        <translation>vmalloc</translation>
    </message>
    <message>
        <source>Active / inactive programs</source>
        <translation>Programmes actifs / inactifs</translation>
    </message>
    <message>
        <source>Active / inactive files</source>
        <translation>Fichiers actifs / inactifs</translation>
    </message>
    <message>
        <source>Locked</source>
        <translation>Verrouillée</translation>
    </message>
    <message>
        <source>Address sizes</source>
        <translation>Tailles d&apos;adresses</translation>
    </message>
    <message>
        <source>The virtual size gives the number of levels: 48 bits use 4 levels, and 57 bits use 5.</source>
        <translation>La taille virtuelle donne le nombre de niveaux : 48 bits utilisent 4 niveaux, et 57 bits en utilisent 5.</translation>
    </message>
    <message>
        <source>TLB</source>
        <translation>TLB</translation>
    </message>
    <message>
        <source>Mapped with 4 KiB</source>
        <translation>Projeté en 4 Kio</translation>
    </message>
    <message>
        <source>Linear mapping of the physical memory by the kernel. Larger pages need fewer TLB entries.</source>
        <translation>Projection linéaire de la mémoire physique par le noyau. Des pages plus grandes demandent moins d&apos;entrées TLB.</translation>
    </message>
    <message>
        <source>Mapped with 2 MiB</source>
        <translation>Projeté en 2 Mio</translation>
    </message>
    <message>
        <source>Mapped with 1 GiB</source>
        <translation>Projeté en 1 Gio</translation>
    </message>
    <message>
        <source>Transparent huge pages</source>
        <translation>Transparent huge pages</translation>
    </message>
    <message>
        <source>Reserved huge pages</source>
        <translation>Huge pages réservées</translation>
    </message>
    <message>
        <source>%1, of which %2 free</source>
        <translation>%1, dont %2 libres</translation>
    </message>
    <message>
        <source>Reading…</source>
        <translation>Lecture…</translation>
    </message>
    <message>
        <source>Real use of these processes (sum of the PSS): %1. %2 processes of other users are not readable.</source>
        <translation>Utilisation réelle de ces processus (somme des PSS) : %1. %2 processus d&apos;autres utilisateurs ne sont pas lisibles.</translation>
    </message>
</context>
<context>
    <name>lke::ModuleGraph</name>
    <message>
        <source>Dependency graph</source>
        <translation>Graphe des dépendances</translation>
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
        <translation>Modules chargés, avec leurs paramètres et leurs dépendances.</translation>
    </message>
    <message>
        <source>Module</source>
        <translation>Module</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Taille</translation>
    </message>
    <message>
        <source>Uses</source>
        <translation>Utilisations</translation>
    </message>
    <message>
        <source>Needs</source>
        <translation>Requiert</translation>
    </message>
    <message>
        <source>Used by</source>
        <translation>Utilisé par</translation>
    </message>
    <message>
        <source>State</source>
        <translation>État</translation>
    </message>
    <message>
        <source>Parameter</source>
        <translation>Paramètre</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>Valeur</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>Type</translation>
    </message>
    <message>
        <source>Can be changed</source>
        <translation>Modifiable</translation>
    </message>
    <message>
        <source>Description</source>
        <translation>Description</translation>
    </message>
    <message>
        <source>Every module</source>
        <translation>Tous les modules</translation>
    </message>
    <message>
        <source>Refresh</source>
        <translation>Actualiser</translation>
    </message>
    <message>
        <source>Load a module…</source>
        <translation>Charger un module…</translation>
    </message>
    <message>
        <source>Unload…</source>
        <translation>Décharger…</translation>
    </message>
    <message>
        <source>An arrow goes from a module to the one it needs. Drag to move, use the wheel to zoom, and double-click to select.</source>
        <translation>Une flèche va d&apos;un module à celui dont il a besoin. Faites glisser pour déplacer, utilisez la molette pour zoomer, et double-cliquez pour sélectionner.</translation>
    </message>
    <message>
        <source>Dependency graph</source>
        <translation>Graphe des dépendances</translation>
    </message>
    <message>
        <source>Parameters</source>
        <translation>Paramètres</translation>
    </message>
    <message>
        <source>Information</source>
        <translation>Information</translation>
    </message>
    <message>
        <source>O: outside of the kernel tree, P: proprietary, E: not signed</source>
        <translation>O : hors de l&apos;arbre du noyau, P : propriétaire, E : non signé</translation>
    </message>
    <message>
        <source>while loaded</source>
        <translation>à chaud</translation>
    </message>
    <message>
        <source>at the load</source>
        <translation>au chargement</translation>
    </message>
    <message>
        <source>File</source>
        <translation>Fichier</translation>
    </message>
    <message>
        <source>Version</source>
        <translation>Version</translation>
    </message>
    <message>
        <source>License</source>
        <translation>Licence</translation>
    </message>
    <message>
        <source>Author</source>
        <translation>Auteur</translation>
    </message>
    <message>
        <source>Signed by</source>
        <translation>Signé par</translation>
    </message>
    <message>
        <source>Firmware</source>
        <translation>Firmware</translation>
    </message>
    <message>
        <source>Load options</source>
        <translation>Options de chargement</translation>
    </message>
    <message>
        <source>Devices</source>
        <translation>Périphériques</translation>
    </message>
    <message>
        <source>Load a module</source>
        <translation>Charger un module</translation>
    </message>
    <message>
        <source>Name of the module, then its parameters if necessary:</source>
        <translation>Nom du module, puis ses paramètres si nécessaire :</translation>
    </message>
    <message>
        <source>%1 is in use, so the kernel would refuse.</source>
        <translation>%1 est en cours d&apos;utilisation, le noyau refuserait donc.</translation>
    </message>
    <message>
        <source>Unload a module</source>
        <translation>Décharger un module</translation>
    </message>
    <message>
        <source>The devices driven by %1 will stop working until the module is loaded again.</source>
        <translation>Les périphériques pilotés par %1 cesseront de fonctionner jusqu&apos;au rechargement du module.</translation>
    </message>
</context>
<context>
    <name>lke::OverviewPage</name>
    <message>
        <source>Overview</source>
        <translation>Vue d&apos;ensemble</translation>
    </message>
    <message>
        <source>Map of the running kernel. Select a brick to inspect it, and double-click to open its page.</source>
        <translation>Carte du noyau en cours d&apos;exécution. Sélectionnez un bloc pour l&apos;inspecter, et double-cliquez pour ouvrir sa page.</translation>
    </message>
    <message>
        <source>Processor</source>
        <translation>Processeur</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>Mémoire</translation>
    </message>
    <message>
        <source>Busiest disk</source>
        <translation>Disque le plus occupé</translation>
    </message>
    <message>
        <source>Graphics</source>
        <translation>Graphismes</translation>
    </message>
    <message>
        <source>Context switches</source>
        <translation>Changements de contexte</translation>
    </message>
    <message>
        <source>Limiting factor</source>
        <translation>Facteur limitant</translation>
    </message>
    <message>
        <source>Kernel sources: %1</source>
        <translation>Sources du noyau : %1</translation>
    </message>
    <message>
        <source>Details</source>
        <translation>Détails</translation>
    </message>
    <message>
        <source>Parameters</source>
        <translation>Paramètres</translation>
    </message>
    <message>
        <source>load %1</source>
        <translation>charge %1</translation>
    </message>
    <message>
        <source>of %1</source>
        <translation>sur %1</translation>
    </message>
    <message>
        <source>not detected</source>
        <translation>non détecté</translation>
    </message>
    <message>
        <source>%1 running</source>
        <translation>%1 en cours</translation>
    </message>
    <message>
        <source>no bottleneck</source>
        <translation>aucun goulot</translation>
    </message>
    <message>
        <source>%1 bottleneck(s)</source>
        <translation>%1 goulot(s)</translation>
    </message>
</context>
<context>
    <name>lke::PerformancePage</name>
    <message>
        <source>Performance</source>
        <translation>Performances</translation>
    </message>
    <message>
        <source>Live activity of the processors, the memory, the disks, the network and the graphics.</source>
        <translation>Activité en direct des processeurs, de la mémoire, des disques, du réseau et des graphismes.</translation>
    </message>
    <message>
        <source>Processor</source>
        <translation>Processeur</translation>
    </message>
    <message>
        <source>User</source>
        <translation>Utilisateur</translation>
    </message>
    <message>
        <source>System</source>
        <translation>Système</translation>
    </message>
    <message>
        <source>I/O wait</source>
        <translation>Attente E/S</translation>
    </message>
    <message>
        <source>Pressure: time lost waiting</source>
        <translation>Pression : temps perdu à attendre</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>Mémoire</translation>
    </message>
    <message>
        <source>Disk</source>
        <translation>Disque</translation>
    </message>
    <message>
        <source>Used</source>
        <translation>Utilisé</translation>
    </message>
    <message>
        <source>Swap</source>
        <translation>Swap</translation>
    </message>
    <message>
        <source>Scheduler and interrupts</source>
        <translation>Ordonnanceur et interruptions</translation>
    </message>
    <message>
        <source>Context switches</source>
        <translation>Changements de contexte</translation>
    </message>
    <message>
        <source>Interrupts</source>
        <translation>Interruptions</translation>
    </message>
    <message>
        <source>Disk throughput</source>
        <translation>Débit disque</translation>
    </message>
    <message>
        <source>Read</source>
        <translation>Lecture</translation>
    </message>
    <message>
        <source>Write</source>
        <translation>Écriture</translation>
    </message>
    <message>
        <source>Disk latency</source>
        <translation>Latence disque</translation>
    </message>
    <message>
        <source>Slowest disk</source>
        <translation>Disque le plus lent</translation>
    </message>
    <message>
        <source>Network throughput</source>
        <translation>Débit réseau</translation>
    </message>
    <message>
        <source>Received</source>
        <translation>Reçu</translation>
    </message>
    <message>
        <source>Sent</source>
        <translation>Envoyé</translation>
    </message>
    <message>
        <source>Graphics</source>
        <translation>Graphismes</translation>
    </message>
    <message>
        <source>Load of each processor</source>
        <translation>Charge de chaque processeur</translation>
    </message>
    <message>
        <source>Temperatures</source>
        <translation>Températures</translation>
    </message>
    <message>
        <source>Live</source>
        <translation>En direct</translation>
    </message>
    <message>
        <source>Last hour</source>
        <translation>Dernière heure</translation>
    </message>
    <message>
        <source>Last 6 hours</source>
        <translation>6 dernières heures</translation>
    </message>
    <message>
        <source>Last day</source>
        <translation>Dernier jour</translation>
    </message>
    <message>
        <source>Last week</source>
        <translation>Dernière semaine</translation>
    </message>
    <message>
        <source>Period</source>
        <translation>Période</translation>
    </message>
    <message>
        <source>Load</source>
        <translation>Charge</translation>
    </message>
    <message>
        <source>Throughput</source>
        <translation>Débit</translation>
    </message>
    <message>
        <source>Network</source>
        <translation>Réseau</translation>
    </message>
    <message>
        <source>History</source>
        <translation>Historique</translation>
    </message>
</context>
<context>
    <name>lke::ProcessesPage</name>
    <message>
        <source>Processes</source>
        <translation>Processus</translation>
    </message>
    <message>
        <source>Activity, scheduling and memory of every process.</source>
        <translation>Activité, ordonnancement et mémoire de chaque processus.</translation>
    </message>
    <message>
        <source>PID</source>
        <translation>PID</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Nom</translation>
    </message>
    <message>
        <source>User</source>
        <translation>Utilisateur</translation>
    </message>
    <message>
        <source>CPU %</source>
        <translation>CPU %</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>Mémoire</translation>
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
        <translation>État</translation>
    </message>
    <message>
        <source>Policy</source>
        <translation>Politique</translation>
    </message>
    <message>
        <source>Priority</source>
        <translation>Priorité</translation>
    </message>
    <message>
        <source>Switches/s</source>
        <translation>Chang./s</translation>
    </message>
    <message>
        <source>Wait ms/s</source>
        <translation>Attente ms/s</translation>
    </message>
    <message>
        <source>Command</source>
        <translation>Commande</translation>
    </message>
    <message>
        <source>Address</source>
        <translation>Adresse</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Taille</translation>
    </message>
    <message>
        <source>Shared clean</source>
        <translation>Partagées propres</translation>
    </message>
    <message>
        <source>Shared dirty</source>
        <translation>Partagées modifiées</translation>
    </message>
    <message>
        <source>Private clean</source>
        <translation>Privées propres</translation>
    </message>
    <message>
        <source>Private dirty</source>
        <translation>Privées modifiées</translation>
    </message>
    <message>
        <source>Anonymous</source>
        <translation>Anonyme</translation>
    </message>
    <message>
        <source>Huge pages</source>
        <translation>Huge pages</translation>
    </message>
    <message>
        <source>Locked</source>
        <translation>Verrouillée</translation>
    </message>
    <message>
        <source>Rights</source>
        <translation>Droits</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>Type</translation>
    </message>
    <message>
        <source>Mapping</source>
        <translation>Projection</translation>
    </message>
    <message>
        <source>Voluntary switches</source>
        <translation>Chang. volontaires</translation>
    </message>
    <message>
        <source>Forced switches</source>
        <translation>Chang. forcés</translation>
    </message>
    <message>
        <source>Allowed CPUs</source>
        <translation>CPU autorisés</translation>
    </message>
    <message>
        <source>Kernel threads</source>
        <translation>Threads du noyau</translation>
    </message>
    <message>
        <source>Read as administrator</source>
        <translation>Lire en administrateur</translation>
    </message>
    <message>
        <source>Scheduling…</source>
        <translation>Ordonnancement…</translation>
    </message>
    <message>
        <source>Memory summary</source>
        <translation>Résumé mémoire</translation>
    </message>
    <message>
        <source>Memory areas</source>
        <translation>Zones mémoire</translation>
    </message>
    <message>
        <source>Scheduling</source>
        <translation>Ordonnancement</translation>
    </message>
    <message>
        <source>The MMU walks one table for each level, then adds the offset. Select a memory area, or type an address.</source>
        <translation>La MMU parcourt une table par niveau, puis ajoute le décalage. Sélectionnez une zone mémoire, ou saisissez une adresse.</translation>
    </message>
    <message>
        <source>Virtual address</source>
        <translation>Adresse virtuelle</translation>
    </message>
    <message>
        <source>Address translation</source>
        <translation>Traduction d&apos;adresse</translation>
    </message>
    <message>
        <source>Nice value</source>
        <translation>Valeur nice</translation>
    </message>
    <message>
        <source>From -20, the most favorable, to 19.</source>
        <translation>De -20, la plus favorable, à 19.</translation>
    </message>
    <message>
        <source>Real-time priority</source>
        <translation>Priorité temps réel</translation>
    </message>
    <message>
        <source>none</source>
        <translation>aucun</translation>
    </message>
    <message>
        <source>Last CPU</source>
        <translation>Dernier CPU</translation>
    </message>
    <message>
        <source>The process waited for something.</source>
        <translation>Le processus attendait quelque chose.</translation>
    </message>
    <message>
        <source>The scheduler took the processor away.</source>
        <translation>L&apos;ordonnanceur a repris le processeur.</translation>
    </message>
    <message>
        <source>Total time spent waiting</source>
        <translation>Temps total passé à attendre</translation>
    </message>
    <message>
        <source>Page faults</source>
        <translation>Défauts de page</translation>
    </message>
    <message>
        <source>%1 minor, %2 major</source>
        <translation>%1 mineurs, %2 majeurs</translation>
    </message>
    <message>
        <source>A kernel thread has no memory of its own.</source>
        <translation>Un thread du noyau n&apos;a pas de mémoire propre.</translation>
    </message>
    <message>
        <source>VSS: virtual size</source>
        <translation>VSS : taille virtuelle</translation>
    </message>
    <message>
        <source>Reserved addresses. Most of them may have no memory.</source>
        <translation>Adresses réservées. La plupart peuvent n&apos;avoir aucune mémoire.</translation>
    </message>
    <message>
        <source>RSS: resident size</source>
        <translation>RSS : taille résidente</translation>
    </message>
    <message>
        <source>Physical memory, with the shared pages counted in full.</source>
        <translation>Mémoire physique, les pages partagées étant comptées en entier.</translation>
    </message>
    <message>
        <source>PSS: proportional size</source>
        <translation>PSS : taille proportionnelle</translation>
    </message>
    <message>
        <source>Shared pages are divided by the number of processes. The sum over the processes is the real use.</source>
        <translation>Les pages partagées sont divisées par le nombre de processus. La somme sur les processus est l&apos;utilisation réelle.</translation>
    </message>
    <message>
        <source>USS: unique size</source>
        <translation>USS : taille unique</translation>
    </message>
    <message>
        <source>Memory that would be freed if the process ended.</source>
        <translation>Mémoire qui serait libérée si le processus se terminait.</translation>
    </message>
    <message>
        <source>Shared clean / dirty</source>
        <translation>Partagées propres / modifiées</translation>
    </message>
    <message>
        <source>Private clean / dirty</source>
        <translation>Privées propres / modifiées</translation>
    </message>
    <message>
        <source>Not backed by a file.</source>
        <translation>Sans fichier sous-jacent.</translation>
    </message>
    <message>
        <source>mlock(2): never sent to the swap.</source>
        <translation>mlock(2) : jamais envoyée dans le swap.</translation>
    </message>
    <message>
        <source>Peak resident size</source>
        <translation>Pic de taille résidente</translation>
    </message>
    <message>
        <source>Heap and data</source>
        <translation>Tas et données</translation>
    </message>
    <message>
        <source>Stack</source>
        <translation>Pile</translation>
    </message>
    <message>
        <source>Program code</source>
        <translation>Code du programme</translation>
    </message>
    <message>
        <source>Libraries</source>
        <translation>Bibliothèques</translation>
    </message>
    <message>
        <source>Page tables</source>
        <translation>Tables de pages</translation>
    </message>
    <message>
        <source>Memory used by the MMU for this process.</source>
        <translation>Mémoire utilisée par la MMU pour ce processus.</translation>
    </message>
    <message>
        <source>entry %1 (bits %2 to %3)</source>
        <translation>entrée %1 (bits %2 à %3)</translation>
    </message>
    <message>
        <source>Offset in the page</source>
        <translation>Décalage dans la page</translation>
    </message>
    <message>
        <source>State of the page</source>
        <translation>État de la page</translation>
    </message>
    <message>
        <source>in memory</source>
        <translation>en mémoire</translation>
    </message>
    <message>
        <source>in the swap</source>
        <translation>dans le swap</translation>
    </message>
    <message>
        <source>not allocated</source>
        <translation>non allouée</translation>
    </message>
    <message>
        <source>Physical frame</source>
        <translation>Cadre physique</translation>
    </message>
    <message>
        <source>hidden without administrator rights</source>
        <translation>masqué sans les droits d&apos;administrateur</translation>
    </message>
</context>
<context>
    <name>lke::SchedulerPage</name>
    <message>
        <source>Scheduler</source>
        <translation>Ordonnanceur</translation>
    </message>
    <message>
        <source>Run queues, policies and interrupts, with advice and comparisons to choose the best configuration.</source>
        <translation>Files d&apos;exécution, politiques et interruptions, avec des conseils et des comparaisons pour choisir la meilleure configuration.</translation>
    </message>
    <message>
        <source>State</source>
        <translation>État</translation>
    </message>
    <message>
        <source>Advice</source>
        <translation>Conseil</translation>
    </message>
    <message>
        <source>Compare process schedulers</source>
        <translation>Comparer les ordonnanceurs de processus</translation>
    </message>
    <message>
        <source>Compare I/O schedulers</source>
        <translation>Comparer les ordonnanceurs d&apos;E/S</translation>
    </message>
    <message>
        <source>Tasks</source>
        <translation>Tâches</translation>
    </message>
    <message>
        <source>Configuration</source>
        <translation>Configuration</translation>
    </message>
    <message>
        <source>Change the parameters</source>
        <translation>Modifier les paramètres</translation>
    </message>
    <message>
        <source>Busy</source>
        <translation>Occupé</translation>
    </message>
    <message>
        <source>Wait ms/s</source>
        <translation>Attente ms/s</translation>
    </message>
    <message>
        <source>Slices/s</source>
        <translation>Tranches/s</translation>
    </message>
    <message>
        <source>Mean slice</source>
        <translation>Tranche moyenne</translation>
    </message>
    <message>
        <source>Interrupt</source>
        <translation>Interruption</translation>
    </message>
    <message>
        <source>Total</source>
        <translation>Total</translation>
    </message>
    <message>
        <source>Main CPU</source>
        <translation>CPU principal</translation>
    </message>
    <message>
        <source>Description</source>
        <translation>Description</translation>
    </message>
    <message>
        <source>Choose the use of the computer, and the program that must be fast: a game, an audio engine or a control loop.</source>
        <translation>Choisissez l&apos;usage de l&apos;ordinateur, et le programme qui doit être rapide : un jeu, un moteur audio ou une boucle de contrôle.</translation>
    </message>
    <message>
        <source>Program</source>
        <translation>Programme</translation>
    </message>
    <message>
        <source>Correct…</source>
        <translation>Corriger…</translation>
    </message>
    <message>
        <source>Importance</source>
        <translation>Importance</translation>
    </message>
    <message>
        <source>Measured</source>
        <translation>Mesuré</translation>
    </message>
    <message>
        <source>Tries each I/O scheduler of the disk with direct reads and writes on a temporary file of 256 MiB, then restores the present one.</source>
        <translation>Essaie chaque ordonnanceur d&apos;E/S du disque avec des lectures et écritures directes sur un fichier temporaire de 256 Mio, puis rétablit l&apos;actuel.</translation>
    </message>
    <message>
        <source>Loads every processor, and measures how late a task wakes up with each policy, preemption model, time slice and governor. The present settings are restored after each trial.</source>
        <translation>Charge tous les processeurs, et mesure le retard de réveil d&apos;une tâche avec chaque politique, modèle de préemption, tranche de temps et gouverneur. Les réglages actuels sont rétablis après chaque essai.</translation>
    </message>
    <message>
        <source>Directory on the disk to test</source>
        <translation>Répertoire du disque à tester</translation>
    </message>
    <message>
        <source>Compare</source>
        <translation>Comparer</translation>
    </message>
    <message>
        <source>Score</source>
        <translation>Score</translation>
    </message>
    <message>
        <source>Remark</source>
        <translation>Remarque</translation>
    </message>
    <message>
        <source>Use the best one…</source>
        <translation>Utiliser le meilleur…</translation>
    </message>
    <message>
        <source>not available</source>
        <translation>non disponible</translation>
    </message>
    <message>
        <source>Real-time bandwidth</source>
        <translation>Bande passante temps réel</translation>
    </message>
    <message>
        <source>unlimited</source>
        <translation>illimitée</translation>
    </message>
    <message>
        <source>Time that the real-time tasks can use in each period.</source>
        <translation>Temps que les tâches temps réel peuvent utiliser à chaque période.</translation>
    </message>
    <message>
        <source>Round-robin slice</source>
        <translation>Tranche round-robin</translation>
    </message>
    <message>
        <source>Automatic groups</source>
        <translation>Groupes automatiques</translation>
    </message>
    <message>
        <source>NUMA balancing</source>
        <translation>Équilibrage NUMA</translation>
    </message>
    <message>
        <source>Scheduler statistics</source>
        <translation>Statistiques de l&apos;ordonnanceur</translation>
    </message>
    <message>
        <source>eBPF scheduler (sched_ext)</source>
        <translation>Ordonnanceur eBPF (sched_ext)</translation>
    </message>
    <message>
        <source>supported, not used</source>
        <translation>pris en charge, non utilisé</translation>
    </message>
    <message>
        <source>not supported by this kernel</source>
        <translation>non pris en charge par ce noyau</translation>
    </message>
    <message>
        <source>Isolated CPUs</source>
        <translation>CPU isolés</translation>
    </message>
    <message>
        <source>none</source>
        <translation>aucun</translation>
    </message>
    <message>
        <source>Performance / efficient cores</source>
        <translation>Cœurs performants / efficients</translation>
    </message>
    <message>
        <source>Context switches</source>
        <translation>Changements de contexte</translation>
    </message>
    <message>
        <source>Since the boot</source>
        <translation>Depuis le démarrage</translation>
    </message>
    <message>
        <source>Processes and threads</source>
        <translation>Processus et threads</translation>
    </message>
    <message>
        <source>%1 processes, %2 threads</source>
        <translation>%1 processus, %2 threads</translation>
    </message>
    <message>
        <source>Kernel threads</source>
        <translation>Threads du noyau</translation>
    </message>
    <message>
        <source>Running / waiting for a disk</source>
        <translation>En cours / en attente d&apos;un disque</translation>
    </message>
    <message>
        <source>Zombies</source>
        <translation>Zombies</translation>
    </message>
    <message>
        <source>Ended, but not yet acknowledged by their parent.</source>
        <translation>Terminés, mais pas encore pris en compte par leur parent.</translation>
    </message>
    <message>
        <source>New processes</source>
        <translation>Nouveaux processus</translation>
    </message>
    <message>
        <source>Policies</source>
        <translation>Politiques</translation>
    </message>
    <message>
        <source>No program in particular</source>
        <translation>Aucun programme en particulier</translation>
    </message>
    <message>
        <source>No problem was found for this use.</source>
        <translation>Aucun problème n&apos;a été trouvé pour cet usage.</translation>
    </message>
    <message>
        <source>This directory is not on a physical disk of this computer.</source>
        <translation>Ce répertoire n&apos;est pas sur un disque physique de cet ordinateur.</translation>
    </message>
    <message>
        <source>Measurement in progress…</source>
        <translation>Mesure en cours…</translation>
    </message>
    <message>
        <source>current configuration</source>
        <translation>configuration actuelle</translation>
    </message>
</context>
<context>
    <name>lke::SecurityPage</name>
    <message>
        <source>Security</source>
        <translation>Sécurité</translation>
    </message>
    <message>
        <source>Security modules in action, protections, and how the kernel was built and started.</source>
        <translation>Modules de sécurité en action, protections, et manière dont le noyau a été compilé et démarré.</translation>
    </message>
    <message>
        <source>Option</source>
        <translation>Option</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>Valeur</translation>
    </message>
    <message>
        <source>Security modules</source>
        <translation>Modules de sécurité</translation>
    </message>
    <message>
        <source>Hardening</source>
        <translation>Durcissement</translation>
    </message>
    <message>
        <source>Vulnerabilities of the processor</source>
        <translation>Vulnérabilités du processeur</translation>
    </message>
    <message>
        <source>Protections</source>
        <translation>Protections</translation>
    </message>
    <message>
        <source>Kernel</source>
        <translation>Noyau</translation>
    </message>
    <message>
        <source>Kernel and command line</source>
        <translation>Noyau et ligne de commande</translation>
    </message>
    <message>
        <source>Build options</source>
        <translation>Options de compilation</translation>
    </message>
    <message>
        <source>Active</source>
        <translation>Actif</translation>
    </message>
    <message>
        <source>Not active</source>
        <translation>Inactif</translation>
    </message>
    <message>
        <source>Release</source>
        <translation>Révision</translation>
    </message>
    <message>
        <source>Distribution</source>
        <translation>Distribution</translation>
    </message>
    <message>
        <source>Preemption</source>
        <translation>Préemption</translation>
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
        <translation>aucun</translation>
    </message>
    <message>
        <source>The kernel developers do not accept the bug reports of a tainted kernel.</source>
        <translation>Les développeurs du noyau n&apos;acceptent pas les rapports de bogue d&apos;un noyau « tainted ».</translation>
    </message>
</context>
<context>
    <name>lke::SettingsPage</name>
    <message>
        <source>Settings</source>
        <translation>Paramètres</translation>
    </message>
    <message>
        <source>Preferences of this program. The settings of the kernel are in the Tuning page.</source>
        <translation>Préférences de ce programme. Les réglages du noyau se trouvent dans la page Réglages.</translation>
    </message>
    <message>
        <source>Preferences</source>
        <translation>Préférences</translation>
    </message>
    <message>
        <source>As the desktop</source>
        <translation>Comme le bureau</translation>
    </message>
    <message>
        <source>Light</source>
        <translation>Clair</translation>
    </message>
    <message>
        <source>Dark</source>
        <translation>Sombre</translation>
    </message>
    <message>
        <source>%1 s</source>
        <translation>%1 s</translation>
    </message>
    <message>
        <source>Language</source>
        <translation>Langue</translation>
    </message>
    <message>
        <source>Appearance</source>
        <translation>Apparence</translation>
    </message>
    <message>
        <source>Sampling</source>
        <translation>Échantillonnage</translation>
    </message>
    <message>
        <source>A short interval gives precise curves, and uses a little more processor time.</source>
        <translation>Un intervalle court donne des courbes précises, et consomme un peu plus de temps processeur.</translation>
    </message>
    <message>
        <source>Observes, analyzes and tunes the Linux kernel. MIT license.</source>
        <translation>Observe, analyse et règle le noyau Linux. Licence MIT.</translation>
    </message>
    <message>
        <source>The interface runs without privileges. A separate helper, started on demand, asks for a password to change a setting. Nothing is sent over the network.</source>
        <translation>L&apos;interface s&apos;exécute sans privilèges. Un assistant séparé, lancé à la demande, demande un mot de passe pour modifier un réglage. Rien n&apos;est envoyé sur le réseau.</translation>
    </message>
</context>
<context>
    <name>lke::Table</name>
    <message>
        <source>Search</source>
        <translation>Rechercher</translation>
    </message>
</context>
<context>
    <name>lke::TracingPage</name>
    <message>
        <source>Tracing</source>
        <translation>Traçage</translation>
    </message>
    <message>
        <source>eBPF programs that run in the kernel, and function tracer. The administrator must authorize the access.</source>
        <translation>Programmes eBPF qui s&apos;exécutent dans le noyau, et traceur de fonctions. L&apos;administrateur doit autoriser l&apos;accès.</translation>
    </message>
    <message>
        <source>List the programs</source>
        <translation>Lister les programmes</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Nom</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>Type</translation>
    </message>
    <message>
        <source>Attached to</source>
        <translation>Attaché à</translation>
    </message>
    <message>
        <source>Runs</source>
        <translation>Exécutions</translation>
    </message>
    <message>
        <source>Mean time</source>
        <translation>Durée moyenne</translation>
    </message>
    <message>
        <source>Instructions</source>
        <translation>Instructions</translation>
    </message>
    <message>
        <source>Held by</source>
        <translation>Détenu par</translation>
    </message>
    <message>
        <source>What it can do</source>
        <translation>Ce qu&apos;il peut faire</translation>
    </message>
    <message>
        <source>Key</source>
        <translation>Clé</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>Valeur</translation>
    </message>
    <message>
        <source>Entries</source>
        <translation>Entrées</translation>
    </message>
    <message>
        <source>Maps: data shared with the programs</source>
        <translation>Maps : données partagées avec les programmes</translation>
    </message>
    <message>
        <source>The number of runs and the time need kernel.bpf_stats_enabled = 1.</source>
        <translation>Le nombre d&apos;exécutions et la durée exigent kernel.bpf_stats_enabled = 1.</translation>
    </message>
    <message>
        <source>Read the state</source>
        <translation>Lire l&apos;état</translation>
    </message>
    <message>
        <source>State</source>
        <translation>État</translation>
    </message>
    <message>
        <source>Record</source>
        <translation>Enregistrer</translation>
    </message>
    <message>
        <source>Tracer</source>
        <translation>Traceur</translation>
    </message>
    <message>
        <source>Functions, for example: vfs_* schedule</source>
        <translation>Fonctions, par exemple : vfs_* schedule</translation>
    </message>
    <message>
        <source>Functions</source>
        <translation>Fonctions</translation>
    </message>
    <message>
        <source>Find an event</source>
        <translation>Trouver un événement</translation>
    </message>
    <message>
        <source>Events</source>
        <translation>Événements</translation>
    </message>
    <message>
        <source>Start</source>
        <translation>Démarrer</translation>
    </message>
    <message>
        <source>Stop</source>
        <translation>Arrêter</translation>
    </message>
    <message>
        <source>Reset everything</source>
        <translation>Tout réinitialiser</translation>
    </message>
    <message>
        <source>Also stops the traces started by other tools</source>
        <translation>Arrête aussi les traces lancées par d&apos;autres outils</translation>
    </message>
    <message>
        <source>Trace</source>
        <translation>Trace</translation>
    </message>
    <message>
        <source>Read the trace</source>
        <translation>Lire la trace</translation>
    </message>
    <message>
        <source>none</source>
        <translation>aucun</translation>
    </message>
    <message>
        <source>Recording</source>
        <translation>Enregistrement</translation>
    </message>
    <message>
        <source>yes</source>
        <translation>oui</translation>
    </message>
    <message>
        <source>no</source>
        <translation>non</translation>
    </message>
    <message>
        <source>Clock</source>
        <translation>Horloge</translation>
    </message>
    <message>
        <source>Buffer of each CPU</source>
        <translation>Tampon de chaque CPU</translation>
    </message>
    <message>
        <source>Active events</source>
        <translation>Événements actifs</translation>
    </message>
    <message>
        <source>Function filter</source>
        <translation>Filtre de fonctions</translation>
    </message>
    <message>
        <source>Dynamic probes</source>
        <translation>Sondes dynamiques</translation>
    </message>
    <message>
        <source>kprobe and uprobe points.</source>
        <translation>Points kprobe et uprobe.</translation>
    </message>
    <message>
        <source>Instances</source>
        <translation>Instances</translation>
    </message>
    <message>
        <source>Separate buffers created by other tools.</source>
        <translation>Tampons distincts créés par d&apos;autres outils.</translation>
    </message>
    <message>
        <source>Traced functions</source>
        <translation>Fonctions tracées</translation>
    </message>
    <message>
        <source>Functions of the kernel that call ftrace, live patching or eBPF now.</source>
        <translation>Fonctions du noyau qui appellent actuellement ftrace, le live patching ou eBPF.</translation>
    </message>
</context>
<context>
    <name>lke::TuningPage</name>
    <message>
        <source>Tuning</source>
        <translation>Réglages</translation>
    </message>
    <message>
        <source>Changes the behavior of the kernel. Each change is checked, recorded and reversible.</source>
        <translation>Modifie le comportement du noyau. Chaque modification est vérifiée, enregistrée et réversible.</translation>
    </message>
    <message>
        <source>Parameters</source>
        <translation>Paramètres</translation>
    </message>
    <message>
        <source>Profiles</source>
        <translation>Profils</translation>
    </message>
    <message>
        <source>History</source>
        <translation>Historique</translation>
    </message>
    <message>
        <source>Parameter</source>
        <translation>Paramètre</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>Valeur</translation>
    </message>
    <message>
        <source>Default</source>
        <translation>Par défaut</translation>
    </message>
    <message>
        <source>Group</source>
        <translation>Groupe</translation>
    </message>
    <message>
        <source>Summary</source>
        <translation>Résumé</translation>
    </message>
    <message>
        <source>New value</source>
        <translation>Nouvelle valeur</translation>
    </message>
    <message>
        <source>Add to the changes</source>
        <translation>Ajouter aux changements</translation>
    </message>
    <message>
        <source>Setting</source>
        <translation>Réglage</translation>
    </message>
    <message>
        <source>Current</source>
        <translation>Actuel</translation>
    </message>
    <message>
        <source>New</source>
        <translation>Nouveau</translation>
    </message>
    <message>
        <source>Apply…</source>
        <translation>Appliquer…</translation>
    </message>
    <message>
        <source>Remove</source>
        <translation>Retirer</translation>
    </message>
    <message>
        <source>Changes to apply</source>
        <translation>Changements à appliquer</translation>
    </message>
    <message>
        <source>A profile is a starting point for one use. Only the values that differ from the present ones are listed.</source>
        <translation>Un profil est un point de départ pour un usage. Seules les valeurs qui diffèrent des actuelles sont listées.</translation>
    </message>
    <message>
        <source>Profile</source>
        <translation>Profil</translation>
    </message>
    <message>
        <source>Proposed</source>
        <translation>Proposé</translation>
    </message>
    <message>
        <source>Reason</source>
        <translation>Motif</translation>
    </message>
    <message>
        <source>The profile was added to the changes. Nothing is applied yet.</source>
        <translation>Le profil a été ajouté aux changements. Rien n&apos;est encore appliqué.</translation>
    </message>
    <message>
        <source>Date</source>
        <translation>Date</translation>
    </message>
    <message>
        <source>State</source>
        <translation>État</translation>
    </message>
    <message>
        <source>Changes</source>
        <translation>Changements</translation>
    </message>
    <message>
        <source>Undo this change</source>
        <translation>Annuler ce changement</translation>
    </message>
    <message>
        <source>(administrator)</source>
        <translation>(administrateur)</translation>
    </message>
    <message>
        <source>Disk</source>
        <translation>Disque</translation>
    </message>
    <message>
        <source>Interrupt</source>
        <translation>Interruption</translation>
    </message>
    <message>
        <source>Processor</source>
        <translation>Processeur</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>Mémoire</translation>
    </message>
    <message>
        <source>Current value</source>
        <translation>Valeur actuelle</translation>
    </message>
    <message>
        <source>Usual default</source>
        <translation>Défaut habituel</translation>
    </message>
    <message>
        <source>Range</source>
        <translation>Plage</translation>
    </message>
    <message>
        <source>Risk</source>
        <translation>Risque</translation>
    </message>
    <message>
        <source>High</source>
        <translation>Élevé</translation>
    </message>
    <message>
        <source>Medium</source>
        <translation>Moyen</translation>
    </message>
    <message>
        <source>Low</source>
        <translation>Faible</translation>
    </message>
    <message>
        <source>Attention</source>
        <translation>Attention</translation>
    </message>
    <message>
        <source>Cannot be undone before a reboot</source>
        <translation>Irréversible avant un redémarrage</translation>
    </message>
    <message>
        <source>disabled</source>
        <translation>désactivé</translation>
    </message>
    <message>
        <source>enabled</source>
        <translation>activé</translation>
    </message>
    <message>
        <source>Protected</source>
        <translation>Protégé</translation>
    </message>
    <message>
        <source>This program never changes this parameter</source>
        <translation>Ce programme ne modifie jamais ce paramètre</translation>
    </message>
    <message>
        <source>undone</source>
        <translation>annulé</translation>
    </message>
    <message>
        <source>kept after a reboot</source>
        <translation>conservé après redémarrage</translation>
    </message>
    <message>
        <source>until the next reboot</source>
        <translation>jusqu&apos;au prochain redémarrage</translation>
    </message>
</context>
</TS>
