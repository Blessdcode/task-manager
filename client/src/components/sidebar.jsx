import { useState } from "react";
import {
  MdDashboard,
  FaTasks,
  IoSettingsSharp,
  BiTask,
  FaBars,
  IoCloseSharp,
  MdOutlinePriorityHigh,
} from "../utils/icons";

// import { loginBg } from "@/assets";

import styles from "../styles";
const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="relative">
      <div className="bg-black p-3 text-white h-full hidden md:block relative">
        <div className="w-28 h-28 bg-white rounded-full absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <img
            src={`https://avatars.githubusercontent.com/u/113176355?v=4`}
            alt="profile-image"
            className="w-full h-full bg-cover object-cover rounded-full"
          />
        </div>

        <div className="mt-20 space-y-6">
          <div className="flex items-center gap-4 px-4 py-2 hover:bg-pink-700 cursor-pointer hover:bg-white hover:text-pink p-3 mx-3 my-3 rounded-md">
            <MdDashboard size={20} />
            <span className={`transition-all duration-300 ${styles.heading2} `}>
              Dashboard
            </span>
          </div>
          <div className="flex items-center gap-4 px-4 py-2 hover:bg-pink-700 cursor-pointer hover:bg-white hover:text-pink p-3 mx-3 my-3 rounded-md">
            <MdOutlinePriorityHigh size={20} />
            <span className={`transition-all duration-300 ${styles.heading2} `}>
              Vital Task
            </span>
          </div>
          <div className="flex items-center gap-4 px-4 py-2 hover:bg-pink-700 cursor-pointer hover:bg-white hover:text-pink p-3 mx-3 my-3 rounded-md">
            <BiTask size={20} />
            <span className={`transition-all duration-300 ${styles.heading2} `}>
              My Task
            </span>
          </div>
          <div className="flex items-center gap-4 px-4 py-2 hover:bg-pink-700 cursor-pointer hover:bg-white hover:text-pink p-3 mx-3 my-3 rounded-md">
            <FaTasks size={20} />
            <span className={`transition-all duration-300 ${styles.heading2} `}>
              Task Categories
            </span>
          </div>
          <div className="flex items-center gap-4 px-4 py-2 hover:bg-pink-700 cursor-pointer hover:bg-white hover:text-pink p-3 mx-3 my-3 rounded-md">
            <IoSettingsSharp size={20} />
            <span className={`transition-all duration-300 ${styles.heading2} `}>
              settings
            </span>
          </div>
        </div>
      </div>

      {/* mobile */}
      <div className="flex md:hidden mb-5 absolute top-0 ">
        <div className="flex items-center justify-between p-2 m-3 absolute  text-white bg-black rounded-2xl ">
          <FaBars
            size={20}
            className="cursor-pointer animate-pulse"
            onClick={toggleSidebar}
          />
        </div>
        {/* sidebar */}
        <div
          className={`bg-black text-white h-screen transition-all duration-300 z-30 ${
            isOpen ? "w-64" : "w-0"
          }`}>
          <div className="flex items-center justify-between p-4 absolute right-0">
            <IoCloseSharp
              size={34}
              className="cursor-pointer animate-pulse"
              onClick={toggleSidebar}
            />
          </div>
          {/* Links */}
          <div className="mt-16 space-y-6">
            <div className="flex items-center gap-4 px-4 py-2 hover:bg-pink-700 cursor-pointer hover:bg-white hover:text-pink p-3 mx-3 my-3 rounded-md">
              <MdDashboard size={20} />
              <span
                className={`transition-all duration-300 ${styles.heading2} ${
                  isOpen ? "block" : "hidden"
                }`}>
                Dashboard
              </span>
            </div>
            <div className="flex items-center gap-4 px-4 py-2 hover:bg-pink-700 cursor-pointer hover:bg-white hover:text-pink p-3 mx-3 my-3 rounded-md">
              <MdOutlinePriorityHigh size={20} />
              <span
                className={`transition-all duration-300 ${styles.heading2} ${
                  isOpen ? "block" : "hidden"
                }`}>
                Vital Task
              </span>
            </div>
            <div className="flex items-center gap-4 px-4 py-2 hover:bg-pink-700 cursor-pointer hover:bg-white hover:text-pink p-3 mx-3 my-3 rounded-md">
              <BiTask size={20} />
              <span
                className={`transition-all duration-300 ${styles.heading2} ${
                  isOpen ? "block" : "hidden"
                }`}>
                My Task
              </span>
            </div>
            <div className="flex items-center gap-4 px-4 py-2 hover:bg-pink-700 cursor-pointer hover:bg-white hover:text-pink p-3 mx-3 my-3 rounded-md">
              <FaTasks size={20} />
              <span
                className={`transition-all duration-300 ${styles.heading2} ${
                  isOpen ? "block" : "hidden"
                }`}>
                Task Categories
              </span>
            </div>
            <div className="flex items-center gap-4 px-4 py-2 hover:bg-pink-700 cursor-pointer hover:bg-white hover:text-pink p-3 mx-3 my-3 rounded-md">
              <IoSettingsSharp size={20} />
              <span
                className={`transition-all duration-300 ${styles.heading2} ${
                  isOpen ? "block" : "hidden"
                }`}>
                settings
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
