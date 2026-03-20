export const cscanDiskScheduling = (
    requests,
    head,
    direction,
    diskSize
) => {
    let seekCount = 0;
    let seekSequence = [head];

    let left = requests.filter(r => r < head).sort((a, b) => a - b);
    let right = requests.filter(r => r >= head).sort((a, b) => a - b);

    if (direction === "right") {
        // Service right side
        for (let r of right) {
            seekCount += Math.abs(head - r);
            head = r;
            seekSequence.push(head);
        }

        // Go to end
        if (head !== diskSize - 1) {
            seekCount += Math.abs(head - (diskSize - 1));
            head = diskSize - 1;
            seekSequence.push(head);
        }

        // Jump to start (circular move)
        seekCount += diskSize - 1;
        head = 0;
        seekSequence.push(head);

        // Service left side
        for (let r of left) {
            seekCount += Math.abs(head - r);
            head = r;
            seekSequence.push(head);
        }

    } else {
        // Service left side (reverse)
        for (let r of left.reverse()) {
            seekCount += Math.abs(head - r);
            head = r;
            seekSequence.push(head);
        }

        // Go to start
        if (head !== 0) {
            seekCount += Math.abs(head - 0);
            head = 0;
            seekSequence.push(head);
        }

        // Jump to end
        seekCount += diskSize - 1;
        head = diskSize - 1;
        seekSequence.push(head);

        // Service right side (reverse)
        for (let r of right.reverse()) {
            seekCount += Math.abs(head - r);
            head = r;
            seekSequence.push(head);
        }
    }

    return {
        seekSequence,
        seekCount
    };
};