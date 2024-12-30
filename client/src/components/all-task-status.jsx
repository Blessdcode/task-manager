/* eslint-disable react/prop-types */

import StatusChart from "./StatusChart";

const AllStatusCharts = () => {
  const tasks = [
    { id: 1, title: "Task 1", status: "Not Started" },
    { id: 9, title: "Task 9", status: "Not Started" },
    { id: 2, title: "Task 2", status: "In Progress" },
    { id: 10, title: "Task 10", status: "In Progress" },
    { id: 3, title: "Task 3", status: "Completed" },
    { id: 4, title: "Task 4", status: "In Progress" },
    { id: 5, title: "Task 5", status: "Completed" },
    { id: 6, title: "Task 6", status: "Completed" },
    { id: 7, title: "Task 7", status: "Completed" },
    { id: 8, title: "Task 8", status: "Completed" },
  ];

  const totalTasks = tasks.length;

  const percentages = {
    Completed: (
      (tasks.filter((t) => t.status === "Completed").length / totalTasks) *
      100
    ).toFixed(0),
    "In Progress": (
      (tasks.filter((t) => t.status === "In Progress").length / totalTasks) *
      100
    ).toFixed(0),
    "Not Started": (
      (tasks.filter((t) => t.status === "Not Started").length / totalTasks) *
      100
    ).toFixed(0),
  };

  const circleBallStyles = {
    Completed: "w-4 h-4 rounded-full bg-[#05A301]",
    "In Progress": "w-4 h-4 rounded-full bg-[#0225FF]",
    "Not Started": "w-4 h-4 rounded-full bg-[#F24E1E]",
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3">
      {Object.keys(percentages).map((status) => (
        <div key={status} >
          <StatusChart
            status={status}
            tasks={tasks}
            percentage={percentages[status]}
            circleBallStyles={circleBallStyles[status]}
          />
        </div>
      ))}
    </div>
  );
};

export default AllStatusCharts;
