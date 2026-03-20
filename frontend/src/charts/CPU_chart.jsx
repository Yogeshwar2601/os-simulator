import { Bar } from "react-chartjs-2";
import { chartOptions } from "./ChartConfig";
import {
    Chart as ChartJS,
    BarElement,
    CategoryScale,
    LinearScale,
    Tooltip,
    Legend
} from "chart.js";

ChartJS.register(
    BarElement,
    CategoryScale,
    LinearScale,
    Tooltip,
    Legend
);

export default function CPUChart({ results }) {
    const data = {
        labels: results.map(p => p.pid),
        datasets: [
            {
                label: "Waiting Time",
                data: results.map(p => p.waiting),
                backgroundColor: "#3b82f6"
            },
            {
                label: "Turnaround Time",
                data: results.map(p => p.turnaround),
                backgroundColor: "#22c55e"
            }
        ]
    };

    return (
        <div className="chart-box">
            <Bar key={JSON.stringify(results)} data={data} options={chartOptions} />
        </div>
    );
}