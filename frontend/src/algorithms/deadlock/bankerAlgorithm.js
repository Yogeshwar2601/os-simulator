export function bankerAlgorithm(allocation, max, available, request = null, processIndex = null) {

    const n = allocation.length;
    const m = available.length;

    const need = allocation.map((row, i) =>
        row.map((val, j) => max[i][j] - val)
    );

    // REQUEST HANDLING
    if (request !== null && processIndex !== null) {

        for (let j = 0; j < m; j++) {
            if (request[j] > need[processIndex][j]) {
                return { safe: false, granted: false, message: "Request exceeds need" };
            }
        }

        for (let j = 0; j < m; j++) {
            if (request[j] > available[j]) {
                return { safe: false, granted: false, message: "Resources not available" };
            }
        }

        for (let j = 0; j < m; j++) {
            available[j] -= request[j];
            allocation[processIndex][j] += request[j];
            need[processIndex][j] -= request[j];
        }
    }

    // SAFETY ALGORITHM
    let work = [...available];
    let finish = new Array(n).fill(false);
    let sequence = [];

    let found;

    do {
        found = false;

        for (let i = 0; i < n; i++) {

            if (!finish[i]) {

                let possible = true;

                for (let j = 0; j < m; j++) {
                    if (need[i][j] > work[j]) {
                        possible = false;
                        break;
                    }
                }

                if (possible) {

                    for (let j = 0; j < m; j++) {
                        work[j] += allocation[i][j];
                    }

                    sequence.push(i); // ✅ FIXED HERE
                    finish[i] = true;
                    found = true;
                }
            }
        }

    } while (found);

    const safe = finish.every(v => v === true);

    return {
        safe,
        granted: request ? safe : null,
        sequence,
        need,
        allocation,
        available
    };
}