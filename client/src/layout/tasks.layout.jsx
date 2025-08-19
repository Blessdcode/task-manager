/* eslint-disable react/prop-types */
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

  const getPriorityConfig = (priority) => {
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

  const getStatusConfig = (status) => {
    switch (status) {
      case "completed":
        return { color: "text-emerald-600", bg: "bg-emerald-50" };
      case "in progress":
        return { color: "text-blue-600", bg: "bg-blue-50" };
      case "not started":
        return { color: "text-orange-600", bg: "bg-orange-50" };
      default:
        return { color: "text-gray-600", bg: "bg-gray-50" };
    }
  };

  const priorityConfig = getPriorityConfig(priority);
  const statusConfig = getStatusConfig(taskStatus);

  return (
    <div className="relative group">
      <EditTaskModel
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        task={task}
        onSubmit={(data) => console.log("Submitted data:", data)}
      />
      
      <div className="relative p-6 mb-6 transition-all duration-300 ease-in-out bg-white border border-gray-100 shadow-md rounded-2xl hover:shadow-xl hover:-translate-y-1 hover:border-gray-200 backdrop-blur-sm">
        {/* Priority Indicator Strip */}
        <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${priorityConfig.gradient} rounded-t-2xl`}></div>
        
        {/* Task Header */}
        <div className="flex items-start justify-between mb-4">
          <h3 className="flex-1 pr-4 text-xl font-bold text-gray-800 transition-colors duration-300 group-hover:text-gray-900 line-clamp-2">
            {title}
          </h3>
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

        {/* Task Description */}
        <p className="mb-6 leading-relaxed text-gray-600 line-clamp-3">{description}</p>

        {/* Task Status and Priority */}
        <div className="flex items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-500">Priority:</span>
            <span className={`inline-flex items-center px-3 py-1 text-xs font-semibold rounded-full ${priorityConfig.bg} ${priorityConfig.text} ${priorityConfig.border} border capitalize`}>
              {priority}
            </span>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-500">Status:</span>
            <span className={`inline-flex items-center px-3 py-1 text-xs font-semibold rounded-full ${statusConfig.bg} ${statusConfig.color} capitalize`}>
              {taskStatus}
            </span>
          </div>
        </div>

        {/* Timestamps */}
        <div className="flex flex-col gap-2 pt-4 border-t border-gray-100 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"></path>
            </svg>
            <span>Created: {formatTime(createdAt)}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd"></path>
            </svg>
            <span>Updated: {formatTime(updatedAt)}</span>
          </div>
        </div>

        {/* Enhanced Dropdown Menu */}
        {isOpen && (
          <div className="absolute z-20 w-48 overflow-hidden transition-all duration-300 transform bg-white border border-gray-100 shadow-2xl top-16 right-4 rounded-2xl animate-in fade-in slide-in-from-top-2">
            <div className="p-2">
              <button
                onClick={handleOpenModal}
                className="flex items-center w-full gap-3 px-4 py-3 text-left text-blue-600 transition-all duration-200 hover:bg-blue-50 rounded-xl group">
                <svg className="w-4 h-4 transition-transform duration-200 group-hover:scale-110" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z"></path>
                </svg>
                <span className="font-medium">Edit Task</span>
              </button>
              
              <button
                onClick={() => handleDelete(_id)}
                className="flex items-center w-full gap-3 px-4 py-3 text-left text-red-600 transition-all duration-200 hover:bg-red-50 rounded-xl group">
                <svg className="w-4 h-4 transition-transform duration-200 group-hover:scale-110" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd"></path>
                </svg>
                <span className="font-medium">Delete Task</span>
              </button>
            </div>
          </div>
        )}
      </div>
      
      {/* Click outside to close dropdown */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-10" 
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </div>
  );
};

export default TasksLayout;