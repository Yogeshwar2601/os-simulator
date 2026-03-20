export const fcfsDiskScheduling = (requests, head) => {
    let seekCount = 0;
    let seekSequence = [head];

    for (let i = 0; i < requests.length; i++) {
        seekCount += Math.abs(requests[i] - head);
        head = requests[i];
        seekSequence.push(head);
    }

    return {
        seekSequence,
        seekCount
    };
};