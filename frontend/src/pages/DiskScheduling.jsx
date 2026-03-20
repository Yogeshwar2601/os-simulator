import { useEffect, useState } from "react";
import { fcfsDiskScheduling } from "../algorithms/diskScheduling/FCFS";
import { sstfDiskScheduling } from "../algorithms/diskScheduling/SSTF";
import { scanDiskScheduling } from "../algorithms/diskScheduling/SCAN";
import { cscanDiskScheduling } from "../algorithms/diskScheduling/C-SCAN";
import AlgoTabs from "../components/AlgoTabs";
import StepsPanel from "../components/StepsPanel";
import ExamplePanel from "../components/ExamplePanel";
import TheoryPanel from "../components/TheoryPanel";
import { steps } from "../data/steps";
import { examples } from "../data/examples";
import { theory } from "../data/theory";
import DiskChart from "../charts/disk_chart";
import { useLocation } from "react-router-dom";
import { useOutletContext } from "react-router-dom";
import "./DiskScheduling.css";

const DiskScheduling = () => {
    const [requests, setRequests] = useState("");
    const [head, setHead] = useState("");
    const [maxTrack, setMaxTrack] = useState(200);
    const [algorithm, setAlgorithm] = useState("FCFS");
    const [direction, setDirection] = useState("left");
    const [result, setResult] = useState(null);
    const [seekSequence, setSeekSequence] = useState([]);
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
        FCFS: "fcfs_disk",
        SSTF: "sstf",
        SCAN: "scan",
        CSCAN: "cscan",
    };

    const handleRun = () => {
        setError("");

        if (!requests || head === "" || maxTrack === "") {
            setError("Enter requests, head position, and max track");
            return;
        }

        const requestArray = requests
            .split(",")
            .map(r => parseInt(r.trim()));

        const headPos = parseInt(head);
        const max = parseInt(maxTrack);

        if (requestArray.some(Number.isNaN) || Number.isNaN(headPos) || Number.isNaN(max)) {
            setError("All inputs must be valid numbers");
            return;
        }

        if (headPos < 0 || max < 0 || requestArray.some(r => r < 0)) {
            setError("Negative values are not allowed");
            return;
        }

        if (headPos > max) {
            setError("Head must be less than or equal to max track");
            return;
        }

        if (requestArray.some(r => r > max)) {
            setError("All requests must be within disk range (0 to max track)");
            return;
        }

        let output;

        switch (algorithm) {
            case "dFCFS":
                output = fcfsDiskScheduling(requestArray, headPos);
                break;

            case "SSTF":
                output = sstfDiskScheduling(requestArray, headPos);
                break;

            case "SCAN":
                output = scanDiskScheduling(
                    requestArray,
                    headPos,
                    direction,
                    max
                );
                break;

            case "CSCAN":
                output = cscanDiskScheduling(
                    requestArray,
                    headPos,
                    direction,
                    max
                );
                break;

            default:
                return;
        }

        setResult(output);
        setSeekSequence(output.seekSequence);
    };

    const handleReset = () => {
        setRequests("");
        setHead("");
        setMaxTrack(199);      // default
        setAlgorithm("FCFS");
        setDirection("left");
        setResult(null);
        setSeekSequence([]);
        setError("");
    };

    return (
        <AlgoTabs
            simulation={
                <div className="disk-container">
                    <h1>Disk Scheduling Simulator</h1>

                    <div className="input-section">
                        <input
                            type="text"
                            placeholder="Request queue (comma separated)"
                            value={requests}
                            onChange={(e) => setRequests(e.target.value)}
                        />

                        <input
                            type="number"
                            placeholder="Initial head position"
                            value={head}
                            onChange={(e) => setHead(e.target.value)}
                        />

                        <select
                            value={maxTrack}
                            onChange={(e) => setMaxTrack(parseInt(e.target.value))}
                        >
                            <option value={100}>0 - 99</option>
                            <option value={200}>0 - 199</option>
                            <option value={500}>0 - 499</option>
                            <option value={1000}>0 - 999</option>
                        </select>

                        <select
                            value={algorithm}
                            onChange={(e) => setAlgorithm(e.target.value)}
                            disabled={!!selectedAlgo}
                        >
                            <option value="dFCFS">FCFS</option>
                            <option value="SSTF">SSTF</option>
                            <option value="SCAN">SCAN</option>
                            <option value="CSCAN">C-SCAN</option>
                        </select>

                        {(algorithm === "SCAN" || algorithm === "CSCAN") && (
                            <select
                                value={direction}
                                onChange={(e) => setDirection(e.target.value)}
                            >
                                <option value="left">Left</option>
                                <option value="right">Right</option>
                            </select>
                        )}

                        <button onClick={handleRun}>Run</button>
                        <button onClick={handleReset}>Reset</button>
                    </div>

                    {error && <div className="error-box">{error}</div>}

                    {result && (
                        <>
                            <h3>Seek Sequence:</h3>
                            <p>{result.seekSequence.join(" → ")}</p>

                            <h3>Total Seek Distance:</h3>
                            <p>{result.seekCount}</p>
                        </>
                    )}

                    {seekSequence.length > 0 && (
                        <DiskChart sequence={seekSequence} />
                    )}
                </div>
            }
            theory={<TheoryPanel data={theory[theoryKeyMap[algorithm]]} />}
            steps={<StepsPanel steps={steps[theoryKeyMap[algorithm]]} />}
            example={<ExamplePanel example={examples[theoryKeyMap[algorithm]]} />}
        />
    );
};

export default DiskScheduling;