import { useState } from "react";

export default function AlgoTabs({ simulation, theory, steps, example }) {
    const [activeTab, setActiveTab] = useState("simulation");

    return (
        <div className="algo-tabs-container">

            {/* Tab Buttons */}
            <div className="tabs">
                <button
                    className={activeTab === "simulation" ? "tab active" : "tab"}
                    onClick={() => setActiveTab("simulation")}
                >
                    Simulation
                </button>

                <button
                    className={activeTab === "theory" ? "tab active" : "tab"}
                    onClick={() => setActiveTab("theory")}
                >
                    Theory
                </button>

                <button
                    className={activeTab === "steps" ? "tab active" : "tab"}
                    onClick={() => setActiveTab("steps")}
                >
                    Steps
                </button>

                <button
                    className={activeTab === "example" ? "tab active" : "tab"}
                    onClick={() => setActiveTab("example")}
                >
                    Example
                </button>
            </div>

            {/* Tab Content */}
            <div className="tab-content">
                {activeTab === "simulation" && simulation}
                {activeTab === "theory" && theory}
                {activeTab === "steps" && steps}
                {activeTab === "example" && example}
            </div>

        </div>
    );
}