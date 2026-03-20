import { useEffect, useState } from "react";
import { calculateFCFS } from "../algorithms/fcfs";
import { calculateSJF } from "../algorithms/sjf";
import { srtfScheduling } from "../algorithms/srjf";
import { roundRobinScheduling } from "../algorithms/roundRobin";
import { priorityNonPreemptiveScheduling } from "../algorithms/Priority_nonPreemptive";
import { calculatePriorityPreemptive } from "../algorithms/Priority_preemptive";
import AlgoTabs from "../components/AlgoTabs";
import StepsPanel from "../components/StepsPanel";
import ExamplePanel from "../components/ExamplePanel";
import TheoryPanel from "../components/TheoryPanel";
import { steps } from "../data/steps";
import { examples } from "../data/examples";
import { theory } from "../data/theory";
import CPUChart from "../charts/CPU_chart";
import "./CpuScheduling.css";
import { useLocation } from "react-router-dom";
import { useOutletContext } from "react-router-dom";

const CpuScheduling = () => {
  const [algorithm, setAlgorithm] = useState("FCFS");
  const [processes, setProcesses] = useState([]);
  const [results, setResults] = useState([]);
  const [gantt, setGantt] = useState([]);
  const [hasRun, setHasRun] = useState(false);
  const [quantum, setQuantum] = useState("");
  const [pid, setPid] = useState("");
  const [arrival, setArrival] = useState("");
  const [burst, setBurst] = useState("");
  const [priority, setPriority] = useState("");
  const [error, setError] = useState("");
  const { selectedAlgo } = useOutletContext();

  useEffect(() => {
    if (selectedAlgo) setAlgorithm(selectedAlgo);
  }, [selectedAlgo]);

  const theoryKeyMap = {
    FCFS: "fcfs",
    SJF: "sjf",
    SRTF: "srtf",
    RR: "rr",
    P_NP: "priority_np",
    P_Pr: "priority_p"
  };
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const algoFromURL = params.get("algo");

    if (algoFromURL) {
      setAlgorithm(algoFromURL);
    }
  }, [location]);

  // ---------------- ADD PROCESS ----------------
  const addProcess = () => {
    setError("");

    if (!pid || arrival === "" || burst === "") {
      setError("Fill all fields");
      return;
    }

    setProcesses((prev) => [
      ...prev,
      {
        pid,
        arrival: Number(arrival),
        burst: Number(burst),
        priority: Number(priority)
      },
    ]);

    setPid("");
    setArrival("");
    setBurst("");
    setPriority("");
  };

  // ---------------- RUN ----------------
  const handleRun = () => {
    if (processes.length === 0) {
      setError("Please add at least one process");
      return;
    }

    const duplicateIndex = processes.findIndex((p, i) =>
      processes.findIndex(q => q.pid === p.pid) !== i
    );

    if (duplicateIndex !== -1) {
      setError(`Duplicate Process ID found at P${duplicateIndex + 1}`);
      return;
    }

    if (processes.some(p => p.burst < 0 || p.arrival < 0)) {
      setError("Values cannot be negative");
      return;
    }

    if (algorithm === "rr") {
      if (!quantum || quantum <= 0) {
        setError("Please enter a valid time quantum");
        return;
      }
    }

    const isPriorityAlgo = ["P_Pr", "P_NP"].includes(algorithm);

    const invalidIndex = processes.findIndex(p =>
      isPriorityAlgo && (p.priority == null || p.priority < 0)
    );

    if (invalidIndex !== -1) {
      setError(`Process P${invalidIndex + 1} has invalid priority`);
      return;
    }

    try {
      let output;

      if (algorithm === "FCFS") {
        output = calculateFCFS(processes);
      }
      else if (algorithm === "SJF") {
        output = calculateSJF(processes);
      }
      else if (algorithm === "SRTF") {
        output = srtfScheduling(processes);
      }
      else if (algorithm === "RR") {
        if (!quantum || Number(quantum) <= 0) {
          setError("Please enter valid time quantum");
          return;
        }
        output = roundRobinScheduling(processes, Number(quantum));
      }
      else if (algorithm === "P_NP") {
        output = priorityNonPreemptiveScheduling(processes);
      }
      else if (algorithm === "P_Pr") {
        output = calculatePriorityPreemptive(processes);
      }

      if (!output || !output.results || !output.gantt) {
        throw new Error("Algorithm did not return correct format");
      }

      setResults(output.results);
      setGantt(output.gantt);
      setHasRun(true);
      setError("");
    } catch (err) {
      setError("Error running algorithm. Check console.");
    }
  };

  // ---------------- RESET ----------------
  const handleReset = () => {
    setPid("");
    setArrival("");
    setBurst("");
    setProcesses([]);
    setResults([]);
    setGantt([]);
    setHasRun(false);
    setQuantum("");
    setError("");
  };

  // ---------------- AVERAGES (SAFE) ----------------
  const avgWaiting =
    results.length > 0
      ? results.reduce((sum, p) => sum + p.waiting, 0) / results.length
      : 0;

  const avgTurnaround =
    results.length > 0
      ? results.reduce((sum, p) => sum + p.turnaround, 0) / results.length
      : 0;

  const scale = 40;

  return (
    <AlgoTabs
      simulation={<div className="cpu-container">
        <h1>CPU Scheduling Simulator</h1>

        {/* Algorithm Select */}
        <select
          value={algorithm}
          onChange={(e) => setAlgorithm(e.target.value)}
          disabled={!!selectedAlgo}
        >
          <option value="FCFS">FCFS</option>
          <option value="SJF">SJF</option>
          <option value="SRTF">SRTF</option>
          <option value="RR">RR</option>
          <option value="P_NP">P_NP</option>
          <option value="P_Pr">P_Pr</option>
        </select>

        <button onClick={handleRun} style={{ marginLeft: "10px" }}>
          Run
        </button>

        <button onClick={handleReset} style={{ marginLeft: "10px" }}>
          Reset
        </button>

        <hr />

        {/* ADD PROCESS */}
        <h3>Add Process</h3>

        <input
          placeholder="PID"
          value={pid}
          onChange={(e) => setPid(e.target.value)}
        />

        <input
          type="number"
          placeholder="Arrival Time"
          value={arrival}
          onChange={(e) => setArrival(e.target.value)}
          style={{ marginLeft: "10px" }}
        />

        <input
          type="number"
          placeholder="Burst Time"
          value={burst}
          onChange={(e) => setBurst(e.target.value)}
          style={{ marginLeft: "10px" }}
        />

        {algorithm === "RR" && (
          <input
            type="number"
            placeholder="Time Quantum"
            value={quantum}
            onChange={(e) => setQuantum(e.target.value)}
            style={{ marginLeft: "10px" }}
          />
        )}

        {(algorithm === "P_NP" || algorithm === "P_Pr") && (
          <input
            type="number"
            placeholder="Priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            style={{ marginLeft: "10px" }}
          />
        )}

        {error && <div className="error-box">{error}</div>}

        <button onClick={addProcess} style={{ marginLeft: "10px" }}>
          Add
        </button>

        <hr />

        {/* PROCESS LIST */}
        {processes.length > 0 && (
          <>
            <h3>Process List</h3>
            <table border="1" cellPadding="5">
              <thead>
                <tr>
                  <th>PID</th>
                  <th>Arrival</th>
                  <th>Burst</th>
                </tr>
              </thead>
              <tbody>
                {processes.map((p, index) => (
                  <tr key={index}>
                    <td>{p.pid}</td>
                    <td>{p.arrival}</td>
                    <td>{p.burst}</td>
                  </tr>
                ))}
              </tbody>
            </table>

          </>
        )}

        {/* SHOW RESULTS ONLY AFTER RUN */}
        {hasRun && (
          <>
            <hr />

            <h2>Gantt Chart</h2>
            <div className="gantt-chart">
              {gantt.map((block, index) => {
                const width = (block.end - block.start) * scale;
                return (
                  <div
                    key={index}
                    className={`gantt-block ${block.pid === "Idle" ? "gantt-idle" : "gantt-active"
                      }`}
                    style={{ width: `${width}px` }}
                  >
                    <div>{block.pid}</div>
                    <div style={{ fontSize: "12px" }}>
                      {block.start} - {block.end}
                    </div>
                  </div>
                );
              })}
            </div>

            <hr />

            <h2>Result Table</h2>
            <table>
              <thead>
                <tr>
                  <th>PID</th>
                  <th>Arrival</th>
                  <th>Burst</th>
                  <th>Completion</th>
                  <th>Turnaround</th>
                  <th>Waiting</th>
                </tr>
              </thead>
              <tbody>
                {results.map((p, i) => (
                  <tr key={i}>
                    <td>{p.pid}</td>
                    <td>{p.arrival}</td>
                    <td>{p.burst}</td>
                    <td>{p.completion}</td>
                    <td>{p.turnaround}</td>
                    <td>{p.waiting}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <h3>Average Waiting Time: {avgWaiting.toFixed(2)}</h3>
            <h3>Average Turnaround Time: {avgTurnaround.toFixed(2)}</h3>

            <div className="chart-box">
              <CPUChart results={results} />
            </div>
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

export default CpuScheduling;