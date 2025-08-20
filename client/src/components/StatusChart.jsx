/* eslint-disable react/prop-types */

import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

import styles from "../styles";

const StatusChart = ({ status, tasks, percentage, circleBallStyles }) => {
  // Normalize the status to lowercase for consistent comparison
  const normalizedStatus = status.toLowerCase();

  // Filter tasks by the given status
  const statusTasks = tasks.filter(
    (task) => task.taskStatus.toLowerCase() === normalizedStatus
  );

  // Calculate the percentage for the given status
  const totalTasks = tasks.length;

  // Define the colors for each status
  const statusColor = {
    completed: "#05A301",
    "in progress": "#0225FF",
    "not started": "#F24E1E",
  };


  // Fallback color if the status is not defined
  const backgroundColor = statusColor[normalizedStatus] || "#0225FF";

  // Chart data
  const data = {
    labels: [status, "Others"],
    datasets: [
      {
        data: [statusTasks.length, totalTasks - statusTasks.length],
        backgroundColor: [backgroundColor, "#E0E0E0"], 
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
    cutout: "70%", 
  };

  return (
    <div className="w-full max-w-sm mx-auto text-center">
      <div className="relative">
        <Doughnut data={data} options={options} />
        <p
          className={`${styles.heading1} absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2`}>
          {percentage}%
        </p>
      </div>

    
    </div>
  );
};

export default StatusChart;
