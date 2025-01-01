import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useTaskContext } from "../context/task.Context";
import { toast } from "react-hot-toast";

import styles from "../styles";
import { build } from "../assets";
import { selectTaskById } from "../store/tasks/task.selector";
import { apiGetTasksUserId } from "../store/tasks/tasks.action";
import Button from "../components/button";

const MyTasks = ({ task }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { loading, deleteTask } = useTaskContext()
  const toggleOpen = () => {
    setIsOpen(!isOpen);
  };
  const {
    description,
    createdAt,
    dueDate,
    priority,
    status,
    taskStatus,
    title,
    updatedAt,
    _id,
  } = task;

  const handleDelete = (taskId) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      deleteTask(taskId);
    }
  };
  console.log(deleteTask);

  if (loading) return <p>Loading task details...</p>;
  return (
    <div className="relative">
      <div className="relative p-3  gap-4 overflow-y-scroll border border-lightGray h-[280px] my-4">
        <h3 className={`${styles.heading2} flex justify-between items-center`}>
          {title}
          <span
            className="text-gray-400 cursor-pointer hover:text-gray-500"
            onClick={toggleOpen}>
            ...
          </span>
        </h3>
        <div className={`flex md:flex-row flex-col py-5`}>
          <p className={`${styles.paragraph}`}>{description}</p>
          {/* <img
            src={build}
            alt="task-image"
            className="md:w-[150px] h-[120px] object-cover object-center rounded-md"
          /> */}
        </div>
        <div className="flex gap-3">
          <p className="text-sm md:text-base capitalize">
            Priority:{" "}
            <span className="text-[#42ADE2] text-sm md:text-base">
              {" "}
              {priority}
            </span>
          </p>
          <p className="text-sm md:text-base capitalize">
            Status:{" "}
            <span className="text-pink text-sm md:text-base">
              {" "}
              {taskStatus}
            </span>
          </p>
          <div className="text-lightGray text-sm md:text-base">
            Created on: {}
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="absolute top-16 right-10 w-fit h-fit bg-white p-4 text-black rounded-xl shadow-2xl">
          <div className="flex  gap-2 justify-between items-center w-full">
            <Button
              type="button"
              variant="danger"
              onClick={() => handleDelete(_id)}
              className=" text-gray-700 px-4 py-2 rounded">
              Delete
            </Button>
            <Button
              type="button"
              // onClick={onClose}
              className="bg-gray-200 text-gray-700 px-4 py-2 rounded">
              Edit
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyTasks;
