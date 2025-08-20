/* eslint-disable no-unused-vars */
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
        return {
          bg: "bg-red-50",
          text: "text-red-600",
          border: "border-red-200",
          gradient: "from-red-500 to-red-600"
        };
      case "medium":
        return {
          bg: "bg-yellow-50",
          text: "text-yellow-600",
          border: "border-yellow-200",
          gradient: "from-yellow-500 to-orange-500"
        };
      case "low":
        return {
          bg: "bg-green-50",
          text: "text-green-600",
          border: "border-green-200",
          gradient: "from-green-500 to-emerald-500"
        };
      default:
        return {
          bg: "bg-gray-50",
          text: "text-gray-600",
          border: "border-gray-200",
          gradient: "from-gray-500 to-gray-600"
        };
    }
  };

  const priorityConfig = getPriorityColor(priority);

  return (
    <div className="relative">
      <EditTaskModel
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        task={task}
        onSubmit={(data) => console.log("Submitted data:", data)}
      />

      {/* Card Container */}
      <div className="p-5 mb-6 bg-white rounded-lg shadow-md ">
        {/* Card Header */}
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-800 capitalize">
            {title}
          </h3>
          <span
            className="text-lg text-gray-500 cursor-pointer hover:text-gray-700"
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
            <span className={`inline-flex items-center px-3 py-1 text-xs font-semibold rounded-full ${priorityConfig.bg} ${priorityConfig.text} ${priorityConfig.border} border capitalize`}>
              {priority}
            </span>
          <span
            className={`text-sm font-semibold capitalize ${
              taskStatus === "completed"
                ? "#05A301"
                : taskStatus === "in progress"
                ? "#0225FF"
                : "#F24E1E"
            }`}>
            Status: {taskStatus}
          </span>
        </div>
      </div>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute w-48 p-4 bg-white rounded-lg shadow-lg top-16 right-10">
          <Button
            type="button"
            variant="danger"
            onClick={() => handleDelete(_id)}
            className="w-full px-4 py-2 mb-2 text-red-600 rounded">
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

export default MyTasks;
