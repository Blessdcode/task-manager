/* eslint-disable react/prop-types */

import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

import styles from '../styles'
const StatusChart = ({ status, tasks, percentage }) => {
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
        borderWidth: 1,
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
      <Doughnut data={data} options={options} percentage={percentage} />
      <h2 className="text-lg font-bold mb-2">{status}</h2>
      <p className={`${styles.heading2} `}>{percentage}%</p>
    </div>
  );
};

export default StatusChart;
