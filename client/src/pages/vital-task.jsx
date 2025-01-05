import { useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { useTaskContext } from "../context/task.Context";
import VitalTasks from "../layout/vitaltask";
import styles from "../styles";

const VitalTask = () => {
  const { getTasks, tasks } = useTaskContext();

  useEffect(() => {
    if (tasks.length === 0) {
      getTasks();
    }
  }, [tasks, getTasks]);

  // const vitaltasks = useMemo(
  //   () => tasks.filter((task) => task.priority === "high"),
  //   [tasks]
  // );

  const pendingTasks = useMemo(
    () => tasks.filter((task) => task.taskStatus !== "completed"),
    [tasks]
  );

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
        {pendingTasks.length > 0 ? (
          pendingTasks.map((task) => <VitalTasks key={task._id} task={task} />)
        ) : (
          <p>No tasks added</p>
        )}
      </div>
    </motion.div>
  );
};

export default VitalTask;
