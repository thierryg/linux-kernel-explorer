<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="es_ES">
<context>
    <name>Core</name>
    <message>
        <source>The processors are saturated</source>
        <translation>Los procesadores están saturados</translation>
    </message>
    <message>
        <source>%1 busy, tasks waited for a CPU %2 of the time, load average %3 for %4 CPUs</source>
        <translation>%1 ocupados, las tareas esperaron una CPU el %2 del tiempo, carga media %3 para %4 CPU</translation>
    </message>
    <message>
        <source>More tasks are ready to run than there are processors. Find the largest consumers in Processes, lower their priority or limit them with a cgroup.</source>
        <translation>Hay más tareas listas para ejecutarse que procesadores. Busque los mayores consumidores en Procesos, reduzca su prioridad o limítelos con un cgroup.</translation>
    </message>
    <message>
        <source>One processor is saturated while the others are idle</source>
        <translation>Un procesador está saturado mientras los demás están inactivos</translation>
    </message>
    <message>
        <source>busiest CPU: %1, average: %2</source>
        <translation>CPU más ocupada: %1, media: %2</translation>
    </message>
    <message>
        <source>A single thread limits the speed. More cores would not help: a higher frequency, a performance governor or a better parallel program would.</source>
        <translation>Un solo hilo limita la velocidad. Más núcleos no ayudarían: sí lo harían una frecuencia más alta, el gobernador performance o un programa mejor paralelizado.</translation>
    </message>
    <message>
        <source>The hypervisor takes processor time from this machine</source>
        <translation>El hipervisor quita tiempo de procesador a esta máquina</translation>
    </message>
    <message>
        <source>%1 stolen</source>
        <translation>%1 robado</translation>
    </message>
    <message>
        <source>The physical host is overloaded. Only its administrator can solve this.</source>
        <translation>El host físico está sobrecargado. Solo su administrador puede resolverlo.</translation>
    </message>
    <message>
        <source>The processor slows down because it is too hot</source>
        <translation>El procesador se ralentiza porque está demasiado caliente</translation>
    </message>
    <message>
        <source>%1 throttling events in the window</source>
        <translation>%1 eventos de throttling en la ventana</translation>
    </message>
    <message>
        <source>Clean the fans, renew the thermal paste or lower the power limits. No software setting replaces a working cooling system.</source>
        <translation>Limpie los ventiladores, renueve la pasta térmica o reduzca los límites de potencia. Ningún ajuste de software sustituye a una refrigeración que funcione.</translation>
    </message>
    <message>
        <source>Interrupts saturate one processor</source>
        <translation>Las interrupciones saturan un procesador</translation>
    </message>
    <message>
        <source>CPU %1 spends %2 of its time in interrupts</source>
        <translation>La CPU %1 pasa el %2 de su tiempo en interrupciones</translation>
    </message>
    <message>
        <source>Spread the interrupts with irqbalance, with their affinity, or with RPS for a network adapter that has a single queue.</source>
        <translation>Reparta las interrupciones con irqbalance, con su afinidad o con RPS en un adaptador de red con una sola cola.</translation>
    </message>
    <message>
        <source>The rate of context switches is very high</source>
        <translation>La tasa de cambios de contexto es muy alta</translation>
    </message>
    <message>
        <source>%1 per second and per CPU</source>
        <translation>%1 por segundo y por CPU</translation>
    </message>
    <message>
        <source>Threads wake each other up too often: lock contention, small messages or timers. Sort the processes by context switches to find them.</source>
        <translation>Los hilos se despiertan entre sí con demasiada frecuencia: contención de locks, mensajes pequeños o temporizadores. Ordene los procesos por cambios de contexto para encontrarlos.</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>Memoria</translation>
    </message>
    <message>
        <source>The memory is nearly exhausted</source>
        <translation>La memoria está casi agotada</translation>
    </message>
    <message>
        <source>%1 used, tasks waited for memory %2 of the time</source>
        <translation>%1 usado, las tareas esperaron memoria el %2 del tiempo</translation>
    </message>
    <message>
        <source>The kernel spends time to free memory. Close programs or add memory. Compare the PSS of the processes, not their RSS.</source>
        <translation>El kernel dedica tiempo a liberar memoria. Cierre programas o añada memoria. Compare el PSS de los procesos, no su RSS.</translation>
    </message>
    <message>
        <source>The system swaps continuously</source>
        <translation>El sistema usa el swap continuamente</translation>
    </message>
    <message>
        <source>%1/s read, %2/s written</source>
        <translation>%1/s leídos, %2/s escritos</translation>
    </message>
    <message>
        <source>The working set does not fit in memory. Swap in is the most harmful part, because a program waits for each page.</source>
        <translation>El conjunto de trabajo no cabe en memoria. La lectura desde swap es la parte más dañina, porque el programa espera cada página.</translation>
    </message>
    <message>
        <source>The kernel killed a process to recover memory</source>
        <translation>El kernel mató un proceso para recuperar memoria</translation>
    </message>
    <message>
        <source>%1 processes killed in the window</source>
        <translation>%1 procesos matados en la ventana</translation>
    </message>
    <message>
        <source>Search is:oom in the kernel log to know which one, and which memory cgroup or zone was full.</source>
        <translation>Busque is:oom en el registro del kernel para saber cuál y qué cgroup de memoria o zona estaba lleno.</translation>
    </message>
    <message>
        <source>Programs wait for the defragmentation of the memory</source>
        <translation>Los programas esperan a la desfragmentación de la memoria</translation>
    </message>
    <message>
        <source>%1 direct compactions per second</source>
        <translation>%1 compactaciones directas por segundo</translation>
    </message>
    <message>
        <source>Huge pages are requested, but the free memory is fragmented. Use the madvise mode of transparent huge pages, or reserve huge pages at boot.</source>
        <translation>Se solicitan huge pages, pero la memoria libre está fragmentada. Use el modo madvise de las transparent huge pages o reserve huge pages en el arranque.</translation>
    </message>
    <message>
        <source>Disk</source>
        <translation>Disco</translation>
    </message>
    <message>
        <source>The disk %1 limits the system</source>
        <translation>El disco %1 limita el sistema</translation>
    </message>
    <message>
        <source>%1 busy, %2 ms per request, %3 requests queued, tasks waited for I/O %4 of the time</source>
        <translation>%1 ocupado, %2 ms por petición, %3 peticiones en cola, las tareas esperaron E/S el %4 del tiempo</translation>
    </message>
    <message>
        <source>Reduce the simultaneous accesses, use an I/O scheduler such as bfq or mq-deadline for a slow disk, or write dirty pages earlier.</source>
        <translation>Reduzca los accesos simultáneos, use un planificador de E/S como bfq o mq-deadline en un disco lento, o escriba antes las páginas sucias.</translation>
    </message>
    <message>
        <source>Network</source>
        <translation>Red</translation>
    </message>
    <message>
        <source>The link %1 is saturated</source>
        <translation>El enlace %1 está saturado</translation>
    </message>
    <message>
        <source>%1 of the capacity</source>
        <translation>%1 de la capacidad</translation>
    </message>
    <message>
        <source>The link speed is the limit. The fq and bbr pair keeps the latency low while it is full.</source>
        <translation>La velocidad del enlace es el límite. La pareja fq y bbr mantiene baja la latencia cuando está lleno.</translation>
    </message>
    <message>
        <source>Network packets are lost by this machine</source>
        <translation>Esta máquina pierde paquetes de red</translation>
    </message>
    <message>
        <source>%1 dropped and %2 in error per second</source>
        <translation>%1 descartados y %2 con error por segundo</translation>
    </message>
    <message>
        <source>The processors do not empty the receive queues fast enough, or the cable is faulty. Raise the backlog and the budget, and spread the interrupts.</source>
        <translation>Los procesadores no vacían las colas de recepción lo bastante rápido, o el cable está defectuoso. Aumente el backlog y el budget, y reparta las interrupciones.</translation>
    </message>
    <message>
        <source>TCP sends many segments again</source>
        <translation>TCP retransmite muchos segmentos</translation>
    </message>
    <message>
        <source>%1 of the segments</source>
        <translation>%1 de los segmentos</translation>
    </message>
    <message>
        <source>The path is congested or loses packets. Check the Wi-Fi signal and the cable first.</source>
        <translation>La ruta está congestionada o pierde paquetes. Compruebe primero la señal Wi-Fi y el cable.</translation>
    </message>
    <message>
        <source>A server refuses connections because its queue is full</source>
        <translation>Un servidor rechaza conexiones porque su cola está llena</translation>
    </message>
    <message>
        <source>%1 connections per second</source>
        <translation>%1 conexiones por segundo</translation>
    </message>
    <message>
        <source>The program accepts connections too slowly, or its queue is too short. Raise somaxconn and the backlog of the program.</source>
        <translation>El programa acepta las conexiones con demasiada lentitud o su cola es demasiado corta. Aumente somaxconn y el backlog del programa.</translation>
    </message>
    <message>
        <source>The connection tracking table is nearly full</source>
        <translation>La tabla de seguimiento de conexiones está casi llena</translation>
    </message>
    <message>
        <source>New connections will be dropped. Raise the limit, or shorten the timeouts.</source>
        <translation>Las nuevas conexiones se descartarán. Aumente el límite o acorte los tiempos de espera.</translation>
    </message>
    <message>
        <source>Files</source>
        <translation>Archivos</translation>
    </message>
    <message>
        <source>The limit of open files is nearly reached</source>
        <translation>Casi se ha alcanzado el límite de archivos abiertos</translation>
    </message>
    <message>
        <source>Programs will fail to open files. Look for a program that leaks descriptors before you raise the limit.</source>
        <translation>Los programas no podrán abrir archivos. Busque un programa que pierda descriptores antes de aumentar el límite.</translation>
    </message>
    <message>
        <source>The graphics processor is the limit</source>
        <translation>El procesador gráfico es el límite</translation>
    </message>
    <message>
        <source>%1 busy</source>
        <translation>%1 ocupado</translation>
    </message>
    <message>
        <source>This is the normal state of a game or of a computation. To raise the frame rate, lower the resolution or the quality.</source>
        <translation>Es el estado normal de un juego o de un cálculo. Para aumentar la tasa de fotogramas, reduzca la resolución o la calidad.</translation>
    </message>
    <message>
        <source>The memory of the graphics processor is full</source>
        <translation>La memoria del procesador gráfico está llena</translation>
    </message>
    <message>
        <source>Data moves through PCI Express, which is much slower. Lower the texture quality or the size of the model.</source>
        <translation>Los datos pasan por PCI Express, que es mucho más lento. Reduzca la calidad de las texturas o el tamaño del modelo.</translation>
    </message>
    <message>
        <source>%1, %2 running</source>
        <translation>%1, %2 en ejecución</translation>
    </message>
    <message>
        <source>%1 throttling events</source>
        <translation>%1 eventos de throttling</translation>
    </message>
    <message>
        <source>%1, swap %2/s</source>
        <translation>%1, swap %2/s</translation>
    </message>
    <message>
        <source>%1 OOM kills</source>
        <translation>%1 muertes por OOM</translation>
    </message>
    <message>
        <source>Disk %1</source>
        <translation>Disco %1</translation>
    </message>
    <message>
        <source>%1 queued, %2 ms</source>
        <translation>%1 en cola, %2 ms</translation>
    </message>
    <message>
        <source>Network %1</source>
        <translation>Red %1</translation>
    </message>
    <message>
        <source>%1 drops/s</source>
        <translation>%1 descartes/s</translation>
    </message>
    <message>
        <source>%1 errors/s</source>
        <translation>%1 errores/s</translation>
    </message>
    <message>
        <source>memory %1</source>
        <translation>memoria %1</translation>
    </message>
    <message>
        <source>Nothing limits the machine</source>
        <translation>Nada limita la máquina</translation>
    </message>
    <message>
        <source>Limited by the GPU</source>
        <translation>Limitado por la GPU</translation>
    </message>
    <message>
        <source>Limited by one thread</source>
        <translation>Limitado por un hilo</translation>
    </message>
    <message>
        <source>Limited by the CPU</source>
        <translation>Limitado por la CPU</translation>
    </message>
    <message>
        <source>Limited by the memory</source>
        <translation>Limitado por la memoria</translation>
    </message>
    <message>
        <source>Limited by the disk</source>
        <translation>Limitado por el disco</translation>
    </message>
    <message>
        <source>Limited by the temperature</source>
        <translation>Limitado por la temperatura</translation>
    </message>
    <message>
        <source>Frequency governor</source>
        <translation>Gobernador de frecuencia</translation>
    </message>
    <message>
        <source>The performance governor avoids the delay of the frequency changes. It uses more energy: apply it only while it is useful, as GameMode does.</source>
        <translation>El gobernador performance evita el retraso de los cambios de frecuencia. Consume más energía: aplíquelo solo mientras sea útil, como hace GameMode.</translation>
    </message>
    <message>
        <source>not managed by the kernel</source>
        <translation>no gestionado por el kernel</translation>
    </message>
    <message>
        <source>not supported by this kernel</source>
        <translation>no admitido por este kernel</translation>
    </message>
    <message>
        <source>installed</source>
        <translation>instalado</translation>
    </message>
    <message>
        <source>not installed</source>
        <translation>no instalado</translation>
    </message>
    <message>
        <source>PCI Express link of %1</source>
        <translation>Enlace PCI Express de %1</translation>
    </message>
    <message>
        <source>A card that uses fewer lanes than it supports is in the wrong slot, or badly inserted.</source>
        <translation>Una tarjeta que usa menos líneas de las que admite está en la ranura equivocada o mal insertada.</translation>
    </message>
    <message>
        <source>Clock source</source>
        <translation>Fuente de reloj</translation>
    </message>
    <message>
        <source>The TSC is read in a few nanoseconds. hpet and acpi_pm need more than one microsecond, and slow down every program that measures time.</source>
        <translation>El TSC se lee en unos pocos nanosegundos. hpet y acpi_pm necesitan más de un microsegundo y ralentizan todo programa que mide el tiempo.</translation>
    </message>
    <message>
        <source>Memory maps</source>
        <translation>Mapas de memoria</translation>
    </message>
    <message>
        <source>Several Windows games crash under Proton with the old limit of 65530.</source>
        <translation>Varios juegos de Windows fallan bajo Proton con el antiguo límite de 65530.</translation>
    </message>
    <message>
        <source>Split lock penalty</source>
        <translation>Penalización de split lock</translation>
    </message>
    <message>
        <source>The penalty slows down games that lock two cache lines at once.</source>
        <translation>La penalización ralentiza los juegos que bloquean dos líneas de caché a la vez.</translation>
    </message>
    <message>
        <source>Transparent huge pages</source>
        <translation>Transparent huge pages</translation>
    </message>
    <message>
        <source>The madvise mode lets each program choose, and avoids pauses.</source>
        <translation>El modo madvise deja que cada programa elija y evita pausas.</translation>
    </message>
    <message>
        <source>GameMode (Feral Interactive) applies the performance settings only while a game runs.</source>
        <translation>GameMode (Feral Interactive) aplica los ajustes de rendimiento solo mientras se ejecuta un juego.</translation>
    </message>
    <message>
        <source>MangoHud displays the frame times and what limits them inside the game.</source>
        <translation>MangoHud muestra dentro del juego los tiempos de fotograma y qué los limita.</translation>
    </message>
    <message>
        <source>Gamescope (Valve) isolates the game in its own compositor and scales the image.</source>
        <translation>Gamescope (Valve) aísla el juego en su propio compositor y escala la imagen.</translation>
    </message>
    <message>
        <source>Preemptible kernel</source>
        <translation>Kernel apropiativo</translation>
    </message>
    <message>
        <source>standard kernel</source>
        <translation>kernel estándar</translation>
    </message>
    <message>
        <source>PREEMPT_RT bounds the latency. A standard kernel only improves the average.</source>
        <translation>PREEMPT_RT acota la latencia. Un kernel estándar solo mejora la media.</translation>
    </message>
    <message>
        <source>Isolated CPUs</source>
        <translation>CPU aisladas</translation>
    </message>
    <message>
        <source>none</source>
        <translation>ninguna</translation>
    </message>
    <message>
        <source>Reserve CPUs with isolcpus, nohz_full and rcu_nocbs on the kernel command line.</source>
        <translation>Reserve CPU con isolcpus, nohz_full y rcu_nocbs en la línea de comandos del kernel.</translation>
    </message>
    <message>
        <source>Timer migration</source>
        <translation>Migración de temporizadores</translation>
    </message>
    <message>
        <source>Timers stay on the CPU that armed them.</source>
        <translation>Los temporizadores permanecen en la CPU que los armó.</translation>
    </message>
    <message>
        <source>NUMA balancing</source>
        <translation>Equilibrado NUMA</translation>
    </message>
    <message>
        <source>The sampling page faults add latency.</source>
        <translation>Los fallos de página de muestreo añaden latencia.</translation>
    </message>
    <message>
        <source>Hard lockup detector</source>
        <translation>Detector de hard lockup</translation>
    </message>
    <message>
        <source>It interrupts every CPU periodically.</source>
        <translation>Interrumpe todas las CPU periódicamente.</translation>
    </message>
    <message>
        <source>Their background defragmentation causes unexpected page faults.</source>
        <translation>Su desfragmentación en segundo plano provoca fallos de página inesperados.</translation>
    </message>
    <message>
        <source>Background compaction</source>
        <translation>Compactación en segundo plano</translation>
    </message>
    <message>
        <source>It moves pages, and their next access causes a fault.</source>
        <translation>Mueve páginas, y su siguiente acceso provoca un fallo.</translation>
    </message>
    <message>
        <source>Simultaneous multithreading</source>
        <translation>Multihilo simultáneo</translation>
    </message>
    <message>
        <source>active</source>
        <translation>activo</translation>
    </message>
    <message>
        <source>inactive</source>
        <translation>inactivo</translation>
    </message>
    <message>
        <source>Two threads of one core disturb each other. Leave the sibling of a real-time CPU empty.</source>
        <translation>Dos hilos de un núcleo se molestan entre sí. Deje vacío el hermano de una CPU de tiempo real.</translation>
    </message>
    <message>
        <source>Deepest idle state</source>
        <translation>Estado de reposo más profundo</translation>
    </message>
    <message>
        <source>exit latency %1 µs</source>
        <translation>latencia de salida %1 µs</translation>
    </message>
    <message>
        <source>Deep idle states wake up slowly. The application can hold /dev/cpu_dma_latency open to avoid them.</source>
        <translation>Los estados de reposo profundos despiertan despacio. La aplicación puede mantener abierto /dev/cpu_dma_latency para evitarlos.</translation>
    </message>
    <message>
        <source>cyclictest (rt-tests) is the reference to measure the latency for hours under load.</source>
        <translation>cyclictest (rt-tests) es la referencia para medir la latencia durante horas bajo carga.</translation>
    </message>
    <message>
        <source>rtla finds which kernel function caused a latency.</source>
        <translation>rtla averigua qué función del kernel causó una latencia.</translation>
    </message>
    <message>
        <source>Connection queue</source>
        <translation>Cola de conexiones</translation>
    </message>
    <message>
        <source>A short queue refuses connections during peaks.</source>
        <translation>Una cola corta rechaza conexiones durante los picos.</translation>
    </message>
    <message>
        <source>Receive buffer</source>
        <translation>Búfer de recepción</translation>
    </message>
    <message>
        <source>Needed for one fast connection over a long distance.</source>
        <translation>Necesario para una conexión rápida a larga distancia.</translation>
    </message>
    <message>
        <source>Send buffer</source>
        <translation>Búfer de envío</translation>
    </message>
    <message>
        <source>Automatic groups</source>
        <translation>Grupos automáticos</translation>
    </message>
    <message>
        <source>They are designed for desktops, and distort the priorities of services.</source>
        <translation>Están pensados para equipos de escritorio y distorsionan las prioridades de los servicios.</translation>
    </message>
    <message>
        <source>SYN flood protection</source>
        <translation>Protección contra SYN flood</translation>
    </message>
    <message>
        <source>Keeps a public server reachable during an attack.</source>
        <translation>Mantiene accesible un servidor público durante un ataque.</translation>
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
        <translation>ausente</translation>
    </message>
    <message>
        <source>Add psi=1 to the kernel command line to measure the saturation.</source>
        <translation>Añada psi=1 a la línea de comandos del kernel para medir la saturación.</translation>
    </message>
    <message>
        <source>TuneD applies complete profiles, and changes them according to the load.</source>
        <translation>TuneD aplica perfiles completos y los cambia según la carga.</translation>
    </message>
    <message>
        <source>irqbalance spreads the interrupts over the processors.</source>
        <translation>irqbalance reparte las interrupciones entre los procesadores.</translation>
    </message>
    <message>
        <source>Gaming</source>
        <translation>Juegos</translation>
    </message>
    <message>
        <source>Low latency</source>
        <translation>Baja latencia</translation>
    </message>
    <message>
        <source>Real time</source>
        <translation>Tiempo real</translation>
    </message>
    <message>
        <source>Server</source>
        <translation>Servidor</translation>
    </message>
    <message>
        <source>%1 uses the highest real-time priority</source>
        <translation>%1 usa la prioridad de tiempo real más alta</translation>
    </message>
    <message>
        <source>The priority 99 belongs to the kernel threads that migrate tasks and detect lockups. An application should stay below.</source>
        <translation>La prioridad 99 pertenece a los hilos del kernel que migran tareas y detectan bloqueos. Una aplicación debe quedarse por debajo.</translation>
    </message>
    <message>
        <source>The real-time task %1 waits for a processor</source>
        <translation>La tarea de tiempo real %1 espera un procesador</translation>
    </message>
    <message>
        <source>%1 ms of delay per second</source>
        <translation>%1 ms de retraso por segundo</translation>
    </message>
    <message>
        <source>A task of equal or higher priority occupies its processor. Raise its priority, or give it a processor of its own.</source>
        <translation>Una tarea de prioridad igual o superior ocupa su procesador. Aumente su prioridad o dele un procesador propio.</translation>
    </message>
    <message>
        <source>The real-time task %1 does not use the isolated processors</source>
        <translation>La tarea de tiempo real %1 no usa los procesadores aislados</translation>
    </message>
    <message>
        <source>processors allowed: %1, isolated: %2</source>
        <translation>procesadores permitidos: %1, aislados: %2</translation>
    </message>
    <message>
        <source>The scheduler never moves a task to an isolated processor: the affinity must be set explicitly.</source>
        <translation>El planificador nunca mueve una tarea a un procesador aislado: la afinidad debe fijarse explícitamente.</translation>
    </message>
    <message>
        <source>Several SCHED_FIFO tasks share the processor %1</source>
        <translation>Varias tareas SCHED_FIFO comparten el procesador %1</translation>
    </message>
    <message>
        <source>With SCHED_FIFO, a task keeps the processor until it sleeps. Separate them, or order their priorities by period (rate monotonic).</source>
        <translation>Con SCHED_FIFO, una tarea conserva el procesador hasta que se duerme. Sepárelas u ordene sus prioridades por periodo (rate monotonic).</translation>
    </message>
    <message>
        <source>No processor is reserved for the real-time tasks</source>
        <translation>Ningún procesador está reservado para las tareas de tiempo real</translation>
    </message>
    <message>
        <source>Any task or interrupt can delay a control loop. Reserve processors on the kernel command line, for example: isolcpus=managed_irq,domain,2-3 nohz_full=2-3 rcu_nocbs=2-3.</source>
        <translation>Cualquier tarea o interrupción puede retrasar un bucle de control. Reserve procesadores en la línea de comandos del kernel, por ejemplo: isolcpus=managed_irq,domain,2-3 nohz_full=2-3 rcu_nocbs=2-3.</translation>
    </message>
    <message>
        <source>Interrupts reach the isolated processors</source>
        <translation>Las interrupciones llegan a los procesadores aislados</translation>
    </message>
    <message>
        <source>%1 interrupt lines</source>
        <translation>%1 líneas de interrupción</translation>
    </message>
    <message>
        <source>Each interrupt delays the real-time task. Move them to the other processors. Interrupts managed by the driver, such as those of NVMe queues, refuse the change.</source>
        <translation>Cada interrupción retrasa la tarea de tiempo real. Muévalas a los demás procesadores. Las interrupciones gestionadas por el controlador, como las de las colas NVMe, rechazan el cambio.</translation>
    </message>
    <message>
        <source>Ordinary tasks run on the isolated processors</source>
        <translation>Tareas ordinarias se ejecutan en los procesadores aislados</translation>
    </message>
    <message>
        <source>Their affinity contains an isolated processor. Restrict it to: %1.</source>
        <translation>Su afinidad contiene un procesador aislado. Restrínjala a: %1.</translation>
    </message>
    <message>
        <source>%1 waits for a processor</source>
        <translation>%1 espera un procesador</translation>
    </message>
    <message>
        <source>The process is ready, but other tasks run instead: this is what causes irregular frame times and audio dropouts. A higher priority shortens the wait.</source>
        <translation>El proceso está listo, pero se ejecutan otras tareas: esto causa tiempos de fotograma irregulares y cortes de audio. Una prioridad más alta acorta la espera.</translation>
    </message>
    <message>
        <source>The thread %1 of %2 saturates a processor</source>
        <translation>El hilo %1 de %2 satura un procesador</translation>
    </message>
    <message>
        <source>%1 of CPU %2</source>
        <translation>%1 de la CPU %2</translation>
    </message>
    <message>
        <source>The speed depends on this thread only. Give it the fastest cores and the highest frequency. In a game, reduce the settings that load the CPU: view distance, simulation, number of characters.</source>
        <translation>La velocidad depende solo de este hilo. Dele los núcleos más rápidos y la frecuencia más alta. En un juego, reduzca los ajustes que cargan la CPU: distancia de visión, simulación, número de personajes.</translation>
    </message>
    <message>
        <source>%1 runs partly on the efficient cores</source>
        <translation>%1 se ejecuta en parte en los núcleos de eficiencia</translation>
    </message>
    <message>
        <source>%1 busy threads</source>
        <translation>%1 hilos ocupados</translation>
    </message>
    <message>
        <source>This processor has two types of cores. Keeping a latency-sensitive process on the performance cores (%1) avoids slow frames.</source>
        <translation>Este procesador tiene dos tipos de núcleos. Mantener un proceso sensible a la latencia en los núcleos de rendimiento (%1) evita fotogramas lentos.</translation>
    </message>
    <message>
        <source>%1 is often interrupted by other tasks</source>
        <translation>%1 es interrumpido a menudo por otras tareas</translation>
    </message>
    <message>
        <source>%1 of its context switches are involuntary</source>
        <translation>%1 de sus cambios de contexto son involuntarios</translation>
    </message>
    <message>
        <source>The process uses its whole time slice, or a task of higher priority takes its place. A longer slice (base_slice_ns) or SCHED_BATCH improves computations; a higher priority improves latency.</source>
        <translation>El proceso agota su porción de tiempo, o una tarea de mayor prioridad ocupa su lugar. Una porción más larga (base_slice_ns) o SCHED_BATCH mejora los cálculos; una prioridad más alta mejora la latencia.</translation>
    </message>
    <message>
        <source>Background tasks compete with the interactive ones</source>
        <translation>Las tareas en segundo plano compiten con las interactivas</translation>
    </message>
    <message>
        <source>SCHED_BATCH and a nice value of 10 leave the processor to the interactive tasks, without stopping the others.</source>
        <translation>SCHED_BATCH y un valor nice de 10 dejan el procesador a las tareas interactivas sin detener las demás.</translation>
    </message>
    <message>
        <source>The eBPF scheduler %1 is active</source>
        <translation>El planificador eBPF %1 está activo</translation>
    </message>
    <message>
        <source>It replaces the default policy for ordinary tasks. Real-time and deadline tasks keep their classes.</source>
        <translation>Sustituye la política predeterminada para las tareas ordinarias. Las tareas de tiempo real y deadline conservan sus clases.</translation>
    </message>
    <message>
        <source>This kernel accepts an eBPF scheduler</source>
        <translation>Este kernel admite un planificador eBPF</translation>
    </message>
    <message>
        <source>The scx project provides schedulers for this use: scx_lavd was designed for games, and scx_bpfland for interactive tasks under load. Compare them with the measurements of this program.</source>
        <translation>El proyecto scx ofrece planificadores para este uso: scx_lavd se diseñó para juegos y scx_bpfland para tareas interactivas bajo carga. Compárelos con las medidas de este programa.</translation>
    </message>
    <message>
        <source>The real-time bandwidth safeguard is disabled</source>
        <translation>La protección de ancho de banda de tiempo real está desactivada</translation>
    </message>
    <message>
        <source>A real-time task that loops freezes its processor. This is acceptable only for a proven application on isolated processors.</source>
        <translation>Una tarea de tiempo real en bucle congela su procesador. Esto solo es aceptable en una aplicación probada sobre procesadores aislados.</translation>
    </message>
    <message>
        <source>The frequency of the processors follows the load with a delay</source>
        <translation>La frecuencia de los procesadores sigue la carga con retraso</translation>
    </message>
    <message>
        <source>Median latency</source>
        <translation>Latencia mediana</translation>
    </message>
    <message>
        <source>Latency (99 %)</source>
        <translation>Latencia (99 %)</translation>
    </message>
    <message>
        <source>Latency under load (99 %)</source>
        <translation>Latencia con carga (99 %)</translation>
    </message>
    <message>
        <source>Operations</source>
        <translation>Operaciones</translation>
    </message>
    <message>
        <source>Bandwidth</source>
        <translation>Ancho de banda</translation>
    </message>
    <message>
        <source>The original settings could not be restored after the trial %1. Undo the last change in the history.</source>
        <translation>No se pudieron restaurar los ajustes originales tras la prueba %1. Deshaga el último cambio en el historial.</translation>
    </message>
    <message>
        <source>Nothing can be compared: only %1 configuration could be measured.</source>
        <translation>No hay nada que comparar: solo se pudo medir %1 configuración.</translation>
    </message>
    <message>
        <source>Keep the current configuration: %1 has the best result.</source>
        <translation>Conserve la configuración actual: %1 tiene el mejor resultado.</translation>
    </message>
    <message>
        <source>%1 is %2 % better than the current configuration.</source>
        <translation>%1 es un %2 % mejor que la configuración actual.</translation>
    </message>
    <message>
        <source>Keep the current configuration: the difference with %1 is within the noise.</source>
        <translation>Conserve la configuración actual: la diferencia con %1 está dentro del ruido.</translation>
    </message>
    <message>
        <source>Governor performance</source>
        <translation>Gobernador performance</translation>
    </message>
    <message>
        <source>Preemption %1</source>
        <translation>Preempción %1</translation>
    </message>
    <message>
        <source>Time slice %1</source>
        <translation>Porción de tiempo %1</translation>
    </message>
    <message>
        <source>The test needs 1 GiB of free space.</source>
        <translation>La prueba necesita 1 GiB de espacio libre.</translation>
    </message>
    <message>
        <source>Direct I/O is not possible in %1: %2</source>
        <translation>La E/S directa no es posible en %1: %2</translation>
    </message>
    <message>
        <source>The test file could not be written.</source>
        <translation>No se pudo escribir el archivo de prueba.</translation>
    </message>
    <message>
        <source>The measurement was interrupted.</source>
        <translation>Se interrumpió la medición.</translation>
    </message>
    <message>
        <source>Real-time policies need a privilege. Run: sudo lke-cli bench-process</source>
        <translation>Las políticas de tiempo real requieren privilegios. Ejecute: sudo lke-cli bench-process</translation>
    </message>
    <message>
        <source>Processor</source>
        <translation>Procesador</translation>
    </message>
    <message>
        <source>Processes</source>
        <translation>Procesos</translation>
    </message>
    <message>
        <source>Storage</source>
        <translation>Almacenamiento</translation>
    </message>
    <message>
        <source>Limits</source>
        <translation>Límites</translation>
    </message>
    <message>
        <source>Security</source>
        <translation>Seguridad</translation>
    </message>
    <message>
        <source>The turbo frequencies are disabled</source>
        <translation>Las frecuencias turbo están desactivadas</translation>
    </message>
    <message>
        <source>One busy thread can lose a third of its speed. The setting is useful only for constant timings or less heat.</source>
        <translation>Un hilo ocupado puede perder un tercio de su velocidad. El ajuste solo es útil para tiempos constantes o menos calor.</translation>
    </message>
    <message>
        <source>NUMA balancing runs on a machine with one memory node</source>
        <translation>El equilibrado NUMA se ejecuta en una máquina con un solo nodo de memoria</translation>
    </message>
    <message>
        <source>It causes page faults to find a better node, and there is none.</source>
        <translation>Provoca fallos de página para encontrar un nodo mejor, y no hay ninguno.</translation>
    </message>
    <message>
        <source>Automatic task groups are disabled</source>
        <translation>Los grupos automáticos de tareas están desactivados</translation>
    </message>
    <message>
        <source>With them, a build with many jobs in a terminal counts as one task against the game.</source>
        <translation>Con ellos, una compilación con muchos trabajos en un terminal cuenta como una sola tarea frente al juego.</translation>
    </message>
    <message>
        <source>The settings do not suit a compressed swap</source>
        <translation>Los ajustes no son adecuados para un swap comprimido</translation>
    </message>
    <message>
        <source>Swapping to compressed memory is much faster than reading a file again, and reading several pages in advance has no benefit.</source>
        <translation>Usar swap en memoria comprimida es mucho más rápido que volver a leer un archivo, y leer varias páginas por adelantado no aporta nada.</translation>
    </message>
    <message>
        <source>The system has no swap</source>
        <translation>El sistema no tiene swap</translation>
    </message>
    <message>
        <source>Without swap, unused anonymous pages stay in memory, and the system freezes for a longer time before the OOM killer acts.</source>
        <translation>Sin swap, las páginas anónimas sin usar permanecen en memoria y el sistema se congela más tiempo antes de que actúe el OOM killer.</translation>
    </message>
    <message>
        <source>Install zram-generator or zram-tools, or create a swap file.</source>
        <translation>Instale zram-generator o zram-tools, o cree un archivo de swap.</translation>
    </message>
    <message>
        <source>Programs are read back from the swap</source>
        <translation>Los programas se vuelven a leer desde el swap</translation>
    </message>
    <message>
        <source>%1/s read from the swap, vm.swappiness = %2</source>
        <translation>%1/s leídos del swap, vm.swappiness = %2</translation>
    </message>
    <message>
        <source>Each access to a swapped page stops the program during a disk read. A lower value frees the file cache first.</source>
        <translation>Cada acceso a una página en swap detiene el programa durante una lectura de disco. Un valor más bajo libera primero la caché de archivos.</translation>
    </message>
    <message>
        <source>Programs have to free memory themselves</source>
        <translation>Los programas tienen que liberar memoria ellos mismos</translation>
    </message>
    <message>
        <source>%1 direct reclaims per hour since the boot</source>
        <translation>%1 reclamaciones directas por hora desde el arranque</translation>
    </message>
    <message>
        <source>kswapd starts too late. A higher watermark starts it earlier, and keeps about 1 % of the memory free.</source>
        <translation>kswapd empieza demasiado tarde. Un watermark más alto lo inicia antes y mantiene libre cerca del 1 % de la memoria.</translation>
    </message>
    <message>
        <source>Up to %1 can wait to be written to the disk</source>
        <translation>Hasta %1 pueden estar esperando a escribirse en el disco</translation>
    </message>
    <message>
        <source>When this amount is reached, every program that writes stops until the disk catches up. Smaller and more frequent writes avoid long pauses, and lose less data after a power failure.</source>
        <translation>Cuando se alcanza esta cantidad, todos los programas que escriben se detienen hasta que el disco se pone al día. Escrituras más pequeñas y frecuentes evitan pausas largas y pierden menos datos tras un corte de corriente.</translation>
    </message>
    <message>
        <source>Reserved huge pages are not used</source>
        <translation>Las huge pages reservadas no se usan</translation>
    </message>
    <message>
        <source>No other program can use this memory. Keep it if a database or a virtual machine will start later.</source>
        <translation>Ningún otro programa puede usar esta memoria. Consérvela si más tarde se iniciará una base de datos o una máquina virtual.</translation>
    </message>
    <message>
        <source>The I/O scheduler of %1 can be improved</source>
        <translation>El planificador de E/S de %1 se puede mejorar</translation>
    </message>
    <message>
        <source>%1 instead of %2</source>
        <translation>%1 en lugar de %2</translation>
    </message>
    <message>
        <source>An NVMe disk has its own parallel queues: sorting the requests only costs processor time.</source>
        <translation>Un disco NVMe tiene sus propias colas paralelas: ordenar las peticiones solo cuesta tiempo de procesador.</translation>
    </message>
    <message>
        <source>This choice suits most disks of this type. Confirm it with the comparison of the I/O schedulers.</source>
        <translation>Esta opción es adecuada para la mayoría de los discos de este tipo. Confírmelo con la comparación de planificadores de E/S.</translation>
    </message>
    <message>
        <source>The read-ahead of the hard disk %1 is short</source>
        <translation>El read-ahead del disco duro %1 es corto</translation>
    </message>
    <message>
        <source>A longer read-ahead reduces the head movements when large files are read.</source>
        <translation>Un read-ahead más largo reduce los movimientos del cabezal al leer archivos grandes.</translation>
    </message>
    <message>
        <source>Every read of a file in %1 causes a write</source>
        <translation>Cada lectura de un archivo en %1 provoca una escritura</translation>
    </message>
    <message>
        <source>The access time is updated at each read.</source>
        <translation>La hora de acceso se actualiza en cada lectura.</translation>
    </message>
    <message>
        <source>Add the option noatime to this file system in /etc/fstab.</source>
        <translation>Añada la opción noatime a este sistema de archivos en /etc/fstab.</translation>
    </message>
    <message>
        <source>The TCP buffers are too small for this link</source>
        <translation>Los búferes TCP son demasiado pequeños para este enlace</translation>
    </message>
    <message>
        <source>%1 Mbit/s needs %2 for a peer at 100 ms</source>
        <translation>%1 Mbit/s necesitan %2 para un par a 100 ms</translation>
    </message>
    <message>
        <source>One connection cannot use the whole link over a long distance. The kernel only allocates what a connection needs.</source>
        <translation>Una conexión no puede usar todo el enlace a larga distancia. El kernel solo asigna lo que la conexión necesita.</translation>
    </message>
    <message>
        <source>BBR can replace the congestion control</source>
        <translation>BBR puede sustituir el control de congestión</translation>
    </message>
    <message>
        <source>%1 of the segments are sent again</source>
        <translation>Se retransmite el %1 de los segmentos</translation>
    </message>
    <message>
        <source>BBR measures the bandwidth instead of waiting for losses. It helps on long or lossy links, and takes more than its share from other algorithms.</source>
        <translation>BBR mide el ancho de banda en lugar de esperar pérdidas. Ayuda en enlaces largos o con pérdidas, y toma más que su parte frente a otros algoritmos.</translation>
    </message>
    <message>
        <source>Load the module first: modprobe tcp_bbr, and add it to /etc/modules-load.d to keep it.</source>
        <translation>Cargue primero el módulo: modprobe tcp_bbr, y añádalo a /etc/modules-load.d para conservarlo.</translation>
    </message>
    <message>
        <source>The kernel dropped received packets</source>
        <translation>El kernel descartó paquetes recibidos</translation>
    </message>
    <message>
        <source>%1 packets since the boot</source>
        <translation>%1 paquetes desde el arranque</translation>
    </message>
    <message>
        <source>The queue between the network card and the protocols was full.</source>
        <translation>La cola entre la tarjeta de red y los protocolos estaba llena.</translation>
    </message>
    <message>
        <source>The reception of packets runs out of time</source>
        <translation>La recepción de paquetes se queda sin tiempo</translation>
    </message>
    <message>
        <source>%1 interruptions since the boot</source>
        <translation>%1 interrupciones desde el arranque</translation>
    </message>
    <message>
        <source>The softirq stopped while packets were still waiting. A larger budget increases the throughput and the latency of the other tasks.</source>
        <translation>La softirq se detuvo cuando aún había paquetes esperando. Un budget mayor aumenta el rendimiento y la latencia de las demás tareas.</translation>
    </message>
    <message>
        <source>A server refused connections</source>
        <translation>Un servidor rechazó conexiones</translation>
    </message>
    <message>
        <source>%1 since the boot</source>
        <translation>%1 desde el arranque</translation>
    </message>
    <message>
        <source>The queue of accepted connections was full. The program must also ask for a longer queue in listen(2), and restart.</source>
        <translation>La cola de conexiones aceptadas estaba llena. El programa también debe pedir una cola más larga en listen(2) y reiniciarse.</translation>
    </message>
    <message>
        <source>The connection tracking table is almost full</source>
        <translation>La tabla de seguimiento de conexiones está casi llena</translation>
    </message>
    <message>
        <source>New connections are dropped when it is full. Each entry uses about 320 bytes.</source>
        <translation>Las nuevas conexiones se descartan cuando está llena. Cada entrada usa unos 320 bytes.</translation>
    </message>
    <message>
        <source>The system is close to its limit of open files</source>
        <translation>El sistema está cerca de su límite de archivos abiertos</translation>
    </message>
    <message>
        <source>Every program fails to open files when the limit is reached.</source>
        <translation>Ningún programa puede abrir archivos cuando se alcanza el límite.</translation>
    </message>
    <message>
        <source>The system is close to its limit of tasks</source>
        <translation>El sistema está cerca de su límite de tareas</translation>
    </message>
    <message>
        <source>No program can start when the limit is reached. Look for a program that creates threads without end.</source>
        <translation>Ningún programa puede iniciarse cuando se alcanza el límite. Busque un programa que cree hilos sin fin.</translation>
    </message>
    <message>
        <source>Few files can be watched</source>
        <translation>Se pueden vigilar pocos archivos</translation>
    </message>
    <message>
        <source>Development environments and synchronization tools stop detecting changes. An unused watch costs nothing.</source>
        <translation>Los entornos de desarrollo y las herramientas de sincronización dejan de detectar cambios. Un watch sin usar no cuesta nada.</translation>
    </message>
    <message>
        <source>The setting ends with the process. If it is a systemd service, keep it with: %1</source>
        <translation>El ajuste termina con el proceso. Si es un servicio de systemd, consérvelo con: %1</translation>
    </message>
    <message>
        <source>Related parameters: %1</source>
        <translation>Parámetros relacionados: %1</translation>
    </message>
    <message>
        <source>The system bus is not available.</source>
        <translation>El bus del sistema no está disponible.</translation>
    </message>
    <message>
        <source>The privileged helper is not available. Install the program, or run it as root.</source>
        <translation>El asistente con privilegios no está disponible. Instale el programa o ejecútelo como root.</translation>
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
        <translation>Gráficos</translation>
    </message>
    <message>
        <source>Display</source>
        <translation>Pantalla</translation>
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
        <translation>Entrada</translation>
    </message>
    <message>
        <source>Camera</source>
        <translation>Cámara</translation>
    </message>
    <message>
        <source>Bridges and controllers</source>
        <translation>Puentes y controladoras</translation>
    </message>
    <message>
        <source>Buses</source>
        <translation>Buses</translation>
    </message>
    <message>
        <source>Power</source>
        <translation>Energía</translation>
    </message>
    <message>
        <source>Sensors</source>
        <translation>Sensores</translation>
    </message>
    <message>
        <source>Other</source>
        <translation>Otros</translation>
    </message>
    <message>
        <source>Date</source>
        <translation>Fecha</translation>
    </message>
    <message>
        <source>Motherboard %1 %2</source>
        <translation>Placa base %1 %2</translation>
    </message>
    <message>
        <source>Version</source>
        <translation>Versión</translation>
    </message>
    <message>
        <source>Serial number</source>
        <translation>Número de serie</translation>
    </message>
    <message>
        <source>Socket %1</source>
        <translation>Zócalo %1</translation>
    </message>
    <message>
        <source>Model</source>
        <translation>Modelo</translation>
    </message>
    <message>
        <source>Maximum frequency</source>
        <translation>Frecuencia máxima</translation>
    </message>
    <message>
        <source>Current frequency</source>
        <translation>Frecuencia actual</translation>
    </message>
    <message>
        <source>External clock</source>
        <translation>Reloj externo</translation>
    </message>
    <message>
        <source>Memory array</source>
        <translation>Matriz de memoria</translation>
    </message>
    <message>
        <source>Maximum capacity</source>
        <translation>Capacidad máxima</translation>
    </message>
    <message>
        <source>Slots</source>
        <translation>Ranuras</translation>
    </message>
    <message>
        <source>yes</source>
        <translation>sí</translation>
    </message>
    <message>
        <source>no</source>
        <translation>no</translation>
    </message>
    <message>
        <source>Empty slot %1</source>
        <translation>Ranura vacía %1</translation>
    </message>
    <message>
        <source>Manufacturer</source>
        <translation>Fabricante</translation>
    </message>
    <message>
        <source>Part number</source>
        <translation>Número de pieza</translation>
    </message>
    <message>
        <source>Form factor</source>
        <translation>Factor de forma</translation>
    </message>
    <message>
        <source>Maximum speed</source>
        <translation>Velocidad máxima</translation>
    </message>
    <message>
        <source>Configured speed</source>
        <translation>Velocidad configurada</translation>
    </message>
    <message>
        <source>Voltage</source>
        <translation>Tensión</translation>
    </message>
    <message>
        <source>Bank</source>
        <translation>Banco</translation>
    </message>
    <message>
        <source>Ranks</source>
        <translation>Rangos</translation>
    </message>
    <message>
        <source>Slot %1</source>
        <translation>Ranura %1</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>Tipo</translation>
    </message>
    <message>
        <source>State</source>
        <translation>Estado</translation>
    </message>
    <message>
        <source>in use</source>
        <translation>en uso</translation>
    </message>
    <message>
        <source>Architecture</source>
        <translation>Arquitectura</translation>
    </message>
    <message>
        <source>Chassis</source>
        <translation>Chasis</translation>
    </message>
    <message>
        <source>Family</source>
        <translation>Familia</translation>
    </message>
    <message>
        <source>Reference</source>
        <translation>Referencia</translation>
    </message>
    <message>
        <source>Motherboard</source>
        <translation>Placa base</translation>
    </message>
    <message>
        <source>Release</source>
        <translation>Versión</translation>
    </message>
    <message>
        <source>Controller firmware</source>
        <translation>Firmware de la controladora</translation>
    </message>
    <message>
        <source>Boot mode</source>
        <translation>Modo de arranque</translation>
    </message>
    <message>
        <source>ACPI tables</source>
        <translation>Tablas ACPI</translation>
    </message>
    <message>
        <source>Vendor</source>
        <translation>Proveedor</translation>
    </message>
    <message>
        <source>Family, model, stepping</source>
        <translation>Familia, modelo, stepping</translation>
    </message>
    <message>
        <source>Microcode</source>
        <translation>Microcódigo</translation>
    </message>
    <message>
        <source>Address sizes</source>
        <translation>Tamaños de dirección</translation>
    </message>
    <message>
        <source>Notable features</source>
        <translation>Características destacadas</translation>
    </message>
    <message>
        <source>Hardware bugs</source>
        <translation>Fallos de hardware</translation>
    </message>
    <message>
        <source>All flags</source>
        <translation>Todos los flags</translation>
    </message>
    <message>
        <source>Cores, threads</source>
        <translation>Núcleos, hilos</translation>
    </message>
    <message>
        <source>%1 cores, %2 threads (%3)</source>
        <translation>%1 núcleos, %2 hilos (%3)</translation>
    </message>
    <message>
        <source>Performance cores</source>
        <translation>Núcleos de rendimiento</translation>
    </message>
    <message>
        <source>Efficient cores</source>
        <translation>Núcleos de eficiencia</translation>
    </message>
    <message>
        <source>Processors</source>
        <translation>Procesadores</translation>
    </message>
    <message>
        <source>Cache L%1 %2, %3</source>
        <translation>Caché L%1 %2, %3</translation>
    </message>
    <message>
        <source>Associativity</source>
        <translation>Asociatividad</translation>
    </message>
    <message>
        <source>Sets</source>
        <translation>Conjuntos</translation>
    </message>
    <message>
        <source>Line</source>
        <translation>Línea</translation>
    </message>
    <message>
        <source>NUMA node %1</source>
        <translation>Nodo NUMA %1</translation>
    </message>
    <message>
        <source>Capacity</source>
        <translation>Capacidad</translation>
    </message>
    <message>
        <source>Distances</source>
        <translation>Distancias</translation>
    </message>
    <message>
        <source>Memory controller %1</source>
        <translation>Controlador de memoria %1</translation>
    </message>
    <message>
        <source>Corrected errors</source>
        <translation>Errores corregidos</translation>
    </message>
    <message>
        <source>Uncorrected errors</source>
        <translation>Errores no corregidos</translation>
    </message>
    <message>
        <source>Class</source>
        <translation>Clase</translation>
    </message>
    <message>
        <source>Identifier</source>
        <translation>Identificador</translation>
    </message>
    <message>
        <source>Subsystem</source>
        <translation>Subsistema</translation>
    </message>
    <message>
        <source>PCI Express link</source>
        <translation>Enlace PCI Express</translation>
    </message>
    <message>
        <source>%1 x%2 (maximum: %3 x%4)</source>
        <translation>%1 x%2 (máximo: %3 x%4)</translation>
    </message>
    <message>
        <source>%1 vectors</source>
        <translation>%1 vectores</translation>
    </message>
    <message>
        <source>IOMMU group</source>
        <translation>Grupo IOMMU</translation>
    </message>
    <message>
        <source>NUMA node</source>
        <translation>Nodo NUMA</translation>
    </message>
    <message>
        <source>Power state</source>
        <translation>Estado de energía</translation>
    </message>
    <message>
        <source>Memory regions</source>
        <translation>Regiones de memoria</translation>
    </message>
    <message>
        <source>Corrected PCIe errors</source>
        <translation>Errores PCIe corregidos</translation>
    </message>
    <message>
        <source>Declared name</source>
        <translation>Nombre declarado</translation>
    </message>
    <message>
        <source>USB version</source>
        <translation>Versión USB</translation>
    </message>
    <message>
        <source>Speed</source>
        <translation>Velocidad</translation>
    </message>
    <message>
        <source>Maximum power</source>
        <translation>Potencia máxima</translation>
    </message>
    <message>
        <source>Power management</source>
        <translation>Gestión de energía</translation>
    </message>
    <message>
        <source>Interface %1</source>
        <translation>Interfaz %1</translation>
    </message>
    <message>
        <source>class %1, driver %2</source>
        <translation>clase %1, controlador %2</translation>
    </message>
    <message>
        <source>Technology</source>
        <translation>Tecnología</translation>
    </message>
    <message>
        <source>rotating disk</source>
        <translation>disco giratorio</translation>
    </message>
    <message>
        <source>solid state</source>
        <translation>estado sólido</translation>
    </message>
    <message>
        <source>Removable</source>
        <translation>Extraíble</translation>
    </message>
    <message>
        <source>Sectors</source>
        <translation>Sectores</translation>
    </message>
    <message>
        <source>%1 B logical, %2 B physical</source>
        <translation>%1 B lógicos, %2 B físicos</translation>
    </message>
    <message>
        <source>I/O scheduler</source>
        <translation>Planificador de E/S</translation>
    </message>
    <message>
        <source>Hardware queues</source>
        <translation>Colas de hardware</translation>
    </message>
    <message>
        <source>Queue depth</source>
        <translation>Profundidad de cola</translation>
    </message>
    <message>
        <source>Write cache</source>
        <translation>Caché de escritura</translation>
    </message>
    <message>
        <source>Partitions</source>
        <translation>Particiones</translation>
    </message>
    <message>
        <source>Built on</source>
        <translation>Construido sobre</translation>
    </message>
    <message>
        <source>virtual</source>
        <translation>virtual</translation>
    </message>
    <message>
        <source>wireless</source>
        <translation>inalámbrica</translation>
    </message>
    <message>
        <source>wired</source>
        <translation>cableada</translation>
    </message>
    <message>
        <source>Address</source>
        <translation>Dirección</translation>
    </message>
    <message>
        <source>Queues</source>
        <translation>Colas</translation>
    </message>
    <message>
        <source>Transmit queue length</source>
        <translation>Longitud de cola de envío</translation>
    </message>
    <message>
        <source>Preferred mode</source>
        <translation>Modo preferido</translation>
    </message>
    <message>
        <source>Year</source>
        <translation>Año</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Tamaño</translation>
    </message>
    <message>
        <source>Sound card %1</source>
        <translation>Tarjeta de sonido %1</translation>
    </message>
    <message>
        <source>Physical location</source>
        <translation>Ubicación física</translation>
    </message>
    <message>
        <source>Event nodes</source>
        <translation>Nodos de eventos</translation>
    </message>
    <message>
        <source>Connected</source>
        <translation>Conectado</translation>
    </message>
    <message>
        <source>Charge</source>
        <translation>Carga</translation>
    </message>
    <message>
        <source>Cycles</source>
        <translation>Ciclos</translation>
    </message>
    <message>
        <source>Battery health</source>
        <translation>Salud de la batería</translation>
    </message>
    <message>
        <source>Chemistry</source>
        <translation>Química</translation>
    </message>
    <message>
        <source>Power limits %1</source>
        <translation>Límites de potencia %1</translation>
    </message>
    <message>
        <source>Thermal zone %1</source>
        <translation>Zona térmica %1</translation>
    </message>
    <message>
        <source>Temperature</source>
        <translation>Temperatura</translation>
    </message>
    <message>
        <source>Policy</source>
        <translation>Política</translation>
    </message>
    <message>
        <source>Description</source>
        <translation>Descripción</translation>
    </message>
    <message>
        <source>Random number generator</source>
        <translation>Generador de números aleatorios</translation>
    </message>
    <message>
        <source>Current source</source>
        <translation>Fuente actual</translation>
    </message>
    <message>
        <source>Available sources</source>
        <translation>Fuentes disponibles</translation>
    </message>
    <message>
        <source>Groups</source>
        <translation>Grupos</translation>
    </message>
    <message>
        <source>Bus</source>
        <translation>Bus</translation>
    </message>
    <message>
        <source>Hardware inventory</source>
        <translation>Inventario de hardware</translation>
    </message>
    <message>
        <source>Driver</source>
        <translation>Controlador</translation>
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
        <translation>Advertencia del kernel</translation>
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
        <translation>Tarea colgada</translation>
    </message>
    <message>
        <source>RCU stall</source>
        <translation>RCU stall</translation>
    </message>
    <message>
        <source>Out of memory</source>
        <translation>Sin memoria</translation>
    </message>
    <message>
        <source>I/O error</source>
        <translation>Error de E/S</translation>
    </message>
    <message>
        <source>File system error</source>
        <translation>Error del sistema de archivos</translation>
    </message>
    <message>
        <source>Hardware error</source>
        <translation>Error de hardware</translation>
    </message>
    <message>
        <source>Program crash</source>
        <translation>Fallo de un programa</translation>
    </message>
    <message>
        <source>Thermal throttling</source>
        <translation>Thermal throttling</translation>
    </message>
    <message>
        <source>Firmware problem</source>
        <translation>Problema de firmware</translation>
    </message>
    <message>
        <source>Network link down</source>
        <translation>Enlace de red caído</translation>
    </message>
    <message>
        <source>USB error</source>
        <translation>Error USB</translation>
    </message>
    <message>
        <source>Access denied by the LSM</source>
        <translation>Acceso denegado por el LSM</translation>
    </message>
    <message>
        <source>Invalid regular expression: %1</source>
        <translation>Expresión regular no válida: %1</translation>
    </message>
    <message>
        <source>Unknown level: %1</source>
        <translation>Nivel desconocido: %1</translation>
    </message>
    <message>
        <source>Unknown problem: %1</source>
        <translation>Problema desconocido: %1</translation>
    </message>
    <message>
        <source>A number of seconds is expected: %1</source>
        <translation>Se espera un número de segundos: %1</translation>
    </message>
    <message>
        <source>journald is not used by this system</source>
        <translation>Este sistema no usa journald</translation>
    </message>
    <message>
        <source>Kernel messages of this boot (journald)</source>
        <translation>Mensajes del kernel de este arranque (journald)</translation>
    </message>
    <message>
        <source>Kernel messages of the previous boot (journald)</source>
        <translation>Mensajes del kernel del arranque anterior (journald)</translation>
    </message>
    <message>
        <source>Services started during this boot (journald)</source>
        <translation>Servicios iniciados durante este arranque (journald)</translation>
    </message>
    <message>
        <source>Boot duration by service (systemd-analyze)</source>
        <translation>Duración del arranque por servicio (systemd-analyze)</translation>
    </message>
    <message>
        <source>systemd is not used by this system</source>
        <translation>Este sistema no usa systemd</translation>
    </message>
    <message>
        <source>Kernel messages saved at boot (Debian, Ubuntu, Mint, Gentoo)</source>
        <translation>Mensajes del kernel guardados al arrancar (Debian, Ubuntu, Mint, Gentoo)</translation>
    </message>
    <message>
        <source>Console messages of the boot (Fedora, Red Hat, Ubuntu)</source>
        <translation>Mensajes de consola del arranque (Fedora, Red Hat, Ubuntu)</translation>
    </message>
    <message>
        <source>Services started by OpenRC (Gentoo)</source>
        <translation>Servicios iniciados por OpenRC (Gentoo)</translation>
    </message>
    <message>
        <source>only root can read this file</source>
        <translation>solo root puede leer este archivo</translation>
    </message>
    <message>
        <source>the file is empty</source>
        <translation>el archivo está vacío</translation>
    </message>
    <message>
        <source>the file does not exist</source>
        <translation>el archivo no existe</translation>
    </message>
    <message>
        <source>The journal could not be read.</source>
        <translation>No se pudo leer el journal.</translation>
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
        <translation>Pila</translation>
    </message>
    <message>
        <source>Anonymous</source>
        <translation>Anónima</translation>
    </message>
    <message>
        <source>Program</source>
        <translation>Programa</translation>
    </message>
    <message>
        <source>Library</source>
        <translation>Biblioteca</translation>
    </message>
    <message>
        <source>File</source>
        <translation>Archivo</translation>
    </message>
    <message>
        <source>Shared memory</source>
        <translation>Memoria compartida</translation>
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
        <translation>Este archivo bloquea, o al leerlo se consume su contenido.</translation>
    </message>
    <message>
        <source>This file gives access to raw memory.</source>
        <translation>Este archivo da acceso a la memoria en bruto.</translation>
    </message>
    <message>
        <source>voluntary or none</source>
        <translation>voluntaria o ninguna</translation>
    </message>
    <message>
        <source>Mandatory access control with labels and a type enforcement policy</source>
        <translation>Control de acceso obligatorio con etiquetas y una política de type enforcement</translation>
    </message>
    <message>
        <source>Mode</source>
        <translation>Modo</translation>
    </message>
    <message>
        <source>Policy version</source>
        <translation>Versión de la política</translation>
    </message>
    <message>
        <source>Mandatory access control with one profile per program</source>
        <translation>Control de acceso obligatorio con un perfil por programa</translation>
    </message>
    <message>
        <source>Profiles in enforce mode</source>
        <translation>Perfiles en modo enforce</translation>
    </message>
    <message>
        <source>Profiles in complain mode</source>
        <translation>Perfiles en modo complain</translation>
    </message>
    <message>
        <source>Profiles</source>
        <translation>Perfiles</translation>
    </message>
    <message>
        <source>Simplified mandatory access control with labels, used by embedded systems</source>
        <translation>Control de acceso obligatorio simplificado con etiquetas, usado en sistemas empotrados</translation>
    </message>
    <message>
        <source>Rules</source>
        <translation>Reglas</translation>
    </message>
    <message>
        <source>Ambient label</source>
        <translation>Etiqueta ambiental</translation>
    </message>
    <message>
        <source>Mandatory access control based on the path of the programs</source>
        <translation>Control de acceso obligatorio basado en la ruta de los programas</translation>
    </message>
    <message>
        <source>Out-of-tree hardening patch: RBAC, memory protections, restrictions of chroot</source>
        <translation>Parche de endurecimiento fuera del árbol: RBAC, protecciones de memoria, restricciones de chroot</translation>
    </message>
    <message>
        <source>Configuration locked</source>
        <translation>Configuración bloqueada</translation>
    </message>
    <message>
        <source>Restricts ptrace between the processes of a user</source>
        <translation>Restringe ptrace entre los procesos de un usuario</translation>
    </message>
    <message>
        <source>Sandbox that a program without privilege applies to itself</source>
        <translation>Sandbox que un programa sin privilegios se aplica a sí mismo</translation>
    </message>
    <message>
        <source>Prevents root from modifying the running kernel</source>
        <translation>Impide que root modifique el kernel en ejecución</translation>
    </message>
    <message>
        <source>Level</source>
        <translation>Nivel</translation>
    </message>
    <message>
        <source>Security policies written as eBPF programs</source>
        <translation>Políticas de seguridad escritas como programas eBPF</translation>
    </message>
    <message>
        <source>Restricts the identity changes allowed by CAP_SETUID</source>
        <translation>Restringe los cambios de identidad permitidos por CAP_SETUID</translation>
    </message>
    <message>
        <source>Kernel files are only loaded from one trusted file system</source>
        <translation>Los archivos del kernel solo se cargan desde un sistema de archivos de confianza</translation>
    </message>
    <message>
        <source>Integrity policy: only verified files can be executed</source>
        <translation>Política de integridad: solo se pueden ejecutar archivos verificados</translation>
    </message>
    <message>
        <source>Measures and verifies the integrity of files</source>
        <translation>Mide y verifica la integridad de los archivos</translation>
    </message>
    <message>
        <source>Capabilities</source>
        <translation>Capabilities</translation>
    </message>
    <message>
        <source>Splits the power of root in independent privileges</source>
        <translation>Divide el poder de root en privilegios independientes</translation>
    </message>
    <message>
        <source>The firmware only starts signed boot loaders and kernels.</source>
        <translation>El firmware solo inicia cargadores de arranque y kernels firmados.</translation>
    </message>
    <message>
        <source>Signed modules only</source>
        <translation>Solo módulos firmados</translation>
    </message>
    <message>
        <source>An unsigned module cannot be loaded.</source>
        <translation>No se puede cargar un módulo sin firma.</translation>
    </message>
    <message>
        <source>Address space layout randomization of the processes.</source>
        <translation>Aleatorización del espacio de direcciones de los procesos.</translation>
    </message>
    <message>
        <source>Hides the addresses of the kernel.</source>
        <translation>Oculta las direcciones del kernel.</translation>
    </message>
    <message>
        <source>Reserves the kernel log to administrators.</source>
        <translation>Reserva el registro del kernel a los administradores.</translation>
    </message>
    <message>
        <source>Restricts performance counters for regular users.</source>
        <translation>Restringe los contadores de rendimiento a los usuarios normales.</translation>
    </message>
    <message>
        <source>Regular users cannot load eBPF programs.</source>
        <translation>Los usuarios normales no pueden cargar programas eBPF.</translation>
    </message>
    <message>
        <source>Protects the eBPF compiler against JIT spraying.</source>
        <translation>Protege el compilador eBPF contra JIT spraying.</translation>
    </message>
    <message>
        <source>A process cannot read the memory of its siblings.</source>
        <translation>Un proceso no puede leer la memoria de sus hermanos.</translation>
    </message>
    <message>
        <source>The running kernel cannot be replaced.</source>
        <translation>No se puede sustituir el kernel en ejecución.</translation>
    </message>
    <message>
        <source>Blocks symbolic link attacks in shared directories.</source>
        <translation>Bloquea ataques de enlaces simbólicos en directorios compartidos.</translation>
    </message>
    <message>
        <source>Blocks hard link attacks.</source>
        <translation>Bloquea ataques de enlaces duros.</translation>
    </message>
    <message>
        <source>Blocks attacks on FIFOs in shared directories.</source>
        <translation>Bloquea ataques a FIFO en directorios compartidos.</translation>
    </message>
    <message>
        <source>Blocks attacks on files in shared directories.</source>
        <translation>Bloquea ataques a archivos en directorios compartidos.</translation>
    </message>
    <message>
        <source>Memory of privileged programs is not dumped.</source>
        <translation>No se vuelca la memoria de los programas con privilegios.</translation>
    </message>
    <message>
        <source>Resists SYN flood attacks.</source>
        <translation>Resiste ataques SYN flood.</translation>
    </message>
    <message>
        <source>Drops packets with a forged source address.</source>
        <translation>Descarta paquetes con dirección de origen falsificada.</translation>
    </message>
    <message>
        <source>not supported</source>
        <translation>no admitido</translation>
    </message>
    <message numerus="yes">
        <source>%n device(s)</source>
        <translation>
            <numerusform>%n dispositivo</numerusform>
            <numerusform>%n dispositivos</numerusform>
        </translation>
    </message>
    <message>
        <source>%1 threads</source>
        <translation>%1 hilos</translation>
    </message>
    <message>
        <source>%1 mounts</source>
        <translation>%1 montajes</translation>
    </message>
    <message>
        <source>Threads</source>
        <translation>Hilos</translation>
    </message>
    <message>
        <source>Running</source>
        <translation>En ejecución</translation>
    </message>
    <message>
        <source>Blocked on I/O</source>
        <translation>Bloqueadas en E/S</translation>
    </message>
    <message>
        <source>Created since the boot</source>
        <translation>Creados desde el arranque</translation>
    </message>
    <message>
        <source>CPU pressure</source>
        <translation>Presión de CPU</translation>
    </message>
    <message>
        <source>Context switches</source>
        <translation>Cambios de contexto</translation>
    </message>
    <message>
        <source>Longest run queue delay</source>
        <translation>Retraso máximo en la run queue</translation>
    </message>
    <message>
        <source>Load average</source>
        <translation>Carga media</translation>
    </message>
    <message>
        <source>Tickless CPUs</source>
        <translation>CPU tickless</translation>
    </message>
    <message>
        <source>Page faults</source>
        <translation>Fallos de página</translation>
    </message>
    <message>
        <source>Major faults</source>
        <translation>Fallos mayores</translation>
    </message>
    <message>
        <source>%1 open files</source>
        <translation>%1 archivos abiertos</translation>
    </message>
    <message>
        <source>Open files</source>
        <translation>Archivos abiertos</translation>
    </message>
    <message>
        <source>Cached directory entries</source>
        <translation>Entradas de directorio en caché</translation>
    </message>
    <message>
        <source>%1 segments</source>
        <translation>%1 segmentos</translation>
    </message>
    <message>
        <source>Shared memory segments</source>
        <translation>Segmentos de memoria compartida</translation>
    </message>
    <message>
        <source>Semaphore arrays</source>
        <translation>Conjuntos de semáforos</translation>
    </message>
    <message>
        <source>Message queues</source>
        <translation>Colas de mensajes</translation>
    </message>
    <message numerus="yes">
        <source>%n module(s)</source>
        <translation>
            <numerusform>%n módulo</numerusform>
            <numerusform>%n módulos</numerusform>
        </translation>
    </message>
    <message>
        <source>Tainted</source>
        <translation>Tainted</translation>
    </message>
    <message>
        <source>%1 algorithms</source>
        <translation>%1 algoritmos</translation>
    </message>
    <message>
        <source>Registered algorithms</source>
        <translation>Algoritmos registrados</translation>
    </message>
    <message>
        <source>Accelerated</source>
        <translation>Acelerados</translation>
    </message>
    <message>
        <source>%1 used</source>
        <translation>%1 usado</translation>
    </message>
    <message>
        <source>Memory pressure</source>
        <translation>Presión de memoria</translation>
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
        <translation>Fragmentación de la zona %1</translation>
    </message>
    <message>
        <source>Share of the free memory that cannot provide a 2 MiB page.</source>
        <translation>Proporción de la memoria libre que no puede proporcionar una página de 2 MiB.</translation>
    </message>
    <message>
        <source>Registered disk file systems</source>
        <translation>Sistemas de archivos de disco registrados</translation>
    </message>
    <message>
        <source>%1 TCP connections</source>
        <translation>%1 conexiones TCP</translation>
    </message>
    <message>
        <source>Retransmissions</source>
        <translation>Retransmisiones</translation>
    </message>
    <message>
        <source>Listen queue overflows</source>
        <translation>Desbordamientos de la cola listen</translation>
    </message>
    <message>
        <source>Congestion control</source>
        <translation>Control de congestión</translation>
    </message>
    <message>
        <source>%1 flows</source>
        <translation>%1 flujos</translation>
    </message>
    <message>
        <source>Tracked connections</source>
        <translation>Conexiones seguidas</translation>
    </message>
    <message>
        <source>Clock event device</source>
        <translation>Dispositivo clock event</translation>
    </message>
    <message>
        <source>Uptime</source>
        <translation>Tiempo activo</translation>
    </message>
    <message>
        <source>Interrupts</source>
        <translation>Interrupciones</translation>
    </message>
    <message>
        <source>Software interrupts</source>
        <translation>Interrupciones software</translation>
    </message>
    <message>
        <source>CPU time in interrupts</source>
        <translation>Tiempo de CPU en interrupciones</translation>
    </message>
    <message>
        <source>Default affinity</source>
        <translation>Afinidad predeterminada</translation>
    </message>
    <message>
        <source>%1 read, %2 written, %3 busy, %4 ms wait</source>
        <translation>%1 leídos, %2 escritos, %3 ocupado, %4 ms de espera</translation>
    </message>
    <message>
        <source>I/O pressure</source>
        <translation>Presión de E/S</translation>
    </message>
    <message>
        <source>Packets dropped by the backlog</source>
        <translation>Paquetes descartados por el backlog</translation>
    </message>
    <message>
        <source>Exhausted budgets</source>
        <translation>Budgets agotados</translation>
    </message>
    <message>
        <source>%1 modules</source>
        <translation>%1 módulos</translation>
    </message>
    <message>
        <source>Loaded modules</source>
        <translation>Módulos cargados</translation>
    </message>
    <message>
        <source>Classes</source>
        <translation>Clases</translation>
    </message>
    <message>
        <source>fixed</source>
        <translation>fijo</translation>
    </message>
    <message>
        <source>Frequency driver</source>
        <translation>Controlador de frecuencia</translation>
    </message>
    <message>
        <source>Governor</source>
        <translation>Gobernador</translation>
    </message>
    <message>
        <source>Energy preference</source>
        <translation>Preferencia energética</translation>
    </message>
    <message>
        <source>Idle driver</source>
        <translation>Controlador de reposo</translation>
    </message>
    <message>
        <source>Thermal throttling events</source>
        <translation>Eventos de thermal throttling</translation>
    </message>
    <message>
        <source>Sleep modes</source>
        <translation>Modos de suspensión</translation>
    </message>
    <message>
        <source>Idle state %1</source>
        <translation>Estado de reposo %1</translation>
    </message>
    <message>
        <source>Pseudo terminals</source>
        <translation>Seudoterminales</translation>
    </message>
    <message>
        <source>Consoles</source>
        <translation>Consolas</translation>
    </message>
    <message>
        <source>Line disciplines</source>
        <translation>Disciplinas de línea</translation>
    </message>
    <message>
        <source>User</source>
        <translation>Usuario</translation>
    </message>
    <message>
        <source>I/O wait</source>
        <translation>Espera de E/S</translation>
    </message>
    <message>
        <source>Stolen</source>
        <translation>Robado</translation>
    </message>
    <message>
        <source>Online</source>
        <translation>En línea</translation>
    </message>
    <message>
        <source>NUMA nodes</source>
        <translation>Nodos NUMA</translation>
    </message>
    <message numerus="yes">
        <source>%n disk(s)</source>
        <translation>
            <numerusform>%n disco</numerusform>
            <numerusform>%n discos</numerusform>
        </translation>
    </message>
    <message>
        <source>%1 received, %2 sent</source>
        <translation>%1 recibidos, %2 enviados</translation>
    </message>
    <message>
        <source>suspended</source>
        <translation>suspendido</translation>
    </message>
    <message>
        <source>load unknown</source>
        <translation>carga desconocida</translation>
    </message>
    <message>
        <source>PCI devices</source>
        <translation>Dispositivos PCI</translation>
    </message>
    <message>
        <source>USB devices</source>
        <translation>Dispositivos USB</translation>
    </message>
    <message>
        <source>IOMMU groups</source>
        <translation>Grupos IOMMU</translation>
    </message>
    <message>
        <source>User space interfaces</source>
        <translation>Interfaces de espacio de usuario</translation>
    </message>
    <message>
        <source>Core subsystems</source>
        <translation>Subsistemas centrales</translation>
    </message>
    <message>
        <source>Internal services</source>
        <translation>Servicios internos</translation>
    </message>
    <message>
        <source>Hardware abstraction</source>
        <translation>Abstracción del hardware</translation>
    </message>
    <message>
        <source>Device drivers</source>
        <translation>Controladores de dispositivo</translation>
    </message>
    <message>
        <source>Hardware</source>
        <translation>Hardware</translation>
    </message>
    <message>
        <source>Processing</source>
        <translation>Procesamiento</translation>
    </message>
    <message>
        <source>Devices</source>
        <translation>Dispositivos</translation>
    </message>
    <message>
        <source>Pseudo file systems that expose the kernel to user space.</source>
        <translation>Seudosistemas de archivos que exponen el kernel al espacio de usuario.</translation>
    </message>
    <message>
        <source>System calls</source>
        <translation>Llamadas al sistema</translation>
    </message>
    <message>
        <source>Entry point of every request made by a program.</source>
        <translation>Punto de entrada de toda petición hecha por un programa.</translation>
    </message>
    <message>
        <source>Virtual memory</source>
        <translation>Memoria virtual</translation>
    </message>
    <message>
        <source>Address space of each process: mmap, page tables and page faults.</source>
        <translation>Espacio de direcciones de cada proceso: mmap, tablas de páginas y fallos de página.</translation>
    </message>
    <message>
        <source>Common interface of every file system: open, read, write and their caches.</source>
        <translation>Interfaz común de todos los sistemas de archivos: open, read, write y sus cachés.</translation>
    </message>
    <message>
        <source>Programming interface of the network.</source>
        <translation>Interfaz de programación de la red.</translation>
    </message>
    <message>
        <source>Terminals</source>
        <translation>Terminales</translation>
    </message>
    <message>
        <source>Consoles, serial lines, pseudo terminals and their line disciplines.</source>
        <translation>Consolas, líneas serie, seudoterminales y sus disciplinas de línea.</translation>
    </message>
    <message>
        <source>Linux Security Modules: every sensitive operation asks for their approval.</source>
        <translation>Linux Security Modules: toda operación sensible pide su aprobación.</translation>
    </message>
    <message>
        <source>Creation, signals and end of processes and threads.</source>
        <translation>Creación, señales y fin de procesos e hilos.</translation>
    </message>
    <message>
        <source>Paging and reclaim</source>
        <translation>Paginación y reclamación</translation>
    </message>
    <message>
        <source>Finds free memory: page replacement, swap, compaction and the OOM killer.</source>
        <translation>Busca memoria libre: reemplazo de páginas, swap, compactación y OOM killer.</translation>
    </message>
    <message>
        <source>File systems</source>
        <translation>Sistemas de archivos</translation>
    </message>
    <message>
        <source>Organization of the files on the disks, or on the network.</source>
        <translation>Organización de los archivos en los discos o en la red.</translation>
    </message>
    <message>
        <source>Protocols</source>
        <translation>Protocolos</translation>
    </message>
    <message>
        <source>TCP, UDP, IP and their congestion control.</source>
        <translation>TCP, UDP, IP y su control de congestión.</translation>
    </message>
    <message>
        <source>Communication between processes: shared memory, semaphores, queues, futexes.</source>
        <translation>Comunicación entre procesos: memoria compartida, semáforos, colas, futexes.</translation>
    </message>
    <message>
        <source>Tracing and eBPF</source>
        <translation>Trazado y eBPF</translation>
    </message>
    <message>
        <source>ftrace, perf events, kprobes and eBPF programs.</source>
        <translation>Programas ftrace, perf events, kprobes y eBPF.</translation>
    </message>
    <message>
        <source>Process scheduler</source>
        <translation>Planificador de procesos</translation>
    </message>
    <message>
        <source>Chooses the task of each CPU: EEVDF or CFS, real-time and deadline classes.</source>
        <translation>Elige la tarea de cada CPU: EEVDF o CFS, clases de tiempo real y deadline.</translation>
    </message>
    <message>
        <source>Page cache</source>
        <translation>Caché de páginas</translation>
    </message>
    <message>
        <source>Keeps the content of files in memory and writes it back later.</source>
        <translation>Mantiene en memoria el contenido de los archivos y lo escribe más tarde.</translation>
    </message>
    <message>
        <source>Cryptography</source>
        <translation>Criptografía</translation>
    </message>
    <message>
        <source>Algorithms used by dm-crypt, IPsec, WireGuard and module signatures.</source>
        <translation>Algoritmos usados por dm-crypt, IPsec, WireGuard y las firmas de módulos.</translation>
    </message>
    <message>
        <source>Packet filtering, address translation and connection tracking.</source>
        <translation>Filtrado de paquetes, traducción de direcciones y seguimiento de conexiones.</translation>
    </message>
    <message>
        <source>Device model</source>
        <translation>Modelo de dispositivos</translation>
    </message>
    <message>
        <source>Buses, classes, drivers and loadable modules.</source>
        <translation>Buses, clases, controladores y módulos cargables.</translation>
    </message>
    <message>
        <source>Time</source>
        <translation>Tiempo</translation>
    </message>
    <message>
        <source>Clock sources, high resolution timers and the tick.</source>
        <translation>Fuentes de reloj, temporizadores de alta resolución y el tick.</translation>
    </message>
    <message>
        <source>Hardware interrupts, software interrupts and workqueues.</source>
        <translation>Interrupciones hardware, interrupciones software y workqueues.</translation>
    </message>
    <message>
        <source>Allocators</source>
        <translation>Asignadores</translation>
    </message>
    <message>
        <source>Buddy allocator of physical pages and SLUB allocator of objects.</source>
        <translation>Asignador buddy de páginas físicas y asignador SLUB de objetos.</translation>
    </message>
    <message>
        <source>Block layer</source>
        <translation>Capa de bloques</translation>
    </message>
    <message>
        <source>Merges and dispatches disk requests to the hardware queues.</source>
        <translation>Fusiona las peticiones de disco y las envía a las colas de hardware.</translation>
    </message>
    <message>
        <source>Packet scheduler</source>
        <translation>Planificador de paquetes</translation>
    </message>
    <message>
        <source>Queues packets before the adapter, and processes the received ones.</source>
        <translation>Encola los paquetes antes del adaptador y procesa los recibidos.</translation>
    </message>
    <message>
        <source>Frequencies, idle states, sleep and temperature limits.</source>
        <translation>Frecuencias, estados de reposo, suspensión y límites de temperatura.</translation>
    </message>
    <message>
        <source>Universal Serial Bus stack and its class drivers.</source>
        <translation>Pila Universal Serial Bus y sus controladores de clase.</translation>
    </message>
    <message>
        <source>Sound cards and codecs.</source>
        <translation>Tarjetas de sonido y códecs.</translation>
    </message>
    <message>
        <source>Order of the disk requests: none, mq-deadline, kyber or bfq.</source>
        <translation>Orden de las peticiones de disco: none, mq-deadline, kyber o bfq.</translation>
    </message>
    <message>
        <source>Disk drivers</source>
        <translation>Controladores de disco</translation>
    </message>
    <message>
        <source>NVMe, SATA, SCSI, MMC and virtio drivers.</source>
        <translation>Controladores NVMe, SATA, SCSI, MMC y virtio.</translation>
    </message>
    <message>
        <source>Network drivers</source>
        <translation>Controladores de red</translation>
    </message>
    <message>
        <source>Ethernet, Wi-Fi and virtual interfaces.</source>
        <translation>Ethernet, Wi-Fi e interfaces virtuales.</translation>
    </message>
    <message>
        <source>Direct Rendering Manager: displays and graphics processors.</source>
        <translation>Direct Rendering Manager: pantallas y procesadores gráficos.</translation>
    </message>
    <message>
        <source>Buses and sensors</source>
        <translation>Buses y sensores</translation>
    </message>
    <message>
        <source>PCI Express, USB controllers, IOMMU and temperature sensors.</source>
        <translation>PCI Express, controladoras USB, IOMMU y sensores de temperatura.</translation>
    </message>
    <message>
        <source>Cores, threads, registers and caches.</source>
        <translation>Núcleos, hilos, registros y cachés.</translation>
    </message>
    <message>
        <source>Physical memory, address translation and TLB.</source>
        <translation>Memoria física, traducción de direcciones y TLB.</translation>
    </message>
    <message>
        <source>Disks</source>
        <translation>Discos</translation>
    </message>
    <message>
        <source>Physical storage devices.</source>
        <translation>Dispositivos físicos de almacenamiento.</translation>
    </message>
    <message>
        <source>Network adapters</source>
        <translation>Adaptadores de red</translation>
    </message>
    <message>
        <source>Physical network devices and their traffic.</source>
        <translation>Dispositivos de red físicos y su tráfico.</translation>
    </message>
    <message>
        <source>GPU and inputs</source>
        <translation>GPU y entradas</translation>
    </message>
    <message>
        <source>Graphics processors and input devices.</source>
        <translation>Procesadores gráficos y dispositivos de entrada.</translation>
    </message>
    <message>
        <source>modprobe refused the operation.</source>
        <translation>modprobe rechazó la operación.</translation>
    </message>
    <message>
        <source>Invalid module name.</source>
        <translation>Nombre de módulo no válido.</translation>
    </message>
    <message>
        <source>Invalid module parameter: %1</source>
        <translation>Parámetro de módulo no válido: %1</translation>
    </message>
    <message>
        <source>Invalid parameter name: %1</source>
        <translation>Nombre de parámetro no válido: %1</translation>
    </message>
    <message>
        <source>The value of %1 must be a single line that is not empty.</source>
        <translation>El valor de %1 debe ser una sola línea no vacía.</translation>
    </message>
    <message>
        <source>%1 expects a whole number, not &quot;%2&quot;.</source>
        <translation>%1 espera un número entero, no &quot;%2&quot;.</translation>
    </message>
    <message>
        <source>%1 must be between %2 and %3.</source>
        <translation>%1 debe estar entre %2 y %3.</translation>
    </message>
    <message>
        <source>%1 only accepts 0 or 1.</source>
        <translation>%1 solo acepta 0 o 1.</translation>
    </message>
    <message>
        <source>%1 only accepts: %2.</source>
        <translation>%1 solo acepta: %2.</translation>
    </message>
    <message>
        <source>The process is not identified.</source>
        <translation>El proceso no está identificado.</translation>
    </message>
    <message>
        <source>The nice value must be between -20 and 19.</source>
        <translation>El valor nice debe estar entre -20 y 19.</translation>
    </message>
    <message>
        <source>The real-time priority must be between 1 and 99.</source>
        <translation>La prioridad de tiempo real debe estar entre 1 y 99.</translation>
    </message>
    <message>
        <source>SCHED_DEADLINE needs: 1024 ns ≤ runtime ≤ deadline ≤ period.</source>
        <translation>SCHED_DEADLINE requiere: 1024 ns ≤ runtime ≤ deadline ≤ period.</translation>
    </message>
    <message>
        <source>SCHED_DEADLINE applies to a single thread.</source>
        <translation>SCHED_DEADLINE se aplica a un solo hilo.</translation>
    </message>
    <message>
        <source>The kernel does not accept an affinity with SCHED_DEADLINE.</source>
        <translation>El kernel no admite una afinidad con SCHED_DEADLINE.</translation>
    </message>
    <message>
        <source>This scheduling policy cannot be selected.</source>
        <translation>No se puede seleccionar esta política de planificación.</translation>
    </message>
    <message>
        <source>The process %1 does not exist anymore.</source>
        <translation>El proceso %1 ya no existe.</translation>
    </message>
    <message>
        <source>The processors of the task %1 could not be changed: %2</source>
        <translation>No se pudieron cambiar los procesadores de la tarea %1: %2</translation>
    </message>
    <message>
        <source>The policy of the task %1 could not be changed: %2</source>
        <translation>No se pudo cambiar la política de la tarea %1: %2</translation>
    </message>
    <message>
        <source>%1 is not in the list of the settings that can be changed.</source>
        <translation>%1 no está en la lista de ajustes que se pueden cambiar.</translation>
    </message>
    <message>
        <source>Unknown transaction: %1</source>
        <translation>Transacción desconocida: %1</translation>
    </message>
    <message>
        <source>The transaction %1 is damaged.</source>
        <translation>La transacción %1 está dañada.</translation>
    </message>
    <message>
        <source>The number of changes is not valid.</source>
        <translation>El número de cambios no es válido.</translation>
    </message>
    <message>
        <source>%1 is protected, because it can run programs as root or has no lasting value.</source>
        <translation>%1 está protegido, porque puede ejecutar programas como root o no tiene un valor duradero.</translation>
    </message>
    <message>
        <source>%1 cannot be kept after a reboot, because its name can change.</source>
        <translation>%1 no se puede conservar tras un reinicio, porque su nombre puede cambiar.</translation>
    </message>
    <message>
        <source>%1 appears twice.</source>
        <translation>%1 aparece dos veces.</translation>
    </message>
    <message>
        <source>The kernel ignored the new value of %1.</source>
        <translation>El kernel ignoró el nuevo valor de %1.</translation>
    </message>
    <message>
        <source>The previous values could not all be restored: %1</source>
        <translation>No se pudieron restaurar todos los valores anteriores: %1</translation>
    </message>
    <message>
        <source>This transaction was already undone.</source>
        <translation>Esta transacción ya se deshizo.</translation>
    </message>
</context>
<context>
    <name>QObject</name>
    <message>
        <source>Critical</source>
        <translation>Crítico</translation>
    </message>
    <message>
        <source>Warning</source>
        <translation>Advertencia</translation>
    </message>
    <message>
        <source>Information</source>
        <translation>Información</translation>
    </message>
    <message>
        <source>Use of the computer</source>
        <translation>Uso del equipo</translation>
    </message>
    <message>
        <source>Apply the settings</source>
        <translation>Aplicar los ajustes</translation>
    </message>
    <message>
        <source>The changes are applied together, verified and recorded. They can be undone in the history.</source>
        <translation>Los cambios se aplican juntos, se verifican y se registran. Se pueden deshacer en el historial.</translation>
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
        <translation>Bajo</translation>
    </message>
    <message>
        <source>yes</source>
        <translation>sí</translation>
    </message>
    <message>
        <source>no: its name can change</source>
        <translation>no: su nombre puede cambiar</translation>
    </message>
    <message>
        <source>no: ends with the process</source>
        <translation>no: termina con el proceso</translation>
    </message>
    <message>
        <source>Setting</source>
        <translation>Ajuste</translation>
    </message>
    <message>
        <source>Current</source>
        <translation>Actual</translation>
    </message>
    <message>
        <source>New</source>
        <translation>Nuevo</translation>
    </message>
    <message>
        <source>Risk</source>
        <translation>Riesgo</translation>
    </message>
    <message>
        <source>Can be kept</source>
        <translation>Conservable</translation>
    </message>
    <message>
        <source>Attention: one of these settings cannot be undone before the next reboot.</source>
        <translation>Atención: uno de estos ajustes no se puede deshacer antes del próximo reinicio.</translation>
    </message>
    <message>
        <source>Keep these settings after a reboot</source>
        <translation>Conservar estos ajustes tras un reinicio</translation>
    </message>
    <message>
        <source>Writes them to /etc/sysctl.d and /etc/tmpfiles.d. Try them for some time first.</source>
        <translation>Los escribe en /etc/sysctl.d y /etc/tmpfiles.d. Pruébelos antes durante un tiempo.</translation>
    </message>
    <message>
        <source>Apply</source>
        <translation>Aplicar</translation>
    </message>
    <message>
        <source>The settings were applied.</source>
        <translation>Se aplicaron los ajustes.</translation>
    </message>
    <message>
        <source>Scheduling of %1</source>
        <translation>Planificación de %1</translation>
    </message>
    <message>
        <source>Every thread of the process</source>
        <translation>Todos los hilos del proceso</translation>
    </message>
    <message>
        <source>Policy</source>
        <translation>Política</translation>
    </message>
    <message>
        <source>Nice value</source>
        <translation>Valor nice</translation>
    </message>
    <message>
        <source>Real-time priority</source>
        <translation>Prioridad de tiempo real</translation>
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
        <translation>CPU permitidas</translation>
    </message>
    <message>
        <source>Fair sharing between ordinary tasks.</source>
        <translation>Reparto equitativo entre las tareas ordinarias.</translation>
    </message>
    <message>
        <source>For long computations: fewer preemptions, and slower reactions.</source>
        <translation>Para cálculos largos: menos preempciones y reacciones más lentas.</translation>
    </message>
    <message>
        <source>Runs only when nothing else needs the processor.</source>
        <translation>Se ejecuta solo cuando nada más necesita el procesador.</translation>
    </message>
    <message>
        <source>Real time: runs until it sleeps. An endless loop freezes its processor.</source>
        <translation>Tiempo real: se ejecuta hasta que se duerme. Un bucle sin fin congela su procesador.</translation>
    </message>
    <message>
        <source>Real time: tasks of the same priority take turns.</source>
        <translation>Tiempo real: las tareas de la misma prioridad se turnan.</translation>
    </message>
    <message>
        <source>Real time: the kernel guarantees the runtime in each period, and refuses an impossible load.</source>
        <translation>Tiempo real: el kernel garantiza el runtime en cada periodo y rechaza una carga imposible.</translation>
    </message>
    <message>
        <source>The list of CPUs is not valid. Example: 0-3,8</source>
        <translation>La lista de CPU no es válida. Ejemplo: 0-3,8</translation>
    </message>
    <message>
        <source>The scheduling was changed until the process ends.</source>
        <translation>La planificación se cambió hasta que termine el proceso.</translation>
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
        <translation>Acerca de Linux Kernel Explorer</translation>
    </message>
    <message>
        <source>Version %1</source>
        <translation>Versión %1</translation>
    </message>
    <message>
        <source>Observes, analyzes and tunes the Linux kernel.</source>
        <translation>Observa, analiza y ajusta el kernel Linux.</translation>
    </message>
    <message>
        <source>Source code on GitHub</source>
        <translation>Código fuente en GitHub</translation>
    </message>
    <message>
        <source>MIT license</source>
        <translation>Licencia MIT</translation>
    </message>
    <message>
        <source>Tux, the Linux mascot, was drawn by Larry Ewing with The GIMP.</source>
        <translation>Tux, la mascota de Linux, fue dibujada por Larry Ewing con The GIMP.</translation>
    </message>
</context>
<context>
    <name>lke::AuditPage</name>
    <message>
        <source>System audit</source>
        <translation>Auditoría del sistema</translation>
    </message>
    <message>
        <source>Looks at the processes, the memory, the disks and the network, then proposes settings adapted to this computer.</source>
        <translation>Examina los procesos, la memoria, los discos y la red, y propone ajustes adaptados a este equipo.</translation>
    </message>
    <message>
        <source>Setting</source>
        <translation>Ajuste</translation>
    </message>
    <message>
        <source>Current</source>
        <translation>Actual</translation>
    </message>
    <message>
        <source>Proposed</source>
        <translation>Propuesto</translation>
    </message>
    <message>
        <source>Kept after a reboot</source>
        <translation>Se conserva tras reiniciar</translation>
    </message>
    <message>
        <source>Apply the selection…</source>
        <translation>Aplicar la selección…</translation>
    </message>
    <message>
        <source>Audit again</source>
        <translation>Auditar de nuevo</translation>
    </message>
    <message>
        <source>Repeats the audit with the present activity</source>
        <translation>Repite la auditoría con la actividad actual</translation>
    </message>
    <message>
        <source>Recommendation</source>
        <translation>Recomendación</translation>
    </message>
    <message>
        <source>Measured</source>
        <translation>Medido</translation>
    </message>
    <message>
        <source>Recommendations</source>
        <translation>Recomendaciones</translation>
    </message>
    <message>
        <source>Nothing is changed without your confirmation. You can choose to keep the settings after a reboot.</source>
        <translation>No se cambia nada sin su confirmación. Puede optar por conservar los ajustes tras un reinicio.</translation>
    </message>
    <message>
        <source>Audit in progress…</source>
        <translation>Auditoría en curso…</translation>
    </message>
    <message>
        <source>%1 recommendations, %2 of which can be applied here.</source>
        <translation>%1 recomendaciones, %2 de las cuales se pueden aplicar aquí.</translation>
    </message>
    <message>
        <source>possible</source>
        <translation>posible</translation>
    </message>
    <message>
        <source>impossible: its name can change</source>
        <translation>imposible: su nombre puede cambiar</translation>
    </message>
    <message>
        <source>Process %1</source>
        <translation>Proceso %1</translation>
    </message>
    <message>
        <source>until the process ends</source>
        <translation>hasta que termine el proceso</translation>
    </message>
</context>
<context>
    <name>lke::BottlenecksPage</name>
    <message>
        <source>Bottlenecks</source>
        <translation>Cuellos de botella</translation>
    </message>
    <message>
        <source>What limits the computer now, for games, for real time and for servers.</source>
        <translation>Qué limita el equipo ahora, para juegos, tiempo real y servidores.</translation>
    </message>
    <message>
        <source>Resource</source>
        <translation>Recurso</translation>
    </message>
    <message>
        <source>Utilization</source>
        <translation>Utilización</translation>
    </message>
    <message>
        <source>Saturation</source>
        <translation>Saturación</translation>
    </message>
    <message>
        <source>Errors</source>
        <translation>Errores</translation>
    </message>
    <message>
        <source>Check</source>
        <translation>Comprobación</translation>
    </message>
    <message>
        <source>State</source>
        <translation>Estado</translation>
    </message>
    <message>
        <source>Advice</source>
        <translation>Consejo</translation>
    </message>
    <message>
        <source>Measure</source>
        <translation>Medir</translation>
    </message>
    <message>
        <source>USE method</source>
        <translation>Método USE</translation>
    </message>
    <message>
        <source>Utilization, saturation and errors of every resource.</source>
        <translation>Utilización, saturación y errores de cada recurso.</translation>
    </message>
    <message>
        <source>Live analysis</source>
        <translation>Análisis en vivo</translation>
    </message>
    <message>
        <source>Correct…</source>
        <translation>Corregir…</translation>
    </message>
    <message>
        <source>Readiness</source>
        <translation>Preparación</translation>
    </message>
    <message>
        <source>Measures the wake-up latency, the context switches, the memory and the processors for about six seconds. Close the other programs for a reliable result.</source>
        <translation>Mide la latencia de wake-up, los cambios de contexto, la memoria y los procesadores durante unos seis segundos. Cierre los demás programas para un resultado fiable.</translation>
    </message>
    <message>
        <source>Measurements</source>
        <translation>Mediciones</translation>
    </message>
    <message>
        <source>Limiting factor: %1</source>
        <translation>Factor limitante: %1</translation>
    </message>
    <message>
        <source>No bottleneck at the moment</source>
        <translation>Ningún cuello de botella por ahora</translation>
    </message>
    <message>
        <source>Open this parameter</source>
        <translation>Abrir este parámetro</translation>
    </message>
    <message>
        <source>%1 % of the checks are satisfied</source>
        <translation>Se cumple el %1 % de las comprobaciones</translation>
    </message>
    <message>
        <source>Wake-up latency, median</source>
        <translation>Latencia de wake-up, mediana</translation>
    </message>
    <message>
        <source>Wake-up latency, 99 %</source>
        <translation>Latencia de wake-up, 99 %</translation>
    </message>
    <message>
        <source>A frame lasts 16.7 ms at 60 Hz, and 6.9 ms at 144 Hz.</source>
        <translation>Un fotograma dura 16,7 ms a 60 Hz y 6,9 ms a 144 Hz.</translation>
    </message>
    <message>
        <source>Wake-up latency, maximum</source>
        <translation>Latencia de wake-up, máxima</translation>
    </message>
    <message>
        <source>Policy of the measurement</source>
        <translation>Política de la medición</translation>
    </message>
    <message>
        <source>Context switch</source>
        <translation>Cambio de contexto</translation>
    </message>
    <message>
        <source>Memory copy, one thread</source>
        <translation>Copia de memoria, un hilo</translation>
    </message>
    <message>
        <source>Speed with %1 threads</source>
        <translation>Velocidad con %1 hilos</translation>
    </message>
    <message>
        <source>%1 times one thread</source>
        <translation>%1 veces un hilo</translation>
    </message>
</context>
<context>
    <name>lke::Chart</name>
    <message>
        <source>Waiting for data</source>
        <translation>Esperando datos</translation>
    </message>
</context>
<context>
    <name>lke::DevicesPage</name>
    <message>
        <source>Devices</source>
        <translation>Dispositivos</translation>
    </message>
    <message>
        <source>Nodes of /dev: the driver behind each one, and the udev rules that configure it.</source>
        <translation>Nodos de /dev: el controlador detrás de cada uno y las reglas udev que lo configuran.</translation>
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
        <translation>Número</translation>
    </message>
    <message>
        <source>Subsystem</source>
        <translation>Subsistema</translation>
    </message>
    <message>
        <source>Driver</source>
        <translation>Controlador</translation>
    </message>
    <message>
        <source>Module</source>
        <translation>Módulo</translation>
    </message>
    <message>
        <source>Owner</source>
        <translation>Propietario</translation>
    </message>
    <message>
        <source>Mode</source>
        <translation>Modo</translation>
    </message>
    <message>
        <source>Rule</source>
        <translation>Regla</translation>
    </message>
    <message>
        <source>Applies</source>
        <translation>Se aplica</translation>
    </message>
    <message>
        <source>Content</source>
        <translation>Contenido</translation>
    </message>
    <message>
        <source>Open the module</source>
        <translation>Abrir el módulo</translation>
    </message>
    <message>
        <source>Refresh</source>
        <translation>Actualizar</translation>
    </message>
    <message>
        <source>udev rules</source>
        <translation>Reglas udev</translation>
    </message>
    <message>
        <source>udev properties</source>
        <translation>Propiedades udev</translation>
    </message>
    <message>
        <source>block</source>
        <translation>bloques</translation>
    </message>
    <message>
        <source>character</source>
        <translation>caracteres</translation>
    </message>
    <message>
        <source>built in the kernel, or virtual device</source>
        <translation>integrado en el kernel o dispositivo virtual</translation>
    </message>
    <message>
        <source>The major number selects the driver, and the minor number the device.</source>
        <translation>El número mayor selecciona el controlador y el número menor, el dispositivo.</translation>
    </message>
    <message>
        <source>Links</source>
        <translation>Enlaces</translation>
    </message>
    <message>
        <source>yes</source>
        <translation>sí</translation>
    </message>
    <message>
        <source>perhaps</source>
        <translation>quizás</translation>
    </message>
    <message>
        <source>One condition runs a program or depends on the event: only udev can evaluate it.</source>
        <translation>Una condición ejecuta un programa o depende del evento: solo udev puede evaluarla.</translation>
    </message>
</context>
<context>
    <name>lke::ExplorerPage</name>
    <message>
        <source>Explorer</source>
        <translation>Explorador</translation>
    </message>
    <message>
        <source>Walk through /proc and /sys: each file is explained, and its changes are highlighted.</source>
        <translation>Recorra /proc y /sys: se explica cada archivo y se resaltan sus cambios.</translation>
    </message>
    <message>
        <source>Result</source>
        <translation>Resultado</translation>
    </message>
    <message>
        <source>Follow the changes</source>
        <translation>Seguir los cambios</translation>
    </message>
    <message>
        <source>Change this parameter</source>
        <translation>Cambiar este parámetro</translation>
    </message>
    <message>
        <source>Open this parameter</source>
        <translation>Abrir este parámetro</translation>
    </message>
    <message>
        <source>Surprise me</source>
        <translation>Sorpréndame</translation>
    </message>
    <message>
        <source>Shows a file that you may not know</source>
        <translation>Muestra un archivo que quizá no conozca</translation>
    </message>
    <message>
        <source>Path</source>
        <translation>Ruta</translation>
    </message>
    <message>
        <source>Find a name below the selected directory</source>
        <translation>Buscar un nombre bajo el directorio seleccionado</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>Buscar</translation>
    </message>
    <message>
        <source>Directories</source>
        <translation>Directorios</translation>
    </message>
    <message>
        <source>Processes and state of the kernel</source>
        <translation>Procesos y estado del kernel</translation>
    </message>
    <message>
        <source>Devices, drivers and modules</source>
        <translation>Dispositivos, controladores y módulos</translation>
    </message>
    <message>
        <source>What is it?</source>
        <translation>¿Qué es?</translation>
    </message>
    <message>
        <source>%1 does not exist on this computer.</source>
        <translation>%1 no existe en este equipo.</translation>
    </message>
    <message>
        <source>No explanation is available for this file.</source>
        <translation>No hay ninguna explicación para este archivo.</translation>
    </message>
    <message>
        <source>Directory, %1 entries</source>
        <translation>Directorio, %1 entradas</translation>
    </message>
    <message>
        <source>%1 read, mode %2%3</source>
        <translation>%1 leídos, modo %2%3</translation>
    </message>
    <message>
        <source>, shortened</source>
        <translation>, abreviado</translation>
    </message>
    <message>
        <source>Search in %1…</source>
        <translation>Buscar en %1…</translation>
    </message>
    <message>
        <source>%1 results</source>
        <translation>%1 resultados</translation>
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
        <translation>Todos los componentes que conoce el kernel, con su controlador y su módulo.</translation>
    </message>
    <message>
        <source>Open the module</source>
        <translation>Abrir el módulo</translation>
    </message>
    <message>
        <source>Explore in /sys</source>
        <translation>Explorar en /sys</translation>
    </message>
    <message>
        <source>By component</source>
        <translation>Por componente</translation>
    </message>
    <message>
        <source>By kernel module</source>
        <translation>Por módulo del kernel</translation>
    </message>
    <message>
        <source>Grouping</source>
        <translation>Agrupación</translation>
    </message>
    <message>
        <source>Export</source>
        <translation>Exportar</translation>
    </message>
    <message>
        <source>Saves the complete inventory as Markdown</source>
        <translation>Guarda el inventario completo como Markdown</translation>
    </message>
    <message>
        <source>Read the firmware tables</source>
        <translation>Leer las tablas del firmware</translation>
    </message>
    <message>
        <source>The memory slots and serial numbers need administrator rights</source>
        <translation>Las ranuras de memoria y los números de serie requieren permisos de administrador</translation>
    </message>
    <message>
        <source>Search in the names and properties</source>
        <translation>Buscar en nombres y propiedades</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>Buscar</translation>
    </message>
    <message>
        <source>Component</source>
        <translation>Componente</translation>
    </message>
    <message>
        <source>Driver</source>
        <translation>Controlador</translation>
    </message>
    <message>
        <source>Address</source>
        <translation>Dirección</translation>
    </message>
    <message>
        <source>The file could not be written.</source>
        <translation>No se pudo escribir el archivo.</translation>
    </message>
    <message>
        <source>Without driver</source>
        <translation>Sin controlador</translation>
    </message>
    <message>
        <source>%1 (built in the kernel)</source>
        <translation>%1 (integrado en el kernel)</translation>
    </message>
    <message>
        <source>Module</source>
        <translation>Módulo</translation>
    </message>
</context>
<context>
    <name>lke::KernelMap</name>
    <message>
        <source>Map of the kernel</source>
        <translation>Mapa del kernel</translation>
    </message>
</context>
<context>
    <name>lke::LogPage</name>
    <message>
        <source>Kernel log</source>
        <translation>Registro del kernel</translation>
    </message>
    <message>
        <source>Messages in real time, as dmesg -w, and messages of the boot.</source>
        <translation>Mensajes en tiempo real, como dmesg -w, y mensajes del arranque.</translation>
    </message>
    <message>
        <source>Pause</source>
        <translation>Pausa</translation>
    </message>
    <message>
        <source>Stops the scrolling</source>
        <translation>Detiene el desplazamiento</translation>
    </message>
    <message>
        <source>Time (s)</source>
        <translation>Tiempo (s)</translation>
    </message>
    <message>
        <source>Level</source>
        <translation>Nivel</translation>
    </message>
    <message>
        <source>Source</source>
        <translation>Origen</translation>
    </message>
    <message>
        <source>Recognized</source>
        <translation>Reconocido</translation>
    </message>
    <message>
        <source>Message</source>
        <translation>Mensaje</translation>
    </message>
    <message>
        <source>Live</source>
        <translation>En vivo</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>Buscar</translation>
    </message>
    <message>
        <source>word, &quot;exact words&quot;, -excluded, /regular expression/, level&lt;=warn, source:usb, is:oom, after:12.5, before:60</source>
        <translation>palabra, &quot;palabras exactas&quot;, -excluida, /expresión regular/, level&lt;=warn, source:usb, is:oom, after:12.5, before:60</translation>
    </message>
    <message>
        <source>Errors</source>
        <translation>Errores</translation>
    </message>
    <message>
        <source>Warnings</source>
        <translation>Advertencias</translation>
    </message>
    <message>
        <source>Out of memory</source>
        <translation>Sin memoria</translation>
    </message>
    <message>
        <source>Firmware</source>
        <translation>Firmware</translation>
    </message>
    <message>
        <source>Denied</source>
        <translation>Denegados</translation>
    </message>
    <message>
        <source>Everything</source>
        <translation>Todo</translation>
    </message>
    <message>
        <source>The kernel log is reserved to the administrator on this computer. Add your account to the group adm or systemd-journal, or run this program as an administrator.</source>
        <translation>En este equipo, el registro del kernel está reservado al administrador. Añada su cuenta al grupo adm o systemd-journal, o ejecute este programa como administrador.</translation>
    </message>
</context>
<context>
    <name>lke::MainWindow</name>
    <message>
        <source>Overview</source>
        <translation>Resumen</translation>
    </message>
    <message>
        <source>System audit</source>
        <translation>Auditoría del sistema</translation>
    </message>
    <message>
        <source>Bottlenecks</source>
        <translation>Cuellos de botella</translation>
    </message>
    <message>
        <source>Performance</source>
        <translation>Rendimiento</translation>
    </message>
    <message>
        <source>Processes</source>
        <translation>Procesos</translation>
    </message>
    <message>
        <source>Scheduler</source>
        <translation>Planificador</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>Memoria</translation>
    </message>
    <message>
        <source>Tuning</source>
        <translation>Ajuste</translation>
    </message>
    <message>
        <source>Hardware</source>
        <translation>Hardware</translation>
    </message>
    <message>
        <source>Devices</source>
        <translation>Dispositivos</translation>
    </message>
    <message>
        <source>Modules</source>
        <translation>Módulos</translation>
    </message>
    <message>
        <source>Explorer</source>
        <translation>Explorador</translation>
    </message>
    <message>
        <source>Kernel log</source>
        <translation>Registro del kernel</translation>
    </message>
    <message>
        <source>Tracing</source>
        <translation>Trazado</translation>
    </message>
    <message>
        <source>Security</source>
        <translation>Seguridad</translation>
    </message>
    <message>
        <source>Settings</source>
        <translation>Configuración</translation>
    </message>
    <message>
        <source>Navigation</source>
        <translation>Navegación</translation>
    </message>
    <message>
        <source>About</source>
        <translation>Acerca de</translation>
    </message>
    <message>
        <source>Version, license and source code</source>
        <translation>Versión, licencia y código fuente</translation>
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
        <translation>Memoria física, memoria virtual, MMU y asignadores del kernel.</translation>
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
        <translation>Libre</translation>
    </message>
    <message>
        <source>Largest block</source>
        <translation>Bloque mayor</translation>
    </message>
    <message>
        <source>Fragmentation for 2 MiB</source>
        <translation>Fragmentación para 2 MiB</translation>
    </message>
    <message>
        <source>Free blocks by size (4 KiB, 8 KiB, …)</source>
        <translation>Bloques libres por tamaño (4 KiB, 8 KiB, …)</translation>
    </message>
    <message>
        <source>PID</source>
        <translation>PID</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Nombre</translation>
    </message>
    <message>
        <source>User</source>
        <translation>Usuario</translation>
    </message>
    <message>
        <source>Swap</source>
        <translation>Swap</translation>
    </message>
    <message>
        <source>Cache</source>
        <translation>Caché</translation>
    </message>
    <message>
        <source>Active objects</source>
        <translation>Objetos activos</translation>
    </message>
    <message>
        <source>Objects</source>
        <translation>Objetos</translation>
    </message>
    <message>
        <source>Object size</source>
        <translation>Tamaño de objeto</translation>
    </message>
    <message>
        <source>Read as administrator</source>
        <translation>Leer como administrador</translation>
    </message>
    <message>
        <source>Use of the physical memory</source>
        <translation>Uso de la memoria física</translation>
    </message>
    <message>
        <source>Activity</source>
        <translation>Actividad</translation>
    </message>
    <message>
        <source>Virtual memory and swap</source>
        <translation>Memoria virtual y swap</translation>
    </message>
    <message>
        <source>MMU and pages</source>
        <translation>MMU y páginas</translation>
    </message>
    <message>
        <source>Buddy allocator</source>
        <translation>Asignador buddy</translation>
    </message>
    <message>
        <source>The kernel needs contiguous blocks. A high fragmentation prevents huge pages.</source>
        <translation>El kernel necesita bloques contiguos. Una fragmentación alta impide las huge pages.</translation>
    </message>
    <message>
        <source>Synthesis</source>
        <translation>Síntesis</translation>
    </message>
    <message>
        <source>Refresh</source>
        <translation>Actualizar</translation>
    </message>
    <message>
        <source>Processes</source>
        <translation>Procesos</translation>
    </message>
    <message>
        <source>Caches of the objects of the kernel: inodes, directory entries, sockets… Only the administrator can read them.</source>
        <translation>Cachés de los objetos del kernel: inodos, entradas de directorio, sockets… Solo el administrador puede leerlas.</translation>
    </message>
    <message>
        <source>Kernel objects</source>
        <translation>Objetos del kernel</translation>
    </message>
    <message>
        <source>Programs</source>
        <translation>Programas</translation>
    </message>
    <message>
        <source>Files in cache</source>
        <translation>Archivos en caché</translation>
    </message>
    <message>
        <source>Shared memory</source>
        <translation>Memoria compartida</translation>
    </message>
    <message>
        <source>Buffers</source>
        <translation>Búferes</translation>
    </message>
    <message>
        <source>Page tables</source>
        <translation>Tablas de páginas</translation>
    </message>
    <message>
        <source>Kernel stacks</source>
        <translation>Pilas del kernel</translation>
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
        <translation>Fallos de página</translation>
    </message>
    <message>
        <source>Normal: the memory is given at the first access.</source>
        <translation>Normal: la memoria se entrega en el primer acceso.</translation>
    </message>
    <message>
        <source>Major faults</source>
        <translation>Fallos mayores</translation>
    </message>
    <message>
        <source>The page had to be read from a disk.</source>
        <translation>La página tuvo que leerse de un disco.</translation>
    </message>
    <message>
        <source>Read from the swap</source>
        <translation>Leído del swap</translation>
    </message>
    <message>
        <source>Written to the swap</source>
        <translation>Escrito en el swap</translation>
    </message>
    <message>
        <source>Waiting to be written</source>
        <translation>Esperando escritura</translation>
    </message>
    <message>
        <source>Pressure, 10 s</source>
        <translation>Presión, 10 s</translation>
    </message>
    <message>
        <source>not available</source>
        <translation>no disponible</translation>
    </message>
    <message>
        <source>Processes killed (OOM)</source>
        <translation>Procesos matados (OOM)</translation>
    </message>
    <message>
        <source>Since the boot.</source>
        <translation>Desde el arranque.</translation>
    </message>
    <message>
        <source>Swap used</source>
        <translation>Swap usado</translation>
    </message>
    <message>
        <source>Also in memory</source>
        <translation>También en memoria</translation>
    </message>
    <message>
        <source>Promised memory</source>
        <translation>Memoria comprometida</translation>
    </message>
    <message>
        <source>Memory that the programs asked for, and the limit when vm.overcommit_memory is 2.</source>
        <translation>Memoria que pidieron los programas, y el límite cuando vm.overcommit_memory es 2.</translation>
    </message>
    <message>
        <source>vmalloc</source>
        <translation>vmalloc</translation>
    </message>
    <message>
        <source>Active / inactive programs</source>
        <translation>Programas activos / inactivos</translation>
    </message>
    <message>
        <source>Active / inactive files</source>
        <translation>Archivos activos / inactivos</translation>
    </message>
    <message>
        <source>Locked</source>
        <translation>Bloqueada</translation>
    </message>
    <message>
        <source>Address sizes</source>
        <translation>Tamaños de dirección</translation>
    </message>
    <message>
        <source>The virtual size gives the number of levels: 48 bits use 4 levels, and 57 bits use 5.</source>
        <translation>El tamaño virtual determina el número de niveles: 48 bits usan 4 niveles y 57 bits usan 5.</translation>
    </message>
    <message>
        <source>TLB</source>
        <translation>TLB</translation>
    </message>
    <message>
        <source>Mapped with 4 KiB</source>
        <translation>Mapeado con 4 KiB</translation>
    </message>
    <message>
        <source>Linear mapping of the physical memory by the kernel. Larger pages need fewer TLB entries.</source>
        <translation>Mapeo lineal de la memoria física por el kernel. Las páginas más grandes necesitan menos entradas TLB.</translation>
    </message>
    <message>
        <source>Mapped with 2 MiB</source>
        <translation>Mapeado con 2 MiB</translation>
    </message>
    <message>
        <source>Mapped with 1 GiB</source>
        <translation>Mapeado con 1 GiB</translation>
    </message>
    <message>
        <source>Transparent huge pages</source>
        <translation>Transparent huge pages</translation>
    </message>
    <message>
        <source>Reserved huge pages</source>
        <translation>Huge pages reservadas</translation>
    </message>
    <message>
        <source>%1, of which %2 free</source>
        <translation>%1, de las cuales %2 libres</translation>
    </message>
    <message>
        <source>Reading…</source>
        <translation>Leyendo…</translation>
    </message>
    <message>
        <source>Real use of these processes (sum of the PSS): %1. %2 processes of other users are not readable.</source>
        <translation>Uso real de estos procesos (suma del PSS): %1. %2 procesos de otros usuarios no son legibles.</translation>
    </message>
</context>
<context>
    <name>lke::ModuleGraph</name>
    <message>
        <source>Dependency graph</source>
        <translation>Grafo de dependencias</translation>
    </message>
</context>
<context>
    <name>lke::ModulesPage</name>
    <message>
        <source>Modules</source>
        <translation>Módulos</translation>
    </message>
    <message>
        <source>Loaded modules, with their parameters and their dependencies.</source>
        <translation>Módulos cargados, con sus parámetros y sus dependencias.</translation>
    </message>
    <message>
        <source>Module</source>
        <translation>Módulo</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Tamaño</translation>
    </message>
    <message>
        <source>Uses</source>
        <translation>Usos</translation>
    </message>
    <message>
        <source>Needs</source>
        <translation>Necesita</translation>
    </message>
    <message>
        <source>Used by</source>
        <translation>Usado por</translation>
    </message>
    <message>
        <source>State</source>
        <translation>Estado</translation>
    </message>
    <message>
        <source>Parameter</source>
        <translation>Parámetro</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>Valor</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>Tipo</translation>
    </message>
    <message>
        <source>Can be changed</source>
        <translation>Modificable</translation>
    </message>
    <message>
        <source>Description</source>
        <translation>Descripción</translation>
    </message>
    <message>
        <source>Every module</source>
        <translation>Todos los módulos</translation>
    </message>
    <message>
        <source>Refresh</source>
        <translation>Actualizar</translation>
    </message>
    <message>
        <source>Load a module…</source>
        <translation>Cargar un módulo…</translation>
    </message>
    <message>
        <source>Unload…</source>
        <translation>Descargar…</translation>
    </message>
    <message>
        <source>An arrow goes from a module to the one it needs. Drag to move, use the wheel to zoom, and double-click to select.</source>
        <translation>Una flecha va de un módulo al que necesita. Arrastre para mover, use la rueda para ampliar y haga doble clic para seleccionar.</translation>
    </message>
    <message>
        <source>Dependency graph</source>
        <translation>Grafo de dependencias</translation>
    </message>
    <message>
        <source>Parameters</source>
        <translation>Parámetros</translation>
    </message>
    <message>
        <source>Information</source>
        <translation>Información</translation>
    </message>
    <message>
        <source>O: outside of the kernel tree, P: proprietary, E: not signed</source>
        <translation>O: fuera del árbol del kernel, P: propietario, E: sin firma</translation>
    </message>
    <message>
        <source>while loaded</source>
        <translation>mientras está cargado</translation>
    </message>
    <message>
        <source>at the load</source>
        <translation>al cargar</translation>
    </message>
    <message>
        <source>File</source>
        <translation>Archivo</translation>
    </message>
    <message>
        <source>Version</source>
        <translation>Versión</translation>
    </message>
    <message>
        <source>License</source>
        <translation>Licencia</translation>
    </message>
    <message>
        <source>Author</source>
        <translation>Autor</translation>
    </message>
    <message>
        <source>Signed by</source>
        <translation>Firmado por</translation>
    </message>
    <message>
        <source>Firmware</source>
        <translation>Firmware</translation>
    </message>
    <message>
        <source>Load options</source>
        <translation>Opciones de carga</translation>
    </message>
    <message>
        <source>Devices</source>
        <translation>Dispositivos</translation>
    </message>
    <message>
        <source>Load a module</source>
        <translation>Cargar un módulo</translation>
    </message>
    <message>
        <source>Name of the module, then its parameters if necessary:</source>
        <translation>Nombre del módulo y, si es necesario, sus parámetros:</translation>
    </message>
    <message>
        <source>%1 is in use, so the kernel would refuse.</source>
        <translation>%1 está en uso, así que el kernel se negaría.</translation>
    </message>
    <message>
        <source>Unload a module</source>
        <translation>Descargar un módulo</translation>
    </message>
    <message>
        <source>The devices driven by %1 will stop working until the module is loaded again.</source>
        <translation>Los dispositivos gestionados por %1 dejarán de funcionar hasta que el módulo se cargue de nuevo.</translation>
    </message>
</context>
<context>
    <name>lke::OverviewPage</name>
    <message>
        <source>Overview</source>
        <translation>Resumen</translation>
    </message>
    <message>
        <source>Map of the running kernel. Select a brick to inspect it, and double-click to open its page.</source>
        <translation>Mapa del kernel en ejecución. Seleccione un bloque para inspeccionarlo y haga doble clic para abrir su página.</translation>
    </message>
    <message>
        <source>Processor</source>
        <translation>Procesador</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>Memoria</translation>
    </message>
    <message>
        <source>Busiest disk</source>
        <translation>Disco más ocupado</translation>
    </message>
    <message>
        <source>Graphics</source>
        <translation>Gráficos</translation>
    </message>
    <message>
        <source>Context switches</source>
        <translation>Cambios de contexto</translation>
    </message>
    <message>
        <source>Limiting factor</source>
        <translation>Factor limitante</translation>
    </message>
    <message>
        <source>Kernel sources: %1</source>
        <translation>Fuentes del kernel: %1</translation>
    </message>
    <message>
        <source>Details</source>
        <translation>Detalles</translation>
    </message>
    <message>
        <source>Parameters</source>
        <translation>Parámetros</translation>
    </message>
    <message>
        <source>load %1</source>
        <translation>carga %1</translation>
    </message>
    <message>
        <source>of %1</source>
        <translation>de %1</translation>
    </message>
    <message>
        <source>not detected</source>
        <translation>no detectado</translation>
    </message>
    <message>
        <source>%1 running</source>
        <translation>%1 en ejecución</translation>
    </message>
    <message>
        <source>no bottleneck</source>
        <translation>sin cuellos de botella</translation>
    </message>
    <message>
        <source>%1 bottleneck(s)</source>
        <translation>Cuellos de botella: %1</translation>
    </message>
</context>
<context>
    <name>lke::PerformancePage</name>
    <message>
        <source>Performance</source>
        <translation>Rendimiento</translation>
    </message>
    <message>
        <source>Live activity of the processors, the memory, the disks, the network and the graphics.</source>
        <translation>Actividad en vivo de los procesadores, la memoria, los discos, la red y los gráficos.</translation>
    </message>
    <message>
        <source>Processor</source>
        <translation>Procesador</translation>
    </message>
    <message>
        <source>User</source>
        <translation>Usuario</translation>
    </message>
    <message>
        <source>System</source>
        <translation>Sistema</translation>
    </message>
    <message>
        <source>I/O wait</source>
        <translation>Espera de E/S</translation>
    </message>
    <message>
        <source>Pressure: time lost waiting</source>
        <translation>Presión: tiempo perdido esperando</translation>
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
        <translation>Usado</translation>
    </message>
    <message>
        <source>Swap</source>
        <translation>Swap</translation>
    </message>
    <message>
        <source>Scheduler and interrupts</source>
        <translation>Planificador e interrupciones</translation>
    </message>
    <message>
        <source>Context switches</source>
        <translation>Cambios de contexto</translation>
    </message>
    <message>
        <source>Interrupts</source>
        <translation>Interrupciones</translation>
    </message>
    <message>
        <source>Disk throughput</source>
        <translation>Caudal de disco</translation>
    </message>
    <message>
        <source>Read</source>
        <translation>Lectura</translation>
    </message>
    <message>
        <source>Write</source>
        <translation>Escritura</translation>
    </message>
    <message>
        <source>Disk latency</source>
        <translation>Latencia de disco</translation>
    </message>
    <message>
        <source>Slowest disk</source>
        <translation>Disco más lento</translation>
    </message>
    <message>
        <source>Network throughput</source>
        <translation>Caudal de red</translation>
    </message>
    <message>
        <source>Received</source>
        <translation>Recibido</translation>
    </message>
    <message>
        <source>Sent</source>
        <translation>Enviado</translation>
    </message>
    <message>
        <source>Graphics</source>
        <translation>Gráficos</translation>
    </message>
    <message>
        <source>Load of each processor</source>
        <translation>Carga de cada procesador</translation>
    </message>
    <message>
        <source>Temperatures</source>
        <translation>Temperaturas</translation>
    </message>
    <message>
        <source>Live</source>
        <translation>En vivo</translation>
    </message>
    <message>
        <source>Last hour</source>
        <translation>Última hora</translation>
    </message>
    <message>
        <source>Last 6 hours</source>
        <translation>Últimas 6 horas</translation>
    </message>
    <message>
        <source>Last day</source>
        <translation>Último día</translation>
    </message>
    <message>
        <source>Last week</source>
        <translation>Última semana</translation>
    </message>
    <message>
        <source>Period</source>
        <translation>Periodo</translation>
    </message>
    <message>
        <source>Load</source>
        <translation>Carga</translation>
    </message>
    <message>
        <source>Throughput</source>
        <translation>Caudal</translation>
    </message>
    <message>
        <source>Network</source>
        <translation>Red</translation>
    </message>
    <message>
        <source>History</source>
        <translation>Historial</translation>
    </message>
</context>
<context>
    <name>lke::ProcessesPage</name>
    <message>
        <source>Processes</source>
        <translation>Procesos</translation>
    </message>
    <message>
        <source>Activity, scheduling and memory of every process.</source>
        <translation>Actividad, planificación y memoria de cada proceso.</translation>
    </message>
    <message>
        <source>PID</source>
        <translation>PID</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Nombre</translation>
    </message>
    <message>
        <source>User</source>
        <translation>Usuario</translation>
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
        <translation>Hilos</translation>
    </message>
    <message>
        <source>State</source>
        <translation>Estado</translation>
    </message>
    <message>
        <source>Policy</source>
        <translation>Política</translation>
    </message>
    <message>
        <source>Priority</source>
        <translation>Prioridad</translation>
    </message>
    <message>
        <source>Switches/s</source>
        <translation>Cambios/s</translation>
    </message>
    <message>
        <source>Wait ms/s</source>
        <translation>Espera ms/s</translation>
    </message>
    <message>
        <source>Command</source>
        <translation>Comando</translation>
    </message>
    <message>
        <source>Address</source>
        <translation>Dirección</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Tamaño</translation>
    </message>
    <message>
        <source>Shared clean</source>
        <translation>Compartida limpia</translation>
    </message>
    <message>
        <source>Shared dirty</source>
        <translation>Compartida sucia</translation>
    </message>
    <message>
        <source>Private clean</source>
        <translation>Privada limpia</translation>
    </message>
    <message>
        <source>Private dirty</source>
        <translation>Privada sucia</translation>
    </message>
    <message>
        <source>Anonymous</source>
        <translation>Anónima</translation>
    </message>
    <message>
        <source>Huge pages</source>
        <translation>Huge pages</translation>
    </message>
    <message>
        <source>Locked</source>
        <translation>Bloqueada</translation>
    </message>
    <message>
        <source>Rights</source>
        <translation>Permisos</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>Tipo</translation>
    </message>
    <message>
        <source>Mapping</source>
        <translation>Mapeo</translation>
    </message>
    <message>
        <source>Voluntary switches</source>
        <translation>Cambios voluntarios</translation>
    </message>
    <message>
        <source>Forced switches</source>
        <translation>Cambios forzados</translation>
    </message>
    <message>
        <source>Allowed CPUs</source>
        <translation>CPU permitidas</translation>
    </message>
    <message>
        <source>Kernel threads</source>
        <translation>Hilos del kernel</translation>
    </message>
    <message>
        <source>Read as administrator</source>
        <translation>Leer como administrador</translation>
    </message>
    <message>
        <source>Scheduling…</source>
        <translation>Planificación…</translation>
    </message>
    <message>
        <source>Memory summary</source>
        <translation>Resumen de memoria</translation>
    </message>
    <message>
        <source>Memory areas</source>
        <translation>Áreas de memoria</translation>
    </message>
    <message>
        <source>Scheduling</source>
        <translation>Planificación</translation>
    </message>
    <message>
        <source>The MMU walks one table for each level, then adds the offset. Select a memory area, or type an address.</source>
        <translation>La MMU recorre una tabla por cada nivel y luego suma el desplazamiento. Seleccione un área de memoria o escriba una dirección.</translation>
    </message>
    <message>
        <source>Virtual address</source>
        <translation>Dirección virtual</translation>
    </message>
    <message>
        <source>Address translation</source>
        <translation>Traducción de direcciones</translation>
    </message>
    <message>
        <source>Nice value</source>
        <translation>Valor nice</translation>
    </message>
    <message>
        <source>From -20, the most favorable, to 19.</source>
        <translation>De -20, el más favorable, a 19.</translation>
    </message>
    <message>
        <source>Real-time priority</source>
        <translation>Prioridad de tiempo real</translation>
    </message>
    <message>
        <source>none</source>
        <translation>ninguna</translation>
    </message>
    <message>
        <source>Last CPU</source>
        <translation>Última CPU</translation>
    </message>
    <message>
        <source>The process waited for something.</source>
        <translation>El proceso esperó algo.</translation>
    </message>
    <message>
        <source>The scheduler took the processor away.</source>
        <translation>El planificador le quitó el procesador.</translation>
    </message>
    <message>
        <source>Total time spent waiting</source>
        <translation>Tiempo total esperando</translation>
    </message>
    <message>
        <source>Page faults</source>
        <translation>Fallos de página</translation>
    </message>
    <message>
        <source>%1 minor, %2 major</source>
        <translation>%1 menores, %2 mayores</translation>
    </message>
    <message>
        <source>A kernel thread has no memory of its own.</source>
        <translation>Un hilo del kernel no tiene memoria propia.</translation>
    </message>
    <message>
        <source>VSS: virtual size</source>
        <translation>VSS: tamaño virtual</translation>
    </message>
    <message>
        <source>Reserved addresses. Most of them may have no memory.</source>
        <translation>Direcciones reservadas. La mayoría puede no tener memoria.</translation>
    </message>
    <message>
        <source>RSS: resident size</source>
        <translation>RSS: tamaño residente</translation>
    </message>
    <message>
        <source>Physical memory, with the shared pages counted in full.</source>
        <translation>Memoria física, contando enteras las páginas compartidas.</translation>
    </message>
    <message>
        <source>PSS: proportional size</source>
        <translation>PSS: tamaño proporcional</translation>
    </message>
    <message>
        <source>Shared pages are divided by the number of processes. The sum over the processes is the real use.</source>
        <translation>Las páginas compartidas se dividen entre el número de procesos. La suma de los procesos es el uso real.</translation>
    </message>
    <message>
        <source>USS: unique size</source>
        <translation>USS: tamaño único</translation>
    </message>
    <message>
        <source>Memory that would be freed if the process ended.</source>
        <translation>Memoria que se liberaría si el proceso terminara.</translation>
    </message>
    <message>
        <source>Shared clean / dirty</source>
        <translation>Compartida limpia / sucia</translation>
    </message>
    <message>
        <source>Private clean / dirty</source>
        <translation>Privada limpia / sucia</translation>
    </message>
    <message>
        <source>Not backed by a file.</source>
        <translation>Sin archivo de respaldo.</translation>
    </message>
    <message>
        <source>mlock(2): never sent to the swap.</source>
        <translation>mlock(2): nunca se envía al swap.</translation>
    </message>
    <message>
        <source>Peak resident size</source>
        <translation>Tamaño residente máximo</translation>
    </message>
    <message>
        <source>Heap and data</source>
        <translation>Heap y datos</translation>
    </message>
    <message>
        <source>Stack</source>
        <translation>Pila</translation>
    </message>
    <message>
        <source>Program code</source>
        <translation>Código del programa</translation>
    </message>
    <message>
        <source>Libraries</source>
        <translation>Bibliotecas</translation>
    </message>
    <message>
        <source>Page tables</source>
        <translation>Tablas de páginas</translation>
    </message>
    <message>
        <source>Memory used by the MMU for this process.</source>
        <translation>Memoria usada por la MMU para este proceso.</translation>
    </message>
    <message>
        <source>entry %1 (bits %2 to %3)</source>
        <translation>entrada %1 (bits %2 a %3)</translation>
    </message>
    <message>
        <source>Offset in the page</source>
        <translation>Desplazamiento en la página</translation>
    </message>
    <message>
        <source>State of the page</source>
        <translation>Estado de la página</translation>
    </message>
    <message>
        <source>in memory</source>
        <translation>en memoria</translation>
    </message>
    <message>
        <source>in the swap</source>
        <translation>en el swap</translation>
    </message>
    <message>
        <source>not allocated</source>
        <translation>no asignada</translation>
    </message>
    <message>
        <source>Physical frame</source>
        <translation>Marco físico</translation>
    </message>
    <message>
        <source>hidden without administrator rights</source>
        <translation>oculto sin permisos de administrador</translation>
    </message>
</context>
<context>
    <name>lke::SchedulerPage</name>
    <message>
        <source>Scheduler</source>
        <translation>Planificador</translation>
    </message>
    <message>
        <source>Run queues, policies and interrupts, with advice and comparisons to choose the best configuration.</source>
        <translation>Run queues, políticas e interrupciones, con consejos y comparaciones para elegir la mejor configuración.</translation>
    </message>
    <message>
        <source>State</source>
        <translation>Estado</translation>
    </message>
    <message>
        <source>Advice</source>
        <translation>Consejo</translation>
    </message>
    <message>
        <source>Compare process schedulers</source>
        <translation>Comparar planificadores de procesos</translation>
    </message>
    <message>
        <source>Compare I/O schedulers</source>
        <translation>Comparar planificadores de E/S</translation>
    </message>
    <message>
        <source>Tasks</source>
        <translation>Tareas</translation>
    </message>
    <message>
        <source>Configuration</source>
        <translation>Configuración</translation>
    </message>
    <message>
        <source>Change the parameters</source>
        <translation>Cambiar los parámetros</translation>
    </message>
    <message>
        <source>Busy</source>
        <translation>Ocupado</translation>
    </message>
    <message>
        <source>Wait ms/s</source>
        <translation>Espera ms/s</translation>
    </message>
    <message>
        <source>Slices/s</source>
        <translation>Porciones/s</translation>
    </message>
    <message>
        <source>Mean slice</source>
        <translation>Porción media</translation>
    </message>
    <message>
        <source>Interrupt</source>
        <translation>Interrupción</translation>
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
        <translation>Descripción</translation>
    </message>
    <message>
        <source>Choose the use of the computer, and the program that must be fast: a game, an audio engine or a control loop.</source>
        <translation>Elija el uso del equipo y el programa que debe ser rápido: un juego, un motor de audio o un bucle de control.</translation>
    </message>
    <message>
        <source>Program</source>
        <translation>Programa</translation>
    </message>
    <message>
        <source>Correct…</source>
        <translation>Corregir…</translation>
    </message>
    <message>
        <source>Importance</source>
        <translation>Importancia</translation>
    </message>
    <message>
        <source>Measured</source>
        <translation>Medido</translation>
    </message>
    <message>
        <source>Tries each I/O scheduler of the disk with direct reads and writes on a temporary file of 256 MiB, then restores the present one.</source>
        <translation>Prueba cada planificador de E/S del disco con lecturas y escrituras directas en un archivo temporal de 256 MiB y luego restaura el actual.</translation>
    </message>
    <message>
        <source>Loads every processor, and measures how late a task wakes up with each policy, preemption model, time slice and governor. The present settings are restored after each trial.</source>
        <translation>Carga todos los procesadores y mide con qué retraso despierta una tarea con cada política, modelo de preempción, porción de tiempo y gobernador. Los ajustes actuales se restauran tras cada prueba.</translation>
    </message>
    <message>
        <source>Directory on the disk to test</source>
        <translation>Directorio en el disco a probar</translation>
    </message>
    <message>
        <source>Compare</source>
        <translation>Comparar</translation>
    </message>
    <message>
        <source>Score</source>
        <translation>Puntuación</translation>
    </message>
    <message>
        <source>Remark</source>
        <translation>Observación</translation>
    </message>
    <message>
        <source>Use the best one…</source>
        <translation>Usar el mejor…</translation>
    </message>
    <message>
        <source>not available</source>
        <translation>no disponible</translation>
    </message>
    <message>
        <source>Real-time bandwidth</source>
        <translation>Ancho de banda de tiempo real</translation>
    </message>
    <message>
        <source>unlimited</source>
        <translation>ilimitado</translation>
    </message>
    <message>
        <source>Time that the real-time tasks can use in each period.</source>
        <translation>Tiempo que las tareas de tiempo real pueden usar en cada periodo.</translation>
    </message>
    <message>
        <source>Round-robin slice</source>
        <translation>Porción round-robin</translation>
    </message>
    <message>
        <source>Automatic groups</source>
        <translation>Grupos automáticos</translation>
    </message>
    <message>
        <source>NUMA balancing</source>
        <translation>Equilibrado NUMA</translation>
    </message>
    <message>
        <source>Scheduler statistics</source>
        <translation>Estadísticas del planificador</translation>
    </message>
    <message>
        <source>eBPF scheduler (sched_ext)</source>
        <translation>Planificador eBPF (sched_ext)</translation>
    </message>
    <message>
        <source>supported, not used</source>
        <translation>admitido, sin usar</translation>
    </message>
    <message>
        <source>not supported by this kernel</source>
        <translation>no admitido por este kernel</translation>
    </message>
    <message>
        <source>Isolated CPUs</source>
        <translation>CPU aisladas</translation>
    </message>
    <message>
        <source>none</source>
        <translation>ninguna</translation>
    </message>
    <message>
        <source>Performance / efficient cores</source>
        <translation>Núcleos de rendimiento / eficiencia</translation>
    </message>
    <message>
        <source>Context switches</source>
        <translation>Cambios de contexto</translation>
    </message>
    <message>
        <source>Since the boot</source>
        <translation>Desde el arranque</translation>
    </message>
    <message>
        <source>Processes and threads</source>
        <translation>Procesos e hilos</translation>
    </message>
    <message>
        <source>%1 processes, %2 threads</source>
        <translation>%1 procesos, %2 hilos</translation>
    </message>
    <message>
        <source>Kernel threads</source>
        <translation>Hilos del kernel</translation>
    </message>
    <message>
        <source>Running / waiting for a disk</source>
        <translation>En ejecución / esperando disco</translation>
    </message>
    <message>
        <source>Zombies</source>
        <translation>Zombis</translation>
    </message>
    <message>
        <source>Ended, but not yet acknowledged by their parent.</source>
        <translation>Terminados, pero aún no reconocidos por su padre.</translation>
    </message>
    <message>
        <source>New processes</source>
        <translation>Procesos nuevos</translation>
    </message>
    <message>
        <source>Policies</source>
        <translation>Políticas</translation>
    </message>
    <message>
        <source>No program in particular</source>
        <translation>Ningún programa en particular</translation>
    </message>
    <message>
        <source>No problem was found for this use.</source>
        <translation>No se encontró ningún problema para este uso.</translation>
    </message>
    <message>
        <source>This directory is not on a physical disk of this computer.</source>
        <translation>Este directorio no está en un disco físico de este equipo.</translation>
    </message>
    <message>
        <source>Measurement in progress…</source>
        <translation>Medición en curso…</translation>
    </message>
    <message>
        <source>current configuration</source>
        <translation>configuración actual</translation>
    </message>
</context>
<context>
    <name>lke::SecurityPage</name>
    <message>
        <source>Security</source>
        <translation>Seguridad</translation>
    </message>
    <message>
        <source>Security modules in action, protections, and how the kernel was built and started.</source>
        <translation>Módulos de seguridad activos, protecciones y cómo se compiló e inició el kernel.</translation>
    </message>
    <message>
        <source>Option</source>
        <translation>Opción</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>Valor</translation>
    </message>
    <message>
        <source>Security modules</source>
        <translation>Módulos de seguridad</translation>
    </message>
    <message>
        <source>Hardening</source>
        <translation>Endurecimiento</translation>
    </message>
    <message>
        <source>Vulnerabilities of the processor</source>
        <translation>Vulnerabilidades del procesador</translation>
    </message>
    <message>
        <source>Protections</source>
        <translation>Protecciones</translation>
    </message>
    <message>
        <source>Kernel</source>
        <translation>Kernel</translation>
    </message>
    <message>
        <source>Kernel and command line</source>
        <translation>Kernel y línea de comandos</translation>
    </message>
    <message>
        <source>Build options</source>
        <translation>Opciones de compilación</translation>
    </message>
    <message>
        <source>Active</source>
        <translation>Activo</translation>
    </message>
    <message>
        <source>Not active</source>
        <translation>Inactivo</translation>
    </message>
    <message>
        <source>Release</source>
        <translation>Versión</translation>
    </message>
    <message>
        <source>Distribution</source>
        <translation>Distribución</translation>
    </message>
    <message>
        <source>Preemption</source>
        <translation>Preempción</translation>
    </message>
    <message>
        <source>Version</source>
        <translation>Versión</translation>
    </message>
    <message>
        <source>Taint</source>
        <translation>Taint</translation>
    </message>
    <message>
        <source>none</source>
        <translation>ninguna</translation>
    </message>
    <message>
        <source>The kernel developers do not accept the bug reports of a tainted kernel.</source>
        <translation>Los desarrolladores del kernel no aceptan informes de errores de un kernel tainted.</translation>
    </message>
</context>
<context>
    <name>lke::SettingsPage</name>
    <message>
        <source>Settings</source>
        <translation>Configuración</translation>
    </message>
    <message>
        <source>Preferences of this program. The settings of the kernel are in the Tuning page.</source>
        <translation>Preferencias de este programa. Los ajustes del kernel están en la página Ajuste.</translation>
    </message>
    <message>
        <source>Preferences</source>
        <translation>Preferencias</translation>
    </message>
    <message>
        <source>As the desktop</source>
        <translation>Como el escritorio</translation>
    </message>
    <message>
        <source>Light</source>
        <translation>Claro</translation>
    </message>
    <message>
        <source>Dark</source>
        <translation>Oscuro</translation>
    </message>
    <message>
        <source>%1 s</source>
        <translation>%1 s</translation>
    </message>
    <message>
        <source>Language</source>
        <translation>Idioma</translation>
    </message>
    <message>
        <source>Appearance</source>
        <translation>Apariencia</translation>
    </message>
    <message>
        <source>Sampling</source>
        <translation>Muestreo</translation>
    </message>
    <message>
        <source>A short interval gives precise curves, and uses a little more processor time.</source>
        <translation>Un intervalo corto da curvas precisas y usa un poco más de tiempo de procesador.</translation>
    </message>
    <message>
        <source>Observes, analyzes and tunes the Linux kernel. MIT license.</source>
        <translation>Observa, analiza y ajusta el kernel de Linux. Licencia MIT.</translation>
    </message>
    <message>
        <source>The interface runs without privileges. A separate helper, started on demand, asks for a password to change a setting. Nothing is sent over the network.</source>
        <translation>La interfaz se ejecuta sin privilegios. Un asistente aparte, iniciado bajo demanda, pide una contraseña para cambiar un ajuste. No se envía nada por la red.</translation>
    </message>
</context>
<context>
    <name>lke::Table</name>
    <message>
        <source>Search</source>
        <translation>Buscar</translation>
    </message>
</context>
<context>
    <name>lke::TracingPage</name>
    <message>
        <source>Tracing</source>
        <translation>Trazado</translation>
    </message>
    <message>
        <source>eBPF programs that run in the kernel, and function tracer. The administrator must authorize the access.</source>
        <translation>Programas eBPF que se ejecutan en el kernel y trazador de funciones. El administrador debe autorizar el acceso.</translation>
    </message>
    <message>
        <source>List the programs</source>
        <translation>Listar los programas</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Nombre</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>Tipo</translation>
    </message>
    <message>
        <source>Attached to</source>
        <translation>Adjunto a</translation>
    </message>
    <message>
        <source>Runs</source>
        <translation>Ejecuciones</translation>
    </message>
    <message>
        <source>Mean time</source>
        <translation>Tiempo medio</translation>
    </message>
    <message>
        <source>Instructions</source>
        <translation>Instrucciones</translation>
    </message>
    <message>
        <source>Held by</source>
        <translation>Retenido por</translation>
    </message>
    <message>
        <source>What it can do</source>
        <translation>Qué puede hacer</translation>
    </message>
    <message>
        <source>Key</source>
        <translation>Clave</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>Valor</translation>
    </message>
    <message>
        <source>Entries</source>
        <translation>Entradas</translation>
    </message>
    <message>
        <source>Maps: data shared with the programs</source>
        <translation>Mapas: datos compartidos con los programas</translation>
    </message>
    <message>
        <source>The number of runs and the time need kernel.bpf_stats_enabled = 1.</source>
        <translation>El número de ejecuciones y el tiempo requieren kernel.bpf_stats_enabled = 1.</translation>
    </message>
    <message>
        <source>Read the state</source>
        <translation>Leer el estado</translation>
    </message>
    <message>
        <source>State</source>
        <translation>Estado</translation>
    </message>
    <message>
        <source>Record</source>
        <translation>Grabar</translation>
    </message>
    <message>
        <source>Tracer</source>
        <translation>Trazador</translation>
    </message>
    <message>
        <source>Functions, for example: vfs_* schedule</source>
        <translation>Funciones, por ejemplo: vfs_* schedule</translation>
    </message>
    <message>
        <source>Functions</source>
        <translation>Funciones</translation>
    </message>
    <message>
        <source>Find an event</source>
        <translation>Buscar un evento</translation>
    </message>
    <message>
        <source>Events</source>
        <translation>Eventos</translation>
    </message>
    <message>
        <source>Start</source>
        <translation>Iniciar</translation>
    </message>
    <message>
        <source>Stop</source>
        <translation>Detener</translation>
    </message>
    <message>
        <source>Reset everything</source>
        <translation>Restablecer todo</translation>
    </message>
    <message>
        <source>Also stops the traces started by other tools</source>
        <translation>También detiene las trazas iniciadas por otras herramientas</translation>
    </message>
    <message>
        <source>Trace</source>
        <translation>Traza</translation>
    </message>
    <message>
        <source>Read the trace</source>
        <translation>Leer la traza</translation>
    </message>
    <message>
        <source>none</source>
        <translation>ninguna</translation>
    </message>
    <message>
        <source>Recording</source>
        <translation>Grabando</translation>
    </message>
    <message>
        <source>yes</source>
        <translation>sí</translation>
    </message>
    <message>
        <source>no</source>
        <translation>no</translation>
    </message>
    <message>
        <source>Clock</source>
        <translation>Reloj</translation>
    </message>
    <message>
        <source>Buffer of each CPU</source>
        <translation>Búfer de cada CPU</translation>
    </message>
    <message>
        <source>Active events</source>
        <translation>Eventos activos</translation>
    </message>
    <message>
        <source>Function filter</source>
        <translation>Filtro de funciones</translation>
    </message>
    <message>
        <source>Dynamic probes</source>
        <translation>Sondas dinámicas</translation>
    </message>
    <message>
        <source>kprobe and uprobe points.</source>
        <translation>Puntos kprobe y uprobe.</translation>
    </message>
    <message>
        <source>Instances</source>
        <translation>Instancias</translation>
    </message>
    <message>
        <source>Separate buffers created by other tools.</source>
        <translation>Búferes separados creados por otras herramientas.</translation>
    </message>
    <message>
        <source>Traced functions</source>
        <translation>Funciones trazadas</translation>
    </message>
    <message>
        <source>Functions of the kernel that call ftrace, live patching or eBPF now.</source>
        <translation>Funciones del kernel que llaman ahora a ftrace, live patching o eBPF.</translation>
    </message>
</context>
<context>
    <name>lke::TuningPage</name>
    <message>
        <source>Tuning</source>
        <translation>Ajuste</translation>
    </message>
    <message>
        <source>Changes the behavior of the kernel. Each change is checked, recorded and reversible.</source>
        <translation>Cambia el comportamiento del kernel. Cada cambio se comprueba, se registra y es reversible.</translation>
    </message>
    <message>
        <source>Parameters</source>
        <translation>Parámetros</translation>
    </message>
    <message>
        <source>Profiles</source>
        <translation>Perfiles</translation>
    </message>
    <message>
        <source>History</source>
        <translation>Historial</translation>
    </message>
    <message>
        <source>Parameter</source>
        <translation>Parámetro</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>Valor</translation>
    </message>
    <message>
        <source>Default</source>
        <translation>Predeterminado</translation>
    </message>
    <message>
        <source>Group</source>
        <translation>Grupo</translation>
    </message>
    <message>
        <source>Summary</source>
        <translation>Resumen</translation>
    </message>
    <message>
        <source>New value</source>
        <translation>Nuevo valor</translation>
    </message>
    <message>
        <source>Add to the changes</source>
        <translation>Añadir a los cambios</translation>
    </message>
    <message>
        <source>Setting</source>
        <translation>Ajuste</translation>
    </message>
    <message>
        <source>Current</source>
        <translation>Actual</translation>
    </message>
    <message>
        <source>New</source>
        <translation>Nuevo</translation>
    </message>
    <message>
        <source>Apply…</source>
        <translation>Aplicar…</translation>
    </message>
    <message>
        <source>Remove</source>
        <translation>Quitar</translation>
    </message>
    <message>
        <source>Changes to apply</source>
        <translation>Cambios por aplicar</translation>
    </message>
    <message>
        <source>A profile is a starting point for one use. Only the values that differ from the present ones are listed.</source>
        <translation>Un perfil es un punto de partida para un uso. Solo se listan los valores que difieren de los actuales.</translation>
    </message>
    <message>
        <source>Profile</source>
        <translation>Perfil</translation>
    </message>
    <message>
        <source>Proposed</source>
        <translation>Propuesto</translation>
    </message>
    <message>
        <source>Reason</source>
        <translation>Motivo</translation>
    </message>
    <message>
        <source>The profile was added to the changes. Nothing is applied yet.</source>
        <translation>El perfil se añadió a los cambios. Aún no se ha aplicado nada.</translation>
    </message>
    <message>
        <source>Date</source>
        <translation>Fecha</translation>
    </message>
    <message>
        <source>State</source>
        <translation>Estado</translation>
    </message>
    <message>
        <source>Changes</source>
        <translation>Cambios</translation>
    </message>
    <message>
        <source>Undo this change</source>
        <translation>Deshacer este cambio</translation>
    </message>
    <message>
        <source>(administrator)</source>
        <translation>(administrador)</translation>
    </message>
    <message>
        <source>Disk</source>
        <translation>Disco</translation>
    </message>
    <message>
        <source>Interrupt</source>
        <translation>Interrupción</translation>
    </message>
    <message>
        <source>Processor</source>
        <translation>Procesador</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>Memoria</translation>
    </message>
    <message>
        <source>Current value</source>
        <translation>Valor actual</translation>
    </message>
    <message>
        <source>Usual default</source>
        <translation>Predeterminado habitual</translation>
    </message>
    <message>
        <source>Range</source>
        <translation>Rango</translation>
    </message>
    <message>
        <source>Risk</source>
        <translation>Riesgo</translation>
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
        <translation>Bajo</translation>
    </message>
    <message>
        <source>Attention</source>
        <translation>Atención</translation>
    </message>
    <message>
        <source>Cannot be undone before a reboot</source>
        <translation>No se puede deshacer antes de reiniciar</translation>
    </message>
    <message>
        <source>disabled</source>
        <translation>desactivado</translation>
    </message>
    <message>
        <source>enabled</source>
        <translation>activado</translation>
    </message>
    <message>
        <source>Protected</source>
        <translation>Protegido</translation>
    </message>
    <message>
        <source>This program never changes this parameter</source>
        <translation>Este programa nunca cambia este parámetro</translation>
    </message>
    <message>
        <source>undone</source>
        <translation>deshecho</translation>
    </message>
    <message>
        <source>kept after a reboot</source>
        <translation>se conserva tras reiniciar</translation>
    </message>
    <message>
        <source>until the next reboot</source>
        <translation>hasta el próximo reinicio</translation>
    </message>
</context>
</TS>
