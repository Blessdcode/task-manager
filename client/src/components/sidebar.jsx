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
  const { username, name } = useGetUserInfo();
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
  };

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
      className={({ isActive }) =>
        `flex items-center gap-4 px-4 py-3 mx-2 my-2 rounded-xl cursor-pointer transition-all duration-300 transform hover:scale-105 group relative overflow-hidden ${
          isActive
            ? "bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg"
            : "hover:bg-gray-800 hover:text-pink-400"
        }`
      }
      onClick={isOpen ? toggleSidebar : null}>
      {({ isActive }) => (
        <>
          <div className={`${isActive ? 'animate-pulse' : ''} transition-all duration-300`}>
            <Icon size={22} />
          </div>
          <span className={`transition-all duration-300 ${styles.heading2} font-medium`}>
            {label}
          </span>
          {isActive && (
            <div className="absolute inset-0 bg-white opacity-10 rounded-xl"></div>
          )}
        </>
      )}
    </NavLink>
  );

  const splitName = username ? username.split("") : "Guest";
  const initials = `${splitName[0]}${splitName[1]}`.toUpperCase();

  return (
    <div className="relative z-10">
      {/* Enhanced Desktop Sidebar */}
      <div className="relative hidden h-screen text-white shadow-2xl bg-gradient-to-b from-gray-900 via-black to-gray-900 md:block">
        {/* Glassmorphism overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 to-purple-500/10 backdrop-blur-sm"></div>
        
        <div className="relative z-10 p-6">
          {/* Enhanced Avatar */}
          <div className="relative flex justify-center mb-8">
            <div className={`${styles.flexCenter} bg-gradient-to-br from-pink-500 via-rose-500 to-purple-600 text-white ${styles.heading1} w-32 h-32 rounded-full shadow-2xl border-4 border-white/20 backdrop-blur-sm relative overflow-hidden group`}>
              <div className="absolute inset-0 transition-opacity duration-300 opacity-0 bg-gradient-to-br from-white/20 to-transparent group-hover:opacity-100"></div>
              <span className="relative z-10 text-2xl font-bold">{initials}</span>
              <div className="absolute transition-opacity duration-300 rounded-full opacity-75 -inset-1 bg-gradient-to-r from-pink-500 to-purple-600 blur group-hover:opacity-100 animate-pulse"></div>
            </div>
          </div>
          
          {/* User Info */}
          <div className="mb-8 text-center">
            <p className="px-4 py-2 text-sm font-medium text-gray-300 border rounded-lg bg-gray-800/50 backdrop-blur-sm border-gray-700/50">
              {currentUser?.email || "Guest"}
            </p>
          </div>
          
          {/* Enhanced Navigation Items */}
          <div className="space-y-2">
            {navItems.map(renderNavLink)}
            
            {/* Enhanced Logout Button */}
            <button
              className="flex items-center w-full gap-4 px-4 py-3 mx-2 my-2 text-left transition-all duration-300 transform border border-transparent cursor-pointer rounded-xl hover:scale-105 hover:bg-red-600/20 hover:text-red-400 group hover:border-red-500/30"
              onClick={currentUser ? handleLogout : handleLogin}>
              <IoMdLogOut size={22} className="group-hover:animate-bounce" />
              <span className={`transition-all duration-300 ${styles.heading2} font-medium`}>
                {currentUser ? "Logout" : "Login"}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Enhanced Mobile Sidebar Toggle */}
      <div className="absolute flex items-center justify-center p-3 m-4 text-white border shadow-xl bg-gradient-to-r from-gray-800 to-black md:hidden rounded-2xl top-28 border-gray-700/50">
        <FaBars
          size={24}
          className="transition-colors duration-300 cursor-pointer hover:text-pink-400"
          onClick={toggleSidebar}
        />
      </div>
      
      {/* Enhanced Mobile Sidebar */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex bg-black/60 backdrop-blur-sm">
          <div className="relative h-full text-white transition-transform duration-300 transform shadow-2xl w-80 bg-gradient-to-b from-gray-900 via-black to-gray-900 animate-in slide-in-from-left">
            {/* Glassmorphism overlay for mobile */}
            <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 to-purple-500/10"></div>
            
            <div className="relative z-10 p-6">
              {/* Close Button */}
              <div className="flex justify-end mb-6">
                <button
                  onClick={toggleSidebar}
                  className="p-2 transition-colors duration-300 rounded-xl hover:bg-gray-800">
                  <IoCloseSharp size={28} className="hover:text-pink-400" />
                </button>
              </div>
              
              {/* Mobile Avatar */}
              <div className="flex justify-center mb-6">
                <div className={`${styles.flexCenter} bg-gradient-to-br from-pink-500 via-rose-500 to-purple-600 text-white w-24 h-24 rounded-full shadow-xl border-2 border-white/20`}>
                  <span className="text-lg font-bold">{initials}</span>
                </div>
              </div>
              
              {/* Mobile User Info */}
              <div className="mb-8 text-center">
                <p className="px-3 py-2 text-sm text-gray-300 rounded-lg bg-gray-800/50">
                  {currentUser?.email || "Guest"}
                </p>
              </div>
              
              {/* Mobile Navigation */}
              <div className="space-y-3">
                {navItems.map(renderNavLink)}
                
                <button
                  className="flex items-center w-full gap-4 px-4 py-3 mx-2 my-2 text-left transition-all duration-300 cursor-pointer rounded-xl hover:bg-red-600/20 hover:text-red-400 group"
                  onClick={currentUser ? handleLogout : handleLogin}>
                  <IoMdLogOut size={22} />
                  <span className={`transition-all duration-300 ${styles.heading2} font-medium`}>
                    {currentUser ? "Logout" : "Login"}
                  </span>
                </button>
              </div>
            </div>
          </div>
          
          {/* Click outside to close */}
          <div className="flex-1" onClick={toggleSidebar}></div>
        </div>
      )}
    </div>
  );
};

export default Sidebar;