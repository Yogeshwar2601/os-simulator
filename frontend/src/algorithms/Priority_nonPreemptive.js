export function priorityNonPreemptiveScheduling(processes) {
  const gantt = [];
  const table = [];

  let time = 0;
  let completed = 0;
  const n = processes.length;

  // Clone processes so original is untouched
  const remaining = processes.map(p => ({ ...p }));

  while (completed < n) {

    // Get processes that have arrived
    const available = remaining.filter(
      p => p.arrival <= time
    );

    // Remove already completed ones
    const ready = available.filter(p => p.burst > 0);

    // 🔥 If no process is ready → CPU Idle
    if (ready.length === 0) {

      const futureProcesses = remaining.filter(p => p.burst > 0);

      const nextArrival = Math.min(
        ...futureProcesses.map(p => p.arrival)
      );

      gantt.push({
        pid: "Idle",
        start: time,
        end: nextArrival,
      });

      time = nextArrival;
      continue;
    }

    // Select highest priority (smaller number = higher priority)
    ready.sort((a, b) => a.priority - b.priority);

    const current = ready[0];

    const start = time;
    const end = start + current.burst;

    // Add to Gantt chart
    gantt.push({
      pid: current.pid,
      start,
      end,
    });

    time = end;

    // Mark as completed
    current.burst = 0;
    completed++;

    // Store results
    table.push({
      pid: current.pid,
      arrival: current.arrival,
      burst: end - start,
      priority: current.priority,
      completion: end,
      turnaround: end - current.arrival,
      waiting: end - current.arrival - (end - start),
    });
  }

  return { gantt, results: table };
}