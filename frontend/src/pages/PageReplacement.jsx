import { useEffect, useState } from "react";
import { fifoPageReplacement } from "../algorithms/pageReplacement/FIFO";
import { lruPageReplacement } from "../algorithms/pageReplacement/LRU";
import { optimalPageReplacement } from "../algorithms/pageReplacement/Optimal";
import AlgoTabs from "../components/AlgoTabs";
import StepsPanel from "../components/StepsPanel";
import ExamplePanel from "../components/ExamplePanel";
import TheoryPanel from "../components/TheoryPanel";
import { steps } from "../data/steps";
import { examples } from "../data/examples";
import { theory } from "../data/theory";
import PageChart from "../charts/page_chart";
import { useLocation } from "react-router-dom";
import { useOutletContext } from "react-router-dom";
import "./PageReplacement.css";

const PageReplacement = () => {
    const [refString, setRefString] = useState("");
    const [frameCount, setFrameCount] = useState(3);
    const [algorithm, setAlgorithm] = useState("FIFO");
    const [history, setHistory] = useState([]);
    const [faults, setFaults] = useState(0);
    const [hasRun, setHasRun] = useState(false);
    const [error, setError] = useState("");
    const location = useLocation();
    const { selectedAlgo } = useOutletContext();

    useEffect(() => {
        if (selectedAlgo) setAlgorithm(selectedAlgo);
    }, [selectedAlgo]);

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const algoFromURL = params.get("algo");

        if (algoFromURL) {
            setAlgorithm(algoFromURL);
        }
    }, [location]);

    const theoryKeyMap = {
        FIFO: "fifo",
        LRU: "lru",
        Optimal: "optimal"
    };

    const handleRun = () => {
        setError("");

        if (!refString) {
            setError("Enter reference string");
            return;
        }

        const pages = refString.split(",").map((x) => parseInt(x.trim()));

        if (pages.some(p => isNaN(p) || p < 0)) {
            setError("Pages must be valid non-negative numbers");
            return;
        }

        let result;

        switch (algorithm) {
            case "FIFO":
                result = fifoPageReplacement(pages, frameCount);
                break;
            case "LRU":
                result = lruPageReplacement(pages, frameCount);
                break;
            case "Optimal":
                result = optimalPageReplacement(pages, frameCount);
                break;
            default:
                return;
        }

        setHistory(result.history);
        setFaults(result.faults);
        setHasRun(true);
    };

    const handleReset = () => {
        setRefString("");
        setFrameCount(3);
        setAlgorithm("FIFO");
        setHistory([]);
        setFaults(0);
        setHasRun(false);
        setError("");
    };

    // Compute fault history from history (NO algorithm change)
    const faultHistory = history.map((frame, index) => {
        if (index === 0) return true;

        const prevFrame = history[index - 1];

        // If any frame cell changed → it was a fault
        return frame.some((val, i) => val !== prevFrame[i]);
    });

    return (
        <AlgoTabs
            simulation={<div className="page-replacement-container">
                <h1>Page Replacement Simulator</h1>

                <div className="input-section">
                    <input
                        type="text"
                        placeholder="Reference string (comma separated)"
                        value={refString}
                        onChange={(e) => setRefString(e.target.value)}
                    />

                    <input
                        type="number"
                        value={frameCount}
                        onChange={(e) => setFrameCount(parseInt(e.target.value))}
                        min={1}
                    />

                    <select
                        value={algorithm}
                        onChange={(e) => setAlgorithm(e.target.value)}
                        disabled={!!selectedAlgo}
                    >
                        <option value="FIFO">FIFO</option>
                        <option value="LRU">LRU</option>
                        <option value="Optimal">Optimal</option>
                    </select>
                    <button onClick={handleRun}>Run</button>
                    <button onClick={handleReset}>Reset</button>
                </div>
                {error && <div className="error-box">{error}</div>}

                {hasRun && (
                    <>
                        <h2>{algorithm} Simulation</h2>

                        <table className="frame-table">
                            <thead>
                                <tr>
                                    <th>Frame</th>
                                    {refString.split(",").map((val, idx) => (
                                        <th key={idx}>{val.trim()}</th>
                                    ))}
                                </tr>
                            </thead>

                            <tbody>
                                {Array.from({ length: frameCount }).map((_, rowIdx) => (
                                    <tr key={rowIdx}>
                                        <td>F{rowIdx + 1}</td>

                                        {history.map((frame, colIdx) => (
                                            <td
                                                key={colIdx}
                                                className={
                                                    faultHistory[colIdx]
                                                        ? "page-fault"
                                                        : "page-hit"
                                                }
                                            >
                                                {frame[rowIdx] ?? ""}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        <h3>Total Page Faults: {faults}</h3>

                        <div className="legend">
                            <span>
                                <div
                                    className="box"
                                    style={{ backgroundColor: "#ff6b6b" }}
                                ></div>
                                Page Fault
                            </span>

                            <span>
                                <div
                                    className="box"
                                    style={{ backgroundColor: "#4caf50" }}
                                ></div>
                                Page Hit
                            </span>
                        </div>
                    </>
                )}
                {hasRun && (
                    <>
                        <PageChart
                            hits={history.length - faults}
                            faults={faults}
                        />
                    </>
                )}
            </div>
            }
            theory={<TheoryPanel data={theory[theoryKeyMap[algorithm]]} />}
            steps={<StepsPanel steps={steps[theoryKeyMap[algorithm]]} />}
            example={<ExamplePanel example={examples[theoryKeyMap[algorithm]]} />}
        />
    );
};

export default PageReplacement;