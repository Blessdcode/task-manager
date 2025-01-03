import { useState, useEffect } from "react";
import {
  IoCalendarClearOutline,
  IoIosNotificationsOutline,
  FaSearch,
  FaPlus,
} from "@/utils/icons";
import { newDate, newDay } from "@/utils/date.moment";
import AddTaskModal from "@/model/addTask.model";
import styles from "../styles";

const Navigation = () => {
  const [searchInput, setSearchInput] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };
  const handleSearch = () => {
    console.log("Search input:", searchInput);
    localStorage.setItem("searchInput", JSON.stringify(searchInput));
  };
 useEffect(() => {
    const handleScroll = () => {
      const scrollTop =
        window.pageYOffset || document.documentElement.scrollTop;
      if (scrollTop > 100) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);


  return (
    <div>
      <div className="bg-[#F8F8F8] flex flex-col md:flex-row pb-4 items-center gap-2  shadow-md ">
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
          <div className="flex flex-1">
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
              onClick={handleSearch}
              className="bg-pink text-white shadow-md rounded-tr-lg rounded-br-lg p-3">
              <FaSearch size={22} />
            </button>
          </div>
          {/* CTA */}
          <div className="flex items-center gap-2">
            <IoIosNotificationsOutline
              size={32}
              aria-label="Notifications"
              className="bg-pink text-white rounded-md p-1 hover:bg-pinkDark hover:shadow-md cursor-pointer"
            />
            <IoCalendarClearOutline
              size={32}
              aria-label="Calendar"
              className="bg-pink text-white rounded-md p-1 hover:bg-pinkDark hover:shadow-md cursor-pointer"
            />
            <FaPlus
              size={32}
              aria-label="Add Task"
              className="bg-pink text-white rounded-md p-1 hover:bg-pinkDark hover:shadow-md cursor-pointer"
              onClick={handleOpenModal}
            />
          </div>

          {/* event */}
          <div className="flex items-center flex-col">
            <div className="font-bold">{newDay}</div>
            <div className="ml-3">{newDate}</div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden flex flex-col items-start justify-start w-full pt-3 px-3 gap-4">
          <div className={`${styles.flexBetween} w-full`}>
            <h1 className={`${styles.heading1}`}>
              <span className="text-pink">Dash</span>board
            </h1>
            <div className="flex items-center gap-2">
              <IoIosNotificationsOutline
                size={26}
                aria-label="Notifications"
                className="bg-pink text-white rounded-md p-1 hover:bg-pinkDark hover:shadow-md cursor-pointer"
              />
              <IoCalendarClearOutline
                size={26}
                aria-label="Calendar"
                className="bg-pink text-white rounded-md p-1 hover:bg-pinkDark hover:shadow-md cursor-pointer"
              />
              <FaPlus
                size={26}
                aria-label="Add Task"
                className="bg-pink text-white rounded-md p-1 hover:bg-pinkDark hover:shadow-md cursor-pointer"
                onClick={handleOpenModal}
              />
            </div>
          </div>
          <div className="flex w-full">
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
              onClick={handleSearch}
              className="bg-pink text-white shadow-md rounded-tr-lg rounded-br-lg p-3">
              <FaSearch size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navigation;
