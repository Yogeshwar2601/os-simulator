export function calculateFCFS(processes) {
  let currentTime = 0;
  const gantt = [];
  const table = [];

  const sorted = [...processes].sort(
    (a, b) => a.arrival - b.arrival
  );

  sorted.forEach((process) => {
    // Handle Idle time
    if (currentTime < process.arrival) {
      gantt.push({
        pid: "Idle",
        start: currentTime,
        end: process.arrival,
      });
      currentTime = process.arrival;
    }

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
  });

  return { gantt, results:table };
}