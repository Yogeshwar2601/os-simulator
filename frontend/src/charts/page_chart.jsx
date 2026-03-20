import { Doughnut } from "react-chartjs-2";
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend
} from "chart.js";
import { chartOptions } from "./ChartConfig";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function PageChart({ hits, faults }) {

    const data = {
        labels: ["Hits", "Faults"],
        datasets: [
            {
                data: [hits, faults],
                backgroundColor: ["#22c55e", "#ef4444"],
                borderColor: "#0f172a",
                borderWidth: 2
            }
        ]
    };

    return (
        <div className="chart-box">
            <Doughnut
                key={`${hits}-${faults}`}
                data={data}
                options={{
                    ...chartOptions,
                    scales: {},
                    maintainAspectRatio: false
                }}
            />
        </div>
    );
}