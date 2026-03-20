export const steps = {

    /* ================= CPU SCHEDULING ================= */

    fcfs: [
        "Start by arranging all processes in the ready queue based on their arrival time. The process that arrives first is placed at the front of the queue, ensuring strict FIFO ordering.",
        "Select the first process from the queue and assign the CPU to it. Since FCFS is non-preemptive, this process will execute until it completes without any interruption.",
        "Once the current process finishes execution, remove it from the queue and select the next process in line based on arrival order.",
        "Continue this process sequentially until all processes are executed. At each step, calculate waiting time as the difference between start time and arrival time.",
        "Finally, compute turnaround time for each process as completion time minus arrival time, and analyze overall scheduling efficiency."
    ],

    sjf: [
        "Begin by identifying all processes that have arrived and are available in the ready queue at the current time.",
        "Among these processes, select the one with the smallest burst time, as SJF prioritizes shorter jobs to minimize waiting time.",
        "Execute the selected process completely since this is the non-preemptive version of SJF, and no interruption occurs during execution.",
        "After completion, update the current time and again select the next shortest job from the remaining processes.",
        "Repeat this selection and execution cycle until all processes are completed, calculating waiting and turnaround times accordingly."
    ],

    srtf: [
        "Initialize time at zero and continuously monitor all processes that have arrived at each time unit.",
        "From the available processes, select the one with the smallest remaining burst time for execution.",
        "Execute the selected process for one time unit, then re-evaluate all processes to check if a shorter job has arrived.",
        "If a new process with a smaller remaining time appears, preempt the current process and switch execution to the new one.",
        "Continue this process dynamically until all processes are completed, ensuring that remaining time is updated after each execution step."
    ],

    rr: [
        "Arrange all processes in a circular queue based on their arrival time and initialize a fixed time quantum for execution.",
        "Select the first process in the queue and execute it for the duration of the time quantum or until it finishes, whichever comes first.",
        "If the process does not complete within the time quantum, reduce its remaining burst time and move it to the end of the queue.",
        "Select the next process in the queue and repeat the same execution cycle, maintaining fairness among all processes.",
        "Continue cycling through the queue until all processes are completed, and calculate waiting and turnaround times."
    ],

    priority_p: [
        "Assign a priority value to each process, where a lower value (or higher defined priority) indicates higher importance.",
        "At any given time, select the process with the highest priority from the ready queue for execution.",
        "Execute the selected process, but continuously monitor for the arrival of any new process with a higher priority.",
        "If a higher priority process arrives, immediately preempt the current process and switch execution to the new one.",
        "Repeat this process until all processes are completed, ensuring priority-based execution throughout."
    ],

    priority_np: [
        "Assign priorities to all processes and arrange them in the ready queue based on priority levels.",
        "Select the process with the highest priority and allocate the CPU to it for execution.",
        "Since the algorithm is non-preemptive, allow the selected process to execute completely without interruption.",
        "After completion, remove the process from the queue and select the next highest priority process.",
        "Continue this process until all processes are executed, maintaining strict priority order."
    ],

    /* ================= DISK SCHEDULING ================= */

    fcfs_disk: [
        "List all disk requests in the order they arrive in the request queue, maintaining strict FIFO ordering.",
        "Start from the initial head position and move the disk head to the first request in the queue.",
        "After servicing the first request, move sequentially to the next request in the list without any optimization.",
        "Continue this process for all requests, calculating the distance moved between each step.",
        "Sum all movements to determine total seek time and evaluate performance."
    ],

    sstf: [
        "Start from the current disk head position and identify all pending requests in the queue.",
        "Calculate the distance of each request from the current head position.",
        "Select the request with the minimum distance (shortest seek time) and move the head to that position.",
        "After servicing the request, update the head position and repeat the process for remaining requests.",
        "Continue until all requests are serviced, minimizing total seek time."
    ],

    scan: [
        "Divide all disk requests into two groups based on their position relative to the current head position.",
        "Sort both groups in ascending order to ensure systematic servicing.",
        "Choose a direction (left or right) and move the disk head in that direction first.",
        "Service all requests in the chosen direction sequentially until the end of the disk is reached.",
        "Reverse the direction of the head and service the remaining requests in the opposite direction."
    ],

    cscan: [
        "Arrange all disk requests in sorted order and determine the current head position.",
        "Move the disk head in one direction (typically towards higher values), servicing all requests along the way.",
        "Once the head reaches the end of the disk, it jumps back to the beginning without servicing requests during the return.",
        "Resume servicing requests from the beginning in the same direction.",
        "Continue until all requests are processed, ensuring uniform waiting time."
    ],

    /* ================= PAGE REPLACEMENT ================= */

    fifo: [
        "Initialize empty frames in memory and begin processing the page reference string.",
        "Insert pages into frames in the order they appear until all frames are filled.",
        "When a new page arrives and frames are full, identify the oldest page in memory.",
        "Replace the oldest page with the new page, maintaining FIFO order.",
        "Repeat this process for all page references, counting page faults and hits."
    ],

    lru: [
        "Initialize memory frames and process each page reference sequentially.",
        "If a page is already present in memory, update its usage record to mark it as recently used.",
        "If a page fault occurs and frames are full, identify the least recently used page.",
        "Replace the least recently used page with the new incoming page.",
        "Continue updating usage records and replacements until all references are processed."
    ],

    optimal: [
        "Start with empty frames and process the page reference string step by step.",
        "If a page fault occurs and frames are full, examine future references for all pages in memory.",
        "Identify the page that will not be used for the longest time in the future.",
        "Replace that page with the incoming page to minimize faults.",
        "Repeat this process for all references, achieving optimal performance."
    ],

    /* ================= DEADLOCK ================= */

    banker: [
        "Initialize Allocation, Maximum, and Available resource matrices for all processes.",
        "Compute the Need matrix as Need = Max − Allocation for each process.",
        "Search for a process whose Need is less than or equal to Available resources.",
        "If such a process is found, allocate resources temporarily and mark the process as completed.",
        "Release the resources held by the completed process and update Available.",
        "Repeat the process for remaining processes to check if all can complete.",
        "If all processes finish, the system is in a safe state; otherwise, it is unsafe."
    ]

};