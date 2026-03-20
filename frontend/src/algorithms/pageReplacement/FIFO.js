export const fifoPageReplacement = (pages, frameCount) => {
    let frames = [];
    let history = [];
    let faults = 0;

    pages.forEach(page => {
        if (!frames.includes(page)) {
            faults++;
            if (frames.length < frameCount) {
                frames.push(page);
            } else {
                frames.shift();
                frames.push(page);
            }
        }
        history.push([...frames]);
    });

    return { history, faults };
};