import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import MyTasks from "@/layout/mytask.layout";
import { useTaskContext } from "../context/task.Context";

const MyTask = () => {
  const { loading, tasks } = useTaskContext();
  const [searchParams] = useSearchParams();
  const search = (searchParams.get("search") || "").trim().toLowerCase();

  if (loading && tasks.length === 0) return <p>Loading task details...</p>;
  const visibleTasks = tasks
    .filter((task) =>
      `${task.title} ${task.description}`.toLowerCase().includes(search)
    )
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
          visibleTasks.map((task) => <MyTasks key={task._id} task={task} />)
        ) : (
          <p>{search ? "No tasks match your search" : "No tasks added"}</p>
        )}
      </div>
    </motion.div>
  );
};

export default MyTask;
