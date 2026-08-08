import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

function AccuracyChart({ sessions }) {
  const data = {
    labels: sessions.map((_, index) => `Quiz ${index + 1}`),
    datasets: [
      {
        label: "Accuracy %",
        data: sessions.map((s) => s.percentage),
        borderColor: "#06b6d4",
        backgroundColor: "#06b6d4",
        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: "white",
        },
      },
    },
    scales: {
      x: {
        ticks: {
          color: "white",
        },
      },
      y: {
        beginAtZero: true,
        max: 100,
        ticks: {
          color: "white",
        },
      },
    },
  };

  return (
    <div className="bg-slate-900 rounded-2xl p-6 mt-10">
      <h2 className="text-2xl font-bold text-white mb-6">
        Accuracy Progress
      </h2>

      <Line data={data} options={options} />
    </div>
  );
}

export default AccuracyChart;