export const optimalPageReplacement = (pages, frameCount) => {
    let frames = [];
    let history = [];
    let faults = 0;

    for (let i = 0; i < pages.length; i++) {
        const page = pages[i];

        if (frames.includes(page)) {
            history.push([...frames]);
            continue;
        }

        faults++;

        if (frames.length < frameCount) {
            frames.push(page);
        } else {
            let indexToReplace = -1;
            let farthestUse = -1;

            for (let j = 0; j < frames.length; j++) {
                let nextUse = -1;
                for (let k = i + 1; k < pages.length; k++) {
                    if (pages[k] === frames[j]) {
                        nextUse = k;
                        break;
                    }
                }

                if (nextUse === -1) {
                    indexToReplace = j;
                    break;
                }

                if (nextUse > farthestUse) {
                    farthestUse = nextUse;
                    indexToReplace = j;
                }
            }

            frames[indexToReplace] = page;
        }

        history.push([...frames]);
    }

    return { history, faults };
};