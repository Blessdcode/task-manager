import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { useGetUserInfo } from "../hooks/get-user-info";
import { axiosInstance } from "@/lib/axios";
import { ServerApi } from "@/api/serverApi";
import {useUserContext} from '../context/userContext'
import {
  MdDashboard,
  FaTasks,
  IoSettingsSharp,
  BiTask,
  FaBars,
  IoCloseSharp,
  MdOutlinePriorityHigh,
  IoMdLogOut,
} from "../utils/icons";

import { spider } from "@/assets";

import styles from "../styles";
const Sidebar = () => {
  const { logoutUser, currentUser } = useUserContext();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const { email } = useGetUserInfo();

  console.log(currentUser,"user")

  const toggleSidebar = () => {
    setIsOpen(true);
  };
  const closeSidebar = () => {
    setIsOpen(false);
  };

  const handelLogout = async () => {
    try {
      logoutUser();
      console.log("User registered successfully");
      navigate("/");
    } catch (error) {
      console.log(error.logout?.data?.message || "log out failed");
    }
  };

  return (
    <div className="relative z-10">
      <div className="bg-black p-3 text-white h-screen hidden md:block relative">
        <div className="w-28 h-28 bg-white rounded-full absolute top-[28px] left-1/2 transform -translate-x-1/2 -translate-y-1/2  ">
          <img
            src={spider}
            alt="profile-image"
            className="w-full h-full object-center object-cover rounded-full"
          />
        </div>

        <div className="mt-20 space-y-6">
          <p className="flex items-center justify-center my-2">{email}</p>
          <NavLink
            to="/dashboard"
            className="flex items-center gap-4 px-4 py-2 hover:bg-pink-700 cursor-pointer active:bg-white hover:text-pink p-3 mx-3 my-3 rounded-md">
            <MdDashboard size={20} />
            <span className={`transition-all duration-300 ${styles.heading2} `}>
              Dashboard
            </span>
          </NavLink>
          <NavLink
            to="/vital-tasks"
            className="flex items-center gap-4 px-4 py-2 hover:bg-pink-700 cursor-pointer hover:bg-white hover:text-pink p-3 mx-3 my-3 rounded-md">
            <MdOutlinePriorityHigh size={20} />
            <span className={`transition-all duration-300 ${styles.heading2} `}>
              Vital Task
            </span>
          </NavLink>
          <NavLink
            to="/my-task"
            className="flex items-center gap-4 px-4 py-2 hover:bg-pink-700 cursor-pointer hover:bg-white hover:text-pink p-3 mx-3 my-3 rounded-md">
            <BiTask size={20} />
            <span className={`transition-all duration-300 ${styles.heading2} `}>
              My Task
            </span>
          </NavLink>
          <NavLink
            to="/task-categories"
            className="flex items-center gap-4 px-4 py-2 hover:bg-pink-700 cursor-pointer hover:bg-white hover:text-pink p-3 mx-3 my-3 rounded-md">
            <FaTasks size={20} />
            <span className={`transition-all duration-300 ${styles.heading2} `}>
              Task Categories
            </span>
          </NavLink>
          <NavLink
            to="/settings"
            className="flex items-center gap-4 px-4 py-2 hover:bg-pink-700 cursor-pointer hover:bg-white hover:text-pink p-3 mx-3 my-3 rounded-md">
            <IoSettingsSharp size={20} />
            <span className={`transition-all duration-300 ${styles.heading2} `}>
              settings
            </span>
          </NavLink>

          <NavLink
            to={`${currentUser ? "/" : "/login"}`}
            className="flex items-center gap-4 px-4 py-2 hover:bg-pink-700 cursor-pointer hover:bg-white hover:text-pink p-3 mx-3 my-3 rounded-md "
            onClick={handelLogout}>
            <IoMdLogOut size={20} />
            <span className={`transition-all duration-300 ${styles.heading2} `}>
              {currentUser ? "Logout" : "Login"}
            </span>
          </NavLink>
        </div>
      </div>

      {/* mobile */}
      <div className="flex md:hidden items-center justify-between p-2 m-3 absolute  text-white bg-black rounded-2xl ">
        <FaBars
          size={20}
          className="cursor-pointer animate-pulse"
          onClick={toggleSidebar}
        />
      </div>
      <div
        className={`flex md:hidden mb-5 absolute top-0 -left-[500px] ${
          isOpen ? "" : ""
        }`}>
        {/* sidebar */}
        <div
          className={`bg-black text-white h-screen transition-all duration-300  ${
            isOpen ? "w-64 z-30 " : "w-0 -z-50 left-10"
          }`}>
          <div
            className={`flex items-center justify-between p-4 absolute right-0 `}>
            <IoCloseSharp
              size={34}
              className="cursor-pointer animate-pulse"
              onClick={closeSidebar}
            />
          </div>
          {/* NavLinks */}

          <div className="mt-16 space-y-6">
            <NavLink
              to="/dashboard"
              className="flex items-center gap-4 px-4 py-2 hover:bg-pink-700 cursor-pointer  hover:bg-white hover:text-pink  mx-3 my-3 rounded-md"
              onClick={closeSidebar}>
              <MdDashboard size={20} />
              <span
                className={`transition-all duration-300 ${styles.heading2} ${
                  isOpen ? "block" : "hidden"
                }`}>
                Dashboard
              </span>
            </NavLink>
            <NavLink
              to="vital-tasks"
              className="flex items-center gap-4 px-4 py-2 hover:bg-pink-700 cursor-pointer hover:bg-white hover:text-pink p-3 mx-3 my-3 rounded-md"
              onClick={closeSidebar}>
              <MdOutlinePriorityHigh size={20} />
              <span
                className={`transition-all duration-300 ${styles.heading2} ${
                  isOpen ? "block" : "hidden"
                }`}>
                Vital Task
              </span>
            </NavLink>
            <NavLink
              to="my-task"
              className="flex items-center gap-4 px-4 py-2 hover:bg-pink-700 cursor-pointer hover:bg-white hover:text-pink p-3 mx-3 my-3 rounded-md"
              onClick={closeSidebar}>
              <BiTask size={20} />
              <span
                className={`transition-all duration-300 ${styles.heading2} ${
                  isOpen ? "block" : "hidden"
                }`}>
                My Task
              </span>
            </NavLink>
            <NavLink
              to="task-categories"
              className="flex items-center gap-4 px-4 py-2 hover:bg-pink-700 cursor-pointer hover:bg-white hover:text-pink p-3 mx-3 my-3 rounded-md"
              onClick={closeSidebar}>
              <FaTasks size={20} />
              <span
                className={`transition-all duration-300 ${styles.heading2} ${
                  isOpen ? "block" : "hidden"
                }`}>
                Task Categories
              </span>
            </NavLink>
            <NavLink
              to="settings"
              className="flex items-center gap-4 px-4 py-2 hover:bg-pink-700 cursor-pointer hover:bg-white hover:text-pink p-3 mx-3 my-3 rounded-md"
              onClick={closeSidebar}>
              <IoSettingsSharp size={20} />
              <span
                className={`transition-all duration-300 ${styles.heading2} ${
                  isOpen ? "block" : "hidden"
                }`}>
                settings
              </span>
            </NavLink>
          </div>

          <div className=" bottom-0 w-full right-0">
            <div className="flex items-center gap-4 px-4 py-2 hover:bg-pink-700 cursor-pointer hover:bg-white hover:text-pink p-3 mx-3 my-3 rounded-md ">
              <IoMdLogOut size={20} />
              <span
                className={`transition-all duration-300 ${styles.heading2} `}>
                Logout
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
