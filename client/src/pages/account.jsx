/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import { useGetUserInfo } from "../hooks/get-user-info";
import { useTaskContext } from "../context/task.Context";
import { useUserContext } from "../context/userContext";
import styles from "../styles";
import { spider } from "../assets";
import { MdVerified } from "../utils/icons";
import Button from "../components/button";
import { useState } from "react";

const Account = () => {
  const { name, _id, username, email, role, photo, bio, isVerified } =
    useGetUserInfo();
  const { tasks } = useTaskContext();
  const { verifyEmail } = useUserContext();
  const [isLoading, setIsLoading] = useState(false);

  const handleVerifyEmail = async () => {
    setIsLoading(true);
    try {
      await verifyEmail();
    } catch (error) {
      console.log("Error verifying email", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Calculate task stats
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(
    (task) => task.taskStatus === "completed"
  ).length;
  const inProgressTasks = tasks.filter(
    (task) => task.taskStatus === "in progress"
  ).length;
  const notStartedTasks = tasks.filter(
    (task) => task.taskStatus === "not started"
  ).length;

  const splitName = username ? username.split("") : "Guest";
  const initials = `${splitName[0]}${splitName[1]}`.toUpperCase();

  return (
    <motion.div
      className="flex-1 p-4 mt-10 h-[50vh]"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -100 }}
      transition={{ duration: 0.3 }}>
      <h1 className="text-2xl font-bold">Welcome to your Account</h1>
      <div className="max-w-20 h-1 bg-cta mb-8"></div>
      <div className="flex items-center justify-between">
        {isVerified && (
          <span className="text-green font-semibold flex items-center text-lg">
            {" "}
            <MdVerified /> Verified
          </span>
        )}
      </div>
      <div className="flex flex-col md:flex-row gap-6 mt-6">
        {/* Profile Info */}
        <div className="flex flex-col items-center bg-white shadow-lg p-6 rounded-lg w-full md:w-1/3">
          <div
            className={`${styles.flexCenter} w-24 h-24 rounded-full object-cover bg-cta object-center text-white ${styles.heading1} `}>
            {initials}
          </div>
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
      {/* <Button
        type="submit"
        onClick={handleVerifyEmail}
        disabled={isLoading}
        className={`py-2 px-4 bg-green text-white  font-semibold rounded-md transition my-4 ${
          isLoading ? "opacity-50 cursor-not-allowed" : ""
        }`}>
        {isLoading ? "Verifying account..." : "Verify Account"}
      </Button> */}
    </motion.div>
  );
};

export default Account;
