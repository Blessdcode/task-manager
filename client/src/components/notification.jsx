import { useEffect, useState } from "react";
import { formatTime } from "../utils/date.moment";
import { useTaskContext } from "../context/task.Context";

const Notification = () => {
  const { tasks } = useTaskContext();
  const [dueTasks, setDueTasks] = useState([]);

  useEffect(() => {
    const checkDueTasks = () => {
      const now = new Date();
      const dueSoonTasks = tasks.filter((task) => {
        const dueDate = new Date(task.dueDate);
        return (
          dueDate >= now && (dueDate - now) / (1000 * 60 * 60 * 24) <= 1 // Due within 1 day
        );
      });
      setDueTasks(dueSoonTasks);
    };

    checkDueTasks();
  }, [tasks]);

  return (
    <div className="bg-white rounded-lg p-6 w-full md:max-w-[360px] mx-auto shadow-lg">
      <h2 className="text-lg font-bold mb-4">Notifications</h2>
      {dueTasks.length > 0 ? (
        <ul className="space-y-2">
          {dueTasks.map((task) => (
            <li
              key={task._id}
              className="border border-gray-200 rounded-lg p-3 bg-gray-100 shadow">
              <p className="text-sm font-semibold">{task.title}</p>
              <p className="text-xs text-gray-500">
                Due: {formatTime(task.dueDate)}
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-gray-500">No tasks are due soon.</p>
      )}
    </div>
  );
};

export default Notification;
