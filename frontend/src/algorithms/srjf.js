export const srtfScheduling = (processes) => {
  let time = 0;
  let completed = [];
  let gantt = [];

  const remaining = processes.map(p => ({
    ...p,
    remainingTime: p.burst
  }));

  while (remaining.some(p => p.remainingTime > 0)) {
    const available = remaining
      .filter(p => p.arrival <= time && p.remainingTime > 0)
      .sort((a, b) => a.remainingTime - b.remainingTime);

    if (available.length === 0) {
      const lastBlock = gantt[gantt.length - 1];

      if (lastBlock && lastBlock.pid === "Idle") {
        lastBlock.end++;
      } else {
        gantt.push({ pid: "Idle", start: time, end: time + 1 });
      }

      time++;
      continue;
    }

    const current = available[0];

    const lastBlock = gantt[gantt.length - 1];

    if (lastBlock && lastBlock.pid === current.pid) {
      lastBlock.end++;
    } else {
      gantt.push({ pid: current.pid, start: time, end: time + 1 });
    }

    current.remainingTime--;
    time++;

    if (current.remainingTime === 0) {
      const completion = time;

      completed.push({
        ...current,
        completion,
        turnaround: completion - current.arrival,
        waiting:
          completion - current.arrival - current.burst
      });
    }
  }

  return { gantt, results: completed };
};