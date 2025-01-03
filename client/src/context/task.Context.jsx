import { useContext, useState, useEffect, createContext } from "react";
import { toast } from "react-hot-toast";
import { axiosInstance } from "../lib/axios";
import { ServerApi } from "../api/serverApi";
import { useUserContext } from "./userContext";

const TaskContext = createContext();

export const TaskContextProvider = ({ children }) => {
  const { currentUser } = useUserContext();
  const userId = currentUser?._id;
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState({});
  const [loading, setLoading] = useState(false);

  console.log(tasks, "tasks");
  console.log(task, "task");
  // Create a new task
  const createTask = async (task) => {
    if (!userId) {
      toast.error("User ID is required to create a task.");
      return;
    }

    setLoading(true);
    try {
      const res = await axiosInstance.post(ServerApi.createTasks.url, {
        ...task,
        userId,
      }); // Pass userId in the request payload
      console.log("Task created", res.data);

      // Update state safely
      setTasks((prevTasks) => [...prevTasks, res.data]);
      toast.success("Task created successfully");
    } catch (error) {
      console.error("Error creating task", error);
      toast.error(error.response?.data?.message || "Failed creating task");
    } finally {
      setLoading(false);
    }
  };

  // Get a single task by ID
  const getTask = async (taskId) => {
    if (!taskId) {
      toast.error("Task ID is required to fetch a task.");
      return;
    }

    setLoading(true);
    try {
      const res = await axiosInstance.get(`${ServerApi.getTask.url}/${taskId}`);
      console.log(res.data, "Fetched Task");
      setTask(res.data.tasks);
      return res.data;
    } catch (error) {
      console.error("Error fetching task", error);
      toast.error(error.response?.data?.message || "Failed to fetch task");
    } finally {
      setLoading(false);
    }
  };

  // Get all tasks for the current user
  const getTasks = async () => {
    if (!userId) {
      toast.error("User ID is required to fetch tasks.");
      return;
    }

    setLoading(true);
    try {
      const res = await axiosInstance.get(ServerApi.getTasks.url, {
        params: { userId },
      });

      const fetchedTasks = res.data.tasks;

      console.log("Fetched Tasks", fetchedTasks);

      localStorage.setItem("tasks", JSON.stringify(fetchedTasks));

      setTasks(fetchedTasks);
    } catch (error) {
      console.error("Error fetching tasks", error);
      toast.error(error.response?.data?.message || "Failed to fetch tasks");
    } finally {
      setLoading(false);
    }
  };

  const deleteTask = async (taskId) => {
    setLoading(true);
    try {
      await axiosInstance.delete(`${ServerApi.deleteTask.url}/${taskId}`);

      setTasks((prevTasks) => {
        const updatedTasks = prevTasks.filter((task) => task._id !== taskId);

        // Update localStorage
        localStorage.setItem("tasks", JSON.stringify(updatedTasks));

        return updatedTasks;
      });

      toast.success("Task deleted successfully");
    } catch (error) {
      console.error("Error deleting task:", error);
      toast.error(error.response?.data?.message || "Failed to delete task");
    } finally {
      setLoading(false);
    }
  };

  const updateTask = async (task) => {
    const { _id, ...data } = task;
    if (!_id) {
      toast.error("Task ID is required to update the task.");
      return;
    }

    try {
      const res = await axiosInstance.patch(
        ServerApi.updateTask.url(_id),
        data
      );
      const newTasks = tasks.map((tsk) =>
        tsk._id === res.data._id ? res.data : tsk
      );
      setTasks(newTasks);
      toast.success("Task updated successfully");
    } catch (error) {
      console.error("Error updating task:", error);
      toast.error(error.response?.data?.message || "Failed to update task");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const storedTasks = localStorage.getItem("tasks");
    if (storedTasks) {
      setTasks(JSON.parse(storedTasks));
    } else {
      getTasks();
    }
  }, []);

  const value = {
    tasks,
    task,
    createTask,
    getTask,
    getTasks,
    updateTask,
    loading,
    deleteTask,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};

// Custom hook to use the task context
export const useTaskContext = () => useContext(TaskContext);
