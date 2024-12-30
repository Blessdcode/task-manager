/* eslint-disable react/prop-types */

import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

import styles from "../styles";
const StatusChart = ({ status, tasks, percentage, circleBallStyles }) => {
  // Filter tasks by the given status
  const statusTasks = tasks.filter((task) => task.status === status);

  // Calculate the percentage for the given status
  const totalTasks = tasks.length;

  const statusColor = {
    Completed: "#05A301",
    "In Progress": "#0225FF",
    "Not Started": "#F24E1E",
  };
  const backgroundColor = statusColor[status];

  // Chart data
  const data = {
    labels: [status, "Others"],
    datasets: [
      {
        data: [statusTasks.length, totalTasks - statusTasks.length],
        backgroundColor: [backgroundColor, "#D3D3D3"],
        borderWidth: 8,
      },
    ],
  };

  // Chart options
  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: (tooltipItem) => {
            const label = tooltipItem.label || "";
            const value = tooltipItem.raw || 0;
            return `${label}: ${value} task${value > 1 ? "s" : ""}`;
          },
        },
      },
    },
    cutout: "70%", // Create a hollow center
  };

  return (
    <div className="w-full max-w-sm mx-auto text-center">
      <div className="relative">
        <Doughnut data={data} options={options} percentage={percentage} />
        <p
          className={`${styles.heading1} absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2  `}>
          {percentage}%
        </p>
      </div>

      <div>
        <div className="flex items-center gap-2 justify-center mt-2">
          <div className={`${circleBallStyles}`}></div>
          <h2 className={`${styles.heading2}`}>{status}</h2>
        </div>
      </div>
    </div>
  );
};

export default StatusChart;
