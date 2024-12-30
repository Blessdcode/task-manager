import { motion } from "framer-motion";
import MyTasks from "@/layout/mytask.layout";

// import styles, {layout} from "../styles";
import TaskDetails from "@/components/task.details";

const MyTask = () => {
  return (
    <motion.div
      className="flex-1 p-3 md:px-8 pt-8 "
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -100 }}
      transition={{ duration: 0.3 }}>
      <h3 className="text-2xl font-bold"> My Task</h3>
      <div className="max-w-12 h-1 bg-cta"></div>
      <div className="">
        <MyTasks />
        {/* <TaskDetails /> */}
      </div>
    </motion.div>
  );
};

export default MyTask;
