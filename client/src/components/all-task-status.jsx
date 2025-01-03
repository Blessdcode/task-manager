/* eslint-disable react/prop-types */
import { useEffect } from "react";
import { useTaskContext } from "../context/task.Context";

import StatusChart from "./StatusChart";

const AllStatusCharts = () => {
  const { getTasks, tasks } = useTaskContext();

  useEffect(() => {
    getTasks(); // Fetch tasks on component mount
  }, []);

  console.log(tasks, "Fetched Tasks");

  // Extract unique statuses dynamically from tasks
  const taskStatuses = [...new Set(tasks.map((task) => task.taskStatus))];
  const totalTasks = tasks.length;

  // Calculate percentages for each status
  const percentages = taskStatuses.reduce((acc, status) => {
    const count = tasks.filter((task) => task.taskStatus === status).length;
    acc[status] = ((count / totalTasks) * 100).toFixed(0);
    return acc;
  }, {});

  // Define styles for the status indicator circles
  const circleBallStyles = {
    completed: "w-4 h-4 rounded-full bg-[#05A301]",
    "in progress": "w-4 h-4 rounded-full bg-[#0225FF]",
    "not started": "w-4 h-4 rounded-full bg-[#F24E1E]",
    default: "w-4 h-4 rounded-full bg-gray-400", // Fallback for undefined statuses
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {taskStatuses.map((status) => (
        <div key={status} className="p-4 bg-white rounded-lg shadow-md">
          <div className="flex items-center mb-4">
            <div
              className={
                circleBallStyles[status] || circleBallStyles.default
              }></div>
            <span className="ml-2 text-lg font-bold capitalize">{status}</span>
          </div>
          <StatusChart
            status={status}
            tasks={tasks}
            percentage={percentages[status]}
          />
        </div>
      ))}
    </div>
  );
};

export default AllStatusCharts;
