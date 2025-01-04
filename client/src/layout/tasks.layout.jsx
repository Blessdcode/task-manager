/* eslint-disable no-unused-vars */
import { useState } from "react";
import { useTaskContext } from "../context/task.Context";

import Button from "../components/button";
import EditTaskModel from "../model/editTask.model";
import { formatTime } from "../utils/date.moment";

import styles from "../styles";

const TasksLayout = ({ task }) => {
  const {
    title,
    description,
    priority,
    taskStatus,
    createdAt,
    _id,
    updatedAt,
  } = task;
  const [isOpen, setIsOpen] = useState(false);
  const { loading, deleteTask } = useTaskContext();
  const [isModalOpen, setIsModalOpen] = useState(false);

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
    <div className="bg-white shadow-md rounded-lg border border-gray-200 p-4 mb-4 hover:shadow-lg transition duration-200 ease-in-out relative">
      <EditTaskModel
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        task={task}
        onSubmit={(data) => console.log("Submitted data:", data)}
      />
      {/* Task Title */}
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
        <span
          className="text-gray-500 text-lg cursor-pointer hover:text-gray-700"
          onClick={toggleOpen}>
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
      <div className="text-gray-400 text-xs mt-2 flex justify-between items-center ">
        <div>Created on: {formatTime(createdAt)}</div>
        Updated on: {formatTime(updatedAt)}
      </div>
      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute top-16 right-10 w-48 bg-white p-4 rounded-lg shadow-lg">
          <Button
            type="button"
            variant="danger"
            onClick={() => handleDelete(_id)}
            className="text-red-600 px-4 py-2 w-full rounded mb-2">
            Delete
          </Button>
          <Button
            type="button"
            onClick={handleOpenModal}
            className="text-blue-600 px-4 py-2 w-full rounded bg-blue-50 hover:bg-blue-100">
            Edit
          </Button>
        </div>
      )}
    </div>
  );
};

export default TasksLayout;
