/* eslint-disable react/prop-types */
import { useState } from "react";
import { useTaskContext } from "../context/task.Context";

import Button from "../components/button";
import EditTaskModel from "../model/editTask.model";
import { formatTime } from "../utils/date.moment";

const MyTasks = ({ task }) => {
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

  const {
    description,
    createdAt,
    dueDate,
    priority,
    taskStatus,
    title,
    updatedAt,
    _id,
  } = task;



  const getPriorityColor = () => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-600";
      case "low":
        return "bg-yellow-100 text-yellow-600";
      case "medium":
        return "bg-lightgreen text-green";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  

  return (
    <div className="relative">
      <EditTaskModel
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        task={task}
        onSubmit={(data) => console.log("Submitted data:", data)}
      />

      {/* Card Container */}
      <div className="bg-white shadow-md rounded-lg p-5 mb-6  ">
        {/* Card Header */}
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-800 capitalize">
            {title}
          </h3>
          <span
            className="text-gray-500 text-lg cursor-pointer hover:text-gray-700"
            onClick={toggleOpen}>
            ...
          </span>
        </div>

        {/* Card Body */}
        <p className="text-sm text-gray-600 mb-4 overflow-y-scroll overflow-hidden h-[200px]">
          {description}
        </p>

        <div className="flex items-center justify-between text-sm text-gray-500">
          <p >
            <strong>Created:</strong> {formatTime(createdAt)} <br/>
            <strong>Updated:</strong> {formatTime(updatedAt)}
          </p>
          <p>
            <strong>Due:</strong> {formatTime(dueDate)}
          </p>
        </div>

        <div className="flex items-center justify-between mt-4">
          {/* Priority Badge */}
          <span
            className={`inline-block px-3 py-1 text-xs font-medium rounded ${getPriorityColor()}`}>
            Priority: {priority}
          </span>

          {/* Task Status */}
          <span
            className={`text-sm font-semibold capitalize ${
              taskStatus === "completed"
                ? "text-green"
                : taskStatus === "in progress"
                ? "text-blue"
                : "text-cta"
            }`}>
            Status: {taskStatus}
          </span>
        </div>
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

export default MyTasks;
