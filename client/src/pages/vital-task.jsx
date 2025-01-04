import { useEffect } from "react";
import { motion } from "framer-motion";
import { useTaskContext } from "../context/task.Context";
import VitalTasks from "../layout/vitaltask";
import styles from "../styles";

const VitalTask = () => {
  const { getTasks, tasks } = useTaskContext();

  useEffect(() => {
    getTasks();
  }, []);

  const vitaltasks = tasks.filter((task) => task.priority === "high");

  // console.log(vitaltasks, "Task Statuses");

  return (
    <motion.div
      className="flex-1 p-4 mt-10"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -100 }}
      transition={{ duration: 0.3 }}>
      <h1 className="text-2xl font-bold">Welcome to your Vital task</h1>
      <div className="max-w-16 h-1 bg-cta mb-8"></div>

      <div className={`${styles.grid}`}>
        {vitaltasks.length > 0 ? (
          vitaltasks.map((task) => <VitalTasks key={task._id} task={task} />)
        ) : (
          <p>No tasks added</p>
        )}
      </div>
    </motion.div>
  );
};

export default VitalTask;
