export const examples = {

    /* ================= CPU SCHEDULING ================= */

    fcfs: {
        input: "P1(AT=0,BT=5), P2(AT=1,BT=3), P3(AT=2,BT=8)",
        steps: [
            "Time 0: P1 arrives and starts execution immediately.",
            "Time 1: P2 arrives but waits since P1 is running.",
            "Time 2: P3 arrives and also waits in queue.",
            "Time 5: P1 completes execution.",
            "Time 5–8: P2 executes next and completes at time 8.",
            "Time 8–16: P3 executes and completes at time 16."
        ],
        result: "Execution Order: P1 → P2 → P3 | Waiting times increase for later processes."
    },

    sjf: {
        input: "P1(AT=0,BT=6), P2(AT=0,BT=2), P3(AT=0,BT=8)",
        steps: [
            "Time 0: All processes arrive simultaneously.",
            "Shortest job is P2 (BT=2), so it executes first.",
            "Time 0–2: P2 completes execution.",
            "Remaining processes: P1 (6), P3 (8).",
            "Next shortest is P1, executes from time 2–8.",
            "Finally, P3 executes from time 8–16."
        ],
        result: "Execution Order: P2 → P1 → P3 | Minimizes average waiting time."
    },

    srtf: {
        input: "P1(AT=0,BT=8), P2(AT=1,BT=4), P3(AT=2,BT=2)",
        steps: [
            "Time 0: P1 starts execution.",
            "Time 1: P2 arrives (shorter than P1), so P1 is preempted.",
            "Time 1–2: P2 executes.",
            "Time 2: P3 arrives (shortest), preempts P2.",
            "Time 2–4: P3 executes and completes.",
            "Time 4–7: P2 resumes and completes.",
            "Time 7–14: P1 resumes and completes."
        ],
        result: "Execution Order: P1 → P2 → P3 → P2 → P1 | Dynamic preemption occurs."
    },

    rr: {
        input: "P1(BT=5), P2(BT=4), P3(BT=2), Time Quantum=2",
        steps: [
            "Time 0–2: P1 executes (remaining 3).",
            "Time 2–4: P2 executes (remaining 2).",
            "Time 4–6: P3 executes and completes.",
            "Time 6–8: P1 resumes (remaining 1).",
            "Time 8–10: P2 resumes and completes.",
            "Time 10–11: P1 completes execution."
        ],
        result: "Execution Order: P1 → P2 → P3 → P1 → P2 → P1 | Fair time-sharing achieved."
    },

    priority_p: {
        input: "P1(P=2,BT=5), P2(P=1,BT=3), P3(P=3,BT=4)",
        steps: [
            "Time 0: P1 starts execution.",
            "Time 1: P2 arrives with higher priority and preempts P1.",
            "Time 1–4: P2 executes and completes.",
            "Time 4–8: P1 resumes and completes.",
            "Finally, P3 executes after P1."
        ],
        result: "Execution Order: P1 → P2 → P1 → P3 | Higher priority interrupts execution."
    },

    priority_np: {
        input: "P1(P=2,BT=5), P2(P=1,BT=3), P3(P=3,BT=4)",
        steps: [
            "Time 0: P1 starts execution.",
            "Even though P2 has higher priority, it cannot interrupt P1.",
            "Time 0–5: P1 completes execution.",
            "Time 5–8: P2 executes next.",
            "Time 8–12: P3 executes last."
        ],
        result: "Execution Order: P1 → P2 → P3 | No preemption allowed."
    },

    /* ================= DISK SCHEDULING ================= */

    fcfs_disk: {
        input: "Head=53, Requests=98,183,37,122",
        steps: [
            "Start at head position 53.",
            "Move to 98 (first request).",
            "Then move to 183.",
            "Then reverse direction to 37.",
            "Finally move to 122."
        ],
        result: "Sequence: 53 → 98 → 183 → 37 → 122 | High total movement."
    },

    sstf: {
        input: "Head=50, Requests=82,170,43,140,24",
        steps: [
            "Start at 50, closest request is 43.",
            "Move to 43, then closest is 24.",
            "From 24, next closest is 82.",
            "Then move to 140.",
            "Finally move to 170."
        ],
        result: "Sequence: 50 → 43 → 24 → 82 → 140 → 170 | Optimized seek time."
    },

    scan: {
        input: "Head=50, Requests=82,140,170,43,24",
        steps: [
            "Start at 50 and move towards higher values.",
            "Service 82, then 140, then 170.",
            "Reach end and reverse direction.",
            "Service remaining requests 43 and 24."
        ],
        result: "Sequence: 50 → 82 → 140 → 170 → 43 → 24 | Elevator movement."
    },

    cscan: {
        input: "Head=50, Requests=82,140,170,43,24",
        steps: [
            "Start at 50 and move right.",
            "Service 82, 140, and 170.",
            "Jump back to start (0).",
            "Service remaining requests 24 and 43."
        ],
        result: "Sequence: 50 → 82 → 140 → 170 → 0 → 24 → 43 | Circular movement."
    },

    /* ================= PAGE REPLACEMENT ================= */

    fifo: {
        input: "Frames=3, Pages=7,0,1,2,0,3",
        steps: [
            "Insert 7, 0, 1 into frames.",
            "Page 2 arrives → replace oldest (7).",
            "Page 0 → hit (no replacement).",
            "Page 3 → replace oldest (0)."
        ],
        result: "FIFO replaces oldest pages regardless of usage."
    },

    lru: {
        input: "Frames=3, Pages=7,0,1,2,0,3",
        steps: [
            "Insert 7, 0, 1 into frames.",
            "Page 2 → replace least recently used (7).",
            "Page 0 → hit, update usage.",
            "Page 3 → replace least recently used (1)."
        ],
        result: "LRU uses history to reduce faults."
    },

    optimal: {
        input: "Frames=3, Pages=7,0,1,2,0,3",
        steps: [
            "Insert initial pages into frames.",
            "On replacement, check future references.",
            "Replace page that will be used last in future.",
            "Continue this for all pages."
        ],
        result: "Minimum possible page faults achieved."
    },

    /* ================= DEADLOCK ================= */

    banker: {
        input: "Processes=5, Resources=3",
        steps: [
            "Calculate Need = Max − Allocation.",
            "Check which process can execute with available resources.",
            "Execute that process and release resources.",
            "Update Available resources.",
            "Repeat until all processes complete or fail."
        ],
        result: "Safe sequence exists only if all processes can finish."
    }

};