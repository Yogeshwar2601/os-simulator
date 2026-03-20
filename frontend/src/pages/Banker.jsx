import { useState } from "react";
import { bankerAlgorithm } from "../algorithms/deadlock/bankerAlgorithm";
import AlgoTabs from "../components/AlgoTabs";
import StepsPanel from "../components/StepsPanel";
import ExamplePanel from "../components/ExamplePanel";
import TheoryPanel from "../components/TheoryPanel";
import { steps } from "../data/steps";
import { examples } from "../data/examples";
import { theory } from "../data/theory";

const Banker = () => {

    const [processes, setProcesses] = useState(3);
    const [resources, setResources] = useState(3);

    const createMatrix = (p, r) =>
        Array.from({ length: p }, () => Array(r).fill(0));

    const [allocation, setAllocation] = useState(createMatrix(3, 3));
    const [max, setMax] = useState(createMatrix(3, 3));
    const [available, setAvailable] = useState(Array(3).fill(0));

    const [safeSequence, setSafeSequence] = useState([]);
    const [isSafe, setIsSafe] = useState(null);
    const [needMatrix, setNeedMatrix] = useState([]);
    const [showNeed, setShowNeed] = useState(false);

    const [requestProcess, setRequestProcess] = useState(0);
    const [requestVector, setRequestVector] = useState(Array(3).fill(0));

    const [error, setError] = useState("");

    const handleMatrixChange = (setter, matrix, i, j, value) => {
        const newMatrix = matrix.map(row => [...row]);
        newMatrix[i][j] = parseInt(value) || 0;
        setter(newMatrix);
    };

    const validateInputs = () => {
        if (
            allocation.some(row => row.some(v => v < 0)) ||
            max.some(row => row.some(v => v < 0)) ||
            available.some(v => v < 0)
        ) return "Negative values not allowed";

        for (let i = 0; i < processes; i++) {
            for (let j = 0; j < resources; j++) {
                if (allocation[i][j] > max[i][j]) {
                    return `Allocation > Max at P${i + 1}, R${j + 1}`;
                }
            }
        }
        return null;
    };

    const checkSafeState = () => {
        setError("");

        const err = validateInputs();
        if (err) return setError(err);

        const result = bankerAlgorithm(
            JSON.parse(JSON.stringify(allocation)),
            JSON.parse(JSON.stringify(max)),
            [...available]
        );

        setIsSafe(result.safe);
        setSafeSequence(result.sequence); // ✅ FIXED
        setNeedMatrix(result.need);
        setShowNeed(true);
    };

    const makeRequest = () => {
        setError("");

        const err = validateInputs();
        if (err) return setError(err);

        if (requestVector.some(v => v < 0)) {
            return setError("Request cannot have negative values");
        }

        const result = bankerAlgorithm(
            JSON.parse(JSON.stringify(allocation)),
            JSON.parse(JSON.stringify(max)),
            [...available],
            requestVector,
            requestProcess
        );

        setIsSafe(result.safe);
        setSafeSequence(result.sequence); // ✅ FIXED

        const newNeed = max.map((row, i) =>
            row.map((val, j) => val - allocation[i][j])
        );

        setNeedMatrix(newNeed);
        setShowNeed(true);
    };

    const handleReset = () => {
        setProcesses(3);
        setResources(3);
        setAllocation(createMatrix(3, 3));
        setMax(createMatrix(3, 3));
        setAvailable(Array(3).fill(0));
        setSafeSequence([]);
        setIsSafe(null);
        setNeedMatrix([]);
        setShowNeed(false);
        setRequestProcess(0);
        setRequestVector(Array(3).fill(0));
        setError("");
    };

    return (
        <AlgoTabs
            simulation={
                <div className="banker-container">

                    <h1>Banker's Algorithm</h1>

                    {/* CONFIG */}
                    <div className="section">
                        <h3>System Configuration</h3>
                        <input type="number" value={processes}
                            onChange={(e) => setProcesses(parseInt(e.target.value))} />
                        <input type="number" value={resources}
                            onChange={(e) => setResources(parseInt(e.target.value))} />
                        <button onClick={handleReset}>Reset</button>
                    </div>

                    {/* ALLOCATION */}
                    <div className="section">
                        <h3>Allocation  Matrix</h3>
                        {allocation.map((row, i) => (
                            <div key={i} style={{ display: "flex", gap: "8px" }}>
                                {row.map((val, j) => (
                                    <input key={j} type="number" value={val}
                                        onChange={(e) =>
                                            handleMatrixChange(setAllocation, allocation, i, j, e.target.value)
                                        } />
                                ))}
                            </div>
                        ))}

                        <h3>Max Matrix</h3>
                        {max.map((row, i) => (
                            <div key={i} style={{ display: "flex", gap: "8px" }}>
                                {row.map((val, j) => (
                                    <input key={j} type="number" value={val}
                                        onChange={(e) =>
                                            handleMatrixChange(setMax, max, i, j, e.target.value)
                                        } />
                                ))}
                            </div>
                        ))}
                    </div>

                    {/* NEED */}
                    {showNeed && (
                        <div className="section">
                            <h3>Need Matrix</h3>
                            {needMatrix.map((row, i) => (
                                <div key={i} style={{ display: "flex", gap: "8px" }}>
                                    {row.map((val, j) => (
                                        <input key={j} value={val} readOnly />
                                    ))}
                                </div>
                            ))}
                        </div>
                    )}

                    {/* AVAILABLE */}
                    <div className="section">
                        <h3>Available</h3>
                        {available.map((val, i) => (
                            <input key={i} type="number" value={val}
                                onChange={(e) => {
                                    const arr = [...available];
                                    arr[i] = parseInt(e.target.value) || 0;
                                    setAvailable(arr);
                                }} />
                        ))}
                    </div>

                    {error && <div className="error-box">{error}</div>}
                    <br />
                    <button onClick={checkSafeState}>Check Safe State</button>

                    {/* RESULT */}
                    {isSafe !== null && (
                        <div style={{ marginTop: "20px" }}>
                            <h3>{isSafe ? "SAFE STATE" : "UNSAFE STATE"}</h3>

                            {isSafe && (
                                <div style={{ display: "flex", gap: "12px" }}>
                                    {safeSequence.map((p, i) => (
                                        <div key={i} style={{
                                            padding: "10px 16px",
                                            background: "#4CAF50",
                                            color: "white",
                                            borderRadius: "8px"
                                        }}>
                                            {`P${p + 1}`}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    <hr />

                    {/* REQUEST */}
                    <div className="section">
                        <h3>Resource Request</h3>

                        <select
                            value={requestProcess}
                            onChange={(e) => setRequestProcess(parseInt(e.target.value))}
                        >
                            {allocation.map((_, i) => (
                                <option key={i} value={i}>
                                    {`P${i + 1}`}
                                </option>
                            ))}
                        </select>

                        {requestVector.map((val, i) => (
                            <input
                                key={i}
                                type="number"
                                value={val}
                                onChange={(e) => {
                                    const newReq = [...requestVector];
                                    newReq[i] = parseInt(e.target.value) || 0;
                                    setRequestVector(newReq);
                                }}
                            />
                        ))}

                        <button onClick={makeRequest}>
                            Make Request
                        </button>
                    </div>

                </div>
            }
            theory={<TheoryPanel data={theory.banker} />}
            steps={<StepsPanel steps={steps.banker} />}
            example={<ExamplePanel example={examples.banker} />}
        />
    );
};

export default Banker;