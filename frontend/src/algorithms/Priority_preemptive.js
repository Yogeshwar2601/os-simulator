export function calculatePriorityPreemptive(processes) {

  const gantt = [];
  const table = [];

  let time = 0;
  let completed = 0;
  const n = processes.length;

  // Clone processes & track remaining time
  const remaining = processes.map(p => ({
    ...p,
    remainingTime: p.burst
  }));

  let lastProcess = null;

  while (completed < n) {

    // Get ready processes
    const ready = remaining.filter(
      p => p.arrival <= time && p.remainingTime > 0
    );

    // 🔥 Handle Idle
    if (ready.length === 0) {

      if (lastProcess !== "Idle") {
        gantt.push({
          pid: "Idle",
          start: time,
          end: time + 1,
        });
      } else {
        gantt[gantt.length - 1].end++;
      }

      lastProcess = "Idle";
      time++;
      continue;
    }

    // Select highest priority (smaller number = higher priority)
    ready.sort((a, b) => a.priority - b.priority);

    const current = ready[0];

    // Gantt handling (merge blocks if same process)
    if (lastProcess !== current.pid) {
      gantt.push({
        pid: current.pid,
        start: time,
        end: time + 1,
      });
    } else {
      gantt[gantt.length - 1].end++;
    }

    current.remainingTime--;
    time++;
    lastProcess = current.pid;

    // If finished
    if (current.remainingTime === 0) {
      completed++;

      table.push({
        pid: current.pid,
        arrival: current.arrival,
        burst: current.burst,
        priority: current.priority,
        completion: time,
        turnaround: time - current.arrival,
        waiting: time - current.arrival - current.burst,
      });
    }
  }

  return { gantt, results: table };
}