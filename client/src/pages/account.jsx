import { motion } from "framer-motion";
import { useGetUserInfo } from "../hooks/get-user-info";
import { useTaskContext } from "../context/task.Context";
import styles from "../styles";
import {spider} from '../assets'

const Account = () => {
  const { name, _id, username, email, role, photo, bio, isVerified } =
    useGetUserInfo();
  const { tasks } = useTaskContext();

  // Calculate task stats
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.taskStatus === "completed").length;
  const inProgressTasks = tasks.filter((task) => task.taskStatus === "in progress").length;
  const notStartedTasks = tasks.filter((task) => task.taskStatus === "not started").length;

  const getInitials = (name) => {
    return name
      ? name
          .split(" ")
          .map((n) => n[0].toUpperCase())
          .join("")
          .slice(0, 1)
      : "";
  };

  const initials = getInitials(name );

  return (
    <motion.div
      className="flex-1 p-4 mt-10 h-[50vh]"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -100 }}
      transition={{ duration: 0.3 }}>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Welcome to your Account</h1>
        {isVerified && (
          <span className="text-green-500 font-semibold">Verified</span>
        )}
      </div>
      <div className="flex flex-col md:flex-row gap-6 mt-6">
        {/* Profile Info */}
        <div className="flex flex-col items-center bg-white shadow-lg p-6 rounded-lg w-full md:w-1/3">
          {photo ? (
            <img
              src={spider}
              alt={`${name || username}'s profile`}
              className="w-24 h-24 rounded-full object-cover"
            />
          ) : (
            <div className="w-24 h-24 bg-gray-300 rounded-full flex items-center justify-center text-xl font-bold text-black bg-blue-500">
              {initials}
            </div>
          )}
          <h2 className="mt-4 text-xl font-semibold">{name || username}</h2>
          <p className="text-gray-600">{email}</p>
          <p className="text-gray-500 text-sm mt-2">{username || "User"}</p>
          {bio && <p className="text-center mt-4">{bio}</p>}
        </div>

        {/* Task Statistics */}
        <div className="flex-1 bg-white shadow-lg p-6 rounded-lg">
          <h2 className="text-xl font-bold mb-4">Task Statistics</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <h3 className="text-3xl font-bold">{totalTasks}</h3>
              <p className="text-gray-600">Total Tasks</p>
            </div>
            <div className="text-center">
              <h3 className="text-3xl font-bold text-green">
                {completedTasks}
              </h3>
              <p className="text-gray-600">Completed</p>
            </div>
            <div className="text-center">
              <h3 className="text-3xl font-bold text-blue">
                {inProgressTasks}
              </h3>
              <p className="text-gray-600">In Progress</p>
            </div>
            <div className="text-center">
              <h3 className="text-3xl font-bold text-red-500">
                {notStartedTasks}
              </h3>
              <p className="text-gray-600">Not Started</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Account;
