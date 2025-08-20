/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import { useState } from "react";
import { useTaskContext } from "../context/task.Context";

import { formatTime } from "../utils/date.moment";
import styles from "../styles";
import EditTaskModel from "../model/editTask.model";
import Button from "../components/button";

const VitalTasks = ({ task }) => {
  const {
    title,
    description,
    priority,
    taskStatus,
    createdAt,
    _id,
    updatedAt,
  } = task;
  const { deleteTask } = useTaskContext();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const toggleOpen = () => {
    setIsOpen(!isOpen);
  };
  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setIsOpen(false);
  };

  const handleDelete = (taskId) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      deleteTask(taskId);
      setIsOpen(false);
    }
  };

  return (
    <div className="relative p-4 mb-4 transition duration-200 ease-in-out bg-white border border-gray-200 rounded-lg shadow-md hover:shadow-lg">
      <EditTaskModel
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        task={task}
        onSubmit={(data) => console.log("Submitted data:", data)}
      />
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
         <div className="relative">
            <button
              onClick={toggleOpen}
              className="p-2 text-gray-400 transition-all duration-300 transform rounded-full hover:text-gray-600 hover:bg-gray-100 hover:scale-110"
              aria-label="Task options">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z"></path>
              </svg>
            </button>
          </div>     
           </div>

      <p className="mb-4 text-sm text-gray-600 line-clamp-2">{description}</p>

      <div className="flex items-center justify-between text-sm">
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

      <div className="mt-2 text-xs text-gray-400">
        <strong>Created:</strong> {formatTime(createdAt)} <br />
        <strong>Updated:</strong> {formatTime(updatedAt)}
      </div>

      {isOpen && (
        <div className="absolute w-48 p-4 bg-white rounded-lg shadow-lg top-16 right-10">
          <Button
            type="button"
            variant="danger"
            onClick={() => handleDelete(_id)}
            className="w-full px-4 py-2 mb-2 text-red-600 rounded ">
            Delete
          </Button>
          <Button
            type="button"
            onClick={handleOpenModal}
            className="w-full px-4 py-2 text-blue-600 rounded bg-blue-50 hover:bg-blue-100">
            Edit
          </Button>
        </div>
      )}
    </div>
  );
};

export default VitalTasks;
