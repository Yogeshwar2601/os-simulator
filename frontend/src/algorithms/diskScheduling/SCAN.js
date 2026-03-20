export const scanDiskScheduling = (requests, head, direction, maxTrack) => {
    let seekCount = 0;
    let seekSequence = [head];

    // Split and sort
    let left = requests
        .filter(r => r < head)
        .sort((a, b) => b - a); // descending

    let right = requests
        .filter(r => r >= head)
        .sort((a, b) => a - b); // ascending

    if (direction === "left") {
        // Move LEFT
        for (let r of left) {
            seekCount += Math.abs(head - r);
            head = r;
            seekSequence.push(head);
        }

        // Go to 0 (only if not already there)
        if (head !== 0) {
            seekCount += Math.abs(head - 0);
            head = 0;
            seekSequence.push(head);
        }

        // Then move RIGHT
        for (let r of right) {
            seekCount += Math.abs(head - r);
            head = r;
            seekSequence.push(head);
        }

    } else {
        // Move RIGHT
        for (let r of right) {
            seekCount += Math.abs(head - r);
            head = r;
            seekSequence.push(head);
        }

        // Go to MAX TRACK (user-defined)
        if (head !== maxTrack) {
            seekCount += Math.abs(head - maxTrack);
            head = maxTrack;
            seekSequence.push(head);
        }

        // Then move LEFT
        for (let r of left) {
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