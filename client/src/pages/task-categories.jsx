import { motion } from "framer-motion";

const TaskCategories = () => {
  return (
    <motion.div
      className="flex-1 p-4 mt-10"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -100 }}
      transition={{ duration: 0.3 }}>
      <h1 className="text-2xl font-bold">Welcome to your TaskCategories</h1>
    </motion.div>
  );
};

export default TaskCategories;
