/* eslint-disable no-unused-vars */

import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useUserContext } from "../context/userContext";
import { useGetUserInfo } from "../hooks/get-user-info";

import {
  MdDashboard,
  
  IoSettingsSharp,
  BiTask,
  FaBars,
  IoCloseSharp,
  MdOutlinePriorityHigh,
  IoMdLogOut,
  FaUser,
} from "../utils/icons";

import { spider } from "@/assets";
import styles from "../styles";

const Sidebar = () => {
  const { username,name } = useGetUserInfo();
  const { logoutUser, currentUser } = useUserContext();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => setIsOpen((prev) => !prev);

  const handleLogout = () => {
    try {
      logoutUser();
      navigate("/");
    } catch (error) {
      console.error("Error logging out", error.message);
    }
  };

  const handleLogin = () => {
    navigate("/login");
  }

  const navItems = [
    { path: "/dashboard", label: "Dashboard", icon: MdDashboard },
    { path: "/vital-tasks", label: "Pending Task", icon: MdOutlinePriorityHigh },
    { path: "/my-task", label: "My Task", icon: BiTask },
    { path: "/account", label: "Account", icon: FaUser },
    { path: "/settings", label: "Settings", icon: IoSettingsSharp },
  ];

  const renderNavLink = ({ path, label, icon: Icon }) => (
    <NavLink
      key={path}
      to={path}
      className="flex items-center gap-4 px-4 py-2 mx-3 my-3 rounded-md cursor-pointer hover:bg-pink-700 hover:bg-white hover:text-pink"
      onClick={isOpen ? toggleSidebar : null}>
      <Icon size={20} />
      <span className={`transition-all duration-300 ${styles.heading2}`}>
        {label}
      </span>
    </NavLink>
  );

  const splitName = username ? username.split("") : "Guest";
  const initials = `${splitName[0]}${splitName[1]}`.toUpperCase();

  return (
    <div className="relative z-10">
      {/* Desktop Sidebar */}
      <div className="relative hidden h-screen p-3 text-white bg-black md:block">
        <div
          className={`${styles.flexCenter}  bg-cta object-center text-white ${styles.heading1} w-28 h-28  rounded-full absolute top-[70px] left-1/2 transform -translate-x-1/2 -translate-y-1/2`}>
          {initials}
        </div>
        <div className="mt-20 space-y-7">
          <p className="text-center mt-[8rem] ">
            {currentUser?.email || "Guest"}
          </p>
          {navItems.map(renderNavLink)}
          <div
            className="flex items-center gap-4 px-4 py-2 mx-3 my-3 rounded-md cursor-pointer hover:bg-pink-700 hover:bg-white hover:text-pink"
            onClick={currentUser ? handleLogout : handleLogin}>
            <IoMdLogOut size={20} />
            <span className={`transition-all duration-300 ${styles.heading2}`}>
              {currentUser ? "Logout" : "Login"}
            </span>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar */}
      <div className="absolute flex items-center justify-between p-2 m-3 text-white bg-black md:hidden rounded-xl top-28">
        <FaBars
          size={20}
          className="cursor-pointer animate-pulse"
          onClick={toggleSidebar}
        />
      </div>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex bg-black bg-opacity-50">
          <div className="absolute top-0 left-0 w-64 h-full p-4 text-white bg-black">
            <IoCloseSharp
              size={34}
              className="mb-4 cursor-pointer animate-pulse"
              onClick={toggleSidebar}
            />
            <div className="space-y-6">{navItems.map(renderNavLink)}</div>
            <div
              className="flex items-center gap-4 px-4 py-2 mx-3 my-3 rounded-md cursor-pointer hover:bg-pink-700 hover:bg-white hover:text-pink"
              onClick={handleLogout}>
              <IoMdLogOut size={20} />
              <span
                className={`transition-all duration-300 ${styles.heading2}`}>
                {currentUser ? "Logout" : "Login"}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sidebar;
