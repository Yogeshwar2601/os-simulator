import "./Home.css";

export default function Home() {
    return (
        <div className="home">

            <h1>OS Simulator</h1>
            <p className="subtitle">
                Visualize and understand Operating System algorithms interactively
            </p>

            <div className="home-cards">

                <div className="card">
                    <h3>CPU Scheduling</h3>
                    <p>FCFS, SJF, SRTF, Round Robin, Priority</p>
                </div>

                <div className="card">
                    <h3>Disk Scheduling</h3>
                    <p>FCFS, SSTF, SCAN, C-SCAN</p>
                </div>

                <div className="card">
                    <h3>Page Replacement</h3>
                    <p>FIFO, LRU, Optimal</p>
                </div>

                <div className="card">
                    <h3>Deadlock</h3>
                    <p>Banker's Algorithm</p>
                </div>

            </div>

        </div>
    );
}