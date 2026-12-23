/* eslint-disable no-unused-vars */
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  IoCalendarClearOutline,
  IoIosNotificationsOutline,
  FaSearch,
  FaPlus,
} from "@/utils/icons";
import { newDate, newDay } from "@/utils/date.moment";
import AddTaskModal from "@/model/addTask.model";
import styles from "../styles";
import Notification from "./notification";

const Navigation = () => {
  const navigate = useNavigate();
  const [searchInput, setSearchInput] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isNotify, setIsNotify] = useState(false);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };
  const handleSearch = (e) => {
    e.preventDefault();
    const search = searchInput.trim();
    navigate(
      search ? `/my-task?search=${encodeURIComponent(search)}` : "/my-task"
    );
  };
  const handleNotify = () => {
    setIsNotify(!isNotify);
  };

  return (
    <div>
      <div className="bg-[#F8F8F8] flex flex-col md:flex-row pb-4 items-center gap-2  shadow-md relative">
        <AddTaskModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          onSubmit={(data) => console.log("Submitted data:", data)}
        />
        {/* Desktop Navigation */}
        <div
          className={`${styles.boxWidth} py-6  md:flex items-center justify-between gap-6 hidden `}>
          <h1 className={`${styles.heading1}`}>
            <span className="text-pink">Tasks</span>man
          </h1>
          {/* search */}
          <form onSubmit={handleSearch} className="flex flex-1">
            <div className="flex-[1.5] border shadow-xl rounded-tl-lg rounded-bl-lg flex items-center gap-2 p-2">
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="w-full outline-none bg-whiteSmoke"
                placeholder="Search task here..."
              />
            </div>
            <button
              type="submit"
              aria-label="Search"
              className="p-3 text-white rounded-tr-lg rounded-br-lg shadow-md bg-pink">
              <FaSearch size={22} />
            </button>
          </form>
          {/* CTA */}
          <div className="flex items-center gap-2">
            <IoIosNotificationsOutline
              size={32}
              onClick={handleNotify}
              aria-label="Notifications"
              className="p-1 text-white rounded-md cursor-pointer bg-pink hover:bg-pinkDark hover:shadow-md"
            />
            <IoCalendarClearOutline
              size={32}
              aria-label="Calendar"
              className="p-1 text-white rounded-md cursor-pointer bg-pink hover:bg-pinkDark hover:shadow-md"
            />
            <FaPlus
              size={32}
              aria-label="Add Task"
              className="p-1 text-white rounded-md cursor-pointer bg-pink hover:bg-pinkDark hover:shadow-md"
              onClick={handleOpenModal}
            />
          </div>

          {/* event */}
          <div className="flex flex-col items-center">
            <div className="font-bold">{newDay}</div>
            <div className="ml-3">{newDate}</div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="flex flex-col items-start justify-start w-full gap-4 px-3 pt-3 md:hidden">
          <div className={`${styles.flexBetween} w-full`}>
            <h1 className={`${styles.heading1}`}>
                <span className="text-pink">Tasks</span>man
            </h1>
            <div className="flex items-center gap-2">
              <IoIosNotificationsOutline
                size={26}
                onClick={handleNotify}
                aria-label="Notifications"
                className="p-1 text-white rounded-md cursor-pointer bg-pink hover:bg-pinkDark hover:shadow-md"
              />
              <IoCalendarClearOutline
                size={26}
                aria-label="Calendar"
                className="p-1 text-white rounded-md cursor-pointer bg-pink hover:bg-pinkDark hover:shadow-md"
              />
              <FaPlus
                size={26}
                aria-label="Add Task"
                className="p-1 text-white rounded-md cursor-pointer bg-pink hover:bg-pinkDark hover:shadow-md"
                onClick={handleOpenModal}
              />
            </div>
          </div>
          <form onSubmit={handleSearch} className="flex w-full">
            <div className="flex-[1.5] border shadow-md rounded-tl-lg rounded-bl-lg flex items-center gap-2 p-2">
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="w-full outline-none"
                placeholder="Search task here..."
              />
            </div>
            <button
              type="submit"
              aria-label="Search"
              className="p-3 text-white rounded-tr-lg rounded-br-lg shadow-md bg-pink">
              <FaSearch size={16} />
            </button>
          </form>
        </div>
      </div>
      {isNotify && (
        <div className="fixed z-10 w-full mx-auto">
          <Notification />
        </div>
      )}
    </div>
  );
};

export default Navigation;