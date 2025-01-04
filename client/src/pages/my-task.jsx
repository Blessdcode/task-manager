import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import MyTasks from "@/layout/mytask.layout";
import { useTaskContext } from "../context/task.Context";

// import styles, {layout} from "../styles";
import TaskDetails from "@/components/task.details";

const MyTask = () => {
  const { getTasks, tasks } = useTaskContext();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    getTasks();
    setLoading(false);
    // console.log(tasks, "taks");
  }, []);

  if (loading) return <p>Loading task details...</p>;
  const visibleTasks = tasks
    .slice()
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  return (
    <motion.div
      className="flex-1 p-3 md:px-8 mt-10 "
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -100 }}
      transition={{ duration: 0.3 }}>
      <h3 className="text-2xl font-bold"> My Task</h3>
      <div className="max-w-12 h-1 bg-cta mb-8"></div>
      <div className="grid  md:grid-cols-3 grid-cols-1 gap-4">
        {visibleTasks.length > 0 ? (
          visibleTasks.map((task) => <MyTasks key={task.id} task={task} />)
        ) : (
          <p>No tasks added</p>
        )}
        {/* <TaskDetails /> */}
      </div>
    </motion.div>
  );
};

export default MyTask;
