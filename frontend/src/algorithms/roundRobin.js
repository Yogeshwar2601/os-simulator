export const roundRobinScheduling = (processes, quantum) => {
  let time = 0;
  let gantt = [];
  let queue = [];
  let completed = [];

  const remaining = processes.map(p => ({
    ...p,
    remainingTime: p.burst
  }));

  remaining.sort((a, b) => a.arrival - b.arrival);

  let i = 0;

  while (completed.length < processes.length) {
    while (i < remaining.length && remaining[i].arrival <= time) {
      queue.push(remaining[i]);
      i++;
    }

    if (queue.length === 0) {
      const lastBlock = gantt[gantt.length - 1];

      if (lastBlock && lastBlock.pid === "Idle") {
        lastBlock.end++;
      } else {
        gantt.push({ pid: "Idle", start: time, end: time + 1 });
      }

      time++;
      continue;
    }

    const current = queue.shift();

    const start = time;
    const executeTime = Math.min(quantum, current.remainingTime);
    const end = time + executeTime;

    gantt.push({ pid: current.pid, start, end });

    current.remainingTime -= executeTime;
    time = end;

    while (i < remaining.length && remaining[i].arrival <= time) {
      queue.push(remaining[i]);
      i++;
    }

    if (current.remainingTime > 0) {
      queue.push(current);
    } else {
      completed.push({
        ...current,
        completion: time,
        turnaround: time - current.arrival,
        waiting: time - current.arrival - current.burst
      });
    }
  }

  return { gantt, results: completed };
};