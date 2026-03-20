export const theory = {

    /* ================= CPU SCHEDULING ================= */

    fcfs: {
        theory: `
First Come First Serve (FCFS) is one of the simplest CPU scheduling algorithms where processes are executed strictly in the order they arrive in the ready queue. It follows the FIFO (First In First Out) principle and is non-preemptive in nature, meaning once a process begins execution, it continues until it completes without interruption. This simplicity makes FCFS easy to implement, but it does not consider process burst time or priority, which can lead to inefficient CPU utilization and longer waiting times in certain scenarios.
`,
        working: `
In FCFS scheduling, all processes are first arranged based on their arrival time. The CPU selects the earliest arriving process and executes it completely. Once that process finishes, the next process in the queue is taken up for execution. This continues until all processes are completed. Waiting time for each process depends on the sum of burst times of all previous processes, and turnaround time is calculated as completion time minus arrival time.
`,
        advantages: [
            "Very simple and easy to implement.",
            "Fair in terms of arrival order (no starvation).",
            "Minimal scheduling overhead."
        ],
        disadvantages: [
            "Convoy effect where short jobs wait behind long ones.",
            "High average waiting time.",
            "Not suitable for interactive or time-sharing systems."
        ]
    },

    sjf: {
        theory: `
Shortest Job First (SJF) is a scheduling algorithm that selects the process with the smallest burst time for execution. It is designed to minimize the average waiting time among all processes, making it one of the most efficient scheduling strategies in theory. SJF can be either preemptive or non-preemptive, but its major limitation is that it requires prior knowledge or accurate estimation of burst times, which is often not feasible in real-world systems.
`,
        working: `
In SJF scheduling, processes in the ready queue are sorted based on their burst time. The process with the smallest burst time is selected first and executed. Once it completes, the next shortest job is selected. This continues until all processes are executed. In cases where multiple processes have the same burst time, arrival time is used as a tie-breaker.
`,
        advantages: [
            "Minimizes average waiting time.",
            "Efficient for batch processing systems.",
            "Better performance than FCFS."
        ],
        disadvantages: [
            "Starvation of long processes.",
            "Requires burst time prediction.",
            "Difficult to implement in real systems."
        ]
    },

    srtf: {
        theory: `
Shortest Remaining Time First (SRTF) is the preemptive version of the SJF algorithm. It selects the process with the smallest remaining execution time at any given moment. If a new process arrives with a burst time shorter than the remaining time of the currently running process, the CPU switches to the new process. This dynamic decision-making improves responsiveness but increases overhead due to frequent context switching.
`,
        working: `
In SRTF, at every time unit, the scheduler evaluates all available processes and selects the one with the smallest remaining burst time. If a new process enters the system with a shorter burst time than the currently executing process, preemption occurs. This process continues until all processes complete execution. Remaining time is updated continuously after each execution step.
`,
        advantages: [
            "Provides optimal average waiting time.",
            "Better response time for short processes.",
            "Highly efficient for dynamic workloads."
        ],
        disadvantages: [
            "High context switching overhead.",
            "Complex to implement.",
            "Starvation of longer processes possible."
        ]
    },

    rr: {
        theory: `
Round Robin (RR) is a preemptive CPU scheduling algorithm designed for time-sharing systems. Each process is assigned a fixed time quantum, and the CPU cycles through processes in a circular queue. This ensures fairness by giving each process equal opportunity to execute. The performance of RR heavily depends on the size of the time quantum, as too small a quantum increases overhead, while too large a quantum makes it behave like FCFS.
`,
        working: `
Processes are arranged in a circular queue. The CPU picks the first process and executes it for a fixed time quantum. If the process finishes within the quantum, it is removed; otherwise, it is placed at the end of the queue with its remaining burst time. The scheduler continues cycling through the queue until all processes complete execution.
`,
        advantages: [
            "Fair allocation of CPU time.",
            "No starvation.",
            "Good response time for interactive systems."
        ],
        disadvantages: [
            "High context switching overhead.",
            "Performance depends on time quantum.",
            "Can increase turnaround time."
        ]
    },

    priority_p: {
        theory: `
Priority Preemptive scheduling assigns each process a priority level and always executes the process with the highest priority. If a new process arrives with a higher priority than the currently executing one, the CPU is immediately reassigned. This ensures critical tasks are handled promptly but may lead to starvation of lower-priority processes if not managed properly.
`,
        working: `
Processes are maintained in a priority queue. The scheduler continuously checks for the highest priority process. If a higher priority process arrives while another is running, the current process is preempted and returned to the queue. Execution always favors the highest priority process until completion.
`,
        advantages: [
            "Important tasks get immediate attention.",
            "Suitable for real-time systems.",
            "Flexible control over execution."
        ],
        disadvantages: [
            "Starvation of low-priority processes.",
            "Requires priority management.",
            "More complex than FCFS."
        ]
    },

    priority_np: {
        theory: `
Priority Non-Preemptive scheduling is similar to priority scheduling but does not allow interruption of a running process. Once a process starts execution, it continues until completion, regardless of newly arriving higher-priority processes. This makes it simpler but less responsive compared to its preemptive counterpart.
`,
        working: `
The scheduler selects the highest priority process from the ready queue and executes it fully. After completion, the next highest priority process is selected. This process repeats until all processes are executed.
`,
        advantages: [
            "Simpler than preemptive version.",
            "Less context switching overhead.",
            "Stable execution."
        ],
        disadvantages: [
            "Poor responsiveness.",
            "High waiting time for urgent tasks.",
            "Starvation possible."
        ]
    },

    /* ================= DISK SCHEDULING ================= */

    fcfs_disk: {
        theory: `
FCFS Disk Scheduling processes disk requests in the exact order they arrive. While it ensures fairness, it does not optimize head movement, often resulting in large seek times and inefficient disk performance.
`,
        working: `
The disk head starts at its current position and moves sequentially to each request in the order they appear in the queue. The total seek time is calculated as the sum of movements between consecutive requests.
`,
        advantages: [
            "Simple and easy to implement.",
            "Fair scheduling.",
            "No starvation."
        ],
        disadvantages: [
            "Large head movement.",
            "High seek time.",
            "Poor performance."
        ]
    },

    sstf: {
        theory: `
Shortest Seek Time First (SSTF) improves disk efficiency by selecting the request closest to the current head position. This reduces overall seek time but may lead to starvation for distant requests.
`,
        working: `
At each step, the disk scheduler calculates the distance of all pending requests from the current head position and selects the nearest one. The head moves to that position, and the process repeats.
`,
        advantages: [
            "Reduced seek time.",
            "Better performance than FCFS.",
            "Efficient head movement."
        ],
        disadvantages: [
            "Starvation possible.",
            "Not fair.",
            "Complex calculations."
        ]
    },

    scan: {
        theory: `
SCAN scheduling, also called the Elevator Algorithm, moves the disk head in one direction servicing all requests along the way, then reverses direction. It provides a more balanced approach compared to SSTF and FCFS.
`,
        working: `
The head moves in a fixed direction servicing requests in sorted order. After reaching the end, it reverses direction and continues servicing remaining requests until all are completed.
`,
        advantages: [
            "Better performance than FCFS.",
            "Reduced starvation.",
            "Uniform waiting time."
        ],
        disadvantages: [
            "Edge requests may wait longer.",
            "Extra movement to disk ends.",
            "Not always optimal."
        ]
    },

    cscan: {
        theory: `
C-SCAN (Circular SCAN) improves SCAN by servicing requests in only one direction and jumping back to the beginning after reaching the end. This provides a more uniform waiting time.
`,
        working: `
The head moves in one direction servicing requests. Once it reaches the end, it jumps back to the start without servicing during the return, and continues processing requests.
`,
        advantages: [
            "Uniform waiting time.",
            "Fair distribution.",
            "Predictable performance."
        ],
        disadvantages: [
            "Extra jump movement.",
            "Increased seek time.",
            "Less efficient for some workloads."
        ]
    },

    /* ================= PAGE REPLACEMENT ================= */

    fifo: {
        theory: `
FIFO replaces the oldest page in memory when a new page needs to be loaded. It is simple but does not consider page usage, which can lead to inefficient replacements.
`,
        working: `
Pages are loaded into memory in order. When frames are full, the oldest page (first inserted) is removed and replaced by the new page.
`,
        advantages: [
            "Very simple.",
            "Low overhead.",
            "Easy implementation."
        ],
        disadvantages: [
            "Belady’s anomaly.",
            "Poor performance.",
            "Ignores usage patterns."
        ]
    },

    lru: {
        theory: `
LRU replaces the page that has not been used for the longest time, based on the idea of temporal locality. It generally performs better than FIFO.
`,
        working: `
Each page access updates its usage record. When replacement is needed, the least recently used page is identified and removed.
`,
        advantages: [
            "Better than FIFO.",
            "Uses real usage data.",
            "Reduces page faults."
        ],
        disadvantages: [
            "Complex implementation.",
            "Requires extra tracking.",
            "Higher overhead."
        ]
    },

    optimal: {
        theory: `
Optimal page replacement replaces the page that will not be used for the longest time in the future. It provides the best possible performance but is not implementable in real systems.
`,
        working: `
Future page references are analyzed, and the page with the farthest future use is replaced.
`,
        advantages: [
            "Minimum page faults.",
            "Best theoretical performance.",
            "Benchmark for comparison."
        ],
        disadvantages: [
            "Not practical.",
            "Requires future knowledge.",
            "Used only for analysis."
        ]
    },

    /* ================= DEADLOCK ================= */

    banker: {
        theory: `
Banker’s Algorithm is a deadlock avoidance technique that ensures the system remains in a safe state before allocating resources. It simulates allocation and checks for a safe sequence.
`,
        working: `
The algorithm calculates Need = Max − Allocation and checks if any process can be satisfied with available resources. If yes, it executes the process and releases resources. This continues until all processes complete or no safe sequence exists.
`,
        advantages: [
            "Avoids deadlock.",
            "Ensures system safety.",
            "Efficient for controlled systems."
        ],
        disadvantages: [
            "High overhead.",
            "Requires maximum resource knowledge.",
            "Not suitable for dynamic environments."
        ]
    }

};