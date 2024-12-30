import { motion } from "framer-motion";
import { useGetUserInfo } from "../hooks/get-user-info";
import TasksLayout from "@/layout/tasks.layout";
import TasksStatus from "@/layout/tasks.status";
import { wave } from "../assets";
import { layout } from "../styles";

const Dashboard = () => {
  const { username } = useGetUserInfo();
  return (
    <motion.div
      className={`flex-1 p-4 mt-10 `}
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -100 }}
      transition={{ duration: 0.3 }}>
      <div className="flex items-center">
        <h1 className="text-2xl font-bold">Welcome back, {username}</h1>
        <img src={wave} alt="wave hand" />
      </div>

      <div className={`my-2 ${layout.section} justify-between md:p-4 gap-8 `}>
        {/* left */}
          <TasksLayout  />
        {/* right */}
          <TasksStatus />
      </div>
    </motion.div>
  );
};

export default Dashboard;
