import { Line } from "react-chartjs-2";
import {
    Chart as ChartJS,
    LineElement,
    CategoryScale,
    LinearScale,
    PointElement,
    Tooltip,
    Legend
} from "chart.js";
import { chartOptions } from "./ChartConfig";

ChartJS.register(
    LineElement,
    CategoryScale,
    LinearScale,
    PointElement,
    Tooltip,
    Legend
);

export default function DiskChart({ sequence }) {

    const data = {
        labels: sequence.map((_, i) => `Step ${i}`),
        datasets: [
            {
                label: "Head Movement",
                data: sequence,
                borderColor: "#38bdf8",
                backgroundColor: "#38bdf8",
                tension: 0.3,
                pointRadius: 5
            }
        ]
    };

    return (
        <div className="chart-container">
            <div className="chart-box">
                <Line
                    data={data}
                    options={{
                        ...chartOptions,
                        maintainAspectRatio: false,
                        scales: {
                            ...chartOptions.scales,
                            y: {
                                ...chartOptions.scales.y,
                                reverse: true
                            }
                        }
                    }}
                />
            </div>
        </div>
    );
}