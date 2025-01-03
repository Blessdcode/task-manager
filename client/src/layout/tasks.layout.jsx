/* eslint-disable no-unused-vars */
import { formatTime } from "../utils/date.moment";
import styles from "../styles";

const TasksLayout = ({ task }) => {
  const { title, description, priority, taskStatus, createdAt } = task;


  return (
    <div className="bg-white shadow-md rounded-lg border border-gray-200 p-4 mb-4 hover:shadow-lg transition duration-200 ease-in-out">
      {/* Task Title */}
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
        <span className="text-gray-500 text-sm cursor-pointer hover:text-gray-700">
          ...
        </span>
      </div>

      {/* Task Description */}
      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{description}</p>

      {/* Task Details */}
      <div className="flex justify-between items-center text-sm">
        <p className="text-gray-500">
          <span className="font-medium text-gray-700">Priority:</span>{" "}
          <span
            className={`capitalize inline-block px-1 py-1 text-xs font-medium rounded ${
              priority === "high"
                ? "bg-red-100 text-red-600"
                : priority === "medium"
                ? "bg-lightgreen text-green"
                : "bg-yellow-100 text-yellow-600"
            }`}>
            {priority}
          </span>
        </p>
        <p className="text-gray-500">
          <span className="font-medium text-gray-700">Status:</span>{" "}
          <span
            className={`capitalize  ${
              taskStatus === "completed"
                ? "text-green"
                : taskStatus === "in progress"
                ? "text-blue"
                : "text-cta"
            }`}>
            {taskStatus}
          </span>
        </p>
      </div>

      {/* Created Date */}
      <div className="text-gray-400 text-xs mt-2">
        Created on: {formatTime(createdAt)}
      </div>
    </div>
  );
};

export default TasksLayout;
