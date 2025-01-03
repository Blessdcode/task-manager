/* eslint-disable react/prop-types */

import CompletedStatus from "@/components/completed.status";
import { FaTasks} from '@/utils/icons'
import AllStatusCharts from "@/components/all-task-status";
import styles from "../styles";

const TasksStatus = () => {
  return (
    <div className="">
      <div className="shadow-xl p-4 rounded-2xl mb-4">
        <div className="w-1/2 md:w-full mx-auto ">
          <h3 className={`text-pink ${styles.heading2}`}> Task Status</h3>
          <AllStatusCharts />
        </div>
      </div>
      {/* <div className="rounded-2xl shadow-2xl mx-auto  overflow-y-scroll h-[38vh] w-full">
        <div className="flex items-center gap-2 p-3">
          <FaTasks className=" text-gray-500" />
          <h3 className={`${styles.heading2} text-pink`}> Completed Task</h3>
        </div>
        <CompletedStatus />
      </div> */}
    </div>
  );
};

export default TasksStatus;
