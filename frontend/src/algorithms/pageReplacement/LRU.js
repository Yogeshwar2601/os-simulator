export const lruPageReplacement = (pages, frameCount) => {
    let frames = [];
    let history = [];
    let faults = 0;

    pages.forEach((page, i) => {
        if (!frames.includes(page)) {
            faults++;
            if (frames.length < frameCount) {
                frames.push(page);
            } else {
                // Find least recently used
                let lruIndex = 0;
                let farthest = Infinity;
                frames.forEach((f, idx) => {
                    let lastUsed = pages.slice(0, i).lastIndexOf(f);
                    if (lastUsed < farthest) {
                        farthest = lastUsed;
                        lruIndex = idx;
                    }
                });
                frames[lruIndex] = page;
            }
        }
        history.push([...frames]);
    });

    return { history, faults };
};