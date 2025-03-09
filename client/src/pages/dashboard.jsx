
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useGetUserInfo } from "../hooks/get-user-info";
import TasksLayout from "@/layout/tasks.layout";
import { useTaskContext } from "../context/task.Context";

import TasksStatus from "@/layout/tasks.status";
import { wave } from "../assets";
import { layout } from "../styles";

const Dashboard = () => {
  const { username } = useGetUserInfo();
  const { getTasks, tasks } = useTaskContext();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    getTasks();
    setLoading(false);
  }, []);

   const visibleTasks = tasks
     .slice()
     .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
     .slice(0, 4);

  return (
    <motion.div
      className={`flex-1 p-4 mt-10`}
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -100 }}
      transition={{ duration: 0.3 }}>
      <div className="flex items-center">
        <h1 className="text-2xl font-bold">Welcome back, {username}</h1>
        <img src={wave} alt="wave hand" className="ml-2" />
      </div>

      <div className={`my-4 ${layout.section} justify-between md:p-4 gap-8`}>
        {/* Task List */}
        <div className={`block md:w-1/2 w-full p-3 overflow-y-auto h-[70vh]`}>
          {visibleTasks.length > 0 ? (
            visibleTasks.map((task) => (
              <TasksLayout key={task._id} task={task} />
            ))
          ) : (
            <p>No tasks added</p>
          )}
        </div>
        {/* Task Status */}
        <TasksStatus />
      </div>
    </motion.div>
  );
};

export default Dashboard;
