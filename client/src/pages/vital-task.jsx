import { useEffect } from "react";

import { motion } from "framer-motion";
import { useTaskContext } from "../context/task.Context";

const VitalTask = () => {
  const { getTasks, tasks } = useTaskContext();

  useEffect(() => {
    getTasks();
  }, []);

  console.log(tasks, "Fetched Tasks");

  // Extract unique statuses dynamically from tasks
  const priority = [...new Set(tasks.map((task) => task.priority.low))];

  console.log(priority, "Task Statuses");

  return (
    <motion.div
      className="flex-1 p-4 mt-10"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -100 }}
      transition={{ duration: 0.3 }}>
      <h1 className="text-2xl font-bold">Welcome to your Vital task</h1>
    </motion.div>
  );
};

export default VitalTask;
