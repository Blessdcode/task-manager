/* eslint-disable react/prop-types */

// import { wave, build } from "../assets";
// import styles, { layout } from "../styles";

import AllStatusCharts from "@/components/all-task-status";

const TasksStatus = () => {
 

  return (
    <div className="rounded-lg shadow-md w-full md:w-1/2 p-3">
      <h3 className="text-pink">Task Status</h3>
      <h1 className="text-2xl font-bold mb-4 text-center">
        Task Status Overview
      </h1>
      <AllStatusCharts  />
      
    </div>
  );
};

export default TasksStatus;
