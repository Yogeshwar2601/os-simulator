export function calculateSJF(processes) {
  let currentTime = 0;
  const gantt = [];
  const table = [];
  let remaining = [...processes];

  while (remaining.length > 0) {
    const available = remaining.filter(
      (p) => p.arrival <= currentTime
    );

    // Handle Idle
    if (available.length === 0) {
      const nextArrival = Math.min(
        ...remaining.map((p) => p.arrival)
      );

      gantt.push({
        pid: "Idle",
        start: currentTime,
        end: nextArrival,
      });

      currentTime = nextArrival;
      continue;
    }

    // Select shortest burst
    available.sort((a, b) => a.burst - b.burst);
    const process = available[0];

    const start = currentTime;
    const end = start + process.burst;

    // Gantt entry
    gantt.push({
      pid: process.pid,
      start,
      end,
    });

    const completion = end;
    const turnaround =
      completion - process.arrival;
    const waiting =
      turnaround - process.burst;

    // Table entry (NO Idle)
    table.push({
      ...process,
      completion,
      turnaround,
      waiting,
    });

    currentTime = end;
    remaining = remaining.filter((p) => p !== process);
  }

  return { gantt, results:table };
}