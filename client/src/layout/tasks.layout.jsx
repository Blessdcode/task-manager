import { build } from "../assets";
import styles from "../styles";

const TasksLayout = () => {
    return (
      <div className="rounded-lg shadow-2xl w-full md:w-1/2 p-3 overflow-y-scroll h-[80vh]">
        <div className="flex justify-between">
          <h3 className={`text-pink ${styles.heading2}`}>To-Do</h3>
          <p className="cursor-pointer p-2 rounded-md hover:bg-black hover:text-white text-sm">
            Add Task
          </p>
        </div>
        <div className="flex">
          <p className="text-sm font-medium">30th December</p> &nbsp; | &nbsp;
          <p className="text-sm text-lightGray">Sunday</p>
        </div>

        <div className="border border-lightGray rounded-md p-3 my-2 gap-2">
          <h3
            className={`${styles.heading2} flex justify-between items-center`}>
            Landing page design for travel website
            <span className="text-gray-400 cursor-pointer hover:text-gray-500">
              ...
            </span>
          </h3>
          <div className={`flex md:flex-row flex-col py-5`}>
            <p className={`${styles.paragraph}`}>
              Get the work done by EOD and discuss with client before leaving.
              (4 PM | Meeting Room). Lorem ipsum, dolor sit amet consectetur
              adipisicing elit. Laudantium dolores animi numquam laboriosam,
              vero similique exercitationem a illo distinctio rem.
            </p>
            <img
              src={build}
              alt="task-image"
              className="md:w-[150px] h-[120px] object-cover object-center rounded-md"
            />
          </div>
          <div className="flex gap-3">
            <p className="text-sm md:text-base">
              Priority:{" "}
              <span className="text-[#42ADE2] text-sm md:text-base">
                {" "}
                Moderate
              </span>
            </p>
            <p className="text-sm md:text-base">
              Status:{" "}
              <span className="text-pink text-sm md:text-base">
                {" "}
                Not Started
              </span>
            </p>
            <div className="text-lightGray text-sm md:text-base">
              Created on: 19/06/2023
            </div>
          </div>
        </div>

        <div className="border border-lightGray rounded-md p-3 my-2 gap-2">
          <h3
            className={`${styles.heading2} flex justify-between items-center`}>
            Landing page design for travel website
            <span className="text-gray-400 cursor-pointer hover:text-gray-500">
              ...
            </span>
          </h3>
          <div className={`flex md:flex-row flex-col py-5`}>
            <p className={`${styles.paragraph}`}>
              Get the work done by EOD and discuss with client before leaving.
              (4 PM | Meeting Room). Lorem ipsum, dolor sit amet consectetur
              adipisicing elit. Laudantium dolores animi numquam laboriosam,
              vero similique exercitationem a illo distinctio rem.
            </p>
            <img
              src={build}
              alt="task-image"
              className="md:w-[150px] h-[120px] object-cover object-center rounded-md"
            />
          </div>
          <div className="flex gap-3">
            <p className="text-sm md:text-base">
              Priority:{" "}
              <span className="text-[#42ADE2] text-sm md:text-base">
                {" "}
                Moderate
              </span>
            </p>
            <p className="text-sm md:text-base">
              Status:{" "}
              <span className="text-blue text-sm md:text-base">
                {" "}
                In Progress
              </span>
            </p>
            <div className="text-lightGray text-sm md:text-base">
              Created on: 19/06/2023
            </div>
          </div>
        </div>

        <div className="border border-lightGray rounded-md p-3 my-2 gap-2">
          <h3
            className={`${styles.heading2} flex justify-between items-center`}>
            Landing page design for travel website
            <span className="text-gray-400 cursor-pointer hover:text-gray-500">
              ...
            </span>
          </h3>
          <div className={`flex md:flex-row flex-col py-5`}>
            <p className={`${styles.paragraph}`}>
              Get the work done by EOD and discuss with client before leaving.
              (4 PM | Meeting Room). Lorem ipsum, dolor sit amet consectetur
              adipisicing elit. Laudantium dolores animi numquam laboriosam,
              vero similique exercitationem a illo distinctio rem.
            </p>
            <img
              src={build}
              alt="task-image"
              className="md:w-[150px] h-[120px] object-cover object-center rounded-md"
            />
          </div>
          <div className="flex gap-3">
            <p className="text-sm md:text-base">
              Priority:{" "}
              <span className="text-[#42ADE2] text-sm md:text-base">
                {" "}
                Moderate
              </span>
            </p>
            <p className="text-sm md:text-base">
              Status:{" "}
              <span className="text-green text-sm md:text-base"> Finished</span>
            </p>
            <div className="text-lightGray text-sm md:text-base">
              Created on: 19/06/2023
            </div>
          </div>
        </div>
      </div>
    );
}

export default TasksLayout