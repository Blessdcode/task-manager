import { dog } from "../assets";
import styles from "../styles";

const CompletedStatus = () => {
  return (
    <div className="border border-lightGray rounded-xl p-3 my-2 gap-2 w-[75%] mx-auto">
      <h3 className={`${styles.heading2} flex justify-between items-center`}>
        Walk the dog
        <span className="text-gray-400 cursor-pointer hover:text-gray-500">
          ...
        </span>
      </h3>
      <div className={`flex md:flex-row flex-col py-5 justify-between`}>
        <p className={`${styles.paragraph} w-1/2`}>
          Take the dog to the park and bring treats as well.
        </p>
        <img
          src={dog}
          alt="task-image"
          className="md:w-[150px] h-[120px] object-cover object-center rounded-md"
        />
      </div>
      <div className="flex gap-3">
        <p className="text-sm md:text-base">
          Status:{" "}
          <span className="text-green text-sm md:text-base"> Completed</span>
        </p>
        <div className="text-lightGray text-sm md:text-base">
          Completed on: 19/06/2023
        </div>
      </div>
    </div>
  );
};

export default CompletedStatus;
