export const sstfDiskScheduling = (requests, head) => {
    let seekCount = 0;
    let seekSequence = [head];
    let remaining = [...requests];

    while (remaining.length > 0) {
        let distances = remaining.map(r => Math.abs(r - head));
        let minIndex = distances.indexOf(Math.min(...distances));

        let next = remaining[minIndex];
        seekCount += Math.abs(next - head);
        head = next;

        seekSequence.push(head);
        remaining.splice(minIndex, 1);
    }

    return {
        seekSequence,
        seekCount
    };
};