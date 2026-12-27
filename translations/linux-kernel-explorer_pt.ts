<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="pt_BR">
<context>
    <name>Core</name>
    <message>
        <source>The processors are saturated</source>
        <translation>Os processadores estão saturados</translation>
    </message>
    <message>
        <source>%1 busy, tasks waited for a CPU %2 of the time, load average %3 for %4 CPUs</source>
        <translation>%1 ocupados, as tarefas esperaram por um CPU %2 do tempo, carga média %3 para %4 CPU</translation>
    </message>
    <message>
        <source>More tasks are ready to run than there are processors. Find the largest consumers in Processes, lower their priority or limit them with a cgroup.</source>
        <translation>Há mais tarefas prontas a executar do que processadores. Procure os maiores consumidores em Processos, baixe-lhes a prioridade ou limite-os com um cgroup.</translation>
    </message>
    <message>
        <source>One processor is saturated while the others are idle</source>
        <translation>Um processador está saturado enquanto os outros estão inativos</translation>
    </message>
    <message>
        <source>busiest CPU: %1, average: %2</source>
        <translation>CPU mais ocupado: %1, média: %2</translation>
    </message>
    <message>
        <source>A single thread limits the speed. More cores would not help: a higher frequency, a performance governor or a better parallel program would.</source>
        <translation>Uma única thread limita a velocidade. Mais núcleos não ajudariam: ajudariam uma frequência mais alta, um governor performance ou um programa mais bem paralelizado.</translation>
    </message>
    <message>
        <source>The hypervisor takes processor time from this machine</source>
        <translation>O hipervisor retira tempo de processador a esta máquina</translation>
    </message>
    <message>
        <source>%1 stolen</source>
        <translation>%1 roubados</translation>
    </message>
    <message>
        <source>The physical host is overloaded. Only its administrator can solve this.</source>
        <translation>O anfitrião físico está sobrecarregado. Só o respetivo administrador pode resolver isto.</translation>
    </message>
    <message>
        <source>The processor slows down because it is too hot</source>
        <translation>O processador abranda por estar demasiado quente</translation>
    </message>
    <message>
        <source>%1 throttling events in the window</source>
        <translation>%1 eventos de limitação térmica na janela</translation>
    </message>
    <message>
        <source>Clean the fans, renew the thermal paste or lower the power limits. No software setting replaces a working cooling system.</source>
        <translation>Limpe as ventoinhas, renove a pasta térmica ou baixe os limites de potência. Nenhuma definição de software substitui um sistema de arrefecimento funcional.</translation>
    </message>
    <message>
        <source>Interrupts saturate one processor</source>
        <translation>As interrupções saturam um processador</translation>
    </message>
    <message>
        <source>CPU %1 spends %2 of its time in interrupts</source>
        <translation>O CPU %1 passa %2 do tempo em interrupções</translation>
    </message>
    <message>
        <source>Spread the interrupts with irqbalance, with their affinity, or with RPS for a network adapter that has a single queue.</source>
        <translation>Distribua as interrupções com o irqbalance, através da afinidade, ou com RPS num adaptador de rede que tenha uma única fila.</translation>
    </message>
    <message>
        <source>The rate of context switches is very high</source>
        <translation>A taxa de comutações de contexto é muito elevada</translation>
    </message>
    <message>
        <source>%1 per second and per CPU</source>
        <translation>%1 por segundo e por CPU</translation>
    </message>
    <message>
        <source>Threads wake each other up too often: lock contention, small messages or timers. Sort the processes by context switches to find them.</source>
        <translation>As threads acordam-se umas às outras com demasiada frequência: contenção de locks, mensagens pequenas ou temporizadores. Ordene os processos por comutações de contexto para as encontrar.</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>Memória</translation>
    </message>
    <message>
        <source>The memory is nearly exhausted</source>
        <translation>A memória está quase esgotada</translation>
    </message>
    <message>
        <source>%1 used, tasks waited for memory %2 of the time</source>
        <translation>%1 em uso, as tarefas esperaram por memória %2 do tempo</translation>
    </message>
    <message>
        <source>The kernel spends time to free memory. Close programs or add memory. Compare the PSS of the processes, not their RSS.</source>
        <translation>O kernel gasta tempo a libertar memória. Feche programas ou acrescente memória. Compare o PSS dos processos, não o RSS.</translation>
    </message>
    <message>
        <source>The system swaps continuously</source>
        <translation>O sistema usa o swap continuamente</translation>
    </message>
    <message>
        <source>%1/s read, %2/s written</source>
        <translation>%1/s lidos, %2/s escritos</translation>
    </message>
    <message>
        <source>The working set does not fit in memory. Swap in is the most harmful part, because a program waits for each page.</source>
        <translation>O conjunto de trabalho não cabe na memória. A leitura do swap é a parte mais prejudicial, porque o programa espera por cada página.</translation>
    </message>
    <message>
        <source>The kernel killed a process to recover memory</source>
        <translation>O kernel terminou um processo para recuperar memória</translation>
    </message>
    <message>
        <source>%1 processes killed in the window</source>
        <translation>%1 processos terminados na janela</translation>
    </message>
    <message>
        <source>Search is:oom in the kernel log to know which one, and which memory cgroup or zone was full.</source>
        <translation>Pesquise is:oom no registo do kernel para saber qual foi, e que cgroup de memória ou zona estava cheio.</translation>
    </message>
    <message>
        <source>Programs wait for the defragmentation of the memory</source>
        <translation>Os programas esperam pela desfragmentação da memória</translation>
    </message>
    <message>
        <source>%1 direct compactions per second</source>
        <translation>%1 compactações diretas por segundo</translation>
    </message>
    <message>
        <source>Huge pages are requested, but the free memory is fragmented. Use the madvise mode of transparent huge pages, or reserve huge pages at boot.</source>
        <translation>São pedidas huge pages, mas a memória livre está fragmentada. Use o modo madvise das transparent huge pages, ou reserve huge pages no arranque.</translation>
    </message>
    <message>
        <source>Disk</source>
        <translation>Disco</translation>
    </message>
    <message>
        <source>The disk %1 limits the system</source>
        <translation>O disco %1 limita o sistema</translation>
    </message>
    <message>
        <source>%1 busy, %2 ms per request, %3 requests queued, tasks waited for I/O %4 of the time</source>
        <translation>%1 ocupado, %2 ms por pedido, %3 pedidos em fila, as tarefas esperaram por E/S %4 do tempo</translation>
    </message>
    <message>
        <source>Reduce the simultaneous accesses, use an I/O scheduler such as bfq or mq-deadline for a slow disk, or write dirty pages earlier.</source>
        <translation>Reduza os acessos simultâneos, use um escalonador de E/S como bfq ou mq-deadline num disco lento, ou escreva as páginas sujas mais cedo.</translation>
    </message>
    <message>
        <source>Network</source>
        <translation>Rede</translation>
    </message>
    <message>
        <source>The link %1 is saturated</source>
        <translation>A ligação %1 está saturada</translation>
    </message>
    <message>
        <source>%1 of the capacity</source>
        <translation>%1 da capacidade</translation>
    </message>
    <message>
        <source>The link speed is the limit. The fq and bbr pair keeps the latency low while it is full.</source>
        <translation>A velocidade da ligação é o limite. O par fq e bbr mantém a latência baixa enquanto ela está cheia.</translation>
    </message>
    <message>
        <source>Network packets are lost by this machine</source>
        <translation>Esta máquina perde pacotes de rede</translation>
    </message>
    <message>
        <source>%1 dropped and %2 in error per second</source>
        <translation>%1 descartados e %2 com erro por segundo</translation>
    </message>
    <message>
        <source>The processors do not empty the receive queues fast enough, or the cable is faulty. Raise the backlog and the budget, and spread the interrupts.</source>
        <translation>Os processadores não esvaziam as filas de receção com rapidez suficiente, ou o cabo está defeituoso. Aumente o backlog e o budget, e distribua as interrupções.</translation>
    </message>
    <message>
        <source>TCP sends many segments again</source>
        <translation>O TCP retransmite muitos segmentos</translation>
    </message>
    <message>
        <source>%1 of the segments</source>
        <translation>%1 dos segmentos</translation>
    </message>
    <message>
        <source>The path is congested or loses packets. Check the Wi-Fi signal and the cable first.</source>
        <translation>O caminho está congestionado ou perde pacotes. Verifique primeiro o sinal Wi-Fi e o cabo.</translation>
    </message>
    <message>
        <source>A server refuses connections because its queue is full</source>
        <translation>Um servidor recusa ligações porque a fila está cheia</translation>
    </message>
    <message>
        <source>%1 connections per second</source>
        <translation>%1 ligações por segundo</translation>
    </message>
    <message>
        <source>The program accepts connections too slowly, or its queue is too short. Raise somaxconn and the backlog of the program.</source>
        <translation>O programa aceita ligações demasiado devagar, ou a fila é demasiado curta. Aumente somaxconn e o backlog do programa.</translation>
    </message>
    <message>
        <source>The connection tracking table is nearly full</source>
        <translation>A tabela de seguimento de ligações está quase cheia</translation>
    </message>
    <message>
        <source>New connections will be dropped. Raise the limit, or shorten the timeouts.</source>
        <translation>As novas ligações serão descartadas. Aumente o limite, ou reduza os tempos de expiração.</translation>
    </message>
    <message>
        <source>Files</source>
        <translation>Ficheiros</translation>
    </message>
    <message>
        <source>The limit of open files is nearly reached</source>
        <translation>O limite de ficheiros abertos está quase atingido</translation>
    </message>
    <message>
        <source>Programs will fail to open files. Look for a program that leaks descriptors before you raise the limit.</source>
        <translation>Os programas deixarão de conseguir abrir ficheiros. Procure um programa com fuga de descritores antes de aumentar o limite.</translation>
    </message>
    <message>
        <source>The graphics processor is the limit</source>
        <translation>O processador gráfico é o limite</translation>
    </message>
    <message>
        <source>%1 busy</source>
        <translation>%1 ocupado</translation>
    </message>
    <message>
        <source>This is the normal state of a game or of a computation. To raise the frame rate, lower the resolution or the quality.</source>
        <translation>Este é o estado normal de um jogo ou de um cálculo. Para aumentar a taxa de fotogramas, baixe a resolução ou a qualidade.</translation>
    </message>
    <message>
        <source>The memory of the graphics processor is full</source>
        <translation>A memória do processador gráfico está cheia</translation>
    </message>
    <message>
        <source>Data moves through PCI Express, which is much slower. Lower the texture quality or the size of the model.</source>
        <translation>Os dados passam pelo PCI Express, que é muito mais lento. Baixe a qualidade das texturas ou o tamanho do modelo.</translation>
    </message>
    <message>
        <source>%1, %2 running</source>
        <translation>%1, %2 em execução</translation>
    </message>
    <message>
        <source>%1 throttling events</source>
        <translation>%1 eventos de limitação térmica</translation>
    </message>
    <message>
        <source>%1, swap %2/s</source>
        <translation>%1, swap %2/s</translation>
    </message>
    <message>
        <source>%1 OOM kills</source>
        <translation>%1 terminações OOM</translation>
    </message>
    <message>
        <source>Disk %1</source>
        <translation>Disco %1</translation>
    </message>
    <message>
        <source>%1 queued, %2 ms</source>
        <translation>%1 em fila, %2 ms</translation>
    </message>
    <message>
        <source>Network %1</source>
        <translation>Rede %1</translation>
    </message>
    <message>
        <source>%1 drops/s</source>
        <translation>%1 perdas/s</translation>
    </message>
    <message>
        <source>%1 errors/s</source>
        <translation>%1 erros/s</translation>
    </message>
    <message>
        <source>memory %1</source>
        <translation>memória %1</translation>
    </message>
    <message>
        <source>Nothing limits the machine</source>
        <translation>Nada limita a máquina</translation>
    </message>
    <message>
        <source>Limited by the GPU</source>
        <translation>Limitado pelo GPU</translation>
    </message>
    <message>
        <source>Limited by one thread</source>
        <translation>Limitado por uma thread</translation>
    </message>
    <message>
        <source>Limited by the CPU</source>
        <translation>Limitado pelo CPU</translation>
    </message>
    <message>
        <source>Limited by the memory</source>
        <translation>Limitado pela memória</translation>
    </message>
    <message>
        <source>Limited by the disk</source>
        <translation>Limitado pelo disco</translation>
    </message>
    <message>
        <source>Limited by the temperature</source>
        <translation>Limitado pela temperatura</translation>
    </message>
    <message>
        <source>Frequency governor</source>
        <translation>Governor de frequência</translation>
    </message>
    <message>
        <source>The performance governor avoids the delay of the frequency changes. It uses more energy: apply it only while it is useful, as GameMode does.</source>
        <translation>O governor performance evita o atraso das mudanças de frequência. Consome mais energia: aplique-o apenas enquanto for útil, como faz o GameMode.</translation>
    </message>
    <message>
        <source>not managed by the kernel</source>
        <translation>não gerido pelo kernel</translation>
    </message>
    <message>
        <source>not supported by this kernel</source>
        <translation>não suportado por este kernel</translation>
    </message>
    <message>
        <source>installed</source>
        <translation>instalado</translation>
    </message>
    <message>
        <source>not installed</source>
        <translation>não instalado</translation>
    </message>
    <message>
        <source>PCI Express link of %1</source>
        <translation>Ligação PCI Express de %1</translation>
    </message>
    <message>
        <source>A card that uses fewer lanes than it supports is in the wrong slot, or badly inserted.</source>
        <translation>Uma placa que usa menos pistas do que as que suporta está na ranhura errada, ou mal inserida.</translation>
    </message>
    <message>
        <source>Clock source</source>
        <translation>Fonte de relógio</translation>
    </message>
    <message>
        <source>The TSC is read in a few nanoseconds. hpet and acpi_pm need more than one microsecond, and slow down every program that measures time.</source>
        <translation>O TSC lê-se em poucos nanossegundos. hpet e acpi_pm precisam de mais de um microssegundo, e abrandam todos os programas que medem o tempo.</translation>
    </message>
    <message>
        <source>Memory maps</source>
        <translation>Mapeamentos de memória</translation>
    </message>
    <message>
        <source>Several Windows games crash under Proton with the old limit of 65530.</source>
        <translation>Vários jogos Windows falham no Proton com o antigo limite de 65530.</translation>
    </message>
    <message>
        <source>Split lock penalty</source>
        <translation>Penalização de split lock</translation>
    </message>
    <message>
        <source>The penalty slows down games that lock two cache lines at once.</source>
        <translation>A penalização abranda os jogos que bloqueiam duas linhas de cache de uma só vez.</translation>
    </message>
    <message>
        <source>Transparent huge pages</source>
        <translation>Transparent huge pages</translation>
    </message>
    <message>
        <source>The madvise mode lets each program choose, and avoids pauses.</source>
        <translation>O modo madvise deixa cada programa escolher, e evita pausas.</translation>
    </message>
    <message>
        <source>GameMode (Feral Interactive) applies the performance settings only while a game runs.</source>
        <translation>O GameMode (Feral Interactive) só aplica as definições de desempenho enquanto um jogo está em execução.</translation>
    </message>
    <message>
        <source>MangoHud displays the frame times and what limits them inside the game.</source>
        <translation>O MangoHud mostra dentro do jogo os tempos de fotograma e o que os limita.</translation>
    </message>
    <message>
        <source>Gamescope (Valve) isolates the game in its own compositor and scales the image.</source>
        <translation>O Gamescope (Valve) isola o jogo no seu próprio compositor e redimensiona a imagem.</translation>
    </message>
    <message>
        <source>Preemptible kernel</source>
        <translation>Kernel preemptível</translation>
    </message>
    <message>
        <source>standard kernel</source>
        <translation>kernel padrão</translation>
    </message>
    <message>
        <source>PREEMPT_RT bounds the latency. A standard kernel only improves the average.</source>
        <translation>PREEMPT_RT limita a latência. Um kernel padrão apenas melhora a média.</translation>
    </message>
    <message>
        <source>Isolated CPUs</source>
        <translation>CPU isolados</translation>
    </message>
    <message>
        <source>none</source>
        <translation>nenhum</translation>
    </message>
    <message>
        <source>Reserve CPUs with isolcpus, nohz_full and rcu_nocbs on the kernel command line.</source>
        <translation>Reserve CPU com isolcpus, nohz_full e rcu_nocbs na linha de comandos do kernel.</translation>
    </message>
    <message>
        <source>Timer migration</source>
        <translation>Migração de temporizadores</translation>
    </message>
    <message>
        <source>Timers stay on the CPU that armed them.</source>
        <translation>Os temporizadores ficam no CPU que os armou.</translation>
    </message>
    <message>
        <source>NUMA balancing</source>
        <translation>Equilíbrio NUMA</translation>
    </message>
    <message>
        <source>The sampling page faults add latency.</source>
        <translation>As falhas de página de amostragem acrescentam latência.</translation>
    </message>
    <message>
        <source>Hard lockup detector</source>
        <translation>Detetor de hard lockup</translation>
    </message>
    <message>
        <source>It interrupts every CPU periodically.</source>
        <translation>Interrompe periodicamente todos os CPU.</translation>
    </message>
    <message>
        <source>Their background defragmentation causes unexpected page faults.</source>
        <translation>A sua desfragmentação em segundo plano provoca falhas de página inesperadas.</translation>
    </message>
    <message>
        <source>Background compaction</source>
        <translation>Compactação em segundo plano</translation>
    </message>
    <message>
        <source>It moves pages, and their next access causes a fault.</source>
        <translation>Move páginas, e o acesso seguinte a elas provoca uma falha.</translation>
    </message>
    <message>
        <source>Simultaneous multithreading</source>
        <translation>Multithreading simultâneo</translation>
    </message>
    <message>
        <source>active</source>
        <translation>ativo</translation>
    </message>
    <message>
        <source>inactive</source>
        <translation>inativo</translation>
    </message>
    <message>
        <source>Two threads of one core disturb each other. Leave the sibling of a real-time CPU empty.</source>
        <translation>Duas threads do mesmo núcleo perturbam-se. Deixe vazio o irmão de um CPU de tempo real.</translation>
    </message>
    <message>
        <source>Deepest idle state</source>
        <translation>Estado de inatividade mais profundo</translation>
    </message>
    <message>
        <source>exit latency %1 µs</source>
        <translation>latência de saída %1 µs</translation>
    </message>
    <message>
        <source>Deep idle states wake up slowly. The application can hold /dev/cpu_dma_latency open to avoid them.</source>
        <translation>Os estados de inatividade profundos demoram a acordar. A aplicação pode manter /dev/cpu_dma_latency aberto para os evitar.</translation>
    </message>
    <message>
        <source>cyclictest (rt-tests) is the reference to measure the latency for hours under load.</source>
        <translation>O cyclictest (rt-tests) é a referência para medir a latência durante horas sob carga.</translation>
    </message>
    <message>
        <source>rtla finds which kernel function caused a latency.</source>
        <translation>O rtla descobre que função do kernel causou uma latência.</translation>
    </message>
    <message>
        <source>Connection queue</source>
        <translation>Fila de ligações</translation>
    </message>
    <message>
        <source>A short queue refuses connections during peaks.</source>
        <translation>Uma fila curta recusa ligações durante os picos.</translation>
    </message>
    <message>
        <source>Receive buffer</source>
        <translation>Buffer de receção</translation>
    </message>
    <message>
        <source>Needed for one fast connection over a long distance.</source>
        <translation>Necessário para uma ligação rápida a longa distância.</translation>
    </message>
    <message>
        <source>Send buffer</source>
        <translation>Buffer de envio</translation>
    </message>
    <message>
        <source>Automatic groups</source>
        <translation>Grupos automáticos</translation>
    </message>
    <message>
        <source>They are designed for desktops, and distort the priorities of services.</source>
        <translation>Foram concebidos para computadores pessoais, e distorcem as prioridades dos serviços.</translation>
    </message>
    <message>
        <source>SYN flood protection</source>
        <translation>Proteção contra SYN flood</translation>
    </message>
    <message>
        <source>Keeps a public server reachable during an attack.</source>
        <translation>Mantém um servidor público acessível durante um ataque.</translation>
    </message>
    <message>
        <source>Pressure stall information</source>
        <translation>Pressure stall information</translation>
    </message>
    <message>
        <source>available</source>
        <translation>disponível</translation>
    </message>
    <message>
        <source>missing</source>
        <translation>em falta</translation>
    </message>
    <message>
        <source>Add psi=1 to the kernel command line to measure the saturation.</source>
        <translation>Acrescente psi=1 à linha de comandos do kernel para medir a saturação.</translation>
    </message>
    <message>
        <source>TuneD applies complete profiles, and changes them according to the load.</source>
        <translation>O TuneD aplica perfis completos, e muda-os conforme a carga.</translation>
    </message>
    <message>
        <source>irqbalance spreads the interrupts over the processors.</source>
        <translation>O irqbalance distribui as interrupções pelos processadores.</translation>
    </message>
    <message>
        <source>Gaming</source>
        <translation>Jogos</translation>
    </message>
    <message>
        <source>Low latency</source>
        <translation>Baixa latência</translation>
    </message>
    <message>
        <source>Real time</source>
        <translation>Tempo real</translation>
    </message>
    <message>
        <source>Server</source>
        <translation>Servidor</translation>
    </message>
    <message>
        <source>%1 uses the highest real-time priority</source>
        <translation>%1 usa a prioridade de tempo real mais alta</translation>
    </message>
    <message>
        <source>The priority 99 belongs to the kernel threads that migrate tasks and detect lockups. An application should stay below.</source>
        <translation>A prioridade 99 pertence às threads do kernel que migram tarefas e detetam bloqueios. Uma aplicação deve ficar abaixo.</translation>
    </message>
    <message>
        <source>The real-time task %1 waits for a processor</source>
        <translation>A tarefa de tempo real %1 espera por um processador</translation>
    </message>
    <message>
        <source>%1 ms of delay per second</source>
        <translation>%1 ms de atraso por segundo</translation>
    </message>
    <message>
        <source>A task of equal or higher priority occupies its processor. Raise its priority, or give it a processor of its own.</source>
        <translation>Uma tarefa de prioridade igual ou superior ocupa o processador. Aumente a prioridade, ou atribua-lhe um processador próprio.</translation>
    </message>
    <message>
        <source>The real-time task %1 does not use the isolated processors</source>
        <translation>A tarefa de tempo real %1 não usa os processadores isolados</translation>
    </message>
    <message>
        <source>processors allowed: %1, isolated: %2</source>
        <translation>processadores permitidos: %1, isolados: %2</translation>
    </message>
    <message>
        <source>The scheduler never moves a task to an isolated processor: the affinity must be set explicitly.</source>
        <translation>O escalonador nunca move uma tarefa para um processador isolado: a afinidade tem de ser definida explicitamente.</translation>
    </message>
    <message>
        <source>Several SCHED_FIFO tasks share the processor %1</source>
        <translation>Várias tarefas SCHED_FIFO partilham o processador %1</translation>
    </message>
    <message>
        <source>With SCHED_FIFO, a task keeps the processor until it sleeps. Separate them, or order their priorities by period (rate monotonic).</source>
        <translation>Com SCHED_FIFO, uma tarefa mantém o processador até adormecer. Separe-as, ou ordene as prioridades pelo período (rate monotonic).</translation>
    </message>
    <message>
        <source>No processor is reserved for the real-time tasks</source>
        <translation>Nenhum processador está reservado para as tarefas de tempo real</translation>
    </message>
    <message>
        <source>Any task or interrupt can delay a control loop. Reserve processors on the kernel command line, for example: isolcpus=managed_irq,domain,2-3 nohz_full=2-3 rcu_nocbs=2-3.</source>
        <translation>Qualquer tarefa ou interrupção pode atrasar um ciclo de controlo. Reserve processadores na linha de comandos do kernel, por exemplo: isolcpus=managed_irq,domain,2-3 nohz_full=2-3 rcu_nocbs=2-3.</translation>
    </message>
    <message>
        <source>Interrupts reach the isolated processors</source>
        <translation>Há interrupções a chegar aos processadores isolados</translation>
    </message>
    <message>
        <source>%1 interrupt lines</source>
        <translation>%1 linhas de interrupção</translation>
    </message>
    <message>
        <source>Each interrupt delays the real-time task. Move them to the other processors. Interrupts managed by the driver, such as those of NVMe queues, refuse the change.</source>
        <translation>Cada interrupção atrasa a tarefa de tempo real. Mova-as para os outros processadores. As interrupções geridas pelo controlador, como as das filas NVMe, recusam a alteração.</translation>
    </message>
    <message>
        <source>Ordinary tasks run on the isolated processors</source>
        <translation>Há tarefas normais a executar nos processadores isolados</translation>
    </message>
    <message>
        <source>Their affinity contains an isolated processor. Restrict it to: %1.</source>
        <translation>A afinidade delas inclui um processador isolado. Restrinja-a a: %1.</translation>
    </message>
    <message>
        <source>%1 waits for a processor</source>
        <translation>%1 espera por um processador</translation>
    </message>
    <message>
        <source>The process is ready, but other tasks run instead: this is what causes irregular frame times and audio dropouts. A higher priority shortens the wait.</source>
        <translation>O processo está pronto, mas executam-se outras tarefas em vez dele: é isto que causa tempos de fotograma irregulares e falhas de áudio. Uma prioridade mais alta encurta a espera.</translation>
    </message>
    <message>
        <source>The thread %1 of %2 saturates a processor</source>
        <translation>A thread %1 de %2 satura um processador</translation>
    </message>
    <message>
        <source>%1 of CPU %2</source>
        <translation>%1 do CPU %2</translation>
    </message>
    <message>
        <source>The speed depends on this thread only. Give it the fastest cores and the highest frequency. In a game, reduce the settings that load the CPU: view distance, simulation, number of characters.</source>
        <translation>A velocidade depende apenas desta thread. Atribua-lhe os núcleos mais rápidos e a frequência mais alta. Num jogo, reduza as definições que carregam o CPU: distância de visão, simulação, número de personagens.</translation>
    </message>
    <message>
        <source>%1 runs partly on the efficient cores</source>
        <translation>%1 executa parcialmente nos núcleos eficientes</translation>
    </message>
    <message>
        <source>%1 busy threads</source>
        <translation>%1 threads ocupadas</translation>
    </message>
    <message>
        <source>This processor has two types of cores. Keeping a latency-sensitive process on the performance cores (%1) avoids slow frames.</source>
        <translation>Este processador tem dois tipos de núcleos. Manter um processo sensível à latência nos núcleos de desempenho (%1) evita fotogramas lentos.</translation>
    </message>
    <message>
        <source>%1 is often interrupted by other tasks</source>
        <translation>%1 é frequentemente interrompido por outras tarefas</translation>
    </message>
    <message>
        <source>%1 of its context switches are involuntary</source>
        <translation>%1 das suas comutações de contexto são involuntárias</translation>
    </message>
    <message>
        <source>The process uses its whole time slice, or a task of higher priority takes its place. A longer slice (base_slice_ns) or SCHED_BATCH improves computations; a higher priority improves latency.</source>
        <translation>O processo usa toda a sua fatia de tempo, ou uma tarefa de prioridade superior toma o seu lugar. Uma fatia mais longa (base_slice_ns) ou SCHED_BATCH melhora os cálculos; uma prioridade mais alta melhora a latência.</translation>
    </message>
    <message>
        <source>Background tasks compete with the interactive ones</source>
        <translation>As tarefas em segundo plano competem com as interativas</translation>
    </message>
    <message>
        <source>SCHED_BATCH and a nice value of 10 leave the processor to the interactive tasks, without stopping the others.</source>
        <translation>SCHED_BATCH e um valor nice de 10 deixam o processador para as tarefas interativas, sem parar as outras.</translation>
    </message>
    <message>
        <source>The eBPF scheduler %1 is active</source>
        <translation>O escalonador eBPF %1 está ativo</translation>
    </message>
    <message>
        <source>It replaces the default policy for ordinary tasks. Real-time and deadline tasks keep their classes.</source>
        <translation>Substitui a política predefinida nas tarefas normais. As tarefas de tempo real e deadline mantêm as suas classes.</translation>
    </message>
    <message>
        <source>This kernel accepts an eBPF scheduler</source>
        <translation>Este kernel aceita um escalonador eBPF</translation>
    </message>
    <message>
        <source>The scx project provides schedulers for this use: scx_lavd was designed for games, and scx_bpfland for interactive tasks under load. Compare them with the measurements of this program.</source>
        <translation>O projeto scx disponibiliza escalonadores para esta utilização: scx_lavd foi concebido para jogos, e scx_bpfland para tarefas interativas sob carga. Compare-os com as medições deste programa.</translation>
    </message>
    <message>
        <source>The real-time bandwidth safeguard is disabled</source>
        <translation>A salvaguarda de largura de banda de tempo real está desativada</translation>
    </message>
    <message>
        <source>A real-time task that loops freezes its processor. This is acceptable only for a proven application on isolated processors.</source>
        <translation>Uma tarefa de tempo real em ciclo bloqueia o seu processador. Isto só é aceitável numa aplicação comprovada em processadores isolados.</translation>
    </message>
    <message>
        <source>The frequency of the processors follows the load with a delay</source>
        <translation>A frequência dos processadores acompanha a carga com atraso</translation>
    </message>
    <message>
        <source>Median latency</source>
        <translation>Latência mediana</translation>
    </message>
    <message>
        <source>Latency (99 %)</source>
        <translation>Latência (99 %)</translation>
    </message>
    <message>
        <source>Latency under load (99 %)</source>
        <translation>Latência sob carga (99 %)</translation>
    </message>
    <message>
        <source>Operations</source>
        <translation>Operações</translation>
    </message>
    <message>
        <source>Bandwidth</source>
        <translation>Largura de banda</translation>
    </message>
    <message>
        <source>The original settings could not be restored after the trial %1. Undo the last change in the history.</source>
        <translation>Não foi possível repor as definições originais após o ensaio %1. Anule a última alteração no histórico.</translation>
    </message>
    <message>
        <source>Nothing can be compared: only %1 configuration could be measured.</source>
        <translation>Nada pode ser comparado: só foi possível medir %1 configuração.</translation>
    </message>
    <message>
        <source>Keep the current configuration: %1 has the best result.</source>
        <translation>Mantenha a configuração atual: %1 tem o melhor resultado.</translation>
    </message>
    <message>
        <source>%1 is %2 % better than the current configuration.</source>
        <translation>%1 é %2 % melhor do que a configuração atual.</translation>
    </message>
    <message>
        <source>Keep the current configuration: the difference with %1 is within the noise.</source>
        <translation>Mantenha a configuração atual: a diferença para %1 está dentro do ruído.</translation>
    </message>
    <message>
        <source>Governor performance</source>
        <translation>Governor performance</translation>
    </message>
    <message>
        <source>Preemption %1</source>
        <translation>Preempção %1</translation>
    </message>
    <message>
        <source>Time slice %1</source>
        <translation>Fatia de tempo %1</translation>
    </message>
    <message>
        <source>The test needs 1 GiB of free space.</source>
        <translation>O teste precisa de 1 GiB de espaço livre.</translation>
    </message>
    <message>
        <source>Direct I/O is not possible in %1: %2</source>
        <translation>Não é possível E/S direta em %1: %2</translation>
    </message>
    <message>
        <source>The test file could not be written.</source>
        <translation>Não foi possível escrever o ficheiro de teste.</translation>
    </message>
    <message>
        <source>The measurement was interrupted.</source>
        <translation>A medição foi interrompida.</translation>
    </message>
    <message>
        <source>Real-time policies need a privilege. Run: sudo lke-cli bench-process</source>
        <translation>As políticas de tempo real precisam de um privilégio. Execute: sudo lke-cli bench-process</translation>
    </message>
    <message>
        <source>Processor</source>
        <translation>Processador</translation>
    </message>
    <message>
        <source>Processes</source>
        <translation>Processos</translation>
    </message>
    <message>
        <source>Storage</source>
        <translation>Armazenamento</translation>
    </message>
    <message>
        <source>Limits</source>
        <translation>Limites</translation>
    </message>
    <message>
        <source>Security</source>
        <translation>Segurança</translation>
    </message>
    <message>
        <source>The turbo frequencies are disabled</source>
        <translation>As frequências turbo estão desativadas</translation>
    </message>
    <message>
        <source>One busy thread can lose a third of its speed. The setting is useful only for constant timings or less heat.</source>
        <translation>Uma thread ocupada pode perder um terço da velocidade. A definição só é útil para tempos constantes ou menos calor.</translation>
    </message>
    <message>
        <source>NUMA balancing runs on a machine with one memory node</source>
        <translation>O equilíbrio NUMA está ativo numa máquina com um só nó de memória</translation>
    </message>
    <message>
        <source>It causes page faults to find a better node, and there is none.</source>
        <translation>Provoca falhas de página para encontrar um nó melhor, e não existe nenhum.</translation>
    </message>
    <message>
        <source>Automatic task groups are disabled</source>
        <translation>Os grupos automáticos de tarefas estão desativados</translation>
    </message>
    <message>
        <source>With them, a build with many jobs in a terminal counts as one task against the game.</source>
        <translation>Com eles, uma compilação com muitos jobs num terminal conta como uma só tarefa face ao jogo.</translation>
    </message>
    <message>
        <source>The settings do not suit a compressed swap</source>
        <translation>As definições não são adequadas a um swap comprimido</translation>
    </message>
    <message>
        <source>Swapping to compressed memory is much faster than reading a file again, and reading several pages in advance has no benefit.</source>
        <translation>Usar swap em memória comprimida é muito mais rápido do que voltar a ler um ficheiro, e ler várias páginas antecipadamente não traz benefício.</translation>
    </message>
    <message>
        <source>The system has no swap</source>
        <translation>O sistema não tem swap</translation>
    </message>
    <message>
        <source>Without swap, unused anonymous pages stay in memory, and the system freezes for a longer time before the OOM killer acts.</source>
        <translation>Sem swap, as páginas anónimas não usadas ficam na memória, e o sistema bloqueia durante mais tempo antes de o OOM killer agir.</translation>
    </message>
    <message>
        <source>Install zram-generator or zram-tools, or create a swap file.</source>
        <translation>Instale zram-generator ou zram-tools, ou crie um ficheiro de swap.</translation>
    </message>
    <message>
        <source>Programs are read back from the swap</source>
        <translation>Há programas a ser relidos do swap</translation>
    </message>
    <message>
        <source>%1/s read from the swap, vm.swappiness = %2</source>
        <translation>%1/s lidos do swap, vm.swappiness = %2</translation>
    </message>
    <message>
        <source>Each access to a swapped page stops the program during a disk read. A lower value frees the file cache first.</source>
        <translation>Cada acesso a uma página no swap para o programa durante uma leitura do disco. Um valor mais baixo liberta primeiro a cache de ficheiros.</translation>
    </message>
    <message>
        <source>Programs have to free memory themselves</source>
        <translation>Os programas têm de libertar memória eles próprios</translation>
    </message>
    <message>
        <source>%1 direct reclaims per hour since the boot</source>
        <translation>%1 recuperações diretas por hora desde o arranque</translation>
    </message>
    <message>
        <source>kswapd starts too late. A higher watermark starts it earlier, and keeps about 1 % of the memory free.</source>
        <translation>O kswapd começa demasiado tarde. Um watermark mais alto fá-lo começar mais cedo, e mantém cerca de 1 % da memória livre.</translation>
    </message>
    <message>
        <source>Up to %1 can wait to be written to the disk</source>
        <translation>Até %1 podem esperar para ser escritos no disco</translation>
    </message>
    <message>
        <source>When this amount is reached, every program that writes stops until the disk catches up. Smaller and more frequent writes avoid long pauses, and lose less data after a power failure.</source>
        <translation>Quando esta quantidade é atingida, todos os programas que escrevem param até o disco recuperar. Escritas menores e mais frequentes evitam pausas longas, e perdem menos dados após uma falha de energia.</translation>
    </message>
    <message>
        <source>Reserved huge pages are not used</source>
        <translation>Há huge pages reservadas não utilizadas</translation>
    </message>
    <message>
        <source>No other program can use this memory. Keep it if a database or a virtual machine will start later.</source>
        <translation>Nenhum outro programa pode usar esta memória. Mantenha-a se uma base de dados ou uma máquina virtual arrancar mais tarde.</translation>
    </message>
    <message>
        <source>The I/O scheduler of %1 can be improved</source>
        <translation>O escalonador de E/S de %1 pode ser melhorado</translation>
    </message>
    <message>
        <source>%1 instead of %2</source>
        <translation>%1 em vez de %2</translation>
    </message>
    <message>
        <source>An NVMe disk has its own parallel queues: sorting the requests only costs processor time.</source>
        <translation>Um disco NVMe tem as suas próprias filas paralelas: ordenar os pedidos só gasta tempo de processador.</translation>
    </message>
    <message>
        <source>This choice suits most disks of this type. Confirm it with the comparison of the I/O schedulers.</source>
        <translation>Esta escolha adequa-se à maioria dos discos deste tipo. Confirme-a com a comparação dos escalonadores de E/S.</translation>
    </message>
    <message>
        <source>The read-ahead of the hard disk %1 is short</source>
        <translation>A leitura antecipada do disco rígido %1 é curta</translation>
    </message>
    <message>
        <source>A longer read-ahead reduces the head movements when large files are read.</source>
        <translation>Uma leitura antecipada mais longa reduz os movimentos das cabeças na leitura de ficheiros grandes.</translation>
    </message>
    <message>
        <source>Every read of a file in %1 causes a write</source>
        <translation>Cada leitura de um ficheiro em %1 provoca uma escrita</translation>
    </message>
    <message>
        <source>The access time is updated at each read.</source>
        <translation>A hora de acesso é atualizada a cada leitura.</translation>
    </message>
    <message>
        <source>Add the option noatime to this file system in /etc/fstab.</source>
        <translation>Acrescente a opção noatime a este sistema de ficheiros em /etc/fstab.</translation>
    </message>
    <message>
        <source>The TCP buffers are too small for this link</source>
        <translation>Os buffers TCP são demasiado pequenos para esta ligação</translation>
    </message>
    <message>
        <source>%1 Mbit/s needs %2 for a peer at 100 ms</source>
        <translation>%1 Mbit/s precisa de %2 para um par a 100 ms</translation>
    </message>
    <message>
        <source>One connection cannot use the whole link over a long distance. The kernel only allocates what a connection needs.</source>
        <translation>Uma só ligação não consegue usar toda a capacidade a longa distância. O kernel só aloca o que cada ligação precisa.</translation>
    </message>
    <message>
        <source>BBR can replace the congestion control</source>
        <translation>O BBR pode substituir o controlo de congestionamento</translation>
    </message>
    <message>
        <source>%1 of the segments are sent again</source>
        <translation>%1 dos segmentos são retransmitidos</translation>
    </message>
    <message>
        <source>BBR measures the bandwidth instead of waiting for losses. It helps on long or lossy links, and takes more than its share from other algorithms.</source>
        <translation>O BBR mede a largura de banda em vez de esperar por perdas. Ajuda em ligações longas ou com perdas, e tira mais do que a sua parte aos outros algoritmos.</translation>
    </message>
    <message>
        <source>Load the module first: modprobe tcp_bbr, and add it to /etc/modules-load.d to keep it.</source>
        <translation>Carregue primeiro o módulo: modprobe tcp_bbr, e acrescente-o a /etc/modules-load.d para o manter.</translation>
    </message>
    <message>
        <source>The kernel dropped received packets</source>
        <translation>O kernel descartou pacotes recebidos</translation>
    </message>
    <message>
        <source>%1 packets since the boot</source>
        <translation>%1 pacotes desde o arranque</translation>
    </message>
    <message>
        <source>The queue between the network card and the protocols was full.</source>
        <translation>A fila entre a placa de rede e os protocolos estava cheia.</translation>
    </message>
    <message>
        <source>The reception of packets runs out of time</source>
        <translation>A receção de pacotes fica sem tempo</translation>
    </message>
    <message>
        <source>%1 interruptions since the boot</source>
        <translation>%1 interrupções desde o arranque</translation>
    </message>
    <message>
        <source>The softirq stopped while packets were still waiting. A larger budget increases the throughput and the latency of the other tasks.</source>
        <translation>A softirq parou quando ainda havia pacotes à espera. Um budget maior aumenta o débito e a latência das outras tarefas.</translation>
    </message>
    <message>
        <source>A server refused connections</source>
        <translation>Um servidor recusou ligações</translation>
    </message>
    <message>
        <source>%1 since the boot</source>
        <translation>%1 desde o arranque</translation>
    </message>
    <message>
        <source>The queue of accepted connections was full. The program must also ask for a longer queue in listen(2), and restart.</source>
        <translation>A fila de ligações aceites estava cheia. O programa também tem de pedir uma fila maior em listen(2), e reiniciar.</translation>
    </message>
    <message>
        <source>The connection tracking table is almost full</source>
        <translation>A tabela de seguimento de ligações está quase cheia</translation>
    </message>
    <message>
        <source>New connections are dropped when it is full. Each entry uses about 320 bytes.</source>
        <translation>As novas ligações são descartadas quando está cheia. Cada entrada usa cerca de 320 bytes.</translation>
    </message>
    <message>
        <source>The system is close to its limit of open files</source>
        <translation>O sistema está perto do limite de ficheiros abertos</translation>
    </message>
    <message>
        <source>Every program fails to open files when the limit is reached.</source>
        <translation>Todos os programas deixam de conseguir abrir ficheiros quando o limite é atingido.</translation>
    </message>
    <message>
        <source>The system is close to its limit of tasks</source>
        <translation>O sistema está perto do limite de tarefas</translation>
    </message>
    <message>
        <source>No program can start when the limit is reached. Look for a program that creates threads without end.</source>
        <translation>Nenhum programa consegue arrancar quando o limite é atingido. Procure um programa que crie threads sem fim.</translation>
    </message>
    <message>
        <source>Few files can be watched</source>
        <translation>Poucos ficheiros podem ser vigiados</translation>
    </message>
    <message>
        <source>Development environments and synchronization tools stop detecting changes. An unused watch costs nothing.</source>
        <translation>Os ambientes de desenvolvimento e as ferramentas de sincronização deixam de detetar alterações. Uma vigilância não usada não custa nada.</translation>
    </message>
    <message>
        <source>The setting ends with the process. If it is a systemd service, keep it with: %1</source>
        <translation>A definição termina com o processo. Se for um serviço systemd, mantenha-a com: %1</translation>
    </message>
    <message>
        <source>Related parameters: %1</source>
        <translation>Parâmetros relacionados: %1</translation>
    </message>
    <message>
        <source>The system bus is not available.</source>
        <translation>O bus de sistema não está disponível.</translation>
    </message>
    <message>
        <source>The privileged helper is not available. Install the program, or run it as root.</source>
        <translation>O auxiliar privilegiado não está disponível. Instale o programa, ou execute-o como root.</translation>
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
        <translation>Ecrã</translation>
    </message>
    <message>
        <source>Audio</source>
        <translation>Áudio</translation>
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
        <translation>Câmara</translation>
    </message>
    <message>
        <source>Bridges and controllers</source>
        <translation>Pontes e controladores</translation>
    </message>
    <message>
        <source>Buses</source>
        <translation>Barramentos</translation>
    </message>
    <message>
        <source>Power</source>
        <translation>Energia</translation>
    </message>
    <message>
        <source>Sensors</source>
        <translation>Sensores</translation>
    </message>
    <message>
        <source>Other</source>
        <translation>Outro</translation>
    </message>
    <message>
        <source>Date</source>
        <translation>Data</translation>
    </message>
    <message>
        <source>Motherboard %1 %2</source>
        <translation>Placa principal %1 %2</translation>
    </message>
    <message>
        <source>Version</source>
        <translation>Versão</translation>
    </message>
    <message>
        <source>Serial number</source>
        <translation>Número de série</translation>
    </message>
    <message>
        <source>Socket %1</source>
        <translation>Socket %1</translation>
    </message>
    <message>
        <source>Model</source>
        <translation>Modelo</translation>
    </message>
    <message>
        <source>Maximum frequency</source>
        <translation>Frequência máxima</translation>
    </message>
    <message>
        <source>Current frequency</source>
        <translation>Frequência atual</translation>
    </message>
    <message>
        <source>External clock</source>
        <translation>Relógio externo</translation>
    </message>
    <message>
        <source>Memory array</source>
        <translation>Conjunto de memória</translation>
    </message>
    <message>
        <source>Maximum capacity</source>
        <translation>Capacidade máxima</translation>
    </message>
    <message>
        <source>Slots</source>
        <translation>Ranhuras</translation>
    </message>
    <message>
        <source>yes</source>
        <translation>sim</translation>
    </message>
    <message>
        <source>no</source>
        <translation>não</translation>
    </message>
    <message>
        <source>Empty slot %1</source>
        <translation>Ranhura %1 vazia</translation>
    </message>
    <message>
        <source>Manufacturer</source>
        <translation>Fabricante</translation>
    </message>
    <message>
        <source>Part number</source>
        <translation>Referência da peça</translation>
    </message>
    <message>
        <source>Form factor</source>
        <translation>Formato</translation>
    </message>
    <message>
        <source>Maximum speed</source>
        <translation>Velocidade máxima</translation>
    </message>
    <message>
        <source>Configured speed</source>
        <translation>Velocidade configurada</translation>
    </message>
    <message>
        <source>Voltage</source>
        <translation>Tensão</translation>
    </message>
    <message>
        <source>Bank</source>
        <translation>Banco</translation>
    </message>
    <message>
        <source>Ranks</source>
        <translation>Ranks</translation>
    </message>
    <message>
        <source>Slot %1</source>
        <translation>Ranhura %1</translation>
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
        <translation>em uso</translation>
    </message>
    <message>
        <source>Architecture</source>
        <translation>Arquitetura</translation>
    </message>
    <message>
        <source>Chassis</source>
        <translation>Chassis</translation>
    </message>
    <message>
        <source>Family</source>
        <translation>Família</translation>
    </message>
    <message>
        <source>Reference</source>
        <translation>Referência</translation>
    </message>
    <message>
        <source>Motherboard</source>
        <translation>Placa principal</translation>
    </message>
    <message>
        <source>Release</source>
        <translation>Revisão</translation>
    </message>
    <message>
        <source>Controller firmware</source>
        <translation>Firmware do controlador</translation>
    </message>
    <message>
        <source>Boot mode</source>
        <translation>Modo de arranque</translation>
    </message>
    <message>
        <source>ACPI tables</source>
        <translation>Tabelas ACPI</translation>
    </message>
    <message>
        <source>Vendor</source>
        <translation>Fornecedor</translation>
    </message>
    <message>
        <source>Family, model, stepping</source>
        <translation>Família, modelo, stepping</translation>
    </message>
    <message>
        <source>Microcode</source>
        <translation>Microcódigo</translation>
    </message>
    <message>
        <source>Address sizes</source>
        <translation>Tamanhos de endereço</translation>
    </message>
    <message>
        <source>Notable features</source>
        <translation>Funcionalidades notáveis</translation>
    </message>
    <message>
        <source>Hardware bugs</source>
        <translation>Falhas de hardware</translation>
    </message>
    <message>
        <source>All flags</source>
        <translation>Todas as flags</translation>
    </message>
    <message>
        <source>Cores, threads</source>
        <translation>Núcleos, threads</translation>
    </message>
    <message>
        <source>%1 cores, %2 threads (%3)</source>
        <translation>%1 núcleos, %2 threads (%3)</translation>
    </message>
    <message>
        <source>Performance cores</source>
        <translation>Núcleos de desempenho</translation>
    </message>
    <message>
        <source>Efficient cores</source>
        <translation>Núcleos eficientes</translation>
    </message>
    <message>
        <source>Processors</source>
        <translation>Processadores</translation>
    </message>
    <message>
        <source>Cache L%1 %2, %3</source>
        <translation>Cache L%1 %2, %3</translation>
    </message>
    <message>
        <source>Associativity</source>
        <translation>Associatividade</translation>
    </message>
    <message>
        <source>Sets</source>
        <translation>Conjuntos</translation>
    </message>
    <message>
        <source>Line</source>
        <translation>Linha</translation>
    </message>
    <message>
        <source>NUMA node %1</source>
        <translation>Nó NUMA %1</translation>
    </message>
    <message>
        <source>Capacity</source>
        <translation>Capacidade</translation>
    </message>
    <message>
        <source>Distances</source>
        <translation>Distâncias</translation>
    </message>
    <message>
        <source>Memory controller %1</source>
        <translation>Controlador de memória %1</translation>
    </message>
    <message>
        <source>Corrected errors</source>
        <translation>Erros corrigidos</translation>
    </message>
    <message>
        <source>Uncorrected errors</source>
        <translation>Erros não corrigidos</translation>
    </message>
    <message>
        <source>Class</source>
        <translation>Classe</translation>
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
        <translation>Ligação PCI Express</translation>
    </message>
    <message>
        <source>%1 x%2 (maximum: %3 x%4)</source>
        <translation>%1 x%2 (máximo: %3 x%4)</translation>
    </message>
    <message>
        <source>%1 vectors</source>
        <translation>%1 vetores</translation>
    </message>
    <message>
        <source>IOMMU group</source>
        <translation>Grupo IOMMU</translation>
    </message>
    <message>
        <source>NUMA node</source>
        <translation>Nó NUMA</translation>
    </message>
    <message>
        <source>Power state</source>
        <translation>Estado de energia</translation>
    </message>
    <message>
        <source>Memory regions</source>
        <translation>Regiões de memória</translation>
    </message>
    <message>
        <source>Corrected PCIe errors</source>
        <translation>Erros PCIe corrigidos</translation>
    </message>
    <message>
        <source>Declared name</source>
        <translation>Nome declarado</translation>
    </message>
    <message>
        <source>USB version</source>
        <translation>Versão USB</translation>
    </message>
    <message>
        <source>Speed</source>
        <translation>Velocidade</translation>
    </message>
    <message>
        <source>Maximum power</source>
        <translation>Potência máxima</translation>
    </message>
    <message>
        <source>Power management</source>
        <translation>Gestão de energia</translation>
    </message>
    <message>
        <source>Interface %1</source>
        <translation>Interface %1</translation>
    </message>
    <message>
        <source>class %1, driver %2</source>
        <translation>classe %1, controlador %2</translation>
    </message>
    <message>
        <source>Technology</source>
        <translation>Tecnologia</translation>
    </message>
    <message>
        <source>rotating disk</source>
        <translation>disco rotativo</translation>
    </message>
    <message>
        <source>solid state</source>
        <translation>SSD</translation>
    </message>
    <message>
        <source>Removable</source>
        <translation>Amovível</translation>
    </message>
    <message>
        <source>Sectors</source>
        <translation>Setores</translation>
    </message>
    <message>
        <source>%1 B logical, %2 B physical</source>
        <translation>%1 B lógicos, %2 B físicos</translation>
    </message>
    <message>
        <source>I/O scheduler</source>
        <translation>Escalonador de E/S</translation>
    </message>
    <message>
        <source>Hardware queues</source>
        <translation>Filas de hardware</translation>
    </message>
    <message>
        <source>Queue depth</source>
        <translation>Profundidade da fila</translation>
    </message>
    <message>
        <source>Write cache</source>
        <translation>Cache de escrita</translation>
    </message>
    <message>
        <source>Partitions</source>
        <translation>Partições</translation>
    </message>
    <message>
        <source>Built on</source>
        <translation>Construído sobre</translation>
    </message>
    <message>
        <source>virtual</source>
        <translation>virtual</translation>
    </message>
    <message>
        <source>wireless</source>
        <translation>sem fios</translation>
    </message>
    <message>
        <source>wired</source>
        <translation>com fios</translation>
    </message>
    <message>
        <source>Address</source>
        <translation>Endereço</translation>
    </message>
    <message>
        <source>Queues</source>
        <translation>Filas</translation>
    </message>
    <message>
        <source>Transmit queue length</source>
        <translation>Comprimento da fila de envio</translation>
    </message>
    <message>
        <source>Preferred mode</source>
        <translation>Modo preferido</translation>
    </message>
    <message>
        <source>Year</source>
        <translation>Ano</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Tamanho</translation>
    </message>
    <message>
        <source>Sound card %1</source>
        <translation>Placa de som %1</translation>
    </message>
    <message>
        <source>Physical location</source>
        <translation>Localização física</translation>
    </message>
    <message>
        <source>Event nodes</source>
        <translation>Nós de eventos</translation>
    </message>
    <message>
        <source>Connected</source>
        <translation>Ligado</translation>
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
        <translation>Estado da bateria</translation>
    </message>
    <message>
        <source>Chemistry</source>
        <translation>Química</translation>
    </message>
    <message>
        <source>Power limits %1</source>
        <translation>Limites de potência %1</translation>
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
        <translation>Descrição</translation>
    </message>
    <message>
        <source>Random number generator</source>
        <translation>Gerador de números aleatórios</translation>
    </message>
    <message>
        <source>Current source</source>
        <translation>Fonte atual</translation>
    </message>
    <message>
        <source>Available sources</source>
        <translation>Fontes disponíveis</translation>
    </message>
    <message>
        <source>Groups</source>
        <translation>Grupos</translation>
    </message>
    <message>
        <source>Bus</source>
        <translation>Barramento</translation>
    </message>
    <message>
        <source>Hardware inventory</source>
        <translation>Inventário de hardware</translation>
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
        <translation>Aviso do kernel</translation>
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
        <translation>Tarefa bloqueada</translation>
    </message>
    <message>
        <source>RCU stall</source>
        <translation>RCU stall</translation>
    </message>
    <message>
        <source>Out of memory</source>
        <translation>Sem memória</translation>
    </message>
    <message>
        <source>I/O error</source>
        <translation>Erro de E/S</translation>
    </message>
    <message>
        <source>File system error</source>
        <translation>Erro do sistema de ficheiros</translation>
    </message>
    <message>
        <source>Hardware error</source>
        <translation>Erro de hardware</translation>
    </message>
    <message>
        <source>Program crash</source>
        <translation>Falha de programa</translation>
    </message>
    <message>
        <source>Thermal throttling</source>
        <translation>Limitação térmica</translation>
    </message>
    <message>
        <source>Firmware problem</source>
        <translation>Problema de firmware</translation>
    </message>
    <message>
        <source>Network link down</source>
        <translation>Ligação de rede em baixo</translation>
    </message>
    <message>
        <source>USB error</source>
        <translation>Erro USB</translation>
    </message>
    <message>
        <source>Access denied by the LSM</source>
        <translation>Acesso recusado pelo LSM</translation>
    </message>
    <message>
        <source>Invalid regular expression: %1</source>
        <translation>Expressão regular inválida: %1</translation>
    </message>
    <message>
        <source>Unknown level: %1</source>
        <translation>Nível desconhecido: %1</translation>
    </message>
    <message>
        <source>Unknown problem: %1</source>
        <translation>Problema desconhecido: %1</translation>
    </message>
    <message>
        <source>A number of seconds is expected: %1</source>
        <translation>É esperado um número de segundos: %1</translation>
    </message>
    <message>
        <source>journald is not used by this system</source>
        <translation>O journald não é usado por este sistema</translation>
    </message>
    <message>
        <source>Kernel messages of this boot (journald)</source>
        <translation>Mensagens do kernel deste arranque (journald)</translation>
    </message>
    <message>
        <source>Kernel messages of the previous boot (journald)</source>
        <translation>Mensagens do kernel do arranque anterior (journald)</translation>
    </message>
    <message>
        <source>Services started during this boot (journald)</source>
        <translation>Serviços iniciados durante este arranque (journald)</translation>
    </message>
    <message>
        <source>Boot duration by service (systemd-analyze)</source>
        <translation>Duração do arranque por serviço (systemd-analyze)</translation>
    </message>
    <message>
        <source>systemd is not used by this system</source>
        <translation>O systemd não é usado por este sistema</translation>
    </message>
    <message>
        <source>Kernel messages saved at boot (Debian, Ubuntu, Mint, Gentoo)</source>
        <translation>Mensagens do kernel guardadas no arranque (Debian, Ubuntu, Mint, Gentoo)</translation>
    </message>
    <message>
        <source>Console messages of the boot (Fedora, Red Hat, Ubuntu)</source>
        <translation>Mensagens de consola do arranque (Fedora, Red Hat, Ubuntu)</translation>
    </message>
    <message>
        <source>Services started by OpenRC (Gentoo)</source>
        <translation>Serviços iniciados pelo OpenRC (Gentoo)</translation>
    </message>
    <message>
        <source>only root can read this file</source>
        <translation>só o root pode ler este ficheiro</translation>
    </message>
    <message>
        <source>the file is empty</source>
        <translation>o ficheiro está vazio</translation>
    </message>
    <message>
        <source>the file does not exist</source>
        <translation>o ficheiro não existe</translation>
    </message>
    <message>
        <source>The journal could not be read.</source>
        <translation>Não foi possível ler o journal.</translation>
    </message>
    <message>
        <source>(root only)</source>
        <translation>(só root)</translation>
    </message>
    <message>
        <source>Heap</source>
        <translation>Heap</translation>
    </message>
    <message>
        <source>Stack</source>
        <translation>Pilha</translation>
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
        <translation>Ficheiro</translation>
    </message>
    <message>
        <source>Shared memory</source>
        <translation>Memória partilhada</translation>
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
        <translation>Este ficheiro bloqueia, ou a sua leitura consome o conteúdo.</translation>
    </message>
    <message>
        <source>This file gives access to raw memory.</source>
        <translation>Este ficheiro dá acesso à memória em bruto.</translation>
    </message>
    <message>
        <source>voluntary or none</source>
        <translation>voluntary ou none</translation>
    </message>
    <message>
        <source>Mandatory access control with labels and a type enforcement policy</source>
        <translation>Controlo de acesso obrigatório com etiquetas e uma política de type enforcement</translation>
    </message>
    <message>
        <source>Mode</source>
        <translation>Modo</translation>
    </message>
    <message>
        <source>Policy version</source>
        <translation>Versão da política</translation>
    </message>
    <message>
        <source>Mandatory access control with one profile per program</source>
        <translation>Controlo de acesso obrigatório com um perfil por programa</translation>
    </message>
    <message>
        <source>Profiles in enforce mode</source>
        <translation>Perfis em modo enforce</translation>
    </message>
    <message>
        <source>Profiles in complain mode</source>
        <translation>Perfis em modo complain</translation>
    </message>
    <message>
        <source>Profiles</source>
        <translation>Perfis</translation>
    </message>
    <message>
        <source>Simplified mandatory access control with labels, used by embedded systems</source>
        <translation>Controlo de acesso obrigatório simplificado com etiquetas, usado por sistemas embebidos</translation>
    </message>
    <message>
        <source>Rules</source>
        <translation>Regras</translation>
    </message>
    <message>
        <source>Ambient label</source>
        <translation>Etiqueta ambiente</translation>
    </message>
    <message>
        <source>Mandatory access control based on the path of the programs</source>
        <translation>Controlo de acesso obrigatório baseado no caminho dos programas</translation>
    </message>
    <message>
        <source>Out-of-tree hardening patch: RBAC, memory protections, restrictions of chroot</source>
        <translation>Patch de reforço fora da árvore: RBAC, proteções de memória, restrições de chroot</translation>
    </message>
    <message>
        <source>Configuration locked</source>
        <translation>Configuração bloqueada</translation>
    </message>
    <message>
        <source>Restricts ptrace between the processes of a user</source>
        <translation>Restringe o ptrace entre os processos de um utilizador</translation>
    </message>
    <message>
        <source>Sandbox that a program without privilege applies to itself</source>
        <translation>Sandbox que um programa sem privilégios aplica a si próprio</translation>
    </message>
    <message>
        <source>Prevents root from modifying the running kernel</source>
        <translation>Impede o root de modificar o kernel em execução</translation>
    </message>
    <message>
        <source>Level</source>
        <translation>Nível</translation>
    </message>
    <message>
        <source>Security policies written as eBPF programs</source>
        <translation>Políticas de segurança escritas como programas eBPF</translation>
    </message>
    <message>
        <source>Restricts the identity changes allowed by CAP_SETUID</source>
        <translation>Restringe as mudanças de identidade permitidas por CAP_SETUID</translation>
    </message>
    <message>
        <source>Kernel files are only loaded from one trusted file system</source>
        <translation>Os ficheiros do kernel só são carregados de um sistema de ficheiros de confiança</translation>
    </message>
    <message>
        <source>Integrity policy: only verified files can be executed</source>
        <translation>Política de integridade: só podem ser executados ficheiros verificados</translation>
    </message>
    <message>
        <source>Measures and verifies the integrity of files</source>
        <translation>Mede e verifica a integridade dos ficheiros</translation>
    </message>
    <message>
        <source>Capabilities</source>
        <translation>Capabilities</translation>
    </message>
    <message>
        <source>Splits the power of root in independent privileges</source>
        <translation>Divide o poder do root em privilégios independentes</translation>
    </message>
    <message>
        <source>The firmware only starts signed boot loaders and kernels.</source>
        <translation>O firmware só arranca carregadores de arranque e kernels assinados.</translation>
    </message>
    <message>
        <source>Signed modules only</source>
        <translation>Apenas módulos assinados</translation>
    </message>
    <message>
        <source>An unsigned module cannot be loaded.</source>
        <translation>Um módulo não assinado não pode ser carregado.</translation>
    </message>
    <message>
        <source>Address space layout randomization of the processes.</source>
        <translation>Aleatorização do espaço de endereçamento dos processos.</translation>
    </message>
    <message>
        <source>Hides the addresses of the kernel.</source>
        <translation>Oculta os endereços do kernel.</translation>
    </message>
    <message>
        <source>Reserves the kernel log to administrators.</source>
        <translation>Reserva o registo do kernel aos administradores.</translation>
    </message>
    <message>
        <source>Restricts performance counters for regular users.</source>
        <translation>Restringe os contadores de desempenho para utilizadores normais.</translation>
    </message>
    <message>
        <source>Regular users cannot load eBPF programs.</source>
        <translation>Os utilizadores normais não podem carregar programas eBPF.</translation>
    </message>
    <message>
        <source>Protects the eBPF compiler against JIT spraying.</source>
        <translation>Protege o compilador eBPF contra JIT spraying.</translation>
    </message>
    <message>
        <source>A process cannot read the memory of its siblings.</source>
        <translation>Um processo não pode ler a memória dos processos irmãos.</translation>
    </message>
    <message>
        <source>The running kernel cannot be replaced.</source>
        <translation>O kernel em execução não pode ser substituído.</translation>
    </message>
    <message>
        <source>Blocks symbolic link attacks in shared directories.</source>
        <translation>Bloqueia ataques por ligações simbólicas em diretórios partilhados.</translation>
    </message>
    <message>
        <source>Blocks hard link attacks.</source>
        <translation>Bloqueia ataques por ligações físicas.</translation>
    </message>
    <message>
        <source>Blocks attacks on FIFOs in shared directories.</source>
        <translation>Bloqueia ataques a FIFOs em diretórios partilhados.</translation>
    </message>
    <message>
        <source>Blocks attacks on files in shared directories.</source>
        <translation>Bloqueia ataques a ficheiros em diretórios partilhados.</translation>
    </message>
    <message>
        <source>Memory of privileged programs is not dumped.</source>
        <translation>A memória dos programas privilegiados não é despejada num dump.</translation>
    </message>
    <message>
        <source>Resists SYN flood attacks.</source>
        <translation>Resiste a ataques SYN flood.</translation>
    </message>
    <message>
        <source>Drops packets with a forged source address.</source>
        <translation>Descarta pacotes com endereço de origem forjado.</translation>
    </message>
    <message>
        <source>not supported</source>
        <translation>não suportado</translation>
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
        <translation>%1 threads</translation>
    </message>
    <message>
        <source>%1 mounts</source>
        <translation>%1 montagens</translation>
    </message>
    <message>
        <source>Threads</source>
        <translation>Threads</translation>
    </message>
    <message>
        <source>Running</source>
        <translation>Em execução</translation>
    </message>
    <message>
        <source>Blocked on I/O</source>
        <translation>Bloqueadas em E/S</translation>
    </message>
    <message>
        <source>Created since the boot</source>
        <translation>Criadas desde o arranque</translation>
    </message>
    <message>
        <source>CPU pressure</source>
        <translation>Pressão de CPU</translation>
    </message>
    <message>
        <source>Context switches</source>
        <translation>Comutações de contexto</translation>
    </message>
    <message>
        <source>Longest run queue delay</source>
        <translation>Maior atraso na fila de execução</translation>
    </message>
    <message>
        <source>Load average</source>
        <translation>Carga média</translation>
    </message>
    <message>
        <source>Tickless CPUs</source>
        <translation>CPU sem tick</translation>
    </message>
    <message>
        <source>Page faults</source>
        <translation>Falhas de página</translation>
    </message>
    <message>
        <source>Major faults</source>
        <translation>Falhas major</translation>
    </message>
    <message>
        <source>%1 open files</source>
        <translation>%1 ficheiros abertos</translation>
    </message>
    <message>
        <source>Open files</source>
        <translation>Ficheiros abertos</translation>
    </message>
    <message>
        <source>Cached directory entries</source>
        <translation>Entradas de diretório em cache</translation>
    </message>
    <message>
        <source>%1 segments</source>
        <translation>%1 segmentos</translation>
    </message>
    <message>
        <source>Shared memory segments</source>
        <translation>Segmentos de memória partilhada</translation>
    </message>
    <message>
        <source>Semaphore arrays</source>
        <translation>Matrizes de semáforos</translation>
    </message>
    <message>
        <source>Message queues</source>
        <translation>Filas de mensagens</translation>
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
        <translation>Algoritmos registados</translation>
    </message>
    <message>
        <source>Accelerated</source>
        <translation>Acelerados</translation>
    </message>
    <message>
        <source>%1 used</source>
        <translation>%1 em uso</translation>
    </message>
    <message>
        <source>Memory pressure</source>
        <translation>Pressão de memória</translation>
    </message>
    <message>
        <source>Swap in</source>
        <translation>Entrada do swap</translation>
    </message>
    <message>
        <source>Swap out</source>
        <translation>Saída para swap</translation>
    </message>
    <message>
        <source>Fragmentation of zone %1</source>
        <translation>Fragmentação da zona %1</translation>
    </message>
    <message>
        <source>Share of the free memory that cannot provide a 2 MiB page.</source>
        <translation>Parte da memória livre que não consegue fornecer uma página de 2 MiB.</translation>
    </message>
    <message>
        <source>Registered disk file systems</source>
        <translation>Sistemas de ficheiros de disco registados</translation>
    </message>
    <message>
        <source>%1 TCP connections</source>
        <translation>%1 ligações TCP</translation>
    </message>
    <message>
        <source>Retransmissions</source>
        <translation>Retransmissões</translation>
    </message>
    <message>
        <source>Listen queue overflows</source>
        <translation>Transbordos da fila de escuta</translation>
    </message>
    <message>
        <source>Congestion control</source>
        <translation>Controlo de congestionamento</translation>
    </message>
    <message>
        <source>%1 flows</source>
        <translation>%1 fluxos</translation>
    </message>
    <message>
        <source>Tracked connections</source>
        <translation>Ligações seguidas</translation>
    </message>
    <message>
        <source>Clock event device</source>
        <translation>Dispositivo de eventos de relógio</translation>
    </message>
    <message>
        <source>Uptime</source>
        <translation>Tempo ativo</translation>
    </message>
    <message>
        <source>Interrupts</source>
        <translation>Interrupções</translation>
    </message>
    <message>
        <source>Software interrupts</source>
        <translation>Interrupções de software</translation>
    </message>
    <message>
        <source>CPU time in interrupts</source>
        <translation>Tempo de CPU em interrupções</translation>
    </message>
    <message>
        <source>Default affinity</source>
        <translation>Afinidade predefinida</translation>
    </message>
    <message>
        <source>%1 read, %2 written, %3 busy, %4 ms wait</source>
        <translation>%1 lidos, %2 escritos, %3 ocupado, %4 ms de espera</translation>
    </message>
    <message>
        <source>I/O pressure</source>
        <translation>Pressão de E/S</translation>
    </message>
    <message>
        <source>Packets dropped by the backlog</source>
        <translation>Pacotes descartados pelo backlog</translation>
    </message>
    <message>
        <source>Exhausted budgets</source>
        <translation>Budgets esgotados</translation>
    </message>
    <message>
        <source>%1 modules</source>
        <translation>%1 módulos</translation>
    </message>
    <message>
        <source>Loaded modules</source>
        <translation>Módulos carregados</translation>
    </message>
    <message>
        <source>Classes</source>
        <translation>Classes</translation>
    </message>
    <message>
        <source>fixed</source>
        <translation>fixa</translation>
    </message>
    <message>
        <source>Frequency driver</source>
        <translation>Controlador de frequência</translation>
    </message>
    <message>
        <source>Governor</source>
        <translation>Governor</translation>
    </message>
    <message>
        <source>Energy preference</source>
        <translation>Preferência de energia</translation>
    </message>
    <message>
        <source>Idle driver</source>
        <translation>Controlador de inatividade</translation>
    </message>
    <message>
        <source>Thermal throttling events</source>
        <translation>Eventos de limitação térmica</translation>
    </message>
    <message>
        <source>Sleep modes</source>
        <translation>Modos de suspensão</translation>
    </message>
    <message>
        <source>Idle state %1</source>
        <translation>Estado de inatividade %1</translation>
    </message>
    <message>
        <source>Pseudo terminals</source>
        <translation>Pseudoterminais</translation>
    </message>
    <message>
        <source>Consoles</source>
        <translation>Consolas</translation>
    </message>
    <message>
        <source>Line disciplines</source>
        <translation>Disciplinas de linha</translation>
    </message>
    <message>
        <source>User</source>
        <translation>Utilizador</translation>
    </message>
    <message>
        <source>I/O wait</source>
        <translation>Espera de E/S</translation>
    </message>
    <message>
        <source>Stolen</source>
        <translation>Roubado</translation>
    </message>
    <message>
        <source>Online</source>
        <translation>Online</translation>
    </message>
    <message>
        <source>NUMA nodes</source>
        <translation>Nós NUMA</translation>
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
        <translation>%1 recebidos, %2 enviados</translation>
    </message>
    <message>
        <source>suspended</source>
        <translation>suspenso</translation>
    </message>
    <message>
        <source>load unknown</source>
        <translation>carga desconhecida</translation>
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
        <translation>Interfaces com o espaço de utilizador</translation>
    </message>
    <message>
        <source>Core subsystems</source>
        <translation>Subsistemas centrais</translation>
    </message>
    <message>
        <source>Internal services</source>
        <translation>Serviços internos</translation>
    </message>
    <message>
        <source>Hardware abstraction</source>
        <translation>Abstração de hardware</translation>
    </message>
    <message>
        <source>Device drivers</source>
        <translation>Controladores de dispositivos</translation>
    </message>
    <message>
        <source>Hardware</source>
        <translation>Hardware</translation>
    </message>
    <message>
        <source>Processing</source>
        <translation>Processamento</translation>
    </message>
    <message>
        <source>Devices</source>
        <translation>Dispositivos</translation>
    </message>
    <message>
        <source>Pseudo file systems that expose the kernel to user space.</source>
        <translation>Pseudossistemas de ficheiros que expõem o kernel ao espaço de utilizador.</translation>
    </message>
    <message>
        <source>System calls</source>
        <translation>Chamadas de sistema</translation>
    </message>
    <message>
        <source>Entry point of every request made by a program.</source>
        <translation>Ponto de entrada de todos os pedidos feitos por um programa.</translation>
    </message>
    <message>
        <source>Virtual memory</source>
        <translation>Memória virtual</translation>
    </message>
    <message>
        <source>Address space of each process: mmap, page tables and page faults.</source>
        <translation>Espaço de endereçamento de cada processo: mmap, tabelas de páginas e falhas de página.</translation>
    </message>
    <message>
        <source>Common interface of every file system: open, read, write and their caches.</source>
        <translation>Interface comum a todos os sistemas de ficheiros: open, read, write e as respetivas caches.</translation>
    </message>
    <message>
        <source>Programming interface of the network.</source>
        <translation>Interface de programação da rede.</translation>
    </message>
    <message>
        <source>Terminals</source>
        <translation>Terminais</translation>
    </message>
    <message>
        <source>Consoles, serial lines, pseudo terminals and their line disciplines.</source>
        <translation>Consolas, linhas série, pseudoterminais e as respetivas disciplinas de linha.</translation>
    </message>
    <message>
        <source>Linux Security Modules: every sensitive operation asks for their approval.</source>
        <translation>Linux Security Modules: cada operação sensível pede a sua aprovação.</translation>
    </message>
    <message>
        <source>Creation, signals and end of processes and threads.</source>
        <translation>Criação, sinais e fim de processos e threads.</translation>
    </message>
    <message>
        <source>Paging and reclaim</source>
        <translation>Paginação e recuperação</translation>
    </message>
    <message>
        <source>Finds free memory: page replacement, swap, compaction and the OOM killer.</source>
        <translation>Encontra memória livre: substituição de páginas, swap, compactação e o OOM killer.</translation>
    </message>
    <message>
        <source>File systems</source>
        <translation>Sistemas de ficheiros</translation>
    </message>
    <message>
        <source>Organization of the files on the disks, or on the network.</source>
        <translation>Organização dos ficheiros nos discos, ou na rede.</translation>
    </message>
    <message>
        <source>Protocols</source>
        <translation>Protocolos</translation>
    </message>
    <message>
        <source>TCP, UDP, IP and their congestion control.</source>
        <translation>TCP, UDP, IP e o respetivo controlo de congestionamento.</translation>
    </message>
    <message>
        <source>Communication between processes: shared memory, semaphores, queues, futexes.</source>
        <translation>Comunicação entre processos: memória partilhada, semáforos, filas, futexes.</translation>
    </message>
    <message>
        <source>Tracing and eBPF</source>
        <translation>Rastreio e eBPF</translation>
    </message>
    <message>
        <source>ftrace, perf events, kprobes and eBPF programs.</source>
        <translation>ftrace, eventos perf, kprobes e programas eBPF.</translation>
    </message>
    <message>
        <source>Process scheduler</source>
        <translation>Escalonador de processos</translation>
    </message>
    <message>
        <source>Chooses the task of each CPU: EEVDF or CFS, real-time and deadline classes.</source>
        <translation>Escolhe a tarefa de cada CPU: EEVDF ou CFS, classes de tempo real e deadline.</translation>
    </message>
    <message>
        <source>Page cache</source>
        <translation>Page cache</translation>
    </message>
    <message>
        <source>Keeps the content of files in memory and writes it back later.</source>
        <translation>Mantém o conteúdo dos ficheiros em memória e escreve-o mais tarde.</translation>
    </message>
    <message>
        <source>Cryptography</source>
        <translation>Criptografia</translation>
    </message>
    <message>
        <source>Algorithms used by dm-crypt, IPsec, WireGuard and module signatures.</source>
        <translation>Algoritmos usados por dm-crypt, IPsec, WireGuard e assinaturas de módulos.</translation>
    </message>
    <message>
        <source>Packet filtering, address translation and connection tracking.</source>
        <translation>Filtragem de pacotes, tradução de endereços e seguimento de ligações.</translation>
    </message>
    <message>
        <source>Device model</source>
        <translation>Modelo de dispositivos</translation>
    </message>
    <message>
        <source>Buses, classes, drivers and loadable modules.</source>
        <translation>Barramentos, classes, controladores e módulos carregáveis.</translation>
    </message>
    <message>
        <source>Time</source>
        <translation>Tempo</translation>
    </message>
    <message>
        <source>Clock sources, high resolution timers and the tick.</source>
        <translation>Fontes de relógio, temporizadores de alta resolução e o tick.</translation>
    </message>
    <message>
        <source>Hardware interrupts, software interrupts and workqueues.</source>
        <translation>Interrupções de hardware, interrupções de software e workqueues.</translation>
    </message>
    <message>
        <source>Allocators</source>
        <translation>Alocadores</translation>
    </message>
    <message>
        <source>Buddy allocator of physical pages and SLUB allocator of objects.</source>
        <translation>Alocador buddy de páginas físicas e alocador SLUB de objetos.</translation>
    </message>
    <message>
        <source>Block layer</source>
        <translation>Camada de blocos</translation>
    </message>
    <message>
        <source>Merges and dispatches disk requests to the hardware queues.</source>
        <translation>Funde os pedidos ao disco e envia-os para as filas de hardware.</translation>
    </message>
    <message>
        <source>Packet scheduler</source>
        <translation>Escalonador de pacotes</translation>
    </message>
    <message>
        <source>Queues packets before the adapter, and processes the received ones.</source>
        <translation>Coloca os pacotes em fila antes do adaptador, e processa os recebidos.</translation>
    </message>
    <message>
        <source>Frequencies, idle states, sleep and temperature limits.</source>
        <translation>Frequências, estados de inatividade, suspensão e limites de temperatura.</translation>
    </message>
    <message>
        <source>Universal Serial Bus stack and its class drivers.</source>
        <translation>Pilha Universal Serial Bus e os respetivos controladores de classe.</translation>
    </message>
    <message>
        <source>Sound cards and codecs.</source>
        <translation>Placas de som e codecs.</translation>
    </message>
    <message>
        <source>Order of the disk requests: none, mq-deadline, kyber or bfq.</source>
        <translation>Ordem dos pedidos ao disco: none, mq-deadline, kyber ou bfq.</translation>
    </message>
    <message>
        <source>Disk drivers</source>
        <translation>Controladores de disco</translation>
    </message>
    <message>
        <source>NVMe, SATA, SCSI, MMC and virtio drivers.</source>
        <translation>Controladores NVMe, SATA, SCSI, MMC e virtio.</translation>
    </message>
    <message>
        <source>Network drivers</source>
        <translation>Controladores de rede</translation>
    </message>
    <message>
        <source>Ethernet, Wi-Fi and virtual interfaces.</source>
        <translation>Ethernet, Wi-Fi e interfaces virtuais.</translation>
    </message>
    <message>
        <source>Direct Rendering Manager: displays and graphics processors.</source>
        <translation>Direct Rendering Manager: ecrãs e processadores gráficos.</translation>
    </message>
    <message>
        <source>Buses and sensors</source>
        <translation>Barramentos e sensores</translation>
    </message>
    <message>
        <source>PCI Express, USB controllers, IOMMU and temperature sensors.</source>
        <translation>PCI Express, controladores USB, IOMMU e sensores de temperatura.</translation>
    </message>
    <message>
        <source>Cores, threads, registers and caches.</source>
        <translation>Núcleos, threads, registos e caches.</translation>
    </message>
    <message>
        <source>Physical memory, address translation and TLB.</source>
        <translation>Memória física, tradução de endereços e TLB.</translation>
    </message>
    <message>
        <source>Disks</source>
        <translation>Discos</translation>
    </message>
    <message>
        <source>Physical storage devices.</source>
        <translation>Dispositivos de armazenamento físico.</translation>
    </message>
    <message>
        <source>Network adapters</source>
        <translation>Adaptadores de rede</translation>
    </message>
    <message>
        <source>Physical network devices and their traffic.</source>
        <translation>Dispositivos de rede físicos e o respetivo tráfego.</translation>
    </message>
    <message>
        <source>GPU and inputs</source>
        <translation>GPU e entradas</translation>
    </message>
    <message>
        <source>Graphics processors and input devices.</source>
        <translation>Processadores gráficos e dispositivos de entrada.</translation>
    </message>
    <message>
        <source>modprobe refused the operation.</source>
        <translation>O modprobe recusou a operação.</translation>
    </message>
    <message>
        <source>Invalid module name.</source>
        <translation>Nome de módulo inválido.</translation>
    </message>
    <message>
        <source>Invalid module parameter: %1</source>
        <translation>Parâmetro de módulo inválido: %1</translation>
    </message>
    <message>
        <source>Invalid parameter name: %1</source>
        <translation>Nome de parâmetro inválido: %1</translation>
    </message>
    <message>
        <source>The value of %1 must be a single line that is not empty.</source>
        <translation>O valor de %1 tem de ser uma única linha não vazia.</translation>
    </message>
    <message>
        <source>%1 expects a whole number, not &quot;%2&quot;.</source>
        <translation>%1 espera um número inteiro, não &quot;%2&quot;.</translation>
    </message>
    <message>
        <source>%1 must be between %2 and %3.</source>
        <translation>%1 tem de estar entre %2 e %3.</translation>
    </message>
    <message>
        <source>%1 only accepts 0 or 1.</source>
        <translation>%1 só aceita 0 ou 1.</translation>
    </message>
    <message>
        <source>%1 only accepts: %2.</source>
        <translation>%1 só aceita: %2.</translation>
    </message>
    <message>
        <source>The process is not identified.</source>
        <translation>O processo não está identificado.</translation>
    </message>
    <message>
        <source>The nice value must be between -20 and 19.</source>
        <translation>O valor nice tem de estar entre -20 e 19.</translation>
    </message>
    <message>
        <source>The real-time priority must be between 1 and 99.</source>
        <translation>A prioridade de tempo real tem de estar entre 1 e 99.</translation>
    </message>
    <message>
        <source>SCHED_DEADLINE needs: 1024 ns ≤ runtime ≤ deadline ≤ period.</source>
        <translation>SCHED_DEADLINE requer: 1024 ns ≤ runtime ≤ deadline ≤ period.</translation>
    </message>
    <message>
        <source>SCHED_DEADLINE applies to a single thread.</source>
        <translation>SCHED_DEADLINE aplica-se a uma única thread.</translation>
    </message>
    <message>
        <source>The kernel does not accept an affinity with SCHED_DEADLINE.</source>
        <translation>O kernel não aceita uma afinidade com SCHED_DEADLINE.</translation>
    </message>
    <message>
        <source>This scheduling policy cannot be selected.</source>
        <translation>Esta política de escalonamento não pode ser selecionada.</translation>
    </message>
    <message>
        <source>The process %1 does not exist anymore.</source>
        <translation>O processo %1 já não existe.</translation>
    </message>
    <message>
        <source>The processors of the task %1 could not be changed: %2</source>
        <translation>Não foi possível alterar os processadores da tarefa %1: %2</translation>
    </message>
    <message>
        <source>The policy of the task %1 could not be changed: %2</source>
        <translation>Não foi possível alterar a política da tarefa %1: %2</translation>
    </message>
    <message>
        <source>%1 is not in the list of the settings that can be changed.</source>
        <translation>%1 não está na lista das definições que podem ser alteradas.</translation>
    </message>
    <message>
        <source>Unknown transaction: %1</source>
        <translation>Transação desconhecida: %1</translation>
    </message>
    <message>
        <source>The transaction %1 is damaged.</source>
        <translation>A transação %1 está danificada.</translation>
    </message>
    <message>
        <source>The number of changes is not valid.</source>
        <translation>O número de alterações não é válido.</translation>
    </message>
    <message>
        <source>%1 is protected, because it can run programs as root or has no lasting value.</source>
        <translation>%1 está protegido, porque pode executar programas como root ou não tem um valor duradouro.</translation>
    </message>
    <message>
        <source>%1 cannot be kept after a reboot, because its name can change.</source>
        <translation>%1 não pode ser mantido após um reinício, porque o nome pode mudar.</translation>
    </message>
    <message>
        <source>%1 appears twice.</source>
        <translation>%1 aparece duas vezes.</translation>
    </message>
    <message>
        <source>The kernel ignored the new value of %1.</source>
        <translation>O kernel ignorou o novo valor de %1.</translation>
    </message>
    <message>
        <source>The previous values could not all be restored: %1</source>
        <translation>Não foi possível repor todos os valores anteriores: %1</translation>
    </message>
    <message>
        <source>This transaction was already undone.</source>
        <translation>Esta transação já foi anulada.</translation>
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
        <translation>Aviso</translation>
    </message>
    <message>
        <source>Information</source>
        <translation>Informação</translation>
    </message>
    <message>
        <source>Use of the computer</source>
        <translation>Utilização do computador</translation>
    </message>
    <message>
        <source>Apply the settings</source>
        <translation>Aplicar as definições</translation>
    </message>
    <message>
        <source>The changes are applied together, verified and recorded. They can be undone in the history.</source>
        <translation>As alterações são aplicadas em conjunto, verificadas e registadas. Podem ser anuladas no histórico.</translation>
    </message>
    <message>
        <source>High</source>
        <translation>Alto</translation>
    </message>
    <message>
        <source>Medium</source>
        <translation>Médio</translation>
    </message>
    <message>
        <source>Low</source>
        <translation>Baixo</translation>
    </message>
    <message>
        <source>yes</source>
        <translation>sim</translation>
    </message>
    <message>
        <source>no: its name can change</source>
        <translation>não: o nome pode mudar</translation>
    </message>
    <message>
        <source>no: ends with the process</source>
        <translation>não: termina com o processo</translation>
    </message>
    <message>
        <source>Setting</source>
        <translation>Definição</translation>
    </message>
    <message>
        <source>Current</source>
        <translation>Atual</translation>
    </message>
    <message>
        <source>New</source>
        <translation>Novo</translation>
    </message>
    <message>
        <source>Risk</source>
        <translation>Risco</translation>
    </message>
    <message>
        <source>Can be kept</source>
        <translation>Pode manter-se</translation>
    </message>
    <message>
        <source>Attention: one of these settings cannot be undone before the next reboot.</source>
        <translation>Atenção: uma destas definições não pode ser anulada antes do próximo reinício.</translation>
    </message>
    <message>
        <source>Keep these settings after a reboot</source>
        <translation>Manter estas definições após um reinício</translation>
    </message>
    <message>
        <source>Writes them to /etc/sysctl.d and /etc/tmpfiles.d. Try them for some time first.</source>
        <translation>Escreve-as em /etc/sysctl.d e /etc/tmpfiles.d. Experimente-as primeiro durante algum tempo.</translation>
    </message>
    <message>
        <source>Apply</source>
        <translation>Aplicar</translation>
    </message>
    <message>
        <source>The settings were applied.</source>
        <translation>As definições foram aplicadas.</translation>
    </message>
    <message>
        <source>Scheduling of %1</source>
        <translation>Escalonamento de %1</translation>
    </message>
    <message>
        <source>Every thread of the process</source>
        <translation>Todas as threads do processo</translation>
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
        <translation>Prioridade de tempo real</translation>
    </message>
    <message>
        <source>Runtime</source>
        <translation>Tempo de execução</translation>
    </message>
    <message>
        <source>Deadline</source>
        <translation>Prazo</translation>
    </message>
    <message>
        <source>Period</source>
        <translation>Período</translation>
    </message>
    <message>
        <source>Allowed CPUs</source>
        <translation>CPU permitidos</translation>
    </message>
    <message>
        <source>Fair sharing between ordinary tasks.</source>
        <translation>Partilha justa entre tarefas normais.</translation>
    </message>
    <message>
        <source>For long computations: fewer preemptions, and slower reactions.</source>
        <translation>Para cálculos longos: menos preempções, e reações mais lentas.</translation>
    </message>
    <message>
        <source>Runs only when nothing else needs the processor.</source>
        <translation>Só executa quando nada mais precisa do processador.</translation>
    </message>
    <message>
        <source>Real time: runs until it sleeps. An endless loop freezes its processor.</source>
        <translation>Tempo real: executa até adormecer. Um ciclo infinito bloqueia o processador.</translation>
    </message>
    <message>
        <source>Real time: tasks of the same priority take turns.</source>
        <translation>Tempo real: as tarefas da mesma prioridade alternam entre si.</translation>
    </message>
    <message>
        <source>Real time: the kernel guarantees the runtime in each period, and refuses an impossible load.</source>
        <translation>Tempo real: o kernel garante o tempo de execução em cada período, e recusa uma carga impossível.</translation>
    </message>
    <message>
        <source>The list of CPUs is not valid. Example: 0-3,8</source>
        <translation>A lista de CPU não é válida. Exemplo: 0-3,8</translation>
    </message>
    <message>
        <source>The scheduling was changed until the process ends.</source>
        <translation>O escalonamento foi alterado até o processo terminar.</translation>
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
        <translation>Acerca do Linux Kernel Explorer</translation>
    </message>
    <message>
        <source>Version %1</source>
        <translation>Versão %1</translation>
    </message>
    <message>
        <source>Observes, analyzes and tunes the Linux kernel.</source>
        <translation>Observa, analisa e ajusta o kernel Linux.</translation>
    </message>
    <message>
        <source>Source code on GitHub</source>
        <translation>Código-fonte no GitHub</translation>
    </message>
    <message>
        <source>MIT license</source>
        <translation>Licença MIT</translation>
    </message>
    <message>
        <source>Tux, the Linux mascot, was drawn by Larry Ewing with The GIMP.</source>
        <translation>Tux, a mascote do Linux, foi desenhado por Larry Ewing com The GIMP.</translation>
    </message>
</context>
<context>
    <name>lke::AuditPage</name>
    <message>
        <source>System audit</source>
        <translation>Auditoria do sistema</translation>
    </message>
    <message>
        <source>Looks at the processes, the memory, the disks and the network, then proposes settings adapted to this computer.</source>
        <translation>Analisa os processos, a memória, os discos e a rede, e depois propõe definições adaptadas a este computador.</translation>
    </message>
    <message>
        <source>Setting</source>
        <translation>Definição</translation>
    </message>
    <message>
        <source>Current</source>
        <translation>Atual</translation>
    </message>
    <message>
        <source>Proposed</source>
        <translation>Proposto</translation>
    </message>
    <message>
        <source>Kept after a reboot</source>
        <translation>Mantido após reinício</translation>
    </message>
    <message>
        <source>Apply the selection…</source>
        <translation>Aplicar a seleção…</translation>
    </message>
    <message>
        <source>Audit again</source>
        <translation>Auditar de novo</translation>
    </message>
    <message>
        <source>Repeats the audit with the present activity</source>
        <translation>Repete a auditoria com a atividade atual</translation>
    </message>
    <message>
        <source>Recommendation</source>
        <translation>Recomendação</translation>
    </message>
    <message>
        <source>Measured</source>
        <translation>Medido</translation>
    </message>
    <message>
        <source>Recommendations</source>
        <translation>Recomendações</translation>
    </message>
    <message>
        <source>Nothing is changed without your confirmation. You can choose to keep the settings after a reboot.</source>
        <translation>Nada é alterado sem a sua confirmação. Pode optar por manter as definições após um reinício.</translation>
    </message>
    <message>
        <source>Audit in progress…</source>
        <translation>Auditoria em curso…</translation>
    </message>
    <message>
        <source>%1 recommendations, %2 of which can be applied here.</source>
        <translation>%1 recomendações, das quais %2 podem ser aplicadas aqui.</translation>
    </message>
    <message>
        <source>possible</source>
        <translation>possível</translation>
    </message>
    <message>
        <source>impossible: its name can change</source>
        <translation>impossível: o nome pode mudar</translation>
    </message>
    <message>
        <source>Process %1</source>
        <translation>Processo %1</translation>
    </message>
    <message>
        <source>until the process ends</source>
        <translation>até o processo terminar</translation>
    </message>
</context>
<context>
    <name>lke::BottlenecksPage</name>
    <message>
        <source>Bottlenecks</source>
        <translation>Estrangulamentos</translation>
    </message>
    <message>
        <source>What limits the computer now, for games, for real time and for servers.</source>
        <translation>O que limita agora o computador, para jogos, para tempo real e para servidores.</translation>
    </message>
    <message>
        <source>Resource</source>
        <translation>Recurso</translation>
    </message>
    <message>
        <source>Utilization</source>
        <translation>Utilização</translation>
    </message>
    <message>
        <source>Saturation</source>
        <translation>Saturação</translation>
    </message>
    <message>
        <source>Errors</source>
        <translation>Erros</translation>
    </message>
    <message>
        <source>Check</source>
        <translation>Verificação</translation>
    </message>
    <message>
        <source>State</source>
        <translation>Estado</translation>
    </message>
    <message>
        <source>Advice</source>
        <translation>Conselho</translation>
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
        <translation>Utilização, saturação e erros de cada recurso.</translation>
    </message>
    <message>
        <source>Live analysis</source>
        <translation>Análise em direto</translation>
    </message>
    <message>
        <source>Correct…</source>
        <translation>Corrigir…</translation>
    </message>
    <message>
        <source>Readiness</source>
        <translation>Prontidão</translation>
    </message>
    <message>
        <source>Measures the wake-up latency, the context switches, the memory and the processors for about six seconds. Close the other programs for a reliable result.</source>
        <translation>Mede a latência de despertar, as comutações de contexto, a memória e os processadores durante cerca de seis segundos. Feche os outros programas para um resultado fiável.</translation>
    </message>
    <message>
        <source>Measurements</source>
        <translation>Medições</translation>
    </message>
    <message>
        <source>Limiting factor: %1</source>
        <translation>Fator limitante: %1</translation>
    </message>
    <message>
        <source>No bottleneck at the moment</source>
        <translation>Nenhum estrangulamento neste momento</translation>
    </message>
    <message>
        <source>Open this parameter</source>
        <translation>Abrir este parâmetro</translation>
    </message>
    <message>
        <source>%1 % of the checks are satisfied</source>
        <translation>%1 % das verificações são cumpridas</translation>
    </message>
    <message>
        <source>Wake-up latency, median</source>
        <translation>Latência de despertar, mediana</translation>
    </message>
    <message>
        <source>Wake-up latency, 99 %</source>
        <translation>Latência de despertar, 99 %</translation>
    </message>
    <message>
        <source>A frame lasts 16.7 ms at 60 Hz, and 6.9 ms at 144 Hz.</source>
        <translation>Um fotograma dura 16,7 ms a 60 Hz, e 6,9 ms a 144 Hz.</translation>
    </message>
    <message>
        <source>Wake-up latency, maximum</source>
        <translation>Latência de despertar, máxima</translation>
    </message>
    <message>
        <source>Policy of the measurement</source>
        <translation>Política da medição</translation>
    </message>
    <message>
        <source>Context switch</source>
        <translation>Comutação de contexto</translation>
    </message>
    <message>
        <source>Memory copy, one thread</source>
        <translation>Cópia de memória, uma thread</translation>
    </message>
    <message>
        <source>Speed with %1 threads</source>
        <translation>Velocidade com %1 threads</translation>
    </message>
    <message>
        <source>%1 times one thread</source>
        <translation>%1 vezes uma thread</translation>
    </message>
</context>
<context>
    <name>lke::Chart</name>
    <message>
        <source>Waiting for data</source>
        <translation>Espera por dados</translation>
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
        <translation>Nós de /dev: o controlador por trás de cada um, e as regras udev que o configuram.</translation>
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
        <translation>Proprietário</translation>
    </message>
    <message>
        <source>Mode</source>
        <translation>Modo</translation>
    </message>
    <message>
        <source>Rule</source>
        <translation>Regra</translation>
    </message>
    <message>
        <source>Applies</source>
        <translation>Aplica-se</translation>
    </message>
    <message>
        <source>Content</source>
        <translation>Conteúdo</translation>
    </message>
    <message>
        <source>Open the module</source>
        <translation>Abrir o módulo</translation>
    </message>
    <message>
        <source>Refresh</source>
        <translation>Atualizar</translation>
    </message>
    <message>
        <source>udev rules</source>
        <translation>Regras udev</translation>
    </message>
    <message>
        <source>udev properties</source>
        <translation>Propriedades udev</translation>
    </message>
    <message>
        <source>block</source>
        <translation>bloco</translation>
    </message>
    <message>
        <source>character</source>
        <translation>carácter</translation>
    </message>
    <message>
        <source>built in the kernel, or virtual device</source>
        <translation>incluído no kernel, ou dispositivo virtual</translation>
    </message>
    <message>
        <source>The major number selects the driver, and the minor number the device.</source>
        <translation>O número major seleciona o controlador, e o número minor o dispositivo.</translation>
    </message>
    <message>
        <source>Links</source>
        <translation>Ligações</translation>
    </message>
    <message>
        <source>yes</source>
        <translation>sim</translation>
    </message>
    <message>
        <source>perhaps</source>
        <translation>talvez</translation>
    </message>
    <message>
        <source>One condition runs a program or depends on the event: only udev can evaluate it.</source>
        <translation>Uma condição executa um programa ou depende do evento: só o udev a pode avaliar.</translation>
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
        <translation>Percorra /proc e /sys: cada ficheiro é explicado, e as alterações são realçadas.</translation>
    </message>
    <message>
        <source>Result</source>
        <translation>Resultado</translation>
    </message>
    <message>
        <source>Follow the changes</source>
        <translation>Seguir as alterações</translation>
    </message>
    <message>
        <source>Change this parameter</source>
        <translation>Alterar este parâmetro</translation>
    </message>
    <message>
        <source>Open this parameter</source>
        <translation>Abrir este parâmetro</translation>
    </message>
    <message>
        <source>Surprise me</source>
        <translation>Surpreenda-me</translation>
    </message>
    <message>
        <source>Shows a file that you may not know</source>
        <translation>Mostra um ficheiro que talvez não conheça</translation>
    </message>
    <message>
        <source>Path</source>
        <translation>Caminho</translation>
    </message>
    <message>
        <source>Find a name below the selected directory</source>
        <translation>Procurar um nome no diretório selecionado</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>Pesquisar</translation>
    </message>
    <message>
        <source>Directories</source>
        <translation>Diretórios</translation>
    </message>
    <message>
        <source>Processes and state of the kernel</source>
        <translation>Processos e estado do kernel</translation>
    </message>
    <message>
        <source>Devices, drivers and modules</source>
        <translation>Dispositivos, controladores e módulos</translation>
    </message>
    <message>
        <source>What is it?</source>
        <translation>O que é?</translation>
    </message>
    <message>
        <source>%1 does not exist on this computer.</source>
        <translation>%1 não existe neste computador.</translation>
    </message>
    <message>
        <source>No explanation is available for this file.</source>
        <translation>Não há explicação disponível para este ficheiro.</translation>
    </message>
    <message>
        <source>Directory, %1 entries</source>
        <translation>Diretório, %1 entradas</translation>
    </message>
    <message>
        <source>%1 read, mode %2%3</source>
        <translation>%1 lidos, modo %2%3</translation>
    </message>
    <message>
        <source>, shortened</source>
        <translation>, abreviado</translation>
    </message>
    <message>
        <source>Search in %1…</source>
        <translation>Pesquisar em %1…</translation>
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
        <translation>Todos os componentes que o kernel conhece, com o respetivo controlador e módulo.</translation>
    </message>
    <message>
        <source>Open the module</source>
        <translation>Abrir o módulo</translation>
    </message>
    <message>
        <source>Explore in /sys</source>
        <translation>Explorar em /sys</translation>
    </message>
    <message>
        <source>By component</source>
        <translation>Por componente</translation>
    </message>
    <message>
        <source>By kernel module</source>
        <translation>Por módulo do kernel</translation>
    </message>
    <message>
        <source>Grouping</source>
        <translation>Agrupamento</translation>
    </message>
    <message>
        <source>Export</source>
        <translation>Exportar</translation>
    </message>
    <message>
        <source>Saves the complete inventory as Markdown</source>
        <translation>Guarda o inventário completo em Markdown</translation>
    </message>
    <message>
        <source>Read the firmware tables</source>
        <translation>Ler as tabelas do firmware</translation>
    </message>
    <message>
        <source>The memory slots and serial numbers need administrator rights</source>
        <translation>As ranhuras de memória e os números de série requerem direitos de administrador</translation>
    </message>
    <message>
        <source>Search in the names and properties</source>
        <translation>Pesquisar nos nomes e propriedades</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>Pesquisar</translation>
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
        <translation>Endereço</translation>
    </message>
    <message>
        <source>The file could not be written.</source>
        <translation>Não foi possível escrever o ficheiro.</translation>
    </message>
    <message>
        <source>Without driver</source>
        <translation>Sem controlador</translation>
    </message>
    <message>
        <source>%1 (built in the kernel)</source>
        <translation>%1 (incluído no kernel)</translation>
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
        <translation>Mapa do kernel</translation>
    </message>
</context>
<context>
    <name>lke::LogPage</name>
    <message>
        <source>Kernel log</source>
        <translation>Registo do kernel</translation>
    </message>
    <message>
        <source>Messages in real time, as dmesg -w, and messages of the boot.</source>
        <translation>Mensagens em tempo real, como dmesg -w, e mensagens do arranque.</translation>
    </message>
    <message>
        <source>Pause</source>
        <translation>Pausa</translation>
    </message>
    <message>
        <source>Stops the scrolling</source>
        <translation>Para o deslocamento</translation>
    </message>
    <message>
        <source>Time (s)</source>
        <translation>Tempo (s)</translation>
    </message>
    <message>
        <source>Level</source>
        <translation>Nível</translation>
    </message>
    <message>
        <source>Source</source>
        <translation>Origem</translation>
    </message>
    <message>
        <source>Recognized</source>
        <translation>Reconhecido</translation>
    </message>
    <message>
        <source>Message</source>
        <translation>Mensagem</translation>
    </message>
    <message>
        <source>Live</source>
        <translation>Em direto</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>Pesquisar</translation>
    </message>
    <message>
        <source>word, &quot;exact words&quot;, -excluded, /regular expression/, level&lt;=warn, source:usb, is:oom, after:12.5, before:60</source>
        <translation>palavra, &quot;palavras exatas&quot;, -excluída, /expressão regular/, level&lt;=warn, source:usb, is:oom, after:12.5, before:60</translation>
    </message>
    <message>
        <source>Errors</source>
        <translation>Erros</translation>
    </message>
    <message>
        <source>Warnings</source>
        <translation>Avisos</translation>
    </message>
    <message>
        <source>Out of memory</source>
        <translation>Sem memória</translation>
    </message>
    <message>
        <source>Firmware</source>
        <translation>Firmware</translation>
    </message>
    <message>
        <source>Denied</source>
        <translation>Recusados</translation>
    </message>
    <message>
        <source>Everything</source>
        <translation>Tudo</translation>
    </message>
    <message>
        <source>The kernel log is reserved to the administrator on this computer. Add your account to the group adm or systemd-journal, or run this program as an administrator.</source>
        <translation>Neste computador, o registo do kernel está reservado ao administrador. Acrescente a sua conta ao grupo adm ou systemd-journal, ou execute este programa como administrador.</translation>
    </message>
</context>
<context>
    <name>lke::MainWindow</name>
    <message>
        <source>Overview</source>
        <translation>Visão geral</translation>
    </message>
    <message>
        <source>System audit</source>
        <translation>Auditoria do sistema</translation>
    </message>
    <message>
        <source>Bottlenecks</source>
        <translation>Estrangulamentos</translation>
    </message>
    <message>
        <source>Performance</source>
        <translation>Desempenho</translation>
    </message>
    <message>
        <source>Processes</source>
        <translation>Processos</translation>
    </message>
    <message>
        <source>Scheduler</source>
        <translation>Escalonador</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>Memória</translation>
    </message>
    <message>
        <source>Tuning</source>
        <translation>Afinação</translation>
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
        <translation>Registo do kernel</translation>
    </message>
    <message>
        <source>Tracing</source>
        <translation>Rastreio</translation>
    </message>
    <message>
        <source>Security</source>
        <translation>Segurança</translation>
    </message>
    <message>
        <source>Settings</source>
        <translation>Definições</translation>
    </message>
    <message>
        <source>Navigation</source>
        <translation>Navegação</translation>
    </message>
    <message>
        <source>About</source>
        <translation>Acerca</translation>
    </message>
    <message>
        <source>Version, license and source code</source>
        <translation>Versão, licença e código-fonte</translation>
    </message>
</context>
<context>
    <name>lke::MemoryPage</name>
    <message>
        <source>Memory</source>
        <translation>Memória</translation>
    </message>
    <message>
        <source>Physical memory, virtual memory, MMU and allocators of the kernel.</source>
        <translation>Memória física, memória virtual, MMU e alocadores do kernel.</translation>
    </message>
    <message>
        <source>Node</source>
        <translation>Nó</translation>
    </message>
    <message>
        <source>Zone</source>
        <translation>Zona</translation>
    </message>
    <message>
        <source>Free</source>
        <translation>Livre</translation>
    </message>
    <message>
        <source>Largest block</source>
        <translation>Maior bloco</translation>
    </message>
    <message>
        <source>Fragmentation for 2 MiB</source>
        <translation>Fragmentação para 2 MiB</translation>
    </message>
    <message>
        <source>Free blocks by size (4 KiB, 8 KiB, …)</source>
        <translation>Blocos livres por tamanho (4 KiB, 8 KiB, …)</translation>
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
        <translation>Utilizador</translation>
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
        <translation>Objetos ativos</translation>
    </message>
    <message>
        <source>Objects</source>
        <translation>Objetos</translation>
    </message>
    <message>
        <source>Object size</source>
        <translation>Tamanho do objeto</translation>
    </message>
    <message>
        <source>Read as administrator</source>
        <translation>Ler como administrador</translation>
    </message>
    <message>
        <source>Use of the physical memory</source>
        <translation>Utilização da memória física</translation>
    </message>
    <message>
        <source>Activity</source>
        <translation>Atividade</translation>
    </message>
    <message>
        <source>Virtual memory and swap</source>
        <translation>Memória virtual e swap</translation>
    </message>
    <message>
        <source>MMU and pages</source>
        <translation>MMU e páginas</translation>
    </message>
    <message>
        <source>Buddy allocator</source>
        <translation>Alocador buddy</translation>
    </message>
    <message>
        <source>The kernel needs contiguous blocks. A high fragmentation prevents huge pages.</source>
        <translation>O kernel precisa de blocos contíguos. Uma fragmentação elevada impede as huge pages.</translation>
    </message>
    <message>
        <source>Synthesis</source>
        <translation>Síntese</translation>
    </message>
    <message>
        <source>Refresh</source>
        <translation>Atualizar</translation>
    </message>
    <message>
        <source>Processes</source>
        <translation>Processos</translation>
    </message>
    <message>
        <source>Caches of the objects of the kernel: inodes, directory entries, sockets… Only the administrator can read them.</source>
        <translation>Caches dos objetos do kernel: inodes, entradas de diretório, sockets… Só o administrador as pode ler.</translation>
    </message>
    <message>
        <source>Kernel objects</source>
        <translation>Objetos do kernel</translation>
    </message>
    <message>
        <source>Programs</source>
        <translation>Programas</translation>
    </message>
    <message>
        <source>Files in cache</source>
        <translation>Ficheiros em cache</translation>
    </message>
    <message>
        <source>Shared memory</source>
        <translation>Memória partilhada</translation>
    </message>
    <message>
        <source>Buffers</source>
        <translation>Buffers</translation>
    </message>
    <message>
        <source>Page tables</source>
        <translation>Tabelas de páginas</translation>
    </message>
    <message>
        <source>Kernel stacks</source>
        <translation>Pilhas do kernel</translation>
    </message>
    <message>
        <source>Available</source>
        <translation>Disponível</translation>
    </message>
    <message>
        <source>Total</source>
        <translation>Total</translation>
    </message>
    <message>
        <source>Page faults</source>
        <translation>Falhas de página</translation>
    </message>
    <message>
        <source>Normal: the memory is given at the first access.</source>
        <translation>Normal: a memória é atribuída no primeiro acesso.</translation>
    </message>
    <message>
        <source>Major faults</source>
        <translation>Falhas major</translation>
    </message>
    <message>
        <source>The page had to be read from a disk.</source>
        <translation>A página teve de ser lida de um disco.</translation>
    </message>
    <message>
        <source>Read from the swap</source>
        <translation>Lido do swap</translation>
    </message>
    <message>
        <source>Written to the swap</source>
        <translation>Escrito no swap</translation>
    </message>
    <message>
        <source>Waiting to be written</source>
        <translation>A aguardar escrita</translation>
    </message>
    <message>
        <source>Pressure, 10 s</source>
        <translation>Pressão, 10 s</translation>
    </message>
    <message>
        <source>not available</source>
        <translation>não disponível</translation>
    </message>
    <message>
        <source>Processes killed (OOM)</source>
        <translation>Processos terminados (OOM)</translation>
    </message>
    <message>
        <source>Since the boot.</source>
        <translation>Desde o arranque.</translation>
    </message>
    <message>
        <source>Swap used</source>
        <translation>Swap em uso</translation>
    </message>
    <message>
        <source>Also in memory</source>
        <translation>Também na memória</translation>
    </message>
    <message>
        <source>Promised memory</source>
        <translation>Memória prometida</translation>
    </message>
    <message>
        <source>Memory that the programs asked for, and the limit when vm.overcommit_memory is 2.</source>
        <translation>Memória que os programas pediram, e o limite quando vm.overcommit_memory é 2.</translation>
    </message>
    <message>
        <source>vmalloc</source>
        <translation>vmalloc</translation>
    </message>
    <message>
        <source>Active / inactive programs</source>
        <translation>Programas ativos / inativos</translation>
    </message>
    <message>
        <source>Active / inactive files</source>
        <translation>Ficheiros ativos / inativos</translation>
    </message>
    <message>
        <source>Locked</source>
        <translation>Bloqueada</translation>
    </message>
    <message>
        <source>Address sizes</source>
        <translation>Tamanhos de endereço</translation>
    </message>
    <message>
        <source>The virtual size gives the number of levels: 48 bits use 4 levels, and 57 bits use 5.</source>
        <translation>O tamanho virtual indica o número de níveis: 48 bits usam 4 níveis, e 57 bits usam 5.</translation>
    </message>
    <message>
        <source>TLB</source>
        <translation>TLB</translation>
    </message>
    <message>
        <source>Mapped with 4 KiB</source>
        <translation>Mapeada com 4 KiB</translation>
    </message>
    <message>
        <source>Linear mapping of the physical memory by the kernel. Larger pages need fewer TLB entries.</source>
        <translation>Mapeamento linear da memória física pelo kernel. Páginas maiores precisam de menos entradas na TLB.</translation>
    </message>
    <message>
        <source>Mapped with 2 MiB</source>
        <translation>Mapeada com 2 MiB</translation>
    </message>
    <message>
        <source>Mapped with 1 GiB</source>
        <translation>Mapeada com 1 GiB</translation>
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
        <translation>%1, das quais %2 livres</translation>
    </message>
    <message>
        <source>Reading…</source>
        <translation>A ler…</translation>
    </message>
    <message>
        <source>Real use of these processes (sum of the PSS): %1. %2 processes of other users are not readable.</source>
        <translation>Utilização real destes processos (soma dos PSS): %1. %2 processos de outros utilizadores não são legíveis.</translation>
    </message>
</context>
<context>
    <name>lke::ModuleGraph</name>
    <message>
        <source>Dependency graph</source>
        <translation>Grafo de dependências</translation>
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
        <translation>Módulos carregados, com os respetivos parâmetros e dependências.</translation>
    </message>
    <message>
        <source>Module</source>
        <translation>Módulo</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Tamanho</translation>
    </message>
    <message>
        <source>Uses</source>
        <translation>Utilizações</translation>
    </message>
    <message>
        <source>Needs</source>
        <translation>Requer</translation>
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
        <translation>Parâmetro</translation>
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
        <translation>Alterável</translation>
    </message>
    <message>
        <source>Description</source>
        <translation>Descrição</translation>
    </message>
    <message>
        <source>Every module</source>
        <translation>Todos os módulos</translation>
    </message>
    <message>
        <source>Refresh</source>
        <translation>Atualizar</translation>
    </message>
    <message>
        <source>Load a module…</source>
        <translation>Carregar um módulo…</translation>
    </message>
    <message>
        <source>Unload…</source>
        <translation>Descarregar…</translation>
    </message>
    <message>
        <source>An arrow goes from a module to the one it needs. Drag to move, use the wheel to zoom, and double-click to select.</source>
        <translation>Uma seta vai de um módulo para aquele de que precisa. Arraste para mover, use a roda para ampliar, e faça duplo clique para selecionar.</translation>
    </message>
    <message>
        <source>Dependency graph</source>
        <translation>Grafo de dependências</translation>
    </message>
    <message>
        <source>Parameters</source>
        <translation>Parâmetros</translation>
    </message>
    <message>
        <source>Information</source>
        <translation>Informação</translation>
    </message>
    <message>
        <source>O: outside of the kernel tree, P: proprietary, E: not signed</source>
        <translation>O: fora da árvore do kernel, P: proprietário, E: não assinado</translation>
    </message>
    <message>
        <source>while loaded</source>
        <translation>com o módulo carregado</translation>
    </message>
    <message>
        <source>at the load</source>
        <translation>no carregamento</translation>
    </message>
    <message>
        <source>File</source>
        <translation>Ficheiro</translation>
    </message>
    <message>
        <source>Version</source>
        <translation>Versão</translation>
    </message>
    <message>
        <source>License</source>
        <translation>Licença</translation>
    </message>
    <message>
        <source>Author</source>
        <translation>Autor</translation>
    </message>
    <message>
        <source>Signed by</source>
        <translation>Assinado por</translation>
    </message>
    <message>
        <source>Firmware</source>
        <translation>Firmware</translation>
    </message>
    <message>
        <source>Load options</source>
        <translation>Opções de carregamento</translation>
    </message>
    <message>
        <source>Devices</source>
        <translation>Dispositivos</translation>
    </message>
    <message>
        <source>Load a module</source>
        <translation>Carregar um módulo</translation>
    </message>
    <message>
        <source>Name of the module, then its parameters if necessary:</source>
        <translation>Nome do módulo, seguido dos parâmetros se necessário:</translation>
    </message>
    <message>
        <source>%1 is in use, so the kernel would refuse.</source>
        <translation>%1 está em uso, pelo que o kernel recusaria.</translation>
    </message>
    <message>
        <source>Unload a module</source>
        <translation>Descarregar um módulo</translation>
    </message>
    <message>
        <source>The devices driven by %1 will stop working until the module is loaded again.</source>
        <translation>Os dispositivos controlados por %1 deixarão de funcionar até o módulo ser carregado de novo.</translation>
    </message>
</context>
<context>
    <name>lke::OverviewPage</name>
    <message>
        <source>Overview</source>
        <translation>Visão geral</translation>
    </message>
    <message>
        <source>Map of the running kernel. Select a brick to inspect it, and double-click to open its page.</source>
        <translation>Mapa do kernel em execução. Selecione um bloco para o inspecionar, e faça duplo clique para abrir a respetiva página.</translation>
    </message>
    <message>
        <source>Processor</source>
        <translation>Processador</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>Memória</translation>
    </message>
    <message>
        <source>Busiest disk</source>
        <translation>Disco mais ocupado</translation>
    </message>
    <message>
        <source>Graphics</source>
        <translation>Gráficos</translation>
    </message>
    <message>
        <source>Context switches</source>
        <translation>Comutações de contexto</translation>
    </message>
    <message>
        <source>Limiting factor</source>
        <translation>Fator limitante</translation>
    </message>
    <message>
        <source>Kernel sources: %1</source>
        <translation>Código-fonte do kernel: %1</translation>
    </message>
    <message>
        <source>Details</source>
        <translation>Detalhes</translation>
    </message>
    <message>
        <source>Parameters</source>
        <translation>Parâmetros</translation>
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
        <translation>não detetado</translation>
    </message>
    <message>
        <source>%1 running</source>
        <translation>%1 em execução</translation>
    </message>
    <message>
        <source>no bottleneck</source>
        <translation>sem estrangulamentos</translation>
    </message>
    <message>
        <source>%1 bottleneck(s)</source>
        <translation>%1 estrangulamento(s)</translation>
    </message>
</context>
<context>
    <name>lke::PerformancePage</name>
    <message>
        <source>Performance</source>
        <translation>Desempenho</translation>
    </message>
    <message>
        <source>Live activity of the processors, the memory, the disks, the network and the graphics.</source>
        <translation>Atividade em direto dos processadores, da memória, dos discos, da rede e dos gráficos.</translation>
    </message>
    <message>
        <source>Processor</source>
        <translation>Processador</translation>
    </message>
    <message>
        <source>User</source>
        <translation>Utilizador</translation>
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
        <translation>Pressão: tempo perdido à espera</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>Memória</translation>
    </message>
    <message>
        <source>Disk</source>
        <translation>Disco</translation>
    </message>
    <message>
        <source>Used</source>
        <translation>Em uso</translation>
    </message>
    <message>
        <source>Swap</source>
        <translation>Swap</translation>
    </message>
    <message>
        <source>Scheduler and interrupts</source>
        <translation>Escalonador e interrupções</translation>
    </message>
    <message>
        <source>Context switches</source>
        <translation>Comutações de contexto</translation>
    </message>
    <message>
        <source>Interrupts</source>
        <translation>Interrupções</translation>
    </message>
    <message>
        <source>Disk throughput</source>
        <translation>Débito do disco</translation>
    </message>
    <message>
        <source>Read</source>
        <translation>Leitura</translation>
    </message>
    <message>
        <source>Write</source>
        <translation>Escrita</translation>
    </message>
    <message>
        <source>Disk latency</source>
        <translation>Latência do disco</translation>
    </message>
    <message>
        <source>Slowest disk</source>
        <translation>Disco mais lento</translation>
    </message>
    <message>
        <source>Network throughput</source>
        <translation>Débito da rede</translation>
    </message>
    <message>
        <source>Received</source>
        <translation>Recebido</translation>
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
        <translation>Carga de cada processador</translation>
    </message>
    <message>
        <source>Temperatures</source>
        <translation>Temperaturas</translation>
    </message>
    <message>
        <source>Live</source>
        <translation>Em direto</translation>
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
        <translation>Último dia</translation>
    </message>
    <message>
        <source>Last week</source>
        <translation>Última semana</translation>
    </message>
    <message>
        <source>Period</source>
        <translation>Período</translation>
    </message>
    <message>
        <source>Load</source>
        <translation>Carga</translation>
    </message>
    <message>
        <source>Throughput</source>
        <translation>Débito</translation>
    </message>
    <message>
        <source>Network</source>
        <translation>Rede</translation>
    </message>
    <message>
        <source>History</source>
        <translation>Histórico</translation>
    </message>
</context>
<context>
    <name>lke::ProcessesPage</name>
    <message>
        <source>Processes</source>
        <translation>Processos</translation>
    </message>
    <message>
        <source>Activity, scheduling and memory of every process.</source>
        <translation>Atividade, escalonamento e memória de cada processo.</translation>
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
        <translation>Utilizador</translation>
    </message>
    <message>
        <source>CPU %</source>
        <translation>CPU %</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>Memória</translation>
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
        <translation>Estado</translation>
    </message>
    <message>
        <source>Policy</source>
        <translation>Política</translation>
    </message>
    <message>
        <source>Priority</source>
        <translation>Prioridade</translation>
    </message>
    <message>
        <source>Switches/s</source>
        <translation>Comut./s</translation>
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
        <translation>Endereço</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Tamanho</translation>
    </message>
    <message>
        <source>Shared clean</source>
        <translation>Partilhadas limpas</translation>
    </message>
    <message>
        <source>Shared dirty</source>
        <translation>Partilhadas sujas</translation>
    </message>
    <message>
        <source>Private clean</source>
        <translation>Privadas limpas</translation>
    </message>
    <message>
        <source>Private dirty</source>
        <translation>Privadas sujas</translation>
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
        <translation>Permissões</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>Tipo</translation>
    </message>
    <message>
        <source>Mapping</source>
        <translation>Mapeamento</translation>
    </message>
    <message>
        <source>Voluntary switches</source>
        <translation>Comut. voluntárias</translation>
    </message>
    <message>
        <source>Forced switches</source>
        <translation>Comut. forçadas</translation>
    </message>
    <message>
        <source>Allowed CPUs</source>
        <translation>CPU permitidos</translation>
    </message>
    <message>
        <source>Kernel threads</source>
        <translation>Threads do kernel</translation>
    </message>
    <message>
        <source>Read as administrator</source>
        <translation>Ler como administrador</translation>
    </message>
    <message>
        <source>Scheduling…</source>
        <translation>Escalonamento…</translation>
    </message>
    <message>
        <source>Memory summary</source>
        <translation>Resumo da memória</translation>
    </message>
    <message>
        <source>Memory areas</source>
        <translation>Áreas de memória</translation>
    </message>
    <message>
        <source>Scheduling</source>
        <translation>Escalonamento</translation>
    </message>
    <message>
        <source>The MMU walks one table for each level, then adds the offset. Select a memory area, or type an address.</source>
        <translation>A MMU percorre uma tabela por cada nível e depois soma o deslocamento. Selecione uma área de memória, ou escreva um endereço.</translation>
    </message>
    <message>
        <source>Virtual address</source>
        <translation>Endereço virtual</translation>
    </message>
    <message>
        <source>Address translation</source>
        <translation>Tradução de endereços</translation>
    </message>
    <message>
        <source>Nice value</source>
        <translation>Valor nice</translation>
    </message>
    <message>
        <source>From -20, the most favorable, to 19.</source>
        <translation>De -20, o mais favorável, a 19.</translation>
    </message>
    <message>
        <source>Real-time priority</source>
        <translation>Prioridade de tempo real</translation>
    </message>
    <message>
        <source>none</source>
        <translation>nenhum</translation>
    </message>
    <message>
        <source>Last CPU</source>
        <translation>Último CPU</translation>
    </message>
    <message>
        <source>The process waited for something.</source>
        <translation>O processo esperou por algo.</translation>
    </message>
    <message>
        <source>The scheduler took the processor away.</source>
        <translation>O escalonador retirou-lhe o processador.</translation>
    </message>
    <message>
        <source>Total time spent waiting</source>
        <translation>Tempo total passado à espera</translation>
    </message>
    <message>
        <source>Page faults</source>
        <translation>Falhas de página</translation>
    </message>
    <message>
        <source>%1 minor, %2 major</source>
        <translation>%1 minor, %2 major</translation>
    </message>
    <message>
        <source>A kernel thread has no memory of its own.</source>
        <translation>Uma thread do kernel não tem memória própria.</translation>
    </message>
    <message>
        <source>VSS: virtual size</source>
        <translation>VSS: tamanho virtual</translation>
    </message>
    <message>
        <source>Reserved addresses. Most of them may have no memory.</source>
        <translation>Endereços reservados. A maioria pode não ter memória.</translation>
    </message>
    <message>
        <source>RSS: resident size</source>
        <translation>RSS: tamanho residente</translation>
    </message>
    <message>
        <source>Physical memory, with the shared pages counted in full.</source>
        <translation>Memória física, com as páginas partilhadas contadas por inteiro.</translation>
    </message>
    <message>
        <source>PSS: proportional size</source>
        <translation>PSS: tamanho proporcional</translation>
    </message>
    <message>
        <source>Shared pages are divided by the number of processes. The sum over the processes is the real use.</source>
        <translation>As páginas partilhadas são divididas pelo número de processos. A soma dos processos é a utilização real.</translation>
    </message>
    <message>
        <source>USS: unique size</source>
        <translation>USS: tamanho único</translation>
    </message>
    <message>
        <source>Memory that would be freed if the process ended.</source>
        <translation>Memória que seria libertada se o processo terminasse.</translation>
    </message>
    <message>
        <source>Shared clean / dirty</source>
        <translation>Partilhadas limpas / sujas</translation>
    </message>
    <message>
        <source>Private clean / dirty</source>
        <translation>Privadas limpas / sujas</translation>
    </message>
    <message>
        <source>Not backed by a file.</source>
        <translation>Sem ficheiro associado.</translation>
    </message>
    <message>
        <source>mlock(2): never sent to the swap.</source>
        <translation>mlock(2): nunca enviada para o swap.</translation>
    </message>
    <message>
        <source>Peak resident size</source>
        <translation>Pico do tamanho residente</translation>
    </message>
    <message>
        <source>Heap and data</source>
        <translation>Heap e dados</translation>
    </message>
    <message>
        <source>Stack</source>
        <translation>Pilha</translation>
    </message>
    <message>
        <source>Program code</source>
        <translation>Código do programa</translation>
    </message>
    <message>
        <source>Libraries</source>
        <translation>Bibliotecas</translation>
    </message>
    <message>
        <source>Page tables</source>
        <translation>Tabelas de páginas</translation>
    </message>
    <message>
        <source>Memory used by the MMU for this process.</source>
        <translation>Memória usada pela MMU para este processo.</translation>
    </message>
    <message>
        <source>entry %1 (bits %2 to %3)</source>
        <translation>entrada %1 (bits %2 a %3)</translation>
    </message>
    <message>
        <source>Offset in the page</source>
        <translation>Deslocamento na página</translation>
    </message>
    <message>
        <source>State of the page</source>
        <translation>Estado da página</translation>
    </message>
    <message>
        <source>in memory</source>
        <translation>na memória</translation>
    </message>
    <message>
        <source>in the swap</source>
        <translation>no swap</translation>
    </message>
    <message>
        <source>not allocated</source>
        <translation>não alocada</translation>
    </message>
    <message>
        <source>Physical frame</source>
        <translation>Moldura física</translation>
    </message>
    <message>
        <source>hidden without administrator rights</source>
        <translation>oculto sem direitos de administrador</translation>
    </message>
</context>
<context>
    <name>lke::SchedulerPage</name>
    <message>
        <source>Scheduler</source>
        <translation>Escalonador</translation>
    </message>
    <message>
        <source>Run queues, policies and interrupts, with advice and comparisons to choose the best configuration.</source>
        <translation>Filas de execução, políticas e interrupções, com conselhos e comparações para escolher a melhor configuração.</translation>
    </message>
    <message>
        <source>State</source>
        <translation>Estado</translation>
    </message>
    <message>
        <source>Advice</source>
        <translation>Conselho</translation>
    </message>
    <message>
        <source>Compare process schedulers</source>
        <translation>Comparar escalonadores de processos</translation>
    </message>
    <message>
        <source>Compare I/O schedulers</source>
        <translation>Comparar escalonadores de E/S</translation>
    </message>
    <message>
        <source>Tasks</source>
        <translation>Tarefas</translation>
    </message>
    <message>
        <source>Configuration</source>
        <translation>Configuração</translation>
    </message>
    <message>
        <source>Change the parameters</source>
        <translation>Alterar os parâmetros</translation>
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
        <translation>Fatias/s</translation>
    </message>
    <message>
        <source>Mean slice</source>
        <translation>Fatia média</translation>
    </message>
    <message>
        <source>Interrupt</source>
        <translation>Interrupção</translation>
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
        <translation>Descrição</translation>
    </message>
    <message>
        <source>Choose the use of the computer, and the program that must be fast: a game, an audio engine or a control loop.</source>
        <translation>Escolha a utilização do computador, e o programa que tem de ser rápido: um jogo, um motor de áudio ou um ciclo de controlo.</translation>
    </message>
    <message>
        <source>Program</source>
        <translation>Programa</translation>
    </message>
    <message>
        <source>Correct…</source>
        <translation>Corrigir…</translation>
    </message>
    <message>
        <source>Importance</source>
        <translation>Importância</translation>
    </message>
    <message>
        <source>Measured</source>
        <translation>Medido</translation>
    </message>
    <message>
        <source>Tries each I/O scheduler of the disk with direct reads and writes on a temporary file of 256 MiB, then restores the present one.</source>
        <translation>Experimenta cada escalonador de E/S do disco com leituras e escritas diretas num ficheiro temporário de 256 MiB, e depois repõe o atual.</translation>
    </message>
    <message>
        <source>Loads every processor, and measures how late a task wakes up with each policy, preemption model, time slice and governor. The present settings are restored after each trial.</source>
        <translation>Carrega todos os processadores, e mede com quanto atraso uma tarefa acorda com cada política, modelo de preempção, fatia de tempo e governor. As definições atuais são repostas após cada ensaio.</translation>
    </message>
    <message>
        <source>Directory on the disk to test</source>
        <translation>Diretório no disco a testar</translation>
    </message>
    <message>
        <source>Compare</source>
        <translation>Comparar</translation>
    </message>
    <message>
        <source>Score</source>
        <translation>Pontuação</translation>
    </message>
    <message>
        <source>Remark</source>
        <translation>Observação</translation>
    </message>
    <message>
        <source>Use the best one…</source>
        <translation>Usar o melhor…</translation>
    </message>
    <message>
        <source>not available</source>
        <translation>não disponível</translation>
    </message>
    <message>
        <source>Real-time bandwidth</source>
        <translation>Largura de banda de tempo real</translation>
    </message>
    <message>
        <source>unlimited</source>
        <translation>ilimitada</translation>
    </message>
    <message>
        <source>Time that the real-time tasks can use in each period.</source>
        <translation>Tempo que as tarefas de tempo real podem usar em cada período.</translation>
    </message>
    <message>
        <source>Round-robin slice</source>
        <translation>Fatia round-robin</translation>
    </message>
    <message>
        <source>Automatic groups</source>
        <translation>Grupos automáticos</translation>
    </message>
    <message>
        <source>NUMA balancing</source>
        <translation>Equilíbrio NUMA</translation>
    </message>
    <message>
        <source>Scheduler statistics</source>
        <translation>Estatísticas do escalonador</translation>
    </message>
    <message>
        <source>eBPF scheduler (sched_ext)</source>
        <translation>Escalonador eBPF (sched_ext)</translation>
    </message>
    <message>
        <source>supported, not used</source>
        <translation>suportado, não usado</translation>
    </message>
    <message>
        <source>not supported by this kernel</source>
        <translation>não suportado por este kernel</translation>
    </message>
    <message>
        <source>Isolated CPUs</source>
        <translation>CPU isolados</translation>
    </message>
    <message>
        <source>none</source>
        <translation>nenhum</translation>
    </message>
    <message>
        <source>Performance / efficient cores</source>
        <translation>Núcleos de desempenho / eficientes</translation>
    </message>
    <message>
        <source>Context switches</source>
        <translation>Comutações de contexto</translation>
    </message>
    <message>
        <source>Since the boot</source>
        <translation>Desde o arranque</translation>
    </message>
    <message>
        <source>Processes and threads</source>
        <translation>Processos e threads</translation>
    </message>
    <message>
        <source>%1 processes, %2 threads</source>
        <translation>%1 processos, %2 threads</translation>
    </message>
    <message>
        <source>Kernel threads</source>
        <translation>Threads do kernel</translation>
    </message>
    <message>
        <source>Running / waiting for a disk</source>
        <translation>Em execução / à espera de um disco</translation>
    </message>
    <message>
        <source>Zombies</source>
        <translation>Zombies</translation>
    </message>
    <message>
        <source>Ended, but not yet acknowledged by their parent.</source>
        <translation>Terminados, mas ainda não reconhecidos pelo processo pai.</translation>
    </message>
    <message>
        <source>New processes</source>
        <translation>Novos processos</translation>
    </message>
    <message>
        <source>Policies</source>
        <translation>Políticas</translation>
    </message>
    <message>
        <source>No program in particular</source>
        <translation>Nenhum programa em particular</translation>
    </message>
    <message>
        <source>No problem was found for this use.</source>
        <translation>Não foi encontrado nenhum problema para esta utilização.</translation>
    </message>
    <message>
        <source>This directory is not on a physical disk of this computer.</source>
        <translation>Este diretório não está num disco físico deste computador.</translation>
    </message>
    <message>
        <source>Measurement in progress…</source>
        <translation>Medição em curso…</translation>
    </message>
    <message>
        <source>current configuration</source>
        <translation>configuração atual</translation>
    </message>
</context>
<context>
    <name>lke::SecurityPage</name>
    <message>
        <source>Security</source>
        <translation>Segurança</translation>
    </message>
    <message>
        <source>Security modules in action, protections, and how the kernel was built and started.</source>
        <translation>Módulos de segurança em ação, proteções, e como o kernel foi compilado e iniciado.</translation>
    </message>
    <message>
        <source>Option</source>
        <translation>Opção</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>Valor</translation>
    </message>
    <message>
        <source>Security modules</source>
        <translation>Módulos de segurança</translation>
    </message>
    <message>
        <source>Hardening</source>
        <translation>Reforço de segurança</translation>
    </message>
    <message>
        <source>Vulnerabilities of the processor</source>
        <translation>Vulnerabilidades do processador</translation>
    </message>
    <message>
        <source>Protections</source>
        <translation>Proteções</translation>
    </message>
    <message>
        <source>Kernel</source>
        <translation>Kernel</translation>
    </message>
    <message>
        <source>Kernel and command line</source>
        <translation>Kernel e linha de comandos</translation>
    </message>
    <message>
        <source>Build options</source>
        <translation>Opções de compilação</translation>
    </message>
    <message>
        <source>Active</source>
        <translation>Ativo</translation>
    </message>
    <message>
        <source>Not active</source>
        <translation>Inativo</translation>
    </message>
    <message>
        <source>Release</source>
        <translation>Revisão</translation>
    </message>
    <message>
        <source>Distribution</source>
        <translation>Distribuição</translation>
    </message>
    <message>
        <source>Preemption</source>
        <translation>Preempção</translation>
    </message>
    <message>
        <source>Version</source>
        <translation>Versão</translation>
    </message>
    <message>
        <source>Taint</source>
        <translation>Taint</translation>
    </message>
    <message>
        <source>none</source>
        <translation>nenhum</translation>
    </message>
    <message>
        <source>The kernel developers do not accept the bug reports of a tainted kernel.</source>
        <translation>Os programadores do kernel não aceitam relatórios de erros de um kernel &quot;tainted&quot;.</translation>
    </message>
</context>
<context>
    <name>lke::SettingsPage</name>
    <message>
        <source>Settings</source>
        <translation>Definições</translation>
    </message>
    <message>
        <source>Preferences of this program. The settings of the kernel are in the Tuning page.</source>
        <translation>Preferências deste programa. As definições do kernel estão na página Afinação.</translation>
    </message>
    <message>
        <source>Preferences</source>
        <translation>Preferências</translation>
    </message>
    <message>
        <source>As the desktop</source>
        <translation>Como o ambiente de trabalho</translation>
    </message>
    <message>
        <source>Light</source>
        <translation>Claro</translation>
    </message>
    <message>
        <source>Dark</source>
        <translation>Escuro</translation>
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
        <translation>Aspeto</translation>
    </message>
    <message>
        <source>Sampling</source>
        <translation>Amostragem</translation>
    </message>
    <message>
        <source>A short interval gives precise curves, and uses a little more processor time.</source>
        <translation>Um intervalo curto dá curvas precisas, e usa um pouco mais de tempo de processador.</translation>
    </message>
    <message>
        <source>Observes, analyzes and tunes the Linux kernel. MIT license.</source>
        <translation>Observa, analisa e afina o kernel Linux. Licença MIT.</translation>
    </message>
    <message>
        <source>The interface runs without privileges. A separate helper, started on demand, asks for a password to change a setting. Nothing is sent over the network.</source>
        <translation>A interface é executada sem privilégios. Um auxiliar separado, iniciado a pedido, pede uma palavra-passe para alterar uma definição. Nada é enviado pela rede.</translation>
    </message>
</context>
<context>
    <name>lke::Table</name>
    <message>
        <source>Search</source>
        <translation>Pesquisar</translation>
    </message>
</context>
<context>
    <name>lke::TracingPage</name>
    <message>
        <source>Tracing</source>
        <translation>Rastreio</translation>
    </message>
    <message>
        <source>eBPF programs that run in the kernel, and function tracer. The administrator must authorize the access.</source>
        <translation>Programas eBPF que são executados no kernel, e rastreador de funções. O administrador tem de autorizar o acesso.</translation>
    </message>
    <message>
        <source>List the programs</source>
        <translation>Listar os programas</translation>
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
        <translation>Anexado a</translation>
    </message>
    <message>
        <source>Runs</source>
        <translation>Execuções</translation>
    </message>
    <message>
        <source>Mean time</source>
        <translation>Tempo médio</translation>
    </message>
    <message>
        <source>Instructions</source>
        <translation>Instruções</translation>
    </message>
    <message>
        <source>Held by</source>
        <translation>Detido por</translation>
    </message>
    <message>
        <source>What it can do</source>
        <translation>O que pode fazer</translation>
    </message>
    <message>
        <source>Key</source>
        <translation>Chave</translation>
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
        <translation>Maps: dados partilhados com os programas</translation>
    </message>
    <message>
        <source>The number of runs and the time need kernel.bpf_stats_enabled = 1.</source>
        <translation>O número de execuções e o tempo requerem kernel.bpf_stats_enabled = 1.</translation>
    </message>
    <message>
        <source>Read the state</source>
        <translation>Ler o estado</translation>
    </message>
    <message>
        <source>State</source>
        <translation>Estado</translation>
    </message>
    <message>
        <source>Record</source>
        <translation>Gravar</translation>
    </message>
    <message>
        <source>Tracer</source>
        <translation>Rastreador</translation>
    </message>
    <message>
        <source>Functions, for example: vfs_* schedule</source>
        <translation>Funções, por exemplo: vfs_* schedule</translation>
    </message>
    <message>
        <source>Functions</source>
        <translation>Funções</translation>
    </message>
    <message>
        <source>Find an event</source>
        <translation>Procurar um evento</translation>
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
        <translation>Parar</translation>
    </message>
    <message>
        <source>Reset everything</source>
        <translation>Repor tudo</translation>
    </message>
    <message>
        <source>Also stops the traces started by other tools</source>
        <translation>Também para os rastreios iniciados por outras ferramentas</translation>
    </message>
    <message>
        <source>Trace</source>
        <translation>Rastreio</translation>
    </message>
    <message>
        <source>Read the trace</source>
        <translation>Ler o rastreio</translation>
    </message>
    <message>
        <source>none</source>
        <translation>nenhum</translation>
    </message>
    <message>
        <source>Recording</source>
        <translation>Gravação</translation>
    </message>
    <message>
        <source>yes</source>
        <translation>sim</translation>
    </message>
    <message>
        <source>no</source>
        <translation>não</translation>
    </message>
    <message>
        <source>Clock</source>
        <translation>Relógio</translation>
    </message>
    <message>
        <source>Buffer of each CPU</source>
        <translation>Buffer de cada CPU</translation>
    </message>
    <message>
        <source>Active events</source>
        <translation>Eventos ativos</translation>
    </message>
    <message>
        <source>Function filter</source>
        <translation>Filtro de funções</translation>
    </message>
    <message>
        <source>Dynamic probes</source>
        <translation>Sondas dinâmicas</translation>
    </message>
    <message>
        <source>kprobe and uprobe points.</source>
        <translation>Pontos kprobe e uprobe.</translation>
    </message>
    <message>
        <source>Instances</source>
        <translation>Instâncias</translation>
    </message>
    <message>
        <source>Separate buffers created by other tools.</source>
        <translation>Buffers separados criados por outras ferramentas.</translation>
    </message>
    <message>
        <source>Traced functions</source>
        <translation>Funções rastreadas</translation>
    </message>
    <message>
        <source>Functions of the kernel that call ftrace, live patching or eBPF now.</source>
        <translation>Funções do kernel que chamam agora ftrace, live patching ou eBPF.</translation>
    </message>
</context>
<context>
    <name>lke::TuningPage</name>
    <message>
        <source>Tuning</source>
        <translation>Afinação</translation>
    </message>
    <message>
        <source>Changes the behavior of the kernel. Each change is checked, recorded and reversible.</source>
        <translation>Altera o comportamento do kernel. Cada alteração é verificada, registada e reversível.</translation>
    </message>
    <message>
        <source>Parameters</source>
        <translation>Parâmetros</translation>
    </message>
    <message>
        <source>Profiles</source>
        <translation>Perfis</translation>
    </message>
    <message>
        <source>History</source>
        <translation>Histórico</translation>
    </message>
    <message>
        <source>Parameter</source>
        <translation>Parâmetro</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>Valor</translation>
    </message>
    <message>
        <source>Default</source>
        <translation>Predefinição</translation>
    </message>
    <message>
        <source>Group</source>
        <translation>Grupo</translation>
    </message>
    <message>
        <source>Summary</source>
        <translation>Resumo</translation>
    </message>
    <message>
        <source>New value</source>
        <translation>Novo valor</translation>
    </message>
    <message>
        <source>Add to the changes</source>
        <translation>Juntar às alterações</translation>
    </message>
    <message>
        <source>Setting</source>
        <translation>Definição</translation>
    </message>
    <message>
        <source>Current</source>
        <translation>Atual</translation>
    </message>
    <message>
        <source>New</source>
        <translation>Novo</translation>
    </message>
    <message>
        <source>Apply…</source>
        <translation>Aplicar…</translation>
    </message>
    <message>
        <source>Remove</source>
        <translation>Remover</translation>
    </message>
    <message>
        <source>Changes to apply</source>
        <translation>Alterações a aplicar</translation>
    </message>
    <message>
        <source>A profile is a starting point for one use. Only the values that differ from the present ones are listed.</source>
        <translation>Um perfil é um ponto de partida para uma utilização. Só são listados os valores que diferem dos atuais.</translation>
    </message>
    <message>
        <source>Profile</source>
        <translation>Perfil</translation>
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
        <translation>O perfil foi acrescentado às alterações. Ainda nada foi aplicado.</translation>
    </message>
    <message>
        <source>Date</source>
        <translation>Data</translation>
    </message>
    <message>
        <source>State</source>
        <translation>Estado</translation>
    </message>
    <message>
        <source>Changes</source>
        <translation>Alterações</translation>
    </message>
    <message>
        <source>Undo this change</source>
        <translation>Anular esta alteração</translation>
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
        <translation>Interrupção</translation>
    </message>
    <message>
        <source>Processor</source>
        <translation>Processador</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>Memória</translation>
    </message>
    <message>
        <source>Current value</source>
        <translation>Valor atual</translation>
    </message>
    <message>
        <source>Usual default</source>
        <translation>Predefinição habitual</translation>
    </message>
    <message>
        <source>Range</source>
        <translation>Intervalo</translation>
    </message>
    <message>
        <source>Risk</source>
        <translation>Risco</translation>
    </message>
    <message>
        <source>High</source>
        <translation>Alto</translation>
    </message>
    <message>
        <source>Medium</source>
        <translation>Médio</translation>
    </message>
    <message>
        <source>Low</source>
        <translation>Baixo</translation>
    </message>
    <message>
        <source>Attention</source>
        <translation>Atenção</translation>
    </message>
    <message>
        <source>Cannot be undone before a reboot</source>
        <translation>Não pode ser anulado antes de reiniciar</translation>
    </message>
    <message>
        <source>disabled</source>
        <translation>desativado</translation>
    </message>
    <message>
        <source>enabled</source>
        <translation>ativado</translation>
    </message>
    <message>
        <source>Protected</source>
        <translation>Protegido</translation>
    </message>
    <message>
        <source>This program never changes this parameter</source>
        <translation>Este programa nunca altera este parâmetro</translation>
    </message>
    <message>
        <source>undone</source>
        <translation>anulado</translation>
    </message>
    <message>
        <source>kept after a reboot</source>
        <translation>mantido após reinício</translation>
    </message>
    <message>
        <source>until the next reboot</source>
        <translation>até ao próximo reinício</translation>
    </message>
</context>
</TS>
