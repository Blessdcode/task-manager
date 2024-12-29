/* eslint-disable react/prop-types */

import StatusChart from "./StatusChart";

const AllStatusCharts = ({ percentage }) => {
  const tasks = [
    { id: 1, title: "Task 1", status: "Not Started" },
    { id: 2, title: "Task 2", status: "In Progress" },
    { id: 3, title: "Task 3", status: "Completed" },
    { id: 4, title: "Task 4", status: "In Progress" },
    { id: 5, title: "Task 5", status: "Completed" },
    { id: 6, title: "Task 6", status: "Completed" },
    { id: 7, title: "Task 7", status: "Completed" },
  ];
  const totalTasks = tasks.length;
  const percentages = {
    Completed: (
      (tasks.filter((t) => t.status === "Completed").length / totalTasks) *
      100
    ).toFixed(1),
    "In Progress": (
      (tasks.filter((t) => t.status === "In Progress").length / totalTasks) *
      100
    ).toFixed(1),
    "Not Started": (
      (tasks.filter((t) => t.status === "Not Started").length / totalTasks) *
      100
    ).toFixed(1),
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {Object.keys(percentages).map((status) => (
        <StatusChart
          key={status}
          status={status}
          tasks={tasks}
          percentage={percentages[status]}
        />
      ))}
    </div>
  );
};

export default AllStatusCharts;
