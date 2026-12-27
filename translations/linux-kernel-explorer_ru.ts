<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="ru_RU">
<context>
    <name>Core</name>
    <message>
        <source>The processors are saturated</source>
        <translation>Процессоры перегружены</translation>
    </message>
    <message>
        <source>%1 busy, tasks waited for a CPU %2 of the time, load average %3 for %4 CPUs</source>
        <translation>Занято %1, задачи ждали CPU %2 времени, средняя нагрузка %3 при %4 CPU</translation>
    </message>
    <message>
        <source>More tasks are ready to run than there are processors. Find the largest consumers in Processes, lower their priority or limit them with a cgroup.</source>
        <translation>Готовых к выполнению задач больше, чем процессоров. Найдите самых крупных потребителей на вкладке «Процессы», понизьте их приоритет или ограничьте их через cgroup.</translation>
    </message>
    <message>
        <source>One processor is saturated while the others are idle</source>
        <translation>Один процессор перегружен, остальные простаивают</translation>
    </message>
    <message>
        <source>busiest CPU: %1, average: %2</source>
        <translation>самый занятый CPU: %1, в среднем: %2</translation>
    </message>
    <message>
        <source>A single thread limits the speed. More cores would not help: a higher frequency, a performance governor or a better parallel program would.</source>
        <translation>Скорость ограничена одним потоком. Дополнительные ядра не помогут: помогут более высокая частота, governor performance или лучше распараллеленная программа.</translation>
    </message>
    <message>
        <source>The hypervisor takes processor time from this machine</source>
        <translation>Гипервизор отбирает у этой машины процессорное время</translation>
    </message>
    <message>
        <source>%1 stolen</source>
        <translation>украдено %1</translation>
    </message>
    <message>
        <source>The physical host is overloaded. Only its administrator can solve this.</source>
        <translation>Физический хост перегружен. Решить это может только его администратор.</translation>
    </message>
    <message>
        <source>The processor slows down because it is too hot</source>
        <translation>Процессор замедляется из-за перегрева</translation>
    </message>
    <message>
        <source>%1 throttling events in the window</source>
        <translation>%1 событий троттлинга за интервал</translation>
    </message>
    <message>
        <source>Clean the fans, renew the thermal paste or lower the power limits. No software setting replaces a working cooling system.</source>
        <translation>Почистите вентиляторы, замените термопасту или снизьте лимиты мощности. Никакая программная настройка не заменит исправного охлаждения.</translation>
    </message>
    <message>
        <source>Interrupts saturate one processor</source>
        <translation>Прерывания перегружают один процессор</translation>
    </message>
    <message>
        <source>CPU %1 spends %2 of its time in interrupts</source>
        <translation>CPU %1 проводит %2 времени в прерываниях</translation>
    </message>
    <message>
        <source>Spread the interrupts with irqbalance, with their affinity, or with RPS for a network adapter that has a single queue.</source>
        <translation>Распределите прерывания с помощью irqbalance, их affinity или RPS для сетевого адаптера с одной очередью.</translation>
    </message>
    <message>
        <source>The rate of context switches is very high</source>
        <translation>Очень высокая частота переключений контекста</translation>
    </message>
    <message>
        <source>%1 per second and per CPU</source>
        <translation>%1 в секунду на каждый CPU</translation>
    </message>
    <message>
        <source>Threads wake each other up too often: lock contention, small messages or timers. Sort the processes by context switches to find them.</source>
        <translation>Потоки слишком часто будят друг друга: конкуренция за блокировки, мелкие сообщения или таймеры. Чтобы найти их, отсортируйте процессы по переключениям контекста.</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>Память</translation>
    </message>
    <message>
        <source>The memory is nearly exhausted</source>
        <translation>Память почти исчерпана</translation>
    </message>
    <message>
        <source>%1 used, tasks waited for memory %2 of the time</source>
        <translation>Занято %1, задачи ждали память %2 времени</translation>
    </message>
    <message>
        <source>The kernel spends time to free memory. Close programs or add memory. Compare the PSS of the processes, not their RSS.</source>
        <translation>Ядро тратит время на освобождение памяти. Закройте программы или добавьте память. Сравнивайте PSS процессов, а не их RSS.</translation>
    </message>
    <message>
        <source>The system swaps continuously</source>
        <translation>Система непрерывно использует swap</translation>
    </message>
    <message>
        <source>%1/s read, %2/s written</source>
        <translation>чтение %1/s, запись %2/s</translation>
    </message>
    <message>
        <source>The working set does not fit in memory. Swap in is the most harmful part, because a program waits for each page.</source>
        <translation>Рабочий набор не помещается в памяти. Подкачка из swap вредит сильнее всего, потому что программа ждёт каждую страницу.</translation>
    </message>
    <message>
        <source>The kernel killed a process to recover memory</source>
        <translation>Ядро завершило процесс, чтобы освободить память</translation>
    </message>
    <message>
        <source>%1 processes killed in the window</source>
        <translation>%1 процессов завершено за интервал</translation>
    </message>
    <message>
        <source>Search is:oom in the kernel log to know which one, and which memory cgroup or zone was full.</source>
        <translation>Выполните поиск is:oom в журнале ядра, чтобы узнать, какой это процесс и какая memory cgroup или зона была заполнена.</translation>
    </message>
    <message>
        <source>Programs wait for the defragmentation of the memory</source>
        <translation>Программы ждут дефрагментации памяти</translation>
    </message>
    <message>
        <source>%1 direct compactions per second</source>
        <translation>%1 прямых уплотнений в секунду</translation>
    </message>
    <message>
        <source>Huge pages are requested, but the free memory is fragmented. Use the madvise mode of transparent huge pages, or reserve huge pages at boot.</source>
        <translation>Запрашиваются huge pages, но свободная память фрагментирована. Используйте режим madvise для transparent huge pages или резервируйте huge pages при загрузке.</translation>
    </message>
    <message>
        <source>Disk</source>
        <translation>Диск</translation>
    </message>
    <message>
        <source>The disk %1 limits the system</source>
        <translation>Диск %1 ограничивает систему</translation>
    </message>
    <message>
        <source>%1 busy, %2 ms per request, %3 requests queued, tasks waited for I/O %4 of the time</source>
        <translation>занят %1, %2 ms на запрос, в очереди %3 запросов, задачи ждали I/O %4 времени</translation>
    </message>
    <message>
        <source>Reduce the simultaneous accesses, use an I/O scheduler such as bfq or mq-deadline for a slow disk, or write dirty pages earlier.</source>
        <translation>Сократите число одновременных обращений, используйте для медленного диска планировщик I/O bfq или mq-deadline либо записывайте dirty-страницы раньше.</translation>
    </message>
    <message>
        <source>Network</source>
        <translation>Сеть</translation>
    </message>
    <message>
        <source>The link %1 is saturated</source>
        <translation>Канал %1 загружен полностью</translation>
    </message>
    <message>
        <source>%1 of the capacity</source>
        <translation>%1 пропускной способности</translation>
    </message>
    <message>
        <source>The link speed is the limit. The fq and bbr pair keeps the latency low while it is full.</source>
        <translation>Ограничение — скорость канала. Пара fq и bbr сохраняет низкую задержку при полной загрузке.</translation>
    </message>
    <message>
        <source>Network packets are lost by this machine</source>
        <translation>Эта машина теряет сетевые пакеты</translation>
    </message>
    <message>
        <source>%1 dropped and %2 in error per second</source>
        <translation>%1 отброшено и %2 с ошибками в секунду</translation>
    </message>
    <message>
        <source>The processors do not empty the receive queues fast enough, or the cable is faulty. Raise the backlog and the budget, and spread the interrupts.</source>
        <translation>Процессоры не успевают разбирать очереди приёма, или неисправен кабель. Увеличьте backlog и budget и распределите прерывания.</translation>
    </message>
    <message>
        <source>TCP sends many segments again</source>
        <translation>TCP повторно отправляет много сегментов</translation>
    </message>
    <message>
        <source>%1 of the segments</source>
        <translation>%1 сегментов</translation>
    </message>
    <message>
        <source>The path is congested or loses packets. Check the Wi-Fi signal and the cable first.</source>
        <translation>Путь перегружен или теряет пакеты. Сначала проверьте сигнал Wi-Fi и кабель.</translation>
    </message>
    <message>
        <source>A server refuses connections because its queue is full</source>
        <translation>Сервер отклоняет соединения, потому что его очередь заполнена</translation>
    </message>
    <message>
        <source>%1 connections per second</source>
        <translation>%1 соединений в секунду</translation>
    </message>
    <message>
        <source>The program accepts connections too slowly, or its queue is too short. Raise somaxconn and the backlog of the program.</source>
        <translation>Программа принимает соединения слишком медленно или её очередь слишком коротка. Увеличьте somaxconn и backlog программы.</translation>
    </message>
    <message>
        <source>The connection tracking table is nearly full</source>
        <translation>Таблица отслеживания соединений почти заполнена</translation>
    </message>
    <message>
        <source>New connections will be dropped. Raise the limit, or shorten the timeouts.</source>
        <translation>Новые соединения будут отбрасываться. Увеличьте лимит или сократите таймауты.</translation>
    </message>
    <message>
        <source>Files</source>
        <translation>Файлы</translation>
    </message>
    <message>
        <source>The limit of open files is nearly reached</source>
        <translation>Лимит открытых файлов почти достигнут</translation>
    </message>
    <message>
        <source>Programs will fail to open files. Look for a program that leaks descriptors before you raise the limit.</source>
        <translation>Программы не смогут открывать файлы. Прежде чем увеличивать лимит, найдите программу с утечкой дескрипторов.</translation>
    </message>
    <message>
        <source>The graphics processor is the limit</source>
        <translation>Ограничение — графический процессор</translation>
    </message>
    <message>
        <source>%1 busy</source>
        <translation>занят %1</translation>
    </message>
    <message>
        <source>This is the normal state of a game or of a computation. To raise the frame rate, lower the resolution or the quality.</source>
        <translation>Это нормальное состояние для игры или вычислений. Чтобы повысить частоту кадров, уменьшите разрешение или качество.</translation>
    </message>
    <message>
        <source>The memory of the graphics processor is full</source>
        <translation>Память графического процессора заполнена</translation>
    </message>
    <message>
        <source>Data moves through PCI Express, which is much slower. Lower the texture quality or the size of the model.</source>
        <translation>Данные передаются через PCI Express, который намного медленнее. Снизьте качество текстур или размер модели.</translation>
    </message>
    <message>
        <source>%1, %2 running</source>
        <translation>%1, выполняется %2</translation>
    </message>
    <message>
        <source>%1 throttling events</source>
        <translation>%1 событий троттлинга</translation>
    </message>
    <message>
        <source>%1, swap %2/s</source>
        <translation>%1, swap %2/s</translation>
    </message>
    <message>
        <source>%1 OOM kills</source>
        <translation>%1 завершений OOM</translation>
    </message>
    <message>
        <source>Disk %1</source>
        <translation>Диск %1</translation>
    </message>
    <message>
        <source>%1 queued, %2 ms</source>
        <translation>в очереди %1, %2 ms</translation>
    </message>
    <message>
        <source>Network %1</source>
        <translation>Сеть %1</translation>
    </message>
    <message>
        <source>%1 drops/s</source>
        <translation>%1 отбрасываний/s</translation>
    </message>
    <message>
        <source>%1 errors/s</source>
        <translation>%1 ошибок/s</translation>
    </message>
    <message>
        <source>memory %1</source>
        <translation>память %1</translation>
    </message>
    <message>
        <source>Nothing limits the machine</source>
        <translation>Машину ничто не ограничивает</translation>
    </message>
    <message>
        <source>Limited by the GPU</source>
        <translation>Ограничение: GPU</translation>
    </message>
    <message>
        <source>Limited by one thread</source>
        <translation>Ограничение: один поток</translation>
    </message>
    <message>
        <source>Limited by the CPU</source>
        <translation>Ограничение: CPU</translation>
    </message>
    <message>
        <source>Limited by the memory</source>
        <translation>Ограничение: память</translation>
    </message>
    <message>
        <source>Limited by the disk</source>
        <translation>Ограничение: диск</translation>
    </message>
    <message>
        <source>Limited by the temperature</source>
        <translation>Ограничение: температура</translation>
    </message>
    <message>
        <source>Frequency governor</source>
        <translation>Governor частоты</translation>
    </message>
    <message>
        <source>The performance governor avoids the delay of the frequency changes. It uses more energy: apply it only while it is useful, as GameMode does.</source>
        <translation>Governor performance устраняет задержку при смене частоты. Он расходует больше энергии: включайте его только пока это полезно, как делает GameMode.</translation>
    </message>
    <message>
        <source>not managed by the kernel</source>
        <translation>не управляется ядром</translation>
    </message>
    <message>
        <source>not supported by this kernel</source>
        <translation>не поддерживается этим ядром</translation>
    </message>
    <message>
        <source>installed</source>
        <translation>установлено</translation>
    </message>
    <message>
        <source>not installed</source>
        <translation>не установлено</translation>
    </message>
    <message>
        <source>PCI Express link of %1</source>
        <translation>Канал PCI Express устройства %1</translation>
    </message>
    <message>
        <source>A card that uses fewer lanes than it supports is in the wrong slot, or badly inserted.</source>
        <translation>Карта, использующая меньше линий, чем поддерживает, стоит не в том слоте или плохо вставлена.</translation>
    </message>
    <message>
        <source>Clock source</source>
        <translation>Источник времени</translation>
    </message>
    <message>
        <source>The TSC is read in a few nanoseconds. hpet and acpi_pm need more than one microsecond, and slow down every program that measures time.</source>
        <translation>TSC читается за несколько наносекунд. hpet и acpi_pm требуют больше одной микросекунды и замедляют все программы, измеряющие время.</translation>
    </message>
    <message>
        <source>Memory maps</source>
        <translation>Отображения памяти</translation>
    </message>
    <message>
        <source>Several Windows games crash under Proton with the old limit of 65530.</source>
        <translation>Некоторые игры для Windows падают под Proton со старым лимитом 65530.</translation>
    </message>
    <message>
        <source>Split lock penalty</source>
        <translation>Штраф за split lock</translation>
    </message>
    <message>
        <source>The penalty slows down games that lock two cache lines at once.</source>
        <translation>Этот штраф замедляет игры, блокирующие сразу две кэш-линии.</translation>
    </message>
    <message>
        <source>Transparent huge pages</source>
        <translation>Transparent huge pages</translation>
    </message>
    <message>
        <source>The madvise mode lets each program choose, and avoids pauses.</source>
        <translation>Режим madvise позволяет каждой программе выбирать самой и избегает пауз.</translation>
    </message>
    <message>
        <source>GameMode (Feral Interactive) applies the performance settings only while a game runs.</source>
        <translation>GameMode (Feral Interactive) применяет настройки производительности только во время работы игры.</translation>
    </message>
    <message>
        <source>MangoHud displays the frame times and what limits them inside the game.</source>
        <translation>MangoHud показывает в игре время кадров и то, что их ограничивает.</translation>
    </message>
    <message>
        <source>Gamescope (Valve) isolates the game in its own compositor and scales the image.</source>
        <translation>Gamescope (Valve) изолирует игру в собственном композиторе и масштабирует изображение.</translation>
    </message>
    <message>
        <source>Preemptible kernel</source>
        <translation>Вытесняемое ядро</translation>
    </message>
    <message>
        <source>standard kernel</source>
        <translation>стандартное ядро</translation>
    </message>
    <message>
        <source>PREEMPT_RT bounds the latency. A standard kernel only improves the average.</source>
        <translation>PREEMPT_RT ограничивает максимальную задержку. Стандартное ядро улучшает только среднюю.</translation>
    </message>
    <message>
        <source>Isolated CPUs</source>
        <translation>Изолированные CPU</translation>
    </message>
    <message>
        <source>none</source>
        <translation>нет</translation>
    </message>
    <message>
        <source>Reserve CPUs with isolcpus, nohz_full and rcu_nocbs on the kernel command line.</source>
        <translation>Зарезервируйте CPU параметрами isolcpus, nohz_full и rcu_nocbs в командной строке ядра.</translation>
    </message>
    <message>
        <source>Timer migration</source>
        <translation>Миграция таймеров</translation>
    </message>
    <message>
        <source>Timers stay on the CPU that armed them.</source>
        <translation>Таймеры остаются на том CPU, который их взвёл.</translation>
    </message>
    <message>
        <source>NUMA balancing</source>
        <translation>Балансировка NUMA</translation>
    </message>
    <message>
        <source>The sampling page faults add latency.</source>
        <translation>Сэмплирующие отказы страниц увеличивают задержку.</translation>
    </message>
    <message>
        <source>Hard lockup detector</source>
        <translation>Детектор hard lockup</translation>
    </message>
    <message>
        <source>It interrupts every CPU periodically.</source>
        <translation>Он периодически прерывает каждый CPU.</translation>
    </message>
    <message>
        <source>Their background defragmentation causes unexpected page faults.</source>
        <translation>Их фоновая дефрагментация вызывает неожиданные отказы страниц.</translation>
    </message>
    <message>
        <source>Background compaction</source>
        <translation>Фоновое уплотнение</translation>
    </message>
    <message>
        <source>It moves pages, and their next access causes a fault.</source>
        <translation>Оно перемещает страницы, и следующее обращение к ним вызывает отказ страницы.</translation>
    </message>
    <message>
        <source>Simultaneous multithreading</source>
        <translation>Одновременная многопоточность</translation>
    </message>
    <message>
        <source>active</source>
        <translation>включено</translation>
    </message>
    <message>
        <source>inactive</source>
        <translation>выключено</translation>
    </message>
    <message>
        <source>Two threads of one core disturb each other. Leave the sibling of a real-time CPU empty.</source>
        <translation>Два потока одного ядра мешают друг другу. Оставьте соседний поток CPU реального времени пустым.</translation>
    </message>
    <message>
        <source>Deepest idle state</source>
        <translation>Самое глубокое состояние простоя</translation>
    </message>
    <message>
        <source>exit latency %1 µs</source>
        <translation>задержка выхода %1 µs</translation>
    </message>
    <message>
        <source>Deep idle states wake up slowly. The application can hold /dev/cpu_dma_latency open to avoid them.</source>
        <translation>Из глубоких состояний простоя процессор просыпается медленно. Приложение может держать открытым /dev/cpu_dma_latency, чтобы избежать их.</translation>
    </message>
    <message>
        <source>cyclictest (rt-tests) is the reference to measure the latency for hours under load.</source>
        <translation>cyclictest (rt-tests) — эталон для многочасового измерения задержки под нагрузкой.</translation>
    </message>
    <message>
        <source>rtla finds which kernel function caused a latency.</source>
        <translation>rtla находит, какая функция ядра вызвала задержку.</translation>
    </message>
    <message>
        <source>Connection queue</source>
        <translation>Очередь соединений</translation>
    </message>
    <message>
        <source>A short queue refuses connections during peaks.</source>
        <translation>Короткая очередь отклоняет соединения при пиках.</translation>
    </message>
    <message>
        <source>Receive buffer</source>
        <translation>Буфер приёма</translation>
    </message>
    <message>
        <source>Needed for one fast connection over a long distance.</source>
        <translation>Нужен для одного быстрого соединения на большом расстоянии.</translation>
    </message>
    <message>
        <source>Send buffer</source>
        <translation>Буфер отправки</translation>
    </message>
    <message>
        <source>Automatic groups</source>
        <translation>Автоматические группы</translation>
    </message>
    <message>
        <source>They are designed for desktops, and distort the priorities of services.</source>
        <translation>Они рассчитаны на настольные системы и искажают приоритеты служб.</translation>
    </message>
    <message>
        <source>SYN flood protection</source>
        <translation>Защита от SYN flood</translation>
    </message>
    <message>
        <source>Keeps a public server reachable during an attack.</source>
        <translation>Сохраняет доступность публичного сервера во время атаки.</translation>
    </message>
    <message>
        <source>Pressure stall information</source>
        <translation>Информация о задержках из-за нехватки ресурсов (PSI)</translation>
    </message>
    <message>
        <source>available</source>
        <translation>доступно</translation>
    </message>
    <message>
        <source>missing</source>
        <translation>отсутствует</translation>
    </message>
    <message>
        <source>Add psi=1 to the kernel command line to measure the saturation.</source>
        <translation>Добавьте psi=1 в командную строку ядра, чтобы измерять насыщение.</translation>
    </message>
    <message>
        <source>TuneD applies complete profiles, and changes them according to the load.</source>
        <translation>TuneD применяет готовые профили целиком и меняет их в зависимости от нагрузки.</translation>
    </message>
    <message>
        <source>irqbalance spreads the interrupts over the processors.</source>
        <translation>irqbalance распределяет прерывания по процессорам.</translation>
    </message>
    <message>
        <source>Gaming</source>
        <translation>Игры</translation>
    </message>
    <message>
        <source>Low latency</source>
        <translation>Низкая задержка</translation>
    </message>
    <message>
        <source>Real time</source>
        <translation>Реальное время</translation>
    </message>
    <message>
        <source>Server</source>
        <translation>Сервер</translation>
    </message>
    <message>
        <source>%1 uses the highest real-time priority</source>
        <translation>%1 использует наивысший приоритет реального времени</translation>
    </message>
    <message>
        <source>The priority 99 belongs to the kernel threads that migrate tasks and detect lockups. An application should stay below.</source>
        <translation>Приоритет 99 принадлежит потокам ядра, которые переносят задачи и обнаруживают зависания. Приложению следует оставаться ниже.</translation>
    </message>
    <message>
        <source>The real-time task %1 waits for a processor</source>
        <translation>Задача реального времени %1 ждёт процессор</translation>
    </message>
    <message>
        <source>%1 ms of delay per second</source>
        <translation>%1 ms задержки в секунду</translation>
    </message>
    <message>
        <source>A task of equal or higher priority occupies its processor. Raise its priority, or give it a processor of its own.</source>
        <translation>Её процессор занят задачей с равным или более высоким приоритетом. Повысьте её приоритет или выделите ей отдельный процессор.</translation>
    </message>
    <message>
        <source>The real-time task %1 does not use the isolated processors</source>
        <translation>Задача реального времени %1 не использует изолированные процессоры</translation>
    </message>
    <message>
        <source>processors allowed: %1, isolated: %2</source>
        <translation>разрешённые процессоры: %1, изолированные: %2</translation>
    </message>
    <message>
        <source>The scheduler never moves a task to an isolated processor: the affinity must be set explicitly.</source>
        <translation>Планировщик никогда не переносит задачу на изолированный процессор: affinity нужно задать явно.</translation>
    </message>
    <message>
        <source>Several SCHED_FIFO tasks share the processor %1</source>
        <translation>Несколько задач SCHED_FIFO делят процессор %1</translation>
    </message>
    <message>
        <source>With SCHED_FIFO, a task keeps the processor until it sleeps. Separate them, or order their priorities by period (rate monotonic).</source>
        <translation>При SCHED_FIFO задача удерживает процессор, пока не уснёт. Разнесите их или расставьте приоритеты по периоду (rate monotonic).</translation>
    </message>
    <message>
        <source>No processor is reserved for the real-time tasks</source>
        <translation>Для задач реального времени не зарезервирован ни один процессор</translation>
    </message>
    <message>
        <source>Any task or interrupt can delay a control loop. Reserve processors on the kernel command line, for example: isolcpus=managed_irq,domain,2-3 nohz_full=2-3 rcu_nocbs=2-3.</source>
        <translation>Любая задача или прерывание может задержать контур управления. Зарезервируйте процессоры в командной строке ядра, например: isolcpus=managed_irq,domain,2-3 nohz_full=2-3 rcu_nocbs=2-3.</translation>
    </message>
    <message>
        <source>Interrupts reach the isolated processors</source>
        <translation>Прерывания попадают на изолированные процессоры</translation>
    </message>
    <message>
        <source>%1 interrupt lines</source>
        <translation>%1 линий прерываний</translation>
    </message>
    <message>
        <source>Each interrupt delays the real-time task. Move them to the other processors. Interrupts managed by the driver, such as those of NVMe queues, refuse the change.</source>
        <translation>Каждое прерывание задерживает задачу реального времени. Перенесите их на другие процессоры. Прерывания, управляемые драйвером, например очередей NVMe, не позволяют это изменить.</translation>
    </message>
    <message>
        <source>Ordinary tasks run on the isolated processors</source>
        <translation>Обычные задачи выполняются на изолированных процессорах</translation>
    </message>
    <message>
        <source>Their affinity contains an isolated processor. Restrict it to: %1.</source>
        <translation>Их affinity включает изолированный процессор. Ограничьте её значением: %1.</translation>
    </message>
    <message>
        <source>%1 waits for a processor</source>
        <translation>%1 ждёт процессор</translation>
    </message>
    <message>
        <source>The process is ready, but other tasks run instead: this is what causes irregular frame times and audio dropouts. A higher priority shortens the wait.</source>
        <translation>Процесс готов, но вместо него выполняются другие задачи: именно это вызывает неравномерное время кадров и прерывания звука. Более высокий приоритет сокращает ожидание.</translation>
    </message>
    <message>
        <source>The thread %1 of %2 saturates a processor</source>
        <translation>Поток %1 процесса %2 полностью загружает процессор</translation>
    </message>
    <message>
        <source>%1 of CPU %2</source>
        <translation>%1 CPU %2</translation>
    </message>
    <message>
        <source>The speed depends on this thread only. Give it the fastest cores and the highest frequency. In a game, reduce the settings that load the CPU: view distance, simulation, number of characters.</source>
        <translation>Скорость зависит только от этого потока. Отдайте ему самые быстрые ядра и наивысшую частоту. В игре снизьте настройки, нагружающие CPU: дальность прорисовки, симуляцию, число персонажей.</translation>
    </message>
    <message>
        <source>%1 runs partly on the efficient cores</source>
        <translation>%1 частично выполняется на энергоэффективных ядрах</translation>
    </message>
    <message>
        <source>%1 busy threads</source>
        <translation>%1 загруженных потоков</translation>
    </message>
    <message>
        <source>This processor has two types of cores. Keeping a latency-sensitive process on the performance cores (%1) avoids slow frames.</source>
        <translation>У этого процессора два типа ядер. Если держать чувствительный к задержке процесс на производительных ядрах (%1), медленных кадров не будет.</translation>
    </message>
    <message>
        <source>%1 is often interrupted by other tasks</source>
        <translation>%1 часто прерывается другими задачами</translation>
    </message>
    <message>
        <source>%1 of its context switches are involuntary</source>
        <translation>%1 переключений контекста — принудительные</translation>
    </message>
    <message>
        <source>The process uses its whole time slice, or a task of higher priority takes its place. A longer slice (base_slice_ns) or SCHED_BATCH improves computations; a higher priority improves latency.</source>
        <translation>Процесс расходует весь свой квант времени, или его место занимает задача с более высоким приоритетом. Более длинный квант (base_slice_ns) или SCHED_BATCH ускоряет вычисления, а более высокий приоритет снижает задержку.</translation>
    </message>
    <message>
        <source>Background tasks compete with the interactive ones</source>
        <translation>Фоновые задачи конкурируют с интерактивными</translation>
    </message>
    <message>
        <source>SCHED_BATCH and a nice value of 10 leave the processor to the interactive tasks, without stopping the others.</source>
        <translation>SCHED_BATCH и значение nice 10 оставляют процессор интерактивным задачам, не останавливая остальные.</translation>
    </message>
    <message>
        <source>The eBPF scheduler %1 is active</source>
        <translation>Активен eBPF-планировщик %1</translation>
    </message>
    <message>
        <source>It replaces the default policy for ordinary tasks. Real-time and deadline tasks keep their classes.</source>
        <translation>Он заменяет политику по умолчанию для обычных задач. Задачи реального времени и deadline остаются в своих классах.</translation>
    </message>
    <message>
        <source>This kernel accepts an eBPF scheduler</source>
        <translation>Это ядро поддерживает eBPF-планировщик</translation>
    </message>
    <message>
        <source>The scx project provides schedulers for this use: scx_lavd was designed for games, and scx_bpfland for interactive tasks under load. Compare them with the measurements of this program.</source>
        <translation>Проект scx предлагает планировщики для этой цели: scx_lavd создан для игр, а scx_bpfland — для интерактивных задач под нагрузкой. Сравните их по измерениям этой программы.</translation>
    </message>
    <message>
        <source>The real-time bandwidth safeguard is disabled</source>
        <translation>Защитное ограничение полосы реального времени отключено</translation>
    </message>
    <message>
        <source>A real-time task that loops freezes its processor. This is acceptable only for a proven application on isolated processors.</source>
        <translation>Зациклившаяся задача реального времени подвешивает свой процессор. Это допустимо только для проверенного приложения на изолированных процессорах.</translation>
    </message>
    <message>
        <source>The frequency of the processors follows the load with a delay</source>
        <translation>Частота процессоров следует за нагрузкой с задержкой</translation>
    </message>
    <message>
        <source>Median latency</source>
        <translation>Медианная задержка</translation>
    </message>
    <message>
        <source>Latency (99 %)</source>
        <translation>Задержка (99 %)</translation>
    </message>
    <message>
        <source>Latency under load (99 %)</source>
        <translation>Задержка под нагрузкой (99 %)</translation>
    </message>
    <message>
        <source>Operations</source>
        <translation>Операции</translation>
    </message>
    <message>
        <source>Bandwidth</source>
        <translation>Пропускная способность</translation>
    </message>
    <message>
        <source>The original settings could not be restored after the trial %1. Undo the last change in the history.</source>
        <translation>Не удалось восстановить исходные настройки после испытания %1. Отмените последнее изменение в истории.</translation>
    </message>
    <message>
        <source>Nothing can be compared: only %1 configuration could be measured.</source>
        <translation>Сравнивать нечего: удалось измерить только конфигурации: %1.</translation>
    </message>
    <message>
        <source>Keep the current configuration: %1 has the best result.</source>
        <translation>Оставьте текущую конфигурацию: %1 показывает лучший результат.</translation>
    </message>
    <message>
        <source>%1 is %2 % better than the current configuration.</source>
        <translation>%1 на %2 % лучше текущей конфигурации.</translation>
    </message>
    <message>
        <source>Keep the current configuration: the difference with %1 is within the noise.</source>
        <translation>Оставьте текущую конфигурацию: разница с %1 в пределах погрешности.</translation>
    </message>
    <message>
        <source>Governor performance</source>
        <translation>Governor performance</translation>
    </message>
    <message>
        <source>Preemption %1</source>
        <translation>Вытеснение %1</translation>
    </message>
    <message>
        <source>Time slice %1</source>
        <translation>Квант времени %1</translation>
    </message>
    <message>
        <source>The test needs 1 GiB of free space.</source>
        <translation>Для теста нужен 1 GiB свободного места.</translation>
    </message>
    <message>
        <source>Direct I/O is not possible in %1: %2</source>
        <translation>Прямой I/O невозможен в %1: %2</translation>
    </message>
    <message>
        <source>The test file could not be written.</source>
        <translation>Не удалось записать тестовый файл.</translation>
    </message>
    <message>
        <source>The measurement was interrupted.</source>
        <translation>Измерение прервано.</translation>
    </message>
    <message>
        <source>Real-time policies need a privilege. Run: sudo lke-cli bench-process</source>
        <translation>Политики реального времени требуют привилегий. Выполните: sudo lke-cli bench-process</translation>
    </message>
    <message>
        <source>Processor</source>
        <translation>Процессор</translation>
    </message>
    <message>
        <source>Processes</source>
        <translation>Процессы</translation>
    </message>
    <message>
        <source>Storage</source>
        <translation>Накопители</translation>
    </message>
    <message>
        <source>Limits</source>
        <translation>Лимиты</translation>
    </message>
    <message>
        <source>Security</source>
        <translation>Безопасность</translation>
    </message>
    <message>
        <source>The turbo frequencies are disabled</source>
        <translation>Турбочастоты отключены</translation>
    </message>
    <message>
        <source>One busy thread can lose a third of its speed. The setting is useful only for constant timings or less heat.</source>
        <translation>Один загруженный поток может потерять треть скорости. Настройка полезна только ради постоянных таймингов или меньшего нагрева.</translation>
    </message>
    <message>
        <source>NUMA balancing runs on a machine with one memory node</source>
        <translation>Балансировка NUMA работает на машине с одним узлом памяти</translation>
    </message>
    <message>
        <source>It causes page faults to find a better node, and there is none.</source>
        <translation>Она вызывает отказы страниц, чтобы найти лучший узел, а его нет.</translation>
    </message>
    <message>
        <source>Automatic task groups are disabled</source>
        <translation>Автоматические группы задач отключены</translation>
    </message>
    <message>
        <source>With them, a build with many jobs in a terminal counts as one task against the game.</source>
        <translation>С ними сборка с множеством заданий в терминале считается одной задачей в конкуренции с игрой.</translation>
    </message>
    <message>
        <source>The settings do not suit a compressed swap</source>
        <translation>Настройки не подходят для сжатого swap</translation>
    </message>
    <message>
        <source>Swapping to compressed memory is much faster than reading a file again, and reading several pages in advance has no benefit.</source>
        <translation>Подкачка в сжатую память намного быстрее повторного чтения файла, а упреждающее чтение нескольких страниц не даёт выигрыша.</translation>
    </message>
    <message>
        <source>The system has no swap</source>
        <translation>В системе нет swap</translation>
    </message>
    <message>
        <source>Without swap, unused anonymous pages stay in memory, and the system freezes for a longer time before the OOM killer acts.</source>
        <translation>Без swap неиспользуемые анонимные страницы остаются в памяти, и система дольше «зависает», прежде чем сработает OOM killer.</translation>
    </message>
    <message>
        <source>Install zram-generator or zram-tools, or create a swap file.</source>
        <translation>Установите zram-generator или zram-tools либо создайте swap-файл.</translation>
    </message>
    <message>
        <source>Programs are read back from the swap</source>
        <translation>Программы читаются обратно из swap</translation>
    </message>
    <message>
        <source>%1/s read from the swap, vm.swappiness = %2</source>
        <translation>%1/s читается из swap, vm.swappiness = %2</translation>
    </message>
    <message>
        <source>Each access to a swapped page stops the program during a disk read. A lower value frees the file cache first.</source>
        <translation>Каждое обращение к вытесненной в swap странице останавливает программу на время чтения с диска. При меньшем значении сначала освобождается файловый кэш.</translation>
    </message>
    <message>
        <source>Programs have to free memory themselves</source>
        <translation>Программам приходится самим освобождать память</translation>
    </message>
    <message>
        <source>%1 direct reclaims per hour since the boot</source>
        <translation>%1 прямых reclaim в час с момента загрузки</translation>
    </message>
    <message>
        <source>kswapd starts too late. A higher watermark starts it earlier, and keeps about 1 % of the memory free.</source>
        <translation>kswapd запускается слишком поздно. Более высокий watermark запускает его раньше и держит свободным около 1 % памяти.</translation>
    </message>
    <message>
        <source>Up to %1 can wait to be written to the disk</source>
        <translation>До %1 может ожидать записи на диск</translation>
    </message>
    <message>
        <source>When this amount is reached, every program that writes stops until the disk catches up. Smaller and more frequent writes avoid long pauses, and lose less data after a power failure.</source>
        <translation>Когда этот объём достигнут, все пишущие программы останавливаются, пока диск не догонит. Меньшие и более частые записи избегают долгих пауз и теряют меньше данных при отключении питания.</translation>
    </message>
    <message>
        <source>Reserved huge pages are not used</source>
        <translation>Зарезервированные huge pages не используются</translation>
    </message>
    <message>
        <source>No other program can use this memory. Keep it if a database or a virtual machine will start later.</source>
        <translation>Никакая другая программа не может использовать эту память. Оставьте их, если позже запустится база данных или виртуальная машина.</translation>
    </message>
    <message>
        <source>The I/O scheduler of %1 can be improved</source>
        <translation>Планировщик I/O для %1 можно улучшить</translation>
    </message>
    <message>
        <source>%1 instead of %2</source>
        <translation>%1 вместо %2</translation>
    </message>
    <message>
        <source>An NVMe disk has its own parallel queues: sorting the requests only costs processor time.</source>
        <translation>У диска NVMe есть собственные параллельные очереди: сортировка запросов только тратит процессорное время.</translation>
    </message>
    <message>
        <source>This choice suits most disks of this type. Confirm it with the comparison of the I/O schedulers.</source>
        <translation>Этот выбор подходит большинству дисков такого типа. Проверьте его сравнением планировщиков I/O.</translation>
    </message>
    <message>
        <source>The read-ahead of the hard disk %1 is short</source>
        <translation>Упреждающее чтение жёсткого диска %1 мало</translation>
    </message>
    <message>
        <source>A longer read-ahead reduces the head movements when large files are read.</source>
        <translation>Большее упреждающее чтение сокращает перемещения головок при чтении больших файлов.</translation>
    </message>
    <message>
        <source>Every read of a file in %1 causes a write</source>
        <translation>Каждое чтение файла в %1 вызывает запись</translation>
    </message>
    <message>
        <source>The access time is updated at each read.</source>
        <translation>Время доступа обновляется при каждом чтении.</translation>
    </message>
    <message>
        <source>Add the option noatime to this file system in /etc/fstab.</source>
        <translation>Добавьте опцию noatime для этой файловой системы в /etc/fstab.</translation>
    </message>
    <message>
        <source>The TCP buffers are too small for this link</source>
        <translation>Буферы TCP слишком малы для этого канала</translation>
    </message>
    <message>
        <source>%1 Mbit/s needs %2 for a peer at 100 ms</source>
        <translation>%1 Mbit/s требует %2 для узла на расстоянии 100 ms</translation>
    </message>
    <message>
        <source>One connection cannot use the whole link over a long distance. The kernel only allocates what a connection needs.</source>
        <translation>Одно соединение не может использовать весь канал на большом расстоянии. Ядро выделяет только столько, сколько нужно соединению.</translation>
    </message>
    <message>
        <source>BBR can replace the congestion control</source>
        <translation>BBR может заменить управление перегрузкой</translation>
    </message>
    <message>
        <source>%1 of the segments are sent again</source>
        <translation>%1 сегментов отправляется повторно</translation>
    </message>
    <message>
        <source>BBR measures the bandwidth instead of waiting for losses. It helps on long or lossy links, and takes more than its share from other algorithms.</source>
        <translation>BBR измеряет пропускную способность, а не ждёт потерь. Он помогает на длинных каналах или каналах с потерями и забирает у других алгоритмов больше своей доли.</translation>
    </message>
    <message>
        <source>Load the module first: modprobe tcp_bbr, and add it to /etc/modules-load.d to keep it.</source>
        <translation>Сначала загрузите модуль: modprobe tcp_bbr, и добавьте его в /etc/modules-load.d, чтобы сохранить.</translation>
    </message>
    <message>
        <source>The kernel dropped received packets</source>
        <translation>Ядро отбросило принятые пакеты</translation>
    </message>
    <message>
        <source>%1 packets since the boot</source>
        <translation>%1 пакетов с момента загрузки</translation>
    </message>
    <message>
        <source>The queue between the network card and the protocols was full.</source>
        <translation>Очередь между сетевой картой и протоколами была переполнена.</translation>
    </message>
    <message>
        <source>The reception of packets runs out of time</source>
        <translation>Приёму пакетов не хватает времени</translation>
    </message>
    <message>
        <source>%1 interruptions since the boot</source>
        <translation>%1 прерываний обработки с момента загрузки</translation>
    </message>
    <message>
        <source>The softirq stopped while packets were still waiting. A larger budget increases the throughput and the latency of the other tasks.</source>
        <translation>softirq остановился, когда пакеты ещё ожидали. Больший budget повышает пропускную способность и задержку остальных задач.</translation>
    </message>
    <message>
        <source>A server refused connections</source>
        <translation>Сервер отклонил соединения</translation>
    </message>
    <message>
        <source>%1 since the boot</source>
        <translation>%1 с момента загрузки</translation>
    </message>
    <message>
        <source>The queue of accepted connections was full. The program must also ask for a longer queue in listen(2), and restart.</source>
        <translation>Очередь принятых соединений была заполнена. Программа должна также запросить более длинную очередь в listen(2) и перезапуститься.</translation>
    </message>
    <message>
        <source>The connection tracking table is almost full</source>
        <translation>Таблица отслеживания соединений почти заполнена</translation>
    </message>
    <message>
        <source>New connections are dropped when it is full. Each entry uses about 320 bytes.</source>
        <translation>При её заполнении новые соединения отбрасываются. Каждая запись занимает около 320 байт.</translation>
    </message>
    <message>
        <source>The system is close to its limit of open files</source>
        <translation>Система близка к лимиту открытых файлов</translation>
    </message>
    <message>
        <source>Every program fails to open files when the limit is reached.</source>
        <translation>При достижении лимита ни одна программа не сможет открывать файлы.</translation>
    </message>
    <message>
        <source>The system is close to its limit of tasks</source>
        <translation>Система близка к лимиту задач</translation>
    </message>
    <message>
        <source>No program can start when the limit is reached. Look for a program that creates threads without end.</source>
        <translation>При достижении лимита не запустится ни одна программа. Найдите программу, бесконечно создающую потоки.</translation>
    </message>
    <message>
        <source>Few files can be watched</source>
        <translation>Можно отслеживать мало файлов</translation>
    </message>
    <message>
        <source>Development environments and synchronization tools stop detecting changes. An unused watch costs nothing.</source>
        <translation>Среды разработки и средства синхронизации перестают замечать изменения. Неиспользуемое наблюдение ничего не стоит.</translation>
    </message>
    <message>
        <source>The setting ends with the process. If it is a systemd service, keep it with: %1</source>
        <translation>Настройка пропадёт вместе с процессом. Если это служба systemd, сохраните её так: %1</translation>
    </message>
    <message>
        <source>Related parameters: %1</source>
        <translation>Связанные параметры: %1</translation>
    </message>
    <message>
        <source>The system bus is not available.</source>
        <translation>Системная шина недоступна.</translation>
    </message>
    <message>
        <source>The privileged helper is not available. Install the program, or run it as root.</source>
        <translation>Привилегированный помощник недоступен. Установите программу или запустите её от root.</translation>
    </message>
    <message>
        <source>System</source>
        <translation>Система</translation>
    </message>
    <message>
        <source>Firmware</source>
        <translation>Прошивка</translation>
    </message>
    <message>
        <source>Graphics</source>
        <translation>Графика</translation>
    </message>
    <message>
        <source>Display</source>
        <translation>Дисплей</translation>
    </message>
    <message>
        <source>Audio</source>
        <translation>Звук</translation>
    </message>
    <message>
        <source>USB</source>
        <translation>USB</translation>
    </message>
    <message>
        <source>Input</source>
        <translation>Ввод</translation>
    </message>
    <message>
        <source>Camera</source>
        <translation>Камера</translation>
    </message>
    <message>
        <source>Bridges and controllers</source>
        <translation>Мосты и контроллеры</translation>
    </message>
    <message>
        <source>Buses</source>
        <translation>Шины</translation>
    </message>
    <message>
        <source>Power</source>
        <translation>Питание</translation>
    </message>
    <message>
        <source>Sensors</source>
        <translation>Датчики</translation>
    </message>
    <message>
        <source>Other</source>
        <translation>Прочее</translation>
    </message>
    <message>
        <source>Date</source>
        <translation>Дата</translation>
    </message>
    <message>
        <source>Motherboard %1 %2</source>
        <translation>Материнская плата %1 %2</translation>
    </message>
    <message>
        <source>Version</source>
        <translation>Версия</translation>
    </message>
    <message>
        <source>Serial number</source>
        <translation>Серийный номер</translation>
    </message>
    <message>
        <source>Socket %1</source>
        <translation>Сокет %1</translation>
    </message>
    <message>
        <source>Model</source>
        <translation>Модель</translation>
    </message>
    <message>
        <source>Maximum frequency</source>
        <translation>Максимальная частота</translation>
    </message>
    <message>
        <source>Current frequency</source>
        <translation>Текущая частота</translation>
    </message>
    <message>
        <source>External clock</source>
        <translation>Внешняя частота</translation>
    </message>
    <message>
        <source>Memory array</source>
        <translation>Массив памяти</translation>
    </message>
    <message>
        <source>Maximum capacity</source>
        <translation>Максимальный объём</translation>
    </message>
    <message>
        <source>Slots</source>
        <translation>Слоты</translation>
    </message>
    <message>
        <source>yes</source>
        <translation>да</translation>
    </message>
    <message>
        <source>no</source>
        <translation>нет</translation>
    </message>
    <message>
        <source>Empty slot %1</source>
        <translation>Пустой слот %1</translation>
    </message>
    <message>
        <source>Manufacturer</source>
        <translation>Производитель</translation>
    </message>
    <message>
        <source>Part number</source>
        <translation>Парт-номер</translation>
    </message>
    <message>
        <source>Form factor</source>
        <translation>Форм-фактор</translation>
    </message>
    <message>
        <source>Maximum speed</source>
        <translation>Максимальная скорость</translation>
    </message>
    <message>
        <source>Configured speed</source>
        <translation>Настроенная скорость</translation>
    </message>
    <message>
        <source>Voltage</source>
        <translation>Напряжение</translation>
    </message>
    <message>
        <source>Bank</source>
        <translation>Банк</translation>
    </message>
    <message>
        <source>Ranks</source>
        <translation>Ранги</translation>
    </message>
    <message>
        <source>Slot %1</source>
        <translation>Слот %1</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>Тип</translation>
    </message>
    <message>
        <source>State</source>
        <translation>Состояние</translation>
    </message>
    <message>
        <source>in use</source>
        <translation>используется</translation>
    </message>
    <message>
        <source>Architecture</source>
        <translation>Архитектура</translation>
    </message>
    <message>
        <source>Chassis</source>
        <translation>Корпус</translation>
    </message>
    <message>
        <source>Family</source>
        <translation>Семейство</translation>
    </message>
    <message>
        <source>Reference</source>
        <translation>Артикул</translation>
    </message>
    <message>
        <source>Motherboard</source>
        <translation>Материнская плата</translation>
    </message>
    <message>
        <source>Release</source>
        <translation>Выпуск</translation>
    </message>
    <message>
        <source>Controller firmware</source>
        <translation>Прошивка контроллера</translation>
    </message>
    <message>
        <source>Boot mode</source>
        <translation>Режим загрузки</translation>
    </message>
    <message>
        <source>ACPI tables</source>
        <translation>Таблицы ACPI</translation>
    </message>
    <message>
        <source>Vendor</source>
        <translation>Поставщик</translation>
    </message>
    <message>
        <source>Family, model, stepping</source>
        <translation>Семейство, модель, степпинг</translation>
    </message>
    <message>
        <source>Microcode</source>
        <translation>Микрокод</translation>
    </message>
    <message>
        <source>Address sizes</source>
        <translation>Разрядность адресов</translation>
    </message>
    <message>
        <source>Notable features</source>
        <translation>Заметные возможности</translation>
    </message>
    <message>
        <source>Hardware bugs</source>
        <translation>Аппаратные дефекты</translation>
    </message>
    <message>
        <source>All flags</source>
        <translation>Все флаги</translation>
    </message>
    <message>
        <source>Cores, threads</source>
        <translation>Ядра, потоки</translation>
    </message>
    <message>
        <source>%1 cores, %2 threads (%3)</source>
        <translation>ядер: %1, потоков: %2 (%3)</translation>
    </message>
    <message>
        <source>Performance cores</source>
        <translation>Производительные ядра</translation>
    </message>
    <message>
        <source>Efficient cores</source>
        <translation>Эффективные ядра</translation>
    </message>
    <message>
        <source>Processors</source>
        <translation>Процессоры</translation>
    </message>
    <message>
        <source>Cache L%1 %2, %3</source>
        <translation>Кэш L%1 %2, %3</translation>
    </message>
    <message>
        <source>Associativity</source>
        <translation>Ассоциативность</translation>
    </message>
    <message>
        <source>Sets</source>
        <translation>Наборы</translation>
    </message>
    <message>
        <source>Line</source>
        <translation>Строка</translation>
    </message>
    <message>
        <source>NUMA node %1</source>
        <translation>Узел NUMA %1</translation>
    </message>
    <message>
        <source>Capacity</source>
        <translation>Объём</translation>
    </message>
    <message>
        <source>Distances</source>
        <translation>Расстояния</translation>
    </message>
    <message>
        <source>Memory controller %1</source>
        <translation>Контроллер памяти %1</translation>
    </message>
    <message>
        <source>Corrected errors</source>
        <translation>Исправленные ошибки</translation>
    </message>
    <message>
        <source>Uncorrected errors</source>
        <translation>Неисправимые ошибки</translation>
    </message>
    <message>
        <source>Class</source>
        <translation>Класс</translation>
    </message>
    <message>
        <source>Identifier</source>
        <translation>Идентификатор</translation>
    </message>
    <message>
        <source>Subsystem</source>
        <translation>Подсистема</translation>
    </message>
    <message>
        <source>PCI Express link</source>
        <translation>Канал PCI Express</translation>
    </message>
    <message>
        <source>%1 x%2 (maximum: %3 x%4)</source>
        <translation>%1 x%2 (максимум: %3 x%4)</translation>
    </message>
    <message>
        <source>%1 vectors</source>
        <translation>векторов: %1</translation>
    </message>
    <message>
        <source>IOMMU group</source>
        <translation>Группа IOMMU</translation>
    </message>
    <message>
        <source>NUMA node</source>
        <translation>Узел NUMA</translation>
    </message>
    <message>
        <source>Power state</source>
        <translation>Состояние питания</translation>
    </message>
    <message>
        <source>Memory regions</source>
        <translation>Области памяти</translation>
    </message>
    <message>
        <source>Corrected PCIe errors</source>
        <translation>Исправленные ошибки PCIe</translation>
    </message>
    <message>
        <source>Declared name</source>
        <translation>Заявленное имя</translation>
    </message>
    <message>
        <source>USB version</source>
        <translation>Версия USB</translation>
    </message>
    <message>
        <source>Speed</source>
        <translation>Скорость</translation>
    </message>
    <message>
        <source>Maximum power</source>
        <translation>Максимальная мощность</translation>
    </message>
    <message>
        <source>Power management</source>
        <translation>Управление питанием</translation>
    </message>
    <message>
        <source>Interface %1</source>
        <translation>Интерфейс %1</translation>
    </message>
    <message>
        <source>class %1, driver %2</source>
        <translation>класс %1, драйвер %2</translation>
    </message>
    <message>
        <source>Technology</source>
        <translation>Технология</translation>
    </message>
    <message>
        <source>rotating disk</source>
        <translation>вращающийся диск</translation>
    </message>
    <message>
        <source>solid state</source>
        <translation>твердотельный</translation>
    </message>
    <message>
        <source>Removable</source>
        <translation>Съёмный</translation>
    </message>
    <message>
        <source>Sectors</source>
        <translation>Секторы</translation>
    </message>
    <message>
        <source>%1 B logical, %2 B physical</source>
        <translation>%1 B логический, %2 B физический</translation>
    </message>
    <message>
        <source>I/O scheduler</source>
        <translation>Планировщик I/O</translation>
    </message>
    <message>
        <source>Hardware queues</source>
        <translation>Аппаратные очереди</translation>
    </message>
    <message>
        <source>Queue depth</source>
        <translation>Глубина очереди</translation>
    </message>
    <message>
        <source>Write cache</source>
        <translation>Кэш записи</translation>
    </message>
    <message>
        <source>Partitions</source>
        <translation>Разделы</translation>
    </message>
    <message>
        <source>Built on</source>
        <translation>Построен на</translation>
    </message>
    <message>
        <source>virtual</source>
        <translation>виртуальный</translation>
    </message>
    <message>
        <source>wireless</source>
        <translation>беспроводной</translation>
    </message>
    <message>
        <source>wired</source>
        <translation>проводной</translation>
    </message>
    <message>
        <source>Address</source>
        <translation>Адрес</translation>
    </message>
    <message>
        <source>Queues</source>
        <translation>Очереди</translation>
    </message>
    <message>
        <source>Transmit queue length</source>
        <translation>Длина очереди передачи</translation>
    </message>
    <message>
        <source>Preferred mode</source>
        <translation>Предпочтительный режим</translation>
    </message>
    <message>
        <source>Year</source>
        <translation>Год</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Размер</translation>
    </message>
    <message>
        <source>Sound card %1</source>
        <translation>Звуковая карта %1</translation>
    </message>
    <message>
        <source>Physical location</source>
        <translation>Физическое расположение</translation>
    </message>
    <message>
        <source>Event nodes</source>
        <translation>Узлы событий</translation>
    </message>
    <message>
        <source>Connected</source>
        <translation>Подключено</translation>
    </message>
    <message>
        <source>Charge</source>
        <translation>Заряд</translation>
    </message>
    <message>
        <source>Cycles</source>
        <translation>Циклы</translation>
    </message>
    <message>
        <source>Battery health</source>
        <translation>Состояние батареи</translation>
    </message>
    <message>
        <source>Chemistry</source>
        <translation>Тип химии</translation>
    </message>
    <message>
        <source>Power limits %1</source>
        <translation>Лимиты мощности %1</translation>
    </message>
    <message>
        <source>Thermal zone %1</source>
        <translation>Тепловая зона %1</translation>
    </message>
    <message>
        <source>Temperature</source>
        <translation>Температура</translation>
    </message>
    <message>
        <source>Policy</source>
        <translation>Политика</translation>
    </message>
    <message>
        <source>Description</source>
        <translation>Описание</translation>
    </message>
    <message>
        <source>Random number generator</source>
        <translation>Генератор случайных чисел</translation>
    </message>
    <message>
        <source>Current source</source>
        <translation>Текущий источник</translation>
    </message>
    <message>
        <source>Available sources</source>
        <translation>Доступные источники</translation>
    </message>
    <message>
        <source>Groups</source>
        <translation>Группы</translation>
    </message>
    <message>
        <source>Bus</source>
        <translation>Шина</translation>
    </message>
    <message>
        <source>Hardware inventory</source>
        <translation>Инвентаризация оборудования</translation>
    </message>
    <message>
        <source>Driver</source>
        <translation>Драйвер</translation>
    </message>
    <message>
        <source>Kernel panic</source>
        <translation>Паника ядра</translation>
    </message>
    <message>
        <source>Kernel oops</source>
        <translation>Kernel oops</translation>
    </message>
    <message>
        <source>Kernel warning</source>
        <translation>Предупреждение ядра</translation>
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
        <translation>Зависшая задача</translation>
    </message>
    <message>
        <source>RCU stall</source>
        <translation>RCU stall</translation>
    </message>
    <message>
        <source>Out of memory</source>
        <translation>Нехватка памяти</translation>
    </message>
    <message>
        <source>I/O error</source>
        <translation>Ошибка I/O</translation>
    </message>
    <message>
        <source>File system error</source>
        <translation>Ошибка файловой системы</translation>
    </message>
    <message>
        <source>Hardware error</source>
        <translation>Аппаратная ошибка</translation>
    </message>
    <message>
        <source>Program crash</source>
        <translation>Сбой программы</translation>
    </message>
    <message>
        <source>Thermal throttling</source>
        <translation>Тепловой троттлинг</translation>
    </message>
    <message>
        <source>Firmware problem</source>
        <translation>Проблема прошивки</translation>
    </message>
    <message>
        <source>Network link down</source>
        <translation>Сетевой канал отключён</translation>
    </message>
    <message>
        <source>USB error</source>
        <translation>Ошибка USB</translation>
    </message>
    <message>
        <source>Access denied by the LSM</source>
        <translation>Доступ запрещён LSM</translation>
    </message>
    <message>
        <source>Invalid regular expression: %1</source>
        <translation>Неверное регулярное выражение: %1</translation>
    </message>
    <message>
        <source>Unknown level: %1</source>
        <translation>Неизвестный уровень: %1</translation>
    </message>
    <message>
        <source>Unknown problem: %1</source>
        <translation>Неизвестная проблема: %1</translation>
    </message>
    <message>
        <source>A number of seconds is expected: %1</source>
        <translation>Ожидается число секунд: %1</translation>
    </message>
    <message>
        <source>journald is not used by this system</source>
        <translation>Эта система не использует journald</translation>
    </message>
    <message>
        <source>Kernel messages of this boot (journald)</source>
        <translation>Сообщения ядра этой загрузки (journald)</translation>
    </message>
    <message>
        <source>Kernel messages of the previous boot (journald)</source>
        <translation>Сообщения ядра предыдущей загрузки (journald)</translation>
    </message>
    <message>
        <source>Services started during this boot (journald)</source>
        <translation>Службы, запущенные при этой загрузке (journald)</translation>
    </message>
    <message>
        <source>Boot duration by service (systemd-analyze)</source>
        <translation>Время загрузки по службам (systemd-analyze)</translation>
    </message>
    <message>
        <source>systemd is not used by this system</source>
        <translation>Эта система не использует systemd</translation>
    </message>
    <message>
        <source>Kernel messages saved at boot (Debian, Ubuntu, Mint, Gentoo)</source>
        <translation>Сообщения ядра, сохранённые при загрузке (Debian, Ubuntu, Mint, Gentoo)</translation>
    </message>
    <message>
        <source>Console messages of the boot (Fedora, Red Hat, Ubuntu)</source>
        <translation>Консольные сообщения загрузки (Fedora, Red Hat, Ubuntu)</translation>
    </message>
    <message>
        <source>Services started by OpenRC (Gentoo)</source>
        <translation>Службы, запущенные OpenRC (Gentoo)</translation>
    </message>
    <message>
        <source>only root can read this file</source>
        <translation>этот файл может читать только root</translation>
    </message>
    <message>
        <source>the file is empty</source>
        <translation>файл пуст</translation>
    </message>
    <message>
        <source>the file does not exist</source>
        <translation>файл не существует</translation>
    </message>
    <message>
        <source>The journal could not be read.</source>
        <translation>Не удалось прочитать журнал.</translation>
    </message>
    <message>
        <source>(root only)</source>
        <translation>(только root)</translation>
    </message>
    <message>
        <source>Heap</source>
        <translation>Куча</translation>
    </message>
    <message>
        <source>Stack</source>
        <translation>Стек</translation>
    </message>
    <message>
        <source>Anonymous</source>
        <translation>Анонимная</translation>
    </message>
    <message>
        <source>Program</source>
        <translation>Программа</translation>
    </message>
    <message>
        <source>Library</source>
        <translation>Библиотека</translation>
    </message>
    <message>
        <source>File</source>
        <translation>Файл</translation>
    </message>
    <message>
        <source>Shared memory</source>
        <translation>Разделяемая память</translation>
    </message>
    <message>
        <source>Device</source>
        <translation>Устройство</translation>
    </message>
    <message>
        <source>Kernel</source>
        <translation>Ядро</translation>
    </message>
    <message>
        <source>This file blocks, or reading it consumes its content.</source>
        <translation>Этот файл блокирует чтение, или чтение расходует его содержимое.</translation>
    </message>
    <message>
        <source>This file gives access to raw memory.</source>
        <translation>Этот файл даёт доступ к памяти напрямую.</translation>
    </message>
    <message>
        <source>voluntary or none</source>
        <translation>voluntary или none</translation>
    </message>
    <message>
        <source>Mandatory access control with labels and a type enforcement policy</source>
        <translation>Мандатное управление доступом с метками и политикой type enforcement</translation>
    </message>
    <message>
        <source>Mode</source>
        <translation>Режим</translation>
    </message>
    <message>
        <source>Policy version</source>
        <translation>Версия политики</translation>
    </message>
    <message>
        <source>Mandatory access control with one profile per program</source>
        <translation>Мандатное управление доступом с отдельным профилем для каждой программы</translation>
    </message>
    <message>
        <source>Profiles in enforce mode</source>
        <translation>Профили в режиме enforce</translation>
    </message>
    <message>
        <source>Profiles in complain mode</source>
        <translation>Профили в режиме complain</translation>
    </message>
    <message>
        <source>Profiles</source>
        <translation>Профили</translation>
    </message>
    <message>
        <source>Simplified mandatory access control with labels, used by embedded systems</source>
        <translation>Упрощённое мандатное управление доступом с метками для встраиваемых систем</translation>
    </message>
    <message>
        <source>Rules</source>
        <translation>Правила</translation>
    </message>
    <message>
        <source>Ambient label</source>
        <translation>Метка ambient</translation>
    </message>
    <message>
        <source>Mandatory access control based on the path of the programs</source>
        <translation>Мандатное управление доступом на основе путей программ</translation>
    </message>
    <message>
        <source>Out-of-tree hardening patch: RBAC, memory protections, restrictions of chroot</source>
        <translation>Внешний патч усиления защиты: RBAC, защита памяти, ограничения chroot</translation>
    </message>
    <message>
        <source>Configuration locked</source>
        <translation>Конфигурация заблокирована</translation>
    </message>
    <message>
        <source>Restricts ptrace between the processes of a user</source>
        <translation>Ограничивает ptrace между процессами пользователя</translation>
    </message>
    <message>
        <source>Sandbox that a program without privilege applies to itself</source>
        <translation>Песочница, которую непривилегированная программа применяет к себе</translation>
    </message>
    <message>
        <source>Prevents root from modifying the running kernel</source>
        <translation>Не позволяет root изменять работающее ядро</translation>
    </message>
    <message>
        <source>Level</source>
        <translation>Уровень</translation>
    </message>
    <message>
        <source>Security policies written as eBPF programs</source>
        <translation>Политики безопасности в виде eBPF-программ</translation>
    </message>
    <message>
        <source>Restricts the identity changes allowed by CAP_SETUID</source>
        <translation>Ограничивает смену идентификаторов, разрешённую CAP_SETUID</translation>
    </message>
    <message>
        <source>Kernel files are only loaded from one trusted file system</source>
        <translation>Файлы ядра загружаются только из одной доверенной файловой системы</translation>
    </message>
    <message>
        <source>Integrity policy: only verified files can be executed</source>
        <translation>Политика целостности: выполнять можно только проверенные файлы</translation>
    </message>
    <message>
        <source>Measures and verifies the integrity of files</source>
        <translation>Измеряет и проверяет целостность файлов</translation>
    </message>
    <message>
        <source>Capabilities</source>
        <translation>Capabilities</translation>
    </message>
    <message>
        <source>Splits the power of root in independent privileges</source>
        <translation>Делит полномочия root на независимые привилегии</translation>
    </message>
    <message>
        <source>The firmware only starts signed boot loaders and kernels.</source>
        <translation>Прошивка запускает только подписанные загрузчики и ядра.</translation>
    </message>
    <message>
        <source>Signed modules only</source>
        <translation>Только подписанные модули</translation>
    </message>
    <message>
        <source>An unsigned module cannot be loaded.</source>
        <translation>Неподписанный модуль нельзя загрузить.</translation>
    </message>
    <message>
        <source>Address space layout randomization of the processes.</source>
        <translation>Рандомизация адресного пространства процессов.</translation>
    </message>
    <message>
        <source>Hides the addresses of the kernel.</source>
        <translation>Скрывает адреса ядра.</translation>
    </message>
    <message>
        <source>Reserves the kernel log to administrators.</source>
        <translation>Оставляет журнал ядра только администраторам.</translation>
    </message>
    <message>
        <source>Restricts performance counters for regular users.</source>
        <translation>Ограничивает счётчики производительности для обычных пользователей.</translation>
    </message>
    <message>
        <source>Regular users cannot load eBPF programs.</source>
        <translation>Обычные пользователи не могут загружать eBPF-программы.</translation>
    </message>
    <message>
        <source>Protects the eBPF compiler against JIT spraying.</source>
        <translation>Защищает компилятор eBPF от JIT spraying.</translation>
    </message>
    <message>
        <source>A process cannot read the memory of its siblings.</source>
        <translation>Процесс не может читать память соседних процессов.</translation>
    </message>
    <message>
        <source>The running kernel cannot be replaced.</source>
        <translation>Работающее ядро нельзя заменить.</translation>
    </message>
    <message>
        <source>Blocks symbolic link attacks in shared directories.</source>
        <translation>Блокирует атаки через символические ссылки в общих каталогах.</translation>
    </message>
    <message>
        <source>Blocks hard link attacks.</source>
        <translation>Блокирует атаки через жёсткие ссылки.</translation>
    </message>
    <message>
        <source>Blocks attacks on FIFOs in shared directories.</source>
        <translation>Блокирует атаки на FIFO в общих каталогах.</translation>
    </message>
    <message>
        <source>Blocks attacks on files in shared directories.</source>
        <translation>Блокирует атаки на файлы в общих каталогах.</translation>
    </message>
    <message>
        <source>Memory of privileged programs is not dumped.</source>
        <translation>Память привилегированных программ не попадает в дампы.</translation>
    </message>
    <message>
        <source>Resists SYN flood attacks.</source>
        <translation>Противостоит атакам SYN flood.</translation>
    </message>
    <message>
        <source>Drops packets with a forged source address.</source>
        <translation>Отбрасывает пакеты с поддельным адресом источника.</translation>
    </message>
    <message>
        <source>not supported</source>
        <translation>не поддерживается</translation>
    </message>
    <message numerus="yes">
        <source>%n device(s)</source>
        <translation>
            <numerusform>%n устройство</numerusform>
            <numerusform>%n устройства</numerusform>
            <numerusform>%n устройств</numerusform>
        </translation>
    </message>
    <message>
        <source>%1 threads</source>
        <translation>потоков: %1</translation>
    </message>
    <message>
        <source>%1 mounts</source>
        <translation>монтирований: %1</translation>
    </message>
    <message>
        <source>Threads</source>
        <translation>Потоки</translation>
    </message>
    <message>
        <source>Running</source>
        <translation>Выполняются</translation>
    </message>
    <message>
        <source>Blocked on I/O</source>
        <translation>Заблокированы на I/O</translation>
    </message>
    <message>
        <source>Created since the boot</source>
        <translation>Создано с загрузки</translation>
    </message>
    <message>
        <source>CPU pressure</source>
        <translation>Нехватка CPU</translation>
    </message>
    <message>
        <source>Context switches</source>
        <translation>Переключения контекста</translation>
    </message>
    <message>
        <source>Longest run queue delay</source>
        <translation>Макс. задержка в run queue</translation>
    </message>
    <message>
        <source>Load average</source>
        <translation>Средняя нагрузка</translation>
    </message>
    <message>
        <source>Tickless CPUs</source>
        <translation>CPU без тика</translation>
    </message>
    <message>
        <source>Page faults</source>
        <translation>Отказы страниц</translation>
    </message>
    <message>
        <source>Major faults</source>
        <translation>Major faults</translation>
    </message>
    <message>
        <source>%1 open files</source>
        <translation>открытых файлов: %1</translation>
    </message>
    <message>
        <source>Open files</source>
        <translation>Открытые файлы</translation>
    </message>
    <message>
        <source>Cached directory entries</source>
        <translation>Кэшированные записи каталогов</translation>
    </message>
    <message>
        <source>%1 segments</source>
        <translation>сегментов: %1</translation>
    </message>
    <message>
        <source>Shared memory segments</source>
        <translation>Сегменты разделяемой памяти</translation>
    </message>
    <message>
        <source>Semaphore arrays</source>
        <translation>Массивы семафоров</translation>
    </message>
    <message>
        <source>Message queues</source>
        <translation>Очереди сообщений</translation>
    </message>
    <message numerus="yes">
        <source>%n module(s)</source>
        <translation>
            <numerusform>%n модуль</numerusform>
            <numerusform>%n модуля</numerusform>
            <numerusform>%n модулей</numerusform>
        </translation>
    </message>
    <message>
        <source>Tainted</source>
        <translation>Tainted</translation>
    </message>
    <message>
        <source>%1 algorithms</source>
        <translation>алгоритмов: %1</translation>
    </message>
    <message>
        <source>Registered algorithms</source>
        <translation>Зарегистрированные алгоритмы</translation>
    </message>
    <message>
        <source>Accelerated</source>
        <translation>С ускорением</translation>
    </message>
    <message>
        <source>%1 used</source>
        <translation>занято %1</translation>
    </message>
    <message>
        <source>Memory pressure</source>
        <translation>Нехватка памяти (PSI)</translation>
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
        <translation>Фрагментация зоны %1</translation>
    </message>
    <message>
        <source>Share of the free memory that cannot provide a 2 MiB page.</source>
        <translation>Доля свободной памяти, из которой нельзя получить страницу 2 MiB.</translation>
    </message>
    <message>
        <source>Registered disk file systems</source>
        <translation>Зарегистрированные дисковые файловые системы</translation>
    </message>
    <message>
        <source>%1 TCP connections</source>
        <translation>TCP-соединений: %1</translation>
    </message>
    <message>
        <source>Retransmissions</source>
        <translation>Повторные передачи</translation>
    </message>
    <message>
        <source>Listen queue overflows</source>
        <translation>Переполнения очереди listen</translation>
    </message>
    <message>
        <source>Congestion control</source>
        <translation>Управление перегрузкой</translation>
    </message>
    <message>
        <source>%1 flows</source>
        <translation>потоков данных: %1</translation>
    </message>
    <message>
        <source>Tracked connections</source>
        <translation>Отслеживаемые соединения</translation>
    </message>
    <message>
        <source>Clock event device</source>
        <translation>Устройство clock event</translation>
    </message>
    <message>
        <source>Uptime</source>
        <translation>Время работы</translation>
    </message>
    <message>
        <source>Interrupts</source>
        <translation>Прерывания</translation>
    </message>
    <message>
        <source>Software interrupts</source>
        <translation>Программные прерывания</translation>
    </message>
    <message>
        <source>CPU time in interrupts</source>
        <translation>Время CPU в прерываниях</translation>
    </message>
    <message>
        <source>Default affinity</source>
        <translation>Affinity по умолчанию</translation>
    </message>
    <message>
        <source>%1 read, %2 written, %3 busy, %4 ms wait</source>
        <translation>чтение %1, запись %2, занят %3, ожидание %4 ms</translation>
    </message>
    <message>
        <source>I/O pressure</source>
        <translation>Нехватка I/O</translation>
    </message>
    <message>
        <source>Packets dropped by the backlog</source>
        <translation>Пакеты, отброшенные backlog</translation>
    </message>
    <message>
        <source>Exhausted budgets</source>
        <translation>Исчерпанные budget</translation>
    </message>
    <message>
        <source>%1 modules</source>
        <translation>модулей: %1</translation>
    </message>
    <message>
        <source>Loaded modules</source>
        <translation>Загруженные модули</translation>
    </message>
    <message>
        <source>Classes</source>
        <translation>Классы</translation>
    </message>
    <message>
        <source>fixed</source>
        <translation>фиксированная</translation>
    </message>
    <message>
        <source>Frequency driver</source>
        <translation>Драйвер частоты</translation>
    </message>
    <message>
        <source>Governor</source>
        <translation>Governor</translation>
    </message>
    <message>
        <source>Energy preference</source>
        <translation>Энергопредпочтение</translation>
    </message>
    <message>
        <source>Idle driver</source>
        <translation>Драйвер простоя</translation>
    </message>
    <message>
        <source>Thermal throttling events</source>
        <translation>События троттлинга</translation>
    </message>
    <message>
        <source>Sleep modes</source>
        <translation>Режимы сна</translation>
    </message>
    <message>
        <source>Idle state %1</source>
        <translation>Состояние простоя %1</translation>
    </message>
    <message>
        <source>Pseudo terminals</source>
        <translation>Псевдотерминалы</translation>
    </message>
    <message>
        <source>Consoles</source>
        <translation>Консоли</translation>
    </message>
    <message>
        <source>Line disciplines</source>
        <translation>Дисциплины линий</translation>
    </message>
    <message>
        <source>User</source>
        <translation>Пользователь</translation>
    </message>
    <message>
        <source>I/O wait</source>
        <translation>Ожидание I/O</translation>
    </message>
    <message>
        <source>Stolen</source>
        <translation>Украдено</translation>
    </message>
    <message>
        <source>Online</source>
        <translation>Онлайн</translation>
    </message>
    <message>
        <source>NUMA nodes</source>
        <translation>Узлы NUMA</translation>
    </message>
    <message numerus="yes">
        <source>%n disk(s)</source>
        <translation>
            <numerusform>%n диск</numerusform>
            <numerusform>%n диска</numerusform>
            <numerusform>%n дисков</numerusform>
        </translation>
    </message>
    <message>
        <source>%1 received, %2 sent</source>
        <translation>получено %1, отправлено %2</translation>
    </message>
    <message>
        <source>suspended</source>
        <translation>приостановлено</translation>
    </message>
    <message>
        <source>load unknown</source>
        <translation>нагрузка неизвестна</translation>
    </message>
    <message>
        <source>PCI devices</source>
        <translation>Устройства PCI</translation>
    </message>
    <message>
        <source>USB devices</source>
        <translation>Устройства USB</translation>
    </message>
    <message>
        <source>IOMMU groups</source>
        <translation>Группы IOMMU</translation>
    </message>
    <message>
        <source>User space interfaces</source>
        <translation>Интерфейсы пространства пользователя</translation>
    </message>
    <message>
        <source>Core subsystems</source>
        <translation>Основные подсистемы</translation>
    </message>
    <message>
        <source>Internal services</source>
        <translation>Внутренние службы</translation>
    </message>
    <message>
        <source>Hardware abstraction</source>
        <translation>Абстракция оборудования</translation>
    </message>
    <message>
        <source>Device drivers</source>
        <translation>Драйверы устройств</translation>
    </message>
    <message>
        <source>Hardware</source>
        <translation>Оборудование</translation>
    </message>
    <message>
        <source>Processing</source>
        <translation>Обработка</translation>
    </message>
    <message>
        <source>Devices</source>
        <translation>Устройства</translation>
    </message>
    <message>
        <source>Pseudo file systems that expose the kernel to user space.</source>
        <translation>Псевдофайловые системы, открывающие ядро пространству пользователя.</translation>
    </message>
    <message>
        <source>System calls</source>
        <translation>Системные вызовы</translation>
    </message>
    <message>
        <source>Entry point of every request made by a program.</source>
        <translation>Точка входа каждого запроса программы.</translation>
    </message>
    <message>
        <source>Virtual memory</source>
        <translation>Виртуальная память</translation>
    </message>
    <message>
        <source>Address space of each process: mmap, page tables and page faults.</source>
        <translation>Адресное пространство каждого процесса: mmap, таблицы страниц и отказы страниц.</translation>
    </message>
    <message>
        <source>Common interface of every file system: open, read, write and their caches.</source>
        <translation>Общий интерфейс всех файловых систем: open, read, write и их кэши.</translation>
    </message>
    <message>
        <source>Programming interface of the network.</source>
        <translation>Программный интерфейс сети.</translation>
    </message>
    <message>
        <source>Terminals</source>
        <translation>Терминалы</translation>
    </message>
    <message>
        <source>Consoles, serial lines, pseudo terminals and their line disciplines.</source>
        <translation>Консоли, последовательные линии, псевдотерминалы и их дисциплины линий.</translation>
    </message>
    <message>
        <source>Linux Security Modules: every sensitive operation asks for their approval.</source>
        <translation>Linux Security Modules: каждая чувствительная операция требует их одобрения.</translation>
    </message>
    <message>
        <source>Creation, signals and end of processes and threads.</source>
        <translation>Создание, сигналы и завершение процессов и потоков.</translation>
    </message>
    <message>
        <source>Paging and reclaim</source>
        <translation>Подкачка и reclaim</translation>
    </message>
    <message>
        <source>Finds free memory: page replacement, swap, compaction and the OOM killer.</source>
        <translation>Находит свободную память: замещение страниц, swap, уплотнение и OOM killer.</translation>
    </message>
    <message>
        <source>File systems</source>
        <translation>Файловые системы</translation>
    </message>
    <message>
        <source>Organization of the files on the disks, or on the network.</source>
        <translation>Организация файлов на дисках или в сети.</translation>
    </message>
    <message>
        <source>Protocols</source>
        <translation>Протоколы</translation>
    </message>
    <message>
        <source>TCP, UDP, IP and their congestion control.</source>
        <translation>TCP, UDP, IP и их управление перегрузкой.</translation>
    </message>
    <message>
        <source>Communication between processes: shared memory, semaphores, queues, futexes.</source>
        <translation>Взаимодействие процессов: разделяемая память, семафоры, очереди, futex.</translation>
    </message>
    <message>
        <source>Tracing and eBPF</source>
        <translation>Трассировка и eBPF</translation>
    </message>
    <message>
        <source>ftrace, perf events, kprobes and eBPF programs.</source>
        <translation>ftrace, perf events, kprobes и eBPF-программы.</translation>
    </message>
    <message>
        <source>Process scheduler</source>
        <translation>Планировщик процессов</translation>
    </message>
    <message>
        <source>Chooses the task of each CPU: EEVDF or CFS, real-time and deadline classes.</source>
        <translation>Выбирает задачу для каждого CPU: EEVDF или CFS, классы реального времени и deadline.</translation>
    </message>
    <message>
        <source>Page cache</source>
        <translation>Страничный кэш</translation>
    </message>
    <message>
        <source>Keeps the content of files in memory and writes it back later.</source>
        <translation>Держит содержимое файлов в памяти и записывает его позже.</translation>
    </message>
    <message>
        <source>Cryptography</source>
        <translation>Криптография</translation>
    </message>
    <message>
        <source>Algorithms used by dm-crypt, IPsec, WireGuard and module signatures.</source>
        <translation>Алгоритмы, используемые dm-crypt, IPsec, WireGuard и подписями модулей.</translation>
    </message>
    <message>
        <source>Packet filtering, address translation and connection tracking.</source>
        <translation>Фильтрация пакетов, трансляция адресов и отслеживание соединений.</translation>
    </message>
    <message>
        <source>Device model</source>
        <translation>Модель устройств</translation>
    </message>
    <message>
        <source>Buses, classes, drivers and loadable modules.</source>
        <translation>Шины, классы, драйверы и загружаемые модули.</translation>
    </message>
    <message>
        <source>Time</source>
        <translation>Время</translation>
    </message>
    <message>
        <source>Clock sources, high resolution timers and the tick.</source>
        <translation>Источники времени, таймеры высокого разрешения и тик.</translation>
    </message>
    <message>
        <source>Hardware interrupts, software interrupts and workqueues.</source>
        <translation>Аппаратные прерывания, программные прерывания и workqueue.</translation>
    </message>
    <message>
        <source>Allocators</source>
        <translation>Аллокаторы</translation>
    </message>
    <message>
        <source>Buddy allocator of physical pages and SLUB allocator of objects.</source>
        <translation>Buddy-аллокатор физических страниц и SLUB-аллокатор объектов.</translation>
    </message>
    <message>
        <source>Block layer</source>
        <translation>Блочный уровень</translation>
    </message>
    <message>
        <source>Merges and dispatches disk requests to the hardware queues.</source>
        <translation>Объединяет запросы к диску и направляет их в аппаратные очереди.</translation>
    </message>
    <message>
        <source>Packet scheduler</source>
        <translation>Планировщик пакетов</translation>
    </message>
    <message>
        <source>Queues packets before the adapter, and processes the received ones.</source>
        <translation>Ставит пакеты в очередь перед адаптером и обрабатывает принятые.</translation>
    </message>
    <message>
        <source>Frequencies, idle states, sleep and temperature limits.</source>
        <translation>Частоты, состояния простоя, сон и температурные лимиты.</translation>
    </message>
    <message>
        <source>Universal Serial Bus stack and its class drivers.</source>
        <translation>Стек Universal Serial Bus и его драйверы классов.</translation>
    </message>
    <message>
        <source>Sound cards and codecs.</source>
        <translation>Звуковые карты и кодеки.</translation>
    </message>
    <message>
        <source>Order of the disk requests: none, mq-deadline, kyber or bfq.</source>
        <translation>Порядок запросов к диску: none, mq-deadline, kyber или bfq.</translation>
    </message>
    <message>
        <source>Disk drivers</source>
        <translation>Драйверы дисков</translation>
    </message>
    <message>
        <source>NVMe, SATA, SCSI, MMC and virtio drivers.</source>
        <translation>Драйверы NVMe, SATA, SCSI, MMC и virtio.</translation>
    </message>
    <message>
        <source>Network drivers</source>
        <translation>Сетевые драйверы</translation>
    </message>
    <message>
        <source>Ethernet, Wi-Fi and virtual interfaces.</source>
        <translation>Ethernet, Wi-Fi и виртуальные интерфейсы.</translation>
    </message>
    <message>
        <source>Direct Rendering Manager: displays and graphics processors.</source>
        <translation>Direct Rendering Manager: дисплеи и графические процессоры.</translation>
    </message>
    <message>
        <source>Buses and sensors</source>
        <translation>Шины и датчики</translation>
    </message>
    <message>
        <source>PCI Express, USB controllers, IOMMU and temperature sensors.</source>
        <translation>PCI Express, контроллеры USB, IOMMU и датчики температуры.</translation>
    </message>
    <message>
        <source>Cores, threads, registers and caches.</source>
        <translation>Ядра, потоки, регистры и кэши.</translation>
    </message>
    <message>
        <source>Physical memory, address translation and TLB.</source>
        <translation>Физическая память, трансляция адресов и TLB.</translation>
    </message>
    <message>
        <source>Disks</source>
        <translation>Диски</translation>
    </message>
    <message>
        <source>Physical storage devices.</source>
        <translation>Физические устройства хранения.</translation>
    </message>
    <message>
        <source>Network adapters</source>
        <translation>Сетевые адаптеры</translation>
    </message>
    <message>
        <source>Physical network devices and their traffic.</source>
        <translation>Физические сетевые устройства и их трафик.</translation>
    </message>
    <message>
        <source>GPU and inputs</source>
        <translation>GPU и ввод</translation>
    </message>
    <message>
        <source>Graphics processors and input devices.</source>
        <translation>Графические процессоры и устройства ввода.</translation>
    </message>
    <message>
        <source>modprobe refused the operation.</source>
        <translation>modprobe отклонил операцию.</translation>
    </message>
    <message>
        <source>Invalid module name.</source>
        <translation>Неверное имя модуля.</translation>
    </message>
    <message>
        <source>Invalid module parameter: %1</source>
        <translation>Неверный параметр модуля: %1</translation>
    </message>
    <message>
        <source>Invalid parameter name: %1</source>
        <translation>Неверное имя параметра: %1</translation>
    </message>
    <message>
        <source>The value of %1 must be a single line that is not empty.</source>
        <translation>Значение %1 должно быть одной непустой строкой.</translation>
    </message>
    <message>
        <source>%1 expects a whole number, not &quot;%2&quot;.</source>
        <translation>%1 ожидает целое число, а не &quot;%2&quot;.</translation>
    </message>
    <message>
        <source>%1 must be between %2 and %3.</source>
        <translation>%1 должен быть от %2 до %3.</translation>
    </message>
    <message>
        <source>%1 only accepts 0 or 1.</source>
        <translation>%1 принимает только 0 или 1.</translation>
    </message>
    <message>
        <source>%1 only accepts: %2.</source>
        <translation>%1 принимает только: %2.</translation>
    </message>
    <message>
        <source>The process is not identified.</source>
        <translation>Процесс не определён.</translation>
    </message>
    <message>
        <source>The nice value must be between -20 and 19.</source>
        <translation>Значение nice должно быть от -20 до 19.</translation>
    </message>
    <message>
        <source>The real-time priority must be between 1 and 99.</source>
        <translation>Приоритет реального времени должен быть от 1 до 99.</translation>
    </message>
    <message>
        <source>SCHED_DEADLINE needs: 1024 ns ≤ runtime ≤ deadline ≤ period.</source>
        <translation>SCHED_DEADLINE требует: 1024 ns ≤ runtime ≤ deadline ≤ period.</translation>
    </message>
    <message>
        <source>SCHED_DEADLINE applies to a single thread.</source>
        <translation>SCHED_DEADLINE применяется к одному потоку.</translation>
    </message>
    <message>
        <source>The kernel does not accept an affinity with SCHED_DEADLINE.</source>
        <translation>Ядро не принимает affinity при SCHED_DEADLINE.</translation>
    </message>
    <message>
        <source>This scheduling policy cannot be selected.</source>
        <translation>Эту политику планирования нельзя выбрать.</translation>
    </message>
    <message>
        <source>The process %1 does not exist anymore.</source>
        <translation>Процесс %1 больше не существует.</translation>
    </message>
    <message>
        <source>The processors of the task %1 could not be changed: %2</source>
        <translation>Не удалось изменить процессоры задачи %1: %2</translation>
    </message>
    <message>
        <source>The policy of the task %1 could not be changed: %2</source>
        <translation>Не удалось изменить политику задачи %1: %2</translation>
    </message>
    <message>
        <source>%1 is not in the list of the settings that can be changed.</source>
        <translation>%1 нет в списке изменяемых настроек.</translation>
    </message>
    <message>
        <source>Unknown transaction: %1</source>
        <translation>Неизвестная транзакция: %1</translation>
    </message>
    <message>
        <source>The transaction %1 is damaged.</source>
        <translation>Транзакция %1 повреждена.</translation>
    </message>
    <message>
        <source>The number of changes is not valid.</source>
        <translation>Недопустимое число изменений.</translation>
    </message>
    <message>
        <source>%1 is protected, because it can run programs as root or has no lasting value.</source>
        <translation>%1 защищён, потому что может запускать программы от root или не имеет постоянного значения.</translation>
    </message>
    <message>
        <source>%1 cannot be kept after a reboot, because its name can change.</source>
        <translation>%1 нельзя сохранить после перезагрузки, потому что его имя может измениться.</translation>
    </message>
    <message>
        <source>%1 appears twice.</source>
        <translation>%1 указан дважды.</translation>
    </message>
    <message>
        <source>The kernel ignored the new value of %1.</source>
        <translation>Ядро проигнорировало новое значение %1.</translation>
    </message>
    <message>
        <source>The previous values could not all be restored: %1</source>
        <translation>Не все прежние значения удалось восстановить: %1</translation>
    </message>
    <message>
        <source>This transaction was already undone.</source>
        <translation>Эта транзакция уже отменена.</translation>
    </message>
</context>
<context>
    <name>QObject</name>
    <message>
        <source>Critical</source>
        <translation>Критично</translation>
    </message>
    <message>
        <source>Warning</source>
        <translation>Предупреждение</translation>
    </message>
    <message>
        <source>Information</source>
        <translation>Сведения</translation>
    </message>
    <message>
        <source>Use of the computer</source>
        <translation>Назначение компьютера</translation>
    </message>
    <message>
        <source>Apply the settings</source>
        <translation>Применить настройки</translation>
    </message>
    <message>
        <source>The changes are applied together, verified and recorded. They can be undone in the history.</source>
        <translation>Изменения применяются вместе, проверяются и записываются. Их можно отменить в истории.</translation>
    </message>
    <message>
        <source>High</source>
        <translation>Высокий</translation>
    </message>
    <message>
        <source>Medium</source>
        <translation>Средний</translation>
    </message>
    <message>
        <source>Low</source>
        <translation>Низкий</translation>
    </message>
    <message>
        <source>yes</source>
        <translation>да</translation>
    </message>
    <message>
        <source>no: its name can change</source>
        <translation>нет: имя может измениться</translation>
    </message>
    <message>
        <source>no: ends with the process</source>
        <translation>нет: до конца процесса</translation>
    </message>
    <message>
        <source>Setting</source>
        <translation>Настройка</translation>
    </message>
    <message>
        <source>Current</source>
        <translation>Сейчас</translation>
    </message>
    <message>
        <source>New</source>
        <translation>Новое</translation>
    </message>
    <message>
        <source>Risk</source>
        <translation>Риск</translation>
    </message>
    <message>
        <source>Can be kept</source>
        <translation>Сохраняемо</translation>
    </message>
    <message>
        <source>Attention: one of these settings cannot be undone before the next reboot.</source>
        <translation>Внимание: одну из этих настроек нельзя отменить до следующей перезагрузки.</translation>
    </message>
    <message>
        <source>Keep these settings after a reboot</source>
        <translation>Сохранить эти настройки после перезагрузки</translation>
    </message>
    <message>
        <source>Writes them to /etc/sysctl.d and /etc/tmpfiles.d. Try them for some time first.</source>
        <translation>Записывает их в /etc/sysctl.d и /etc/tmpfiles.d. Сначала поработайте с ними некоторое время.</translation>
    </message>
    <message>
        <source>Apply</source>
        <translation>Применить</translation>
    </message>
    <message>
        <source>The settings were applied.</source>
        <translation>Настройки применены.</translation>
    </message>
    <message>
        <source>Scheduling of %1</source>
        <translation>Планирование %1</translation>
    </message>
    <message>
        <source>Every thread of the process</source>
        <translation>Все потоки процесса</translation>
    </message>
    <message>
        <source>Policy</source>
        <translation>Политика</translation>
    </message>
    <message>
        <source>Nice value</source>
        <translation>Значение nice</translation>
    </message>
    <message>
        <source>Real-time priority</source>
        <translation>Приоритет реального времени</translation>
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
        <translation>Разрешённые CPU</translation>
    </message>
    <message>
        <source>Fair sharing between ordinary tasks.</source>
        <translation>Справедливое распределение между обычными задачами.</translation>
    </message>
    <message>
        <source>For long computations: fewer preemptions, and slower reactions.</source>
        <translation>Для долгих вычислений: меньше вытеснений и более медленная реакция.</translation>
    </message>
    <message>
        <source>Runs only when nothing else needs the processor.</source>
        <translation>Выполняется, только когда процессор больше никому не нужен.</translation>
    </message>
    <message>
        <source>Real time: runs until it sleeps. An endless loop freezes its processor.</source>
        <translation>Реальное время: выполняется, пока не уснёт. Бесконечный цикл подвешивает процессор.</translation>
    </message>
    <message>
        <source>Real time: tasks of the same priority take turns.</source>
        <translation>Реальное время: задачи с одинаковым приоритетом выполняются по очереди.</translation>
    </message>
    <message>
        <source>Real time: the kernel guarantees the runtime in each period, and refuses an impossible load.</source>
        <translation>Реальное время: ядро гарантирует runtime в каждом периоде и отклоняет невыполнимую нагрузку.</translation>
    </message>
    <message>
        <source>The list of CPUs is not valid. Example: 0-3,8</source>
        <translation>Неверный список CPU. Пример: 0-3,8</translation>
    </message>
    <message>
        <source>The scheduling was changed until the process ends.</source>
        <translation>Параметры планирования изменены до завершения процесса.</translation>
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
        <translation>О программе Linux Kernel Explorer</translation>
    </message>
    <message>
        <source>Version %1</source>
        <translation>Версия %1</translation>
    </message>
    <message>
        <source>Observes, analyzes and tunes the Linux kernel.</source>
        <translation>Наблюдение, анализ и настройка ядра Linux.</translation>
    </message>
    <message>
        <source>Source code on GitHub</source>
        <translation>Исходный код на GitHub</translation>
    </message>
    <message>
        <source>MIT license</source>
        <translation>Лицензия MIT</translation>
    </message>
    <message>
        <source>Tux, the Linux mascot, was drawn by Larry Ewing with The GIMP.</source>
        <translation>Tux, талисман Linux, нарисован Ларри Юингом в The GIMP.</translation>
    </message>
</context>
<context>
    <name>lke::AuditPage</name>
    <message>
        <source>System audit</source>
        <translation>Аудит системы</translation>
    </message>
    <message>
        <source>Looks at the processes, the memory, the disks and the network, then proposes settings adapted to this computer.</source>
        <translation>Изучает процессы, память, диски и сеть, затем предлагает настройки под этот компьютер.</translation>
    </message>
    <message>
        <source>Setting</source>
        <translation>Настройка</translation>
    </message>
    <message>
        <source>Current</source>
        <translation>Сейчас</translation>
    </message>
    <message>
        <source>Proposed</source>
        <translation>Предлагается</translation>
    </message>
    <message>
        <source>Kept after a reboot</source>
        <translation>Сохранится после перезагрузки</translation>
    </message>
    <message>
        <source>Apply the selection…</source>
        <translation>Применить выбранное…</translation>
    </message>
    <message>
        <source>Audit again</source>
        <translation>Повторить аудит</translation>
    </message>
    <message>
        <source>Repeats the audit with the present activity</source>
        <translation>Повторяет аудит с текущей активностью</translation>
    </message>
    <message>
        <source>Recommendation</source>
        <translation>Рекомендация</translation>
    </message>
    <message>
        <source>Measured</source>
        <translation>Измерено</translation>
    </message>
    <message>
        <source>Recommendations</source>
        <translation>Рекомендации</translation>
    </message>
    <message>
        <source>Nothing is changed without your confirmation. You can choose to keep the settings after a reboot.</source>
        <translation>Ничего не меняется без вашего подтверждения. Вы можете сохранить настройки после перезагрузки.</translation>
    </message>
    <message>
        <source>Audit in progress…</source>
        <translation>Выполняется аудит…</translation>
    </message>
    <message>
        <source>%1 recommendations, %2 of which can be applied here.</source>
        <translation>Рекомендаций: %1, из них можно применить здесь: %2.</translation>
    </message>
    <message>
        <source>possible</source>
        <translation>возможно</translation>
    </message>
    <message>
        <source>impossible: its name can change</source>
        <translation>невозможно: имя может измениться</translation>
    </message>
    <message>
        <source>Process %1</source>
        <translation>Процесс %1</translation>
    </message>
    <message>
        <source>until the process ends</source>
        <translation>до завершения процесса</translation>
    </message>
</context>
<context>
    <name>lke::BottlenecksPage</name>
    <message>
        <source>Bottlenecks</source>
        <translation>Узкие места</translation>
    </message>
    <message>
        <source>What limits the computer now, for games, for real time and for servers.</source>
        <translation>Что сейчас ограничивает компьютер: для игр, реального времени и серверов.</translation>
    </message>
    <message>
        <source>Resource</source>
        <translation>Ресурс</translation>
    </message>
    <message>
        <source>Utilization</source>
        <translation>Загрузка</translation>
    </message>
    <message>
        <source>Saturation</source>
        <translation>Насыщение</translation>
    </message>
    <message>
        <source>Errors</source>
        <translation>Ошибки</translation>
    </message>
    <message>
        <source>Check</source>
        <translation>Проверка</translation>
    </message>
    <message>
        <source>State</source>
        <translation>Состояние</translation>
    </message>
    <message>
        <source>Advice</source>
        <translation>Совет</translation>
    </message>
    <message>
        <source>Measure</source>
        <translation>Измерить</translation>
    </message>
    <message>
        <source>USE method</source>
        <translation>Метод USE</translation>
    </message>
    <message>
        <source>Utilization, saturation and errors of every resource.</source>
        <translation>Загрузка, насыщение и ошибки каждого ресурса.</translation>
    </message>
    <message>
        <source>Live analysis</source>
        <translation>Анализ вживую</translation>
    </message>
    <message>
        <source>Correct…</source>
        <translation>Исправить…</translation>
    </message>
    <message>
        <source>Readiness</source>
        <translation>Готовность</translation>
    </message>
    <message>
        <source>Measures the wake-up latency, the context switches, the memory and the processors for about six seconds. Close the other programs for a reliable result.</source>
        <translation>Около шести секунд измеряет задержку пробуждения, переключения контекста, память и процессоры. Для надёжного результата закройте другие программы.</translation>
    </message>
    <message>
        <source>Measurements</source>
        <translation>Измерения</translation>
    </message>
    <message>
        <source>Limiting factor: %1</source>
        <translation>Ограничивающий фактор: %1</translation>
    </message>
    <message>
        <source>No bottleneck at the moment</source>
        <translation>Сейчас узких мест нет</translation>
    </message>
    <message>
        <source>Open this parameter</source>
        <translation>Открыть этот параметр</translation>
    </message>
    <message>
        <source>%1 % of the checks are satisfied</source>
        <translation>Пройдено проверок: %1 %</translation>
    </message>
    <message>
        <source>Wake-up latency, median</source>
        <translation>Задержка пробуждения, медиана</translation>
    </message>
    <message>
        <source>Wake-up latency, 99 %</source>
        <translation>Задержка пробуждения, 99 %</translation>
    </message>
    <message>
        <source>A frame lasts 16.7 ms at 60 Hz, and 6.9 ms at 144 Hz.</source>
        <translation>Кадр длится 16.7 ms при 60 Hz и 6.9 ms при 144 Hz.</translation>
    </message>
    <message>
        <source>Wake-up latency, maximum</source>
        <translation>Задержка пробуждения, максимум</translation>
    </message>
    <message>
        <source>Policy of the measurement</source>
        <translation>Политика измерения</translation>
    </message>
    <message>
        <source>Context switch</source>
        <translation>Переключение контекста</translation>
    </message>
    <message>
        <source>Memory copy, one thread</source>
        <translation>Копирование памяти, один поток</translation>
    </message>
    <message>
        <source>Speed with %1 threads</source>
        <translation>Скорость, потоков: %1</translation>
    </message>
    <message>
        <source>%1 times one thread</source>
        <translation>В %1 раз быстрее одного потока</translation>
    </message>
</context>
<context>
    <name>lke::Chart</name>
    <message>
        <source>Waiting for data</source>
        <translation>Ожидание данных</translation>
    </message>
</context>
<context>
    <name>lke::DevicesPage</name>
    <message>
        <source>Devices</source>
        <translation>Устройства</translation>
    </message>
    <message>
        <source>Nodes of /dev: the driver behind each one, and the udev rules that configure it.</source>
        <translation>Узлы в /dev: драйвер каждого из них и правила udev, которые его настраивают.</translation>
    </message>
    <message>
        <source>Device</source>
        <translation>Устройство</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>Тип</translation>
    </message>
    <message>
        <source>Number</source>
        <translation>Номер</translation>
    </message>
    <message>
        <source>Subsystem</source>
        <translation>Подсистема</translation>
    </message>
    <message>
        <source>Driver</source>
        <translation>Драйвер</translation>
    </message>
    <message>
        <source>Module</source>
        <translation>Модуль</translation>
    </message>
    <message>
        <source>Owner</source>
        <translation>Владелец</translation>
    </message>
    <message>
        <source>Mode</source>
        <translation>Режим</translation>
    </message>
    <message>
        <source>Rule</source>
        <translation>Правило</translation>
    </message>
    <message>
        <source>Applies</source>
        <translation>Применяется</translation>
    </message>
    <message>
        <source>Content</source>
        <translation>Содержимое</translation>
    </message>
    <message>
        <source>Open the module</source>
        <translation>Открыть модуль</translation>
    </message>
    <message>
        <source>Refresh</source>
        <translation>Обновить</translation>
    </message>
    <message>
        <source>udev rules</source>
        <translation>Правила udev</translation>
    </message>
    <message>
        <source>udev properties</source>
        <translation>Свойства udev</translation>
    </message>
    <message>
        <source>block</source>
        <translation>блочное</translation>
    </message>
    <message>
        <source>character</source>
        <translation>символьное</translation>
    </message>
    <message>
        <source>built in the kernel, or virtual device</source>
        <translation>встроено в ядро или виртуальное устройство</translation>
    </message>
    <message>
        <source>The major number selects the driver, and the minor number the device.</source>
        <translation>Старший номер выбирает драйвер, младший — устройство.</translation>
    </message>
    <message>
        <source>Links</source>
        <translation>Ссылки</translation>
    </message>
    <message>
        <source>yes</source>
        <translation>да</translation>
    </message>
    <message>
        <source>perhaps</source>
        <translation>возможно</translation>
    </message>
    <message>
        <source>One condition runs a program or depends on the event: only udev can evaluate it.</source>
        <translation>Одно из условий запускает программу или зависит от события: вычислить его может только udev.</translation>
    </message>
</context>
<context>
    <name>lke::ExplorerPage</name>
    <message>
        <source>Explorer</source>
        <translation>Обозреватель</translation>
    </message>
    <message>
        <source>Walk through /proc and /sys: each file is explained, and its changes are highlighted.</source>
        <translation>Обход /proc и /sys: каждый файл объясняется, а изменения в нём подсвечиваются.</translation>
    </message>
    <message>
        <source>Result</source>
        <translation>Результат</translation>
    </message>
    <message>
        <source>Follow the changes</source>
        <translation>Следить за изменениями</translation>
    </message>
    <message>
        <source>Change this parameter</source>
        <translation>Изменить параметр</translation>
    </message>
    <message>
        <source>Open this parameter</source>
        <translation>Открыть этот параметр</translation>
    </message>
    <message>
        <source>Surprise me</source>
        <translation>Удивите меня</translation>
    </message>
    <message>
        <source>Shows a file that you may not know</source>
        <translation>Показывает файл, которого вы, возможно, не знаете</translation>
    </message>
    <message>
        <source>Path</source>
        <translation>Путь</translation>
    </message>
    <message>
        <source>Find a name below the selected directory</source>
        <translation>Найти имя внутри выбранного каталога</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>Поиск</translation>
    </message>
    <message>
        <source>Directories</source>
        <translation>Каталоги</translation>
    </message>
    <message>
        <source>Processes and state of the kernel</source>
        <translation>Процессы и состояние ядра</translation>
    </message>
    <message>
        <source>Devices, drivers and modules</source>
        <translation>Устройства, драйверы и модули</translation>
    </message>
    <message>
        <source>What is it?</source>
        <translation>Что это?</translation>
    </message>
    <message>
        <source>%1 does not exist on this computer.</source>
        <translation>%1 не существует на этом компьютере.</translation>
    </message>
    <message>
        <source>No explanation is available for this file.</source>
        <translation>Для этого файла нет объяснения.</translation>
    </message>
    <message>
        <source>Directory, %1 entries</source>
        <translation>Каталог, записей: %1</translation>
    </message>
    <message>
        <source>%1 read, mode %2%3</source>
        <translation>прочитано %1, режим %2%3</translation>
    </message>
    <message>
        <source>, shortened</source>
        <translation>, сокращено</translation>
    </message>
    <message>
        <source>Search in %1…</source>
        <translation>Поиск в %1…</translation>
    </message>
    <message>
        <source>%1 results</source>
        <translation>результатов: %1</translation>
    </message>
</context>
<context>
    <name>lke::HardwarePage</name>
    <message>
        <source>Hardware</source>
        <translation>Оборудование</translation>
    </message>
    <message>
        <source>Every component that the kernel knows, with its driver and its module.</source>
        <translation>Все компоненты, известные ядру, с их драйверами и модулями.</translation>
    </message>
    <message>
        <source>Open the module</source>
        <translation>Открыть модуль</translation>
    </message>
    <message>
        <source>Explore in /sys</source>
        <translation>Открыть в /sys</translation>
    </message>
    <message>
        <source>By component</source>
        <translation>По компонентам</translation>
    </message>
    <message>
        <source>By kernel module</source>
        <translation>По модулям ядра</translation>
    </message>
    <message>
        <source>Grouping</source>
        <translation>Группировка</translation>
    </message>
    <message>
        <source>Export</source>
        <translation>Экспорт</translation>
    </message>
    <message>
        <source>Saves the complete inventory as Markdown</source>
        <translation>Сохраняет полную опись в формате Markdown</translation>
    </message>
    <message>
        <source>Read the firmware tables</source>
        <translation>Прочитать таблицы прошивки</translation>
    </message>
    <message>
        <source>The memory slots and serial numbers need administrator rights</source>
        <translation>Для слотов памяти и серийных номеров нужны права администратора</translation>
    </message>
    <message>
        <source>Search in the names and properties</source>
        <translation>Поиск по именам и свойствам</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>Поиск</translation>
    </message>
    <message>
        <source>Component</source>
        <translation>Компонент</translation>
    </message>
    <message>
        <source>Driver</source>
        <translation>Драйвер</translation>
    </message>
    <message>
        <source>Address</source>
        <translation>Адрес</translation>
    </message>
    <message>
        <source>The file could not be written.</source>
        <translation>Не удалось записать файл.</translation>
    </message>
    <message>
        <source>Without driver</source>
        <translation>Без драйвера</translation>
    </message>
    <message>
        <source>%1 (built in the kernel)</source>
        <translation>%1 (встроен в ядро)</translation>
    </message>
    <message>
        <source>Module</source>
        <translation>Модуль</translation>
    </message>
</context>
<context>
    <name>lke::KernelMap</name>
    <message>
        <source>Map of the kernel</source>
        <translation>Карта ядра</translation>
    </message>
</context>
<context>
    <name>lke::LogPage</name>
    <message>
        <source>Kernel log</source>
        <translation>Журнал ядра</translation>
    </message>
    <message>
        <source>Messages in real time, as dmesg -w, and messages of the boot.</source>
        <translation>Сообщения в реальном времени, как dmesg -w, и сообщения загрузки.</translation>
    </message>
    <message>
        <source>Pause</source>
        <translation>Пауза</translation>
    </message>
    <message>
        <source>Stops the scrolling</source>
        <translation>Останавливает прокрутку</translation>
    </message>
    <message>
        <source>Time (s)</source>
        <translation>Время (s)</translation>
    </message>
    <message>
        <source>Level</source>
        <translation>Уровень</translation>
    </message>
    <message>
        <source>Source</source>
        <translation>Источник</translation>
    </message>
    <message>
        <source>Recognized</source>
        <translation>Распознано</translation>
    </message>
    <message>
        <source>Message</source>
        <translation>Сообщение</translation>
    </message>
    <message>
        <source>Live</source>
        <translation>Вживую</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>Поиск</translation>
    </message>
    <message>
        <source>word, &quot;exact words&quot;, -excluded, /regular expression/, level&lt;=warn, source:usb, is:oom, after:12.5, before:60</source>
        <translation>word, &quot;exact words&quot;, -excluded, /regular expression/, level&lt;=warn, source:usb, is:oom, after:12.5, before:60</translation>
    </message>
    <message>
        <source>Errors</source>
        <translation>Ошибки</translation>
    </message>
    <message>
        <source>Warnings</source>
        <translation>Предупреждения</translation>
    </message>
    <message>
        <source>Out of memory</source>
        <translation>Нехватка памяти</translation>
    </message>
    <message>
        <source>Firmware</source>
        <translation>Прошивка</translation>
    </message>
    <message>
        <source>Denied</source>
        <translation>Отказы</translation>
    </message>
    <message>
        <source>Everything</source>
        <translation>Всё</translation>
    </message>
    <message>
        <source>The kernel log is reserved to the administrator on this computer. Add your account to the group adm or systemd-journal, or run this program as an administrator.</source>
        <translation>На этом компьютере журнал ядра доступен только администратору. Добавьте свою учётную запись в группу adm или systemd-journal либо запустите программу от имени администратора.</translation>
    </message>
</context>
<context>
    <name>lke::MainWindow</name>
    <message>
        <source>Overview</source>
        <translation>Обзор</translation>
    </message>
    <message>
        <source>System audit</source>
        <translation>Аудит системы</translation>
    </message>
    <message>
        <source>Bottlenecks</source>
        <translation>Узкие места</translation>
    </message>
    <message>
        <source>Performance</source>
        <translation>Производительность</translation>
    </message>
    <message>
        <source>Processes</source>
        <translation>Процессы</translation>
    </message>
    <message>
        <source>Scheduler</source>
        <translation>Планировщик</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>Память</translation>
    </message>
    <message>
        <source>Tuning</source>
        <translation>Настройка</translation>
    </message>
    <message>
        <source>Hardware</source>
        <translation>Оборудование</translation>
    </message>
    <message>
        <source>Devices</source>
        <translation>Устройства</translation>
    </message>
    <message>
        <source>Modules</source>
        <translation>Модули</translation>
    </message>
    <message>
        <source>Explorer</source>
        <translation>Обозреватель</translation>
    </message>
    <message>
        <source>Kernel log</source>
        <translation>Журнал ядра</translation>
    </message>
    <message>
        <source>Tracing</source>
        <translation>Трассировка</translation>
    </message>
    <message>
        <source>Security</source>
        <translation>Безопасность</translation>
    </message>
    <message>
        <source>Settings</source>
        <translation>Параметры</translation>
    </message>
    <message>
        <source>Navigation</source>
        <translation>Навигация</translation>
    </message>
    <message>
        <source>About</source>
        <translation>О программе</translation>
    </message>
    <message>
        <source>Version, license and source code</source>
        <translation>Версия, лицензия и исходный код</translation>
    </message>
</context>
<context>
    <name>lke::MemoryPage</name>
    <message>
        <source>Memory</source>
        <translation>Память</translation>
    </message>
    <message>
        <source>Physical memory, virtual memory, MMU and allocators of the kernel.</source>
        <translation>Физическая память, виртуальная память, MMU и аллокаторы ядра.</translation>
    </message>
    <message>
        <source>Node</source>
        <translation>Узел</translation>
    </message>
    <message>
        <source>Zone</source>
        <translation>Зона</translation>
    </message>
    <message>
        <source>Free</source>
        <translation>Свободно</translation>
    </message>
    <message>
        <source>Largest block</source>
        <translation>Крупнейший блок</translation>
    </message>
    <message>
        <source>Fragmentation for 2 MiB</source>
        <translation>Фрагментация для 2 MiB</translation>
    </message>
    <message>
        <source>Free blocks by size (4 KiB, 8 KiB, …)</source>
        <translation>Свободные блоки по размеру (4 KiB, 8 KiB, …)</translation>
    </message>
    <message>
        <source>PID</source>
        <translation>PID</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Имя</translation>
    </message>
    <message>
        <source>User</source>
        <translation>Пользователь</translation>
    </message>
    <message>
        <source>Swap</source>
        <translation>Swap</translation>
    </message>
    <message>
        <source>Cache</source>
        <translation>Кэш</translation>
    </message>
    <message>
        <source>Active objects</source>
        <translation>Активные объекты</translation>
    </message>
    <message>
        <source>Objects</source>
        <translation>Объекты</translation>
    </message>
    <message>
        <source>Object size</source>
        <translation>Размер объекта</translation>
    </message>
    <message>
        <source>Read as administrator</source>
        <translation>Читать как администратор</translation>
    </message>
    <message>
        <source>Use of the physical memory</source>
        <translation>Использование физической памяти</translation>
    </message>
    <message>
        <source>Activity</source>
        <translation>Активность</translation>
    </message>
    <message>
        <source>Virtual memory and swap</source>
        <translation>Виртуальная память и swap</translation>
    </message>
    <message>
        <source>MMU and pages</source>
        <translation>MMU и страницы</translation>
    </message>
    <message>
        <source>Buddy allocator</source>
        <translation>Buddy-аллокатор</translation>
    </message>
    <message>
        <source>The kernel needs contiguous blocks. A high fragmentation prevents huge pages.</source>
        <translation>Ядру нужны непрерывные блоки. Высокая фрагментация мешает использовать huge pages.</translation>
    </message>
    <message>
        <source>Synthesis</source>
        <translation>Сводка</translation>
    </message>
    <message>
        <source>Refresh</source>
        <translation>Обновить</translation>
    </message>
    <message>
        <source>Processes</source>
        <translation>Процессы</translation>
    </message>
    <message>
        <source>Caches of the objects of the kernel: inodes, directory entries, sockets… Only the administrator can read them.</source>
        <translation>Кэши объектов ядра: inode, записи каталогов, сокеты… Читать их может только администратор.</translation>
    </message>
    <message>
        <source>Kernel objects</source>
        <translation>Объекты ядра</translation>
    </message>
    <message>
        <source>Programs</source>
        <translation>Программы</translation>
    </message>
    <message>
        <source>Files in cache</source>
        <translation>Файлы в кэше</translation>
    </message>
    <message>
        <source>Shared memory</source>
        <translation>Разделяемая память</translation>
    </message>
    <message>
        <source>Buffers</source>
        <translation>Буферы</translation>
    </message>
    <message>
        <source>Page tables</source>
        <translation>Таблицы страниц</translation>
    </message>
    <message>
        <source>Kernel stacks</source>
        <translation>Стеки ядра</translation>
    </message>
    <message>
        <source>Available</source>
        <translation>Доступно</translation>
    </message>
    <message>
        <source>Total</source>
        <translation>Всего</translation>
    </message>
    <message>
        <source>Page faults</source>
        <translation>Отказы страниц</translation>
    </message>
    <message>
        <source>Normal: the memory is given at the first access.</source>
        <translation>Норма: память выдаётся при первом обращении.</translation>
    </message>
    <message>
        <source>Major faults</source>
        <translation>Major faults</translation>
    </message>
    <message>
        <source>The page had to be read from a disk.</source>
        <translation>Страницу пришлось читать с диска.</translation>
    </message>
    <message>
        <source>Read from the swap</source>
        <translation>Прочитано из swap</translation>
    </message>
    <message>
        <source>Written to the swap</source>
        <translation>Записано в swap</translation>
    </message>
    <message>
        <source>Waiting to be written</source>
        <translation>Ожидает записи</translation>
    </message>
    <message>
        <source>Pressure, 10 s</source>
        <translation>PSI, 10 s</translation>
    </message>
    <message>
        <source>not available</source>
        <translation>недоступно</translation>
    </message>
    <message>
        <source>Processes killed (OOM)</source>
        <translation>Процессы, завершённые OOM</translation>
    </message>
    <message>
        <source>Since the boot.</source>
        <translation>С момента загрузки.</translation>
    </message>
    <message>
        <source>Swap used</source>
        <translation>Занято swap</translation>
    </message>
    <message>
        <source>Also in memory</source>
        <translation>Также в памяти</translation>
    </message>
    <message>
        <source>Promised memory</source>
        <translation>Обещанная память</translation>
    </message>
    <message>
        <source>Memory that the programs asked for, and the limit when vm.overcommit_memory is 2.</source>
        <translation>Память, запрошенная программами, и лимит при vm.overcommit_memory, равном 2.</translation>
    </message>
    <message>
        <source>vmalloc</source>
        <translation>vmalloc</translation>
    </message>
    <message>
        <source>Active / inactive programs</source>
        <translation>Программы: активные / нет</translation>
    </message>
    <message>
        <source>Active / inactive files</source>
        <translation>Файлы: активные / нет</translation>
    </message>
    <message>
        <source>Locked</source>
        <translation>Заблокировано</translation>
    </message>
    <message>
        <source>Address sizes</source>
        <translation>Разрядность адресов</translation>
    </message>
    <message>
        <source>The virtual size gives the number of levels: 48 bits use 4 levels, and 57 bits use 5.</source>
        <translation>Размер виртуального адреса задаёт число уровней: 48 бит — 4 уровня, 57 бит — 5.</translation>
    </message>
    <message>
        <source>TLB</source>
        <translation>TLB</translation>
    </message>
    <message>
        <source>Mapped with 4 KiB</source>
        <translation>Страницы 4 KiB</translation>
    </message>
    <message>
        <source>Linear mapping of the physical memory by the kernel. Larger pages need fewer TLB entries.</source>
        <translation>Линейное отображение физической памяти ядром. Крупным страницам нужно меньше записей TLB.</translation>
    </message>
    <message>
        <source>Mapped with 2 MiB</source>
        <translation>Страницы 2 MiB</translation>
    </message>
    <message>
        <source>Mapped with 1 GiB</source>
        <translation>Страницы 1 GiB</translation>
    </message>
    <message>
        <source>Transparent huge pages</source>
        <translation>Transparent huge pages</translation>
    </message>
    <message>
        <source>Reserved huge pages</source>
        <translation>Зарезервированные huge pages</translation>
    </message>
    <message>
        <source>%1, of which %2 free</source>
        <translation>%1, из них свободно %2</translation>
    </message>
    <message>
        <source>Reading…</source>
        <translation>Чтение…</translation>
    </message>
    <message>
        <source>Real use of these processes (sum of the PSS): %1. %2 processes of other users are not readable.</source>
        <translation>Реальное использование этими процессами (сумма PSS): %1. Недоступных для чтения процессов других пользователей: %2.</translation>
    </message>
</context>
<context>
    <name>lke::ModuleGraph</name>
    <message>
        <source>Dependency graph</source>
        <translation>Граф зависимостей</translation>
    </message>
</context>
<context>
    <name>lke::ModulesPage</name>
    <message>
        <source>Modules</source>
        <translation>Модули</translation>
    </message>
    <message>
        <source>Loaded modules, with their parameters and their dependencies.</source>
        <translation>Загруженные модули с их параметрами и зависимостями.</translation>
    </message>
    <message>
        <source>Module</source>
        <translation>Модуль</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Размер</translation>
    </message>
    <message>
        <source>Uses</source>
        <translation>Использует</translation>
    </message>
    <message>
        <source>Needs</source>
        <translation>Требует</translation>
    </message>
    <message>
        <source>Used by</source>
        <translation>Используется</translation>
    </message>
    <message>
        <source>State</source>
        <translation>Состояние</translation>
    </message>
    <message>
        <source>Parameter</source>
        <translation>Параметр</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>Значение</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>Тип</translation>
    </message>
    <message>
        <source>Can be changed</source>
        <translation>Изменяемый</translation>
    </message>
    <message>
        <source>Description</source>
        <translation>Описание</translation>
    </message>
    <message>
        <source>Every module</source>
        <translation>Все модули</translation>
    </message>
    <message>
        <source>Refresh</source>
        <translation>Обновить</translation>
    </message>
    <message>
        <source>Load a module…</source>
        <translation>Загрузить модуль…</translation>
    </message>
    <message>
        <source>Unload…</source>
        <translation>Выгрузить…</translation>
    </message>
    <message>
        <source>An arrow goes from a module to the one it needs. Drag to move, use the wheel to zoom, and double-click to select.</source>
        <translation>Стрелка идёт от модуля к тому, который ему нужен. Перетаскивайте для перемещения, колесом меняйте масштаб, двойной щелчок — выбор.</translation>
    </message>
    <message>
        <source>Dependency graph</source>
        <translation>Граф зависимостей</translation>
    </message>
    <message>
        <source>Parameters</source>
        <translation>Параметры</translation>
    </message>
    <message>
        <source>Information</source>
        <translation>Сведения</translation>
    </message>
    <message>
        <source>O: outside of the kernel tree, P: proprietary, E: not signed</source>
        <translation>O: вне дерева ядра, P: проприетарный, E: без подписи</translation>
    </message>
    <message>
        <source>while loaded</source>
        <translation>пока загружен</translation>
    </message>
    <message>
        <source>at the load</source>
        <translation>при загрузке</translation>
    </message>
    <message>
        <source>File</source>
        <translation>Файл</translation>
    </message>
    <message>
        <source>Version</source>
        <translation>Версия</translation>
    </message>
    <message>
        <source>License</source>
        <translation>Лицензия</translation>
    </message>
    <message>
        <source>Author</source>
        <translation>Автор</translation>
    </message>
    <message>
        <source>Signed by</source>
        <translation>Подписан</translation>
    </message>
    <message>
        <source>Firmware</source>
        <translation>Прошивка</translation>
    </message>
    <message>
        <source>Load options</source>
        <translation>Опции загрузки</translation>
    </message>
    <message>
        <source>Devices</source>
        <translation>Устройства</translation>
    </message>
    <message>
        <source>Load a module</source>
        <translation>Загрузка модуля</translation>
    </message>
    <message>
        <source>Name of the module, then its parameters if necessary:</source>
        <translation>Имя модуля и, при необходимости, его параметры:</translation>
    </message>
    <message>
        <source>%1 is in use, so the kernel would refuse.</source>
        <translation>%1 используется, поэтому ядро откажет.</translation>
    </message>
    <message>
        <source>Unload a module</source>
        <translation>Выгрузка модуля</translation>
    </message>
    <message>
        <source>The devices driven by %1 will stop working until the module is loaded again.</source>
        <translation>Устройства под управлением %1 перестанут работать, пока модуль не будет загружен снова.</translation>
    </message>
</context>
<context>
    <name>lke::OverviewPage</name>
    <message>
        <source>Overview</source>
        <translation>Обзор</translation>
    </message>
    <message>
        <source>Map of the running kernel. Select a brick to inspect it, and double-click to open its page.</source>
        <translation>Карта работающего ядра. Щёлкните блок, чтобы изучить его, и дважды — чтобы открыть его страницу.</translation>
    </message>
    <message>
        <source>Processor</source>
        <translation>Процессор</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>Память</translation>
    </message>
    <message>
        <source>Busiest disk</source>
        <translation>Самый занятый диск</translation>
    </message>
    <message>
        <source>Graphics</source>
        <translation>Графика</translation>
    </message>
    <message>
        <source>Context switches</source>
        <translation>Переключения контекста</translation>
    </message>
    <message>
        <source>Limiting factor</source>
        <translation>Ограничивающий фактор</translation>
    </message>
    <message>
        <source>Kernel sources: %1</source>
        <translation>Исходники ядра: %1</translation>
    </message>
    <message>
        <source>Details</source>
        <translation>Подробнее</translation>
    </message>
    <message>
        <source>Parameters</source>
        <translation>Параметры</translation>
    </message>
    <message>
        <source>load %1</source>
        <translation>нагрузка %1</translation>
    </message>
    <message>
        <source>of %1</source>
        <translation>из %1</translation>
    </message>
    <message>
        <source>not detected</source>
        <translation>не обнаружено</translation>
    </message>
    <message>
        <source>%1 running</source>
        <translation>выполняется: %1</translation>
    </message>
    <message>
        <source>no bottleneck</source>
        <translation>нет узких мест</translation>
    </message>
    <message>
        <source>%1 bottleneck(s)</source>
        <translation>узких мест: %1</translation>
    </message>
</context>
<context>
    <name>lke::PerformancePage</name>
    <message>
        <source>Performance</source>
        <translation>Производительность</translation>
    </message>
    <message>
        <source>Live activity of the processors, the memory, the disks, the network and the graphics.</source>
        <translation>Активность процессоров, памяти, дисков, сети и графики в реальном времени.</translation>
    </message>
    <message>
        <source>Processor</source>
        <translation>Процессор</translation>
    </message>
    <message>
        <source>User</source>
        <translation>Пользователь</translation>
    </message>
    <message>
        <source>System</source>
        <translation>Система</translation>
    </message>
    <message>
        <source>I/O wait</source>
        <translation>Ожидание I/O</translation>
    </message>
    <message>
        <source>Pressure: time lost waiting</source>
        <translation>PSI: время, потерянное в ожидании</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>Память</translation>
    </message>
    <message>
        <source>Disk</source>
        <translation>Диск</translation>
    </message>
    <message>
        <source>Used</source>
        <translation>Занято</translation>
    </message>
    <message>
        <source>Swap</source>
        <translation>Swap</translation>
    </message>
    <message>
        <source>Scheduler and interrupts</source>
        <translation>Планировщик и прерывания</translation>
    </message>
    <message>
        <source>Context switches</source>
        <translation>Переключения контекста</translation>
    </message>
    <message>
        <source>Interrupts</source>
        <translation>Прерывания</translation>
    </message>
    <message>
        <source>Disk throughput</source>
        <translation>Пропускная способность диска</translation>
    </message>
    <message>
        <source>Read</source>
        <translation>Чтение</translation>
    </message>
    <message>
        <source>Write</source>
        <translation>Запись</translation>
    </message>
    <message>
        <source>Disk latency</source>
        <translation>Задержка диска</translation>
    </message>
    <message>
        <source>Slowest disk</source>
        <translation>Самый медленный диск</translation>
    </message>
    <message>
        <source>Network throughput</source>
        <translation>Сетевой трафик</translation>
    </message>
    <message>
        <source>Received</source>
        <translation>Получено</translation>
    </message>
    <message>
        <source>Sent</source>
        <translation>Отправлено</translation>
    </message>
    <message>
        <source>Graphics</source>
        <translation>Графика</translation>
    </message>
    <message>
        <source>Load of each processor</source>
        <translation>Нагрузка каждого процессора</translation>
    </message>
    <message>
        <source>Temperatures</source>
        <translation>Температуры</translation>
    </message>
    <message>
        <source>Live</source>
        <translation>Вживую</translation>
    </message>
    <message>
        <source>Last hour</source>
        <translation>Последний час</translation>
    </message>
    <message>
        <source>Last 6 hours</source>
        <translation>Последние 6 часов</translation>
    </message>
    <message>
        <source>Last day</source>
        <translation>Последние сутки</translation>
    </message>
    <message>
        <source>Last week</source>
        <translation>Последняя неделя</translation>
    </message>
    <message>
        <source>Period</source>
        <translation>Period</translation>
    </message>
    <message>
        <source>Load</source>
        <translation>Нагрузка</translation>
    </message>
    <message>
        <source>Throughput</source>
        <translation>Пропускная способность</translation>
    </message>
    <message>
        <source>Network</source>
        <translation>Сеть</translation>
    </message>
    <message>
        <source>History</source>
        <translation>История</translation>
    </message>
</context>
<context>
    <name>lke::ProcessesPage</name>
    <message>
        <source>Processes</source>
        <translation>Процессы</translation>
    </message>
    <message>
        <source>Activity, scheduling and memory of every process.</source>
        <translation>Активность, планирование и память каждого процесса.</translation>
    </message>
    <message>
        <source>PID</source>
        <translation>PID</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Имя</translation>
    </message>
    <message>
        <source>User</source>
        <translation>Пользователь</translation>
    </message>
    <message>
        <source>CPU %</source>
        <translation>CPU %</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>Память</translation>
    </message>
    <message>
        <source>Swap</source>
        <translation>Swap</translation>
    </message>
    <message>
        <source>Threads</source>
        <translation>Потоки</translation>
    </message>
    <message>
        <source>State</source>
        <translation>Состояние</translation>
    </message>
    <message>
        <source>Policy</source>
        <translation>Политика</translation>
    </message>
    <message>
        <source>Priority</source>
        <translation>Приоритет</translation>
    </message>
    <message>
        <source>Switches/s</source>
        <translation>Перекл./s</translation>
    </message>
    <message>
        <source>Wait ms/s</source>
        <translation>Ожид. ms/s</translation>
    </message>
    <message>
        <source>Command</source>
        <translation>Команда</translation>
    </message>
    <message>
        <source>Address</source>
        <translation>Адрес</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>Размер</translation>
    </message>
    <message>
        <source>Shared clean</source>
        <translation>Общая чистая</translation>
    </message>
    <message>
        <source>Shared dirty</source>
        <translation>Общая dirty</translation>
    </message>
    <message>
        <source>Private clean</source>
        <translation>Частная чистая</translation>
    </message>
    <message>
        <source>Private dirty</source>
        <translation>Частная dirty</translation>
    </message>
    <message>
        <source>Anonymous</source>
        <translation>Анонимная</translation>
    </message>
    <message>
        <source>Huge pages</source>
        <translation>Huge pages</translation>
    </message>
    <message>
        <source>Locked</source>
        <translation>Заблокировано</translation>
    </message>
    <message>
        <source>Rights</source>
        <translation>Права</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>Тип</translation>
    </message>
    <message>
        <source>Mapping</source>
        <translation>Отображение</translation>
    </message>
    <message>
        <source>Voluntary switches</source>
        <translation>Добровольные перекл.</translation>
    </message>
    <message>
        <source>Forced switches</source>
        <translation>Принудительные перекл.</translation>
    </message>
    <message>
        <source>Allowed CPUs</source>
        <translation>Разрешённые CPU</translation>
    </message>
    <message>
        <source>Kernel threads</source>
        <translation>Потоки ядра</translation>
    </message>
    <message>
        <source>Read as administrator</source>
        <translation>Читать как администратор</translation>
    </message>
    <message>
        <source>Scheduling…</source>
        <translation>Планирование…</translation>
    </message>
    <message>
        <source>Memory summary</source>
        <translation>Сводка по памяти</translation>
    </message>
    <message>
        <source>Memory areas</source>
        <translation>Области памяти</translation>
    </message>
    <message>
        <source>Scheduling</source>
        <translation>Планирование</translation>
    </message>
    <message>
        <source>The MMU walks one table for each level, then adds the offset. Select a memory area, or type an address.</source>
        <translation>MMU проходит по таблице на каждом уровне, затем добавляет смещение. Выберите область памяти или введите адрес.</translation>
    </message>
    <message>
        <source>Virtual address</source>
        <translation>Виртуальный адрес</translation>
    </message>
    <message>
        <source>Address translation</source>
        <translation>Трансляция адресов</translation>
    </message>
    <message>
        <source>Nice value</source>
        <translation>Значение nice</translation>
    </message>
    <message>
        <source>From -20, the most favorable, to 19.</source>
        <translation>От -20, самого благоприятного, до 19.</translation>
    </message>
    <message>
        <source>Real-time priority</source>
        <translation>Приоритет реального времени</translation>
    </message>
    <message>
        <source>none</source>
        <translation>нет</translation>
    </message>
    <message>
        <source>Last CPU</source>
        <translation>Последний CPU</translation>
    </message>
    <message>
        <source>The process waited for something.</source>
        <translation>Процесс чего-то ждал.</translation>
    </message>
    <message>
        <source>The scheduler took the processor away.</source>
        <translation>Планировщик отобрал процессор.</translation>
    </message>
    <message>
        <source>Total time spent waiting</source>
        <translation>Общее время ожидания</translation>
    </message>
    <message>
        <source>Page faults</source>
        <translation>Отказы страниц</translation>
    </message>
    <message>
        <source>%1 minor, %2 major</source>
        <translation>%1 minor, %2 major</translation>
    </message>
    <message>
        <source>A kernel thread has no memory of its own.</source>
        <translation>У потока ядра нет собственной памяти.</translation>
    </message>
    <message>
        <source>VSS: virtual size</source>
        <translation>VSS: виртуальный размер</translation>
    </message>
    <message>
        <source>Reserved addresses. Most of them may have no memory.</source>
        <translation>Зарезервированные адреса. За большинством из них может не быть памяти.</translation>
    </message>
    <message>
        <source>RSS: resident size</source>
        <translation>RSS: резидентный размер</translation>
    </message>
    <message>
        <source>Physical memory, with the shared pages counted in full.</source>
        <translation>Физическая память; общие страницы учтены полностью.</translation>
    </message>
    <message>
        <source>PSS: proportional size</source>
        <translation>PSS: пропорциональный размер</translation>
    </message>
    <message>
        <source>Shared pages are divided by the number of processes. The sum over the processes is the real use.</source>
        <translation>Общие страницы делятся на число процессов. Сумма по процессам — реальное использование.</translation>
    </message>
    <message>
        <source>USS: unique size</source>
        <translation>USS: уникальный размер</translation>
    </message>
    <message>
        <source>Memory that would be freed if the process ended.</source>
        <translation>Память, которая освободится при завершении процесса.</translation>
    </message>
    <message>
        <source>Shared clean / dirty</source>
        <translation>Общая чистая / dirty</translation>
    </message>
    <message>
        <source>Private clean / dirty</source>
        <translation>Частная чистая / dirty</translation>
    </message>
    <message>
        <source>Not backed by a file.</source>
        <translation>Не связана с файлом.</translation>
    </message>
    <message>
        <source>mlock(2): never sent to the swap.</source>
        <translation>mlock(2): никогда не уходит в swap.</translation>
    </message>
    <message>
        <source>Peak resident size</source>
        <translation>Пиковый резидентный размер</translation>
    </message>
    <message>
        <source>Heap and data</source>
        <translation>Куча и данные</translation>
    </message>
    <message>
        <source>Stack</source>
        <translation>Стек</translation>
    </message>
    <message>
        <source>Program code</source>
        <translation>Код программы</translation>
    </message>
    <message>
        <source>Libraries</source>
        <translation>Библиотеки</translation>
    </message>
    <message>
        <source>Page tables</source>
        <translation>Таблицы страниц</translation>
    </message>
    <message>
        <source>Memory used by the MMU for this process.</source>
        <translation>Память, используемая MMU для этого процесса.</translation>
    </message>
    <message>
        <source>entry %1 (bits %2 to %3)</source>
        <translation>запись %1 (биты с %2 по %3)</translation>
    </message>
    <message>
        <source>Offset in the page</source>
        <translation>Смещение в странице</translation>
    </message>
    <message>
        <source>State of the page</source>
        <translation>Состояние страницы</translation>
    </message>
    <message>
        <source>in memory</source>
        <translation>в памяти</translation>
    </message>
    <message>
        <source>in the swap</source>
        <translation>в swap</translation>
    </message>
    <message>
        <source>not allocated</source>
        <translation>не выделена</translation>
    </message>
    <message>
        <source>Physical frame</source>
        <translation>Физический фрейм</translation>
    </message>
    <message>
        <source>hidden without administrator rights</source>
        <translation>скрыто без прав администратора</translation>
    </message>
</context>
<context>
    <name>lke::SchedulerPage</name>
    <message>
        <source>Scheduler</source>
        <translation>Планировщик</translation>
    </message>
    <message>
        <source>Run queues, policies and interrupts, with advice and comparisons to choose the best configuration.</source>
        <translation>Очереди выполнения, политики и прерывания с советами и сравнениями для выбора лучшей конфигурации.</translation>
    </message>
    <message>
        <source>State</source>
        <translation>Состояние</translation>
    </message>
    <message>
        <source>Advice</source>
        <translation>Совет</translation>
    </message>
    <message>
        <source>Compare process schedulers</source>
        <translation>Сравнить планировщики процессов</translation>
    </message>
    <message>
        <source>Compare I/O schedulers</source>
        <translation>Сравнить планировщики I/O</translation>
    </message>
    <message>
        <source>Tasks</source>
        <translation>Задачи</translation>
    </message>
    <message>
        <source>Configuration</source>
        <translation>Конфигурация</translation>
    </message>
    <message>
        <source>Change the parameters</source>
        <translation>Изменить параметры</translation>
    </message>
    <message>
        <source>Busy</source>
        <translation>Загрузка</translation>
    </message>
    <message>
        <source>Wait ms/s</source>
        <translation>Ожид. ms/s</translation>
    </message>
    <message>
        <source>Slices/s</source>
        <translation>Квантов/s</translation>
    </message>
    <message>
        <source>Mean slice</source>
        <translation>Средний квант</translation>
    </message>
    <message>
        <source>Interrupt</source>
        <translation>Прерывание</translation>
    </message>
    <message>
        <source>Total</source>
        <translation>Всего</translation>
    </message>
    <message>
        <source>Main CPU</source>
        <translation>Основной CPU</translation>
    </message>
    <message>
        <source>Description</source>
        <translation>Описание</translation>
    </message>
    <message>
        <source>Choose the use of the computer, and the program that must be fast: a game, an audio engine or a control loop.</source>
        <translation>Выберите назначение компьютера и программу, которая должна работать быстро: игру, звуковой движок или контур управления.</translation>
    </message>
    <message>
        <source>Program</source>
        <translation>Программа</translation>
    </message>
    <message>
        <source>Correct…</source>
        <translation>Исправить…</translation>
    </message>
    <message>
        <source>Importance</source>
        <translation>Важность</translation>
    </message>
    <message>
        <source>Measured</source>
        <translation>Измерено</translation>
    </message>
    <message>
        <source>Tries each I/O scheduler of the disk with direct reads and writes on a temporary file of 256 MiB, then restores the present one.</source>
        <translation>Проверяет каждый планировщик I/O диска прямыми чтениями и записями во временный файл размером 256 MiB, затем восстанавливает текущий.</translation>
    </message>
    <message>
        <source>Loads every processor, and measures how late a task wakes up with each policy, preemption model, time slice and governor. The present settings are restored after each trial.</source>
        <translation>Нагружает все процессоры и измеряет, с какой задержкой просыпается задача при каждой политике, модели вытеснения, кванте времени и governor. После каждого испытания текущие настройки восстанавливаются.</translation>
    </message>
    <message>
        <source>Directory on the disk to test</source>
        <translation>Каталог на проверяемом диске</translation>
    </message>
    <message>
        <source>Compare</source>
        <translation>Сравнить</translation>
    </message>
    <message>
        <source>Score</source>
        <translation>Оценка</translation>
    </message>
    <message>
        <source>Remark</source>
        <translation>Замечание</translation>
    </message>
    <message>
        <source>Use the best one…</source>
        <translation>Применить лучший…</translation>
    </message>
    <message>
        <source>not available</source>
        <translation>недоступно</translation>
    </message>
    <message>
        <source>Real-time bandwidth</source>
        <translation>Полоса реального времени</translation>
    </message>
    <message>
        <source>unlimited</source>
        <translation>без ограничений</translation>
    </message>
    <message>
        <source>Time that the real-time tasks can use in each period.</source>
        <translation>Время, доступное задачам реального времени в каждом периоде.</translation>
    </message>
    <message>
        <source>Round-robin slice</source>
        <translation>Квант round-robin</translation>
    </message>
    <message>
        <source>Automatic groups</source>
        <translation>Автоматические группы</translation>
    </message>
    <message>
        <source>NUMA balancing</source>
        <translation>Балансировка NUMA</translation>
    </message>
    <message>
        <source>Scheduler statistics</source>
        <translation>Статистика планировщика</translation>
    </message>
    <message>
        <source>eBPF scheduler (sched_ext)</source>
        <translation>eBPF-планировщик (sched_ext)</translation>
    </message>
    <message>
        <source>supported, not used</source>
        <translation>поддерживается, не используется</translation>
    </message>
    <message>
        <source>not supported by this kernel</source>
        <translation>не поддерживается этим ядром</translation>
    </message>
    <message>
        <source>Isolated CPUs</source>
        <translation>Изолированные CPU</translation>
    </message>
    <message>
        <source>none</source>
        <translation>нет</translation>
    </message>
    <message>
        <source>Performance / efficient cores</source>
        <translation>Производительные / эффективные ядра</translation>
    </message>
    <message>
        <source>Context switches</source>
        <translation>Переключения контекста</translation>
    </message>
    <message>
        <source>Since the boot</source>
        <translation>С момента загрузки</translation>
    </message>
    <message>
        <source>Processes and threads</source>
        <translation>Процессы и потоки</translation>
    </message>
    <message>
        <source>%1 processes, %2 threads</source>
        <translation>процессов: %1, потоков: %2</translation>
    </message>
    <message>
        <source>Kernel threads</source>
        <translation>Потоки ядра</translation>
    </message>
    <message>
        <source>Running / waiting for a disk</source>
        <translation>Выполняются / ждут диск</translation>
    </message>
    <message>
        <source>Zombies</source>
        <translation>Зомби</translation>
    </message>
    <message>
        <source>Ended, but not yet acknowledged by their parent.</source>
        <translation>Завершены, но ещё не подтверждены родителем.</translation>
    </message>
    <message>
        <source>New processes</source>
        <translation>Новые процессы</translation>
    </message>
    <message>
        <source>Policies</source>
        <translation>Политики</translation>
    </message>
    <message>
        <source>No program in particular</source>
        <translation>Без конкретной программы</translation>
    </message>
    <message>
        <source>No problem was found for this use.</source>
        <translation>Для этого назначения проблем не найдено.</translation>
    </message>
    <message>
        <source>This directory is not on a physical disk of this computer.</source>
        <translation>Этот каталог не находится на физическом диске этого компьютера.</translation>
    </message>
    <message>
        <source>Measurement in progress…</source>
        <translation>Выполняется измерение…</translation>
    </message>
    <message>
        <source>current configuration</source>
        <translation>текущая конфигурация</translation>
    </message>
</context>
<context>
    <name>lke::SecurityPage</name>
    <message>
        <source>Security</source>
        <translation>Безопасность</translation>
    </message>
    <message>
        <source>Security modules in action, protections, and how the kernel was built and started.</source>
        <translation>Действующие модули безопасности, защиты и то, как собрано и запущено ядро.</translation>
    </message>
    <message>
        <source>Option</source>
        <translation>Опция</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>Значение</translation>
    </message>
    <message>
        <source>Security modules</source>
        <translation>Модули безопасности</translation>
    </message>
    <message>
        <source>Hardening</source>
        <translation>Усиление защиты</translation>
    </message>
    <message>
        <source>Vulnerabilities of the processor</source>
        <translation>Уязвимости процессора</translation>
    </message>
    <message>
        <source>Protections</source>
        <translation>Защиты</translation>
    </message>
    <message>
        <source>Kernel</source>
        <translation>Ядро</translation>
    </message>
    <message>
        <source>Kernel and command line</source>
        <translation>Ядро и командная строка</translation>
    </message>
    <message>
        <source>Build options</source>
        <translation>Опции сборки</translation>
    </message>
    <message>
        <source>Active</source>
        <translation>Активно</translation>
    </message>
    <message>
        <source>Not active</source>
        <translation>Не активно</translation>
    </message>
    <message>
        <source>Release</source>
        <translation>Выпуск</translation>
    </message>
    <message>
        <source>Distribution</source>
        <translation>Дистрибутив</translation>
    </message>
    <message>
        <source>Preemption</source>
        <translation>Вытеснение</translation>
    </message>
    <message>
        <source>Version</source>
        <translation>Версия</translation>
    </message>
    <message>
        <source>Taint</source>
        <translation>Taint</translation>
    </message>
    <message>
        <source>none</source>
        <translation>нет</translation>
    </message>
    <message>
        <source>The kernel developers do not accept the bug reports of a tainted kernel.</source>
        <translation>Разработчики ядра не принимают сообщения об ошибках от tainted-ядра.</translation>
    </message>
</context>
<context>
    <name>lke::SettingsPage</name>
    <message>
        <source>Settings</source>
        <translation>Параметры</translation>
    </message>
    <message>
        <source>Preferences of this program. The settings of the kernel are in the Tuning page.</source>
        <translation>Настройки этой программы. Настройки ядра — на странице «Настройка».</translation>
    </message>
    <message>
        <source>Preferences</source>
        <translation>Настройки</translation>
    </message>
    <message>
        <source>As the desktop</source>
        <translation>Как в системе</translation>
    </message>
    <message>
        <source>Light</source>
        <translation>Светлая</translation>
    </message>
    <message>
        <source>Dark</source>
        <translation>Тёмная</translation>
    </message>
    <message>
        <source>%1 s</source>
        <translation>%1 s</translation>
    </message>
    <message>
        <source>Language</source>
        <translation>Язык</translation>
    </message>
    <message>
        <source>Appearance</source>
        <translation>Внешний вид</translation>
    </message>
    <message>
        <source>Sampling</source>
        <translation>Опрос</translation>
    </message>
    <message>
        <source>A short interval gives precise curves, and uses a little more processor time.</source>
        <translation>Короткий интервал даёт точные графики и тратит чуть больше процессорного времени.</translation>
    </message>
    <message>
        <source>Observes, analyzes and tunes the Linux kernel. MIT license.</source>
        <translation>Наблюдает, анализирует и настраивает ядро Linux. Лицензия MIT.</translation>
    </message>
    <message>
        <source>The interface runs without privileges. A separate helper, started on demand, asks for a password to change a setting. Nothing is sent over the network.</source>
        <translation>Интерфейс работает без привилегий. Отдельный помощник, запускаемый по требованию, запрашивает пароль для изменения настройки. По сети ничего не отправляется.</translation>
    </message>
</context>
<context>
    <name>lke::Table</name>
    <message>
        <source>Search</source>
        <translation>Поиск</translation>
    </message>
</context>
<context>
    <name>lke::TracingPage</name>
    <message>
        <source>Tracing</source>
        <translation>Трассировка</translation>
    </message>
    <message>
        <source>eBPF programs that run in the kernel, and function tracer. The administrator must authorize the access.</source>
        <translation>eBPF-программы, работающие в ядре, и трассировщик функций. Доступ должен разрешить администратор.</translation>
    </message>
    <message>
        <source>List the programs</source>
        <translation>Показать программы</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>Имя</translation>
    </message>
    <message>
        <source>Type</source>
        <translation>Тип</translation>
    </message>
    <message>
        <source>Attached to</source>
        <translation>Привязана к</translation>
    </message>
    <message>
        <source>Runs</source>
        <translation>Запуски</translation>
    </message>
    <message>
        <source>Mean time</source>
        <translation>Среднее время</translation>
    </message>
    <message>
        <source>Instructions</source>
        <translation>Инструкции</translation>
    </message>
    <message>
        <source>Held by</source>
        <translation>Кем удерживается</translation>
    </message>
    <message>
        <source>What it can do</source>
        <translation>Что может делать</translation>
    </message>
    <message>
        <source>Key</source>
        <translation>Ключ</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>Значение</translation>
    </message>
    <message>
        <source>Entries</source>
        <translation>Записи</translation>
    </message>
    <message>
        <source>Maps: data shared with the programs</source>
        <translation>Maps: данные, общие с программами</translation>
    </message>
    <message>
        <source>The number of runs and the time need kernel.bpf_stats_enabled = 1.</source>
        <translation>Для числа запусков и времени нужен kernel.bpf_stats_enabled = 1.</translation>
    </message>
    <message>
        <source>Read the state</source>
        <translation>Прочитать состояние</translation>
    </message>
    <message>
        <source>State</source>
        <translation>Состояние</translation>
    </message>
    <message>
        <source>Record</source>
        <translation>Записать</translation>
    </message>
    <message>
        <source>Tracer</source>
        <translation>Трассировщик</translation>
    </message>
    <message>
        <source>Functions, for example: vfs_* schedule</source>
        <translation>Функции, например: vfs_* schedule</translation>
    </message>
    <message>
        <source>Functions</source>
        <translation>Функции</translation>
    </message>
    <message>
        <source>Find an event</source>
        <translation>Найти событие</translation>
    </message>
    <message>
        <source>Events</source>
        <translation>События</translation>
    </message>
    <message>
        <source>Start</source>
        <translation>Старт</translation>
    </message>
    <message>
        <source>Stop</source>
        <translation>Стоп</translation>
    </message>
    <message>
        <source>Reset everything</source>
        <translation>Сбросить всё</translation>
    </message>
    <message>
        <source>Also stops the traces started by other tools</source>
        <translation>Останавливает и трассировки, запущенные другими инструментами</translation>
    </message>
    <message>
        <source>Trace</source>
        <translation>Трассировка</translation>
    </message>
    <message>
        <source>Read the trace</source>
        <translation>Прочитать trace</translation>
    </message>
    <message>
        <source>none</source>
        <translation>нет</translation>
    </message>
    <message>
        <source>Recording</source>
        <translation>Идёт запись</translation>
    </message>
    <message>
        <source>yes</source>
        <translation>да</translation>
    </message>
    <message>
        <source>no</source>
        <translation>нет</translation>
    </message>
    <message>
        <source>Clock</source>
        <translation>Часы</translation>
    </message>
    <message>
        <source>Buffer of each CPU</source>
        <translation>Буфер каждого CPU</translation>
    </message>
    <message>
        <source>Active events</source>
        <translation>Активные события</translation>
    </message>
    <message>
        <source>Function filter</source>
        <translation>Фильтр функций</translation>
    </message>
    <message>
        <source>Dynamic probes</source>
        <translation>Динамические пробы</translation>
    </message>
    <message>
        <source>kprobe and uprobe points.</source>
        <translation>Точки kprobe и uprobe.</translation>
    </message>
    <message>
        <source>Instances</source>
        <translation>Экземпляры</translation>
    </message>
    <message>
        <source>Separate buffers created by other tools.</source>
        <translation>Отдельные буферы, созданные другими инструментами.</translation>
    </message>
    <message>
        <source>Traced functions</source>
        <translation>Трассируемые функции</translation>
    </message>
    <message>
        <source>Functions of the kernel that call ftrace, live patching or eBPF now.</source>
        <translation>Функции ядра, которые сейчас вызывают ftrace, live patching или eBPF.</translation>
    </message>
</context>
<context>
    <name>lke::TuningPage</name>
    <message>
        <source>Tuning</source>
        <translation>Настройка</translation>
    </message>
    <message>
        <source>Changes the behavior of the kernel. Each change is checked, recorded and reversible.</source>
        <translation>Изменяет поведение ядра. Каждое изменение проверяется, записывается и обратимо.</translation>
    </message>
    <message>
        <source>Parameters</source>
        <translation>Параметры</translation>
    </message>
    <message>
        <source>Profiles</source>
        <translation>Профили</translation>
    </message>
    <message>
        <source>History</source>
        <translation>История</translation>
    </message>
    <message>
        <source>Parameter</source>
        <translation>Параметр</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>Значение</translation>
    </message>
    <message>
        <source>Default</source>
        <translation>По умолчанию</translation>
    </message>
    <message>
        <source>Group</source>
        <translation>Группа</translation>
    </message>
    <message>
        <source>Summary</source>
        <translation>Сводка</translation>
    </message>
    <message>
        <source>New value</source>
        <translation>Новое значение</translation>
    </message>
    <message>
        <source>Add to the changes</source>
        <translation>Добавить к изменениям</translation>
    </message>
    <message>
        <source>Setting</source>
        <translation>Настройка</translation>
    </message>
    <message>
        <source>Current</source>
        <translation>Сейчас</translation>
    </message>
    <message>
        <source>New</source>
        <translation>Новое</translation>
    </message>
    <message>
        <source>Apply…</source>
        <translation>Применить…</translation>
    </message>
    <message>
        <source>Remove</source>
        <translation>Убрать</translation>
    </message>
    <message>
        <source>Changes to apply</source>
        <translation>Изменения к применению</translation>
    </message>
    <message>
        <source>A profile is a starting point for one use. Only the values that differ from the present ones are listed.</source>
        <translation>Профиль — отправная точка для одного назначения. Перечислены только значения, отличающиеся от текущих.</translation>
    </message>
    <message>
        <source>Profile</source>
        <translation>Профиль</translation>
    </message>
    <message>
        <source>Proposed</source>
        <translation>Предлагается</translation>
    </message>
    <message>
        <source>Reason</source>
        <translation>Причина</translation>
    </message>
    <message>
        <source>The profile was added to the changes. Nothing is applied yet.</source>
        <translation>Профиль добавлен к изменениям. Пока ничего не применено.</translation>
    </message>
    <message>
        <source>Date</source>
        <translation>Дата</translation>
    </message>
    <message>
        <source>State</source>
        <translation>Состояние</translation>
    </message>
    <message>
        <source>Changes</source>
        <translation>Изменения</translation>
    </message>
    <message>
        <source>Undo this change</source>
        <translation>Отменить это изменение</translation>
    </message>
    <message>
        <source>(administrator)</source>
        <translation>(администратор)</translation>
    </message>
    <message>
        <source>Disk</source>
        <translation>Диск</translation>
    </message>
    <message>
        <source>Interrupt</source>
        <translation>Прерывание</translation>
    </message>
    <message>
        <source>Processor</source>
        <translation>Процессор</translation>
    </message>
    <message>
        <source>Memory</source>
        <translation>Память</translation>
    </message>
    <message>
        <source>Current value</source>
        <translation>Текущее значение</translation>
    </message>
    <message>
        <source>Usual default</source>
        <translation>Обычное значение</translation>
    </message>
    <message>
        <source>Range</source>
        <translation>Диапазон</translation>
    </message>
    <message>
        <source>Risk</source>
        <translation>Риск</translation>
    </message>
    <message>
        <source>High</source>
        <translation>Высокий</translation>
    </message>
    <message>
        <source>Medium</source>
        <translation>Средний</translation>
    </message>
    <message>
        <source>Low</source>
        <translation>Низкий</translation>
    </message>
    <message>
        <source>Attention</source>
        <translation>Внимание</translation>
    </message>
    <message>
        <source>Cannot be undone before a reboot</source>
        <translation>Нельзя отменить до перезагрузки</translation>
    </message>
    <message>
        <source>disabled</source>
        <translation>выключено</translation>
    </message>
    <message>
        <source>enabled</source>
        <translation>включено</translation>
    </message>
    <message>
        <source>Protected</source>
        <translation>Защищён</translation>
    </message>
    <message>
        <source>This program never changes this parameter</source>
        <translation>Эта программа никогда не меняет этот параметр</translation>
    </message>
    <message>
        <source>undone</source>
        <translation>отменено</translation>
    </message>
    <message>
        <source>kept after a reboot</source>
        <translation>сохраняется после перезагрузки</translation>
    </message>
    <message>
        <source>until the next reboot</source>
        <translation>до следующей перезагрузки</translation>
    </message>
</context>
</TS>
