import { useContext, useState, useEffect, createContext } from "react";
import { toast } from "react-hot-toast";
import { axiosInstance } from "../lib/axios";
import { ServerApi } from "../api/serverApi";
import { useUserContext } from "./userContext";
import { getErrorMessage } from "../utils/errorMessage";

const TaskContext = createContext();

export const TaskContextProvider = ({ children }) => {
  const { currentUser } = useUserContext();
  const userId = currentUser?._id;
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState({});
  const [loading, setLoading] = useState(false);

  // Create a new task. Resolves to true when it was saved.
  const createTask = async (task) => {
    if (!userId) {
      toast.error("Login required to create a task.");
      return false;
    }

    setLoading(true);
    try {
      const res = await axiosInstance.post(ServerApi.createTasks.url, {
        ...task,
        userId,
      }); 

      // Update state safely
      setTasks((prevTasks) => [...prevTasks, res.data]);
      toast.success("Task created successfully");
      return true;
    } catch (error) {
      console.error("Error creating task", error);
      toast.error(getErrorMessage(error, "Failed creating task"));
      return false;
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
      setTask(res.data);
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
      toast.error("Login to create or get tasks.");
      return;
    }

    setLoading(true);
    try {
      const res = await axiosInstance.get(ServerApi.getTasks.url);
      setTasks(res.data.tasks);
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

      setTasks((prevTasks) => prevTasks.filter((task) => task._id !== taskId));

      toast.success("Task deleted successfully");
    } catch (error) {
      console.error("Error deleting task:", error);
      toast.error(error.response?.data?.message || "Failed to delete task");
    } finally {
      setLoading(false);
    }
  };

  // Update a task. Resolves to true when it was saved.
  const updateTask = async (task) => {
    const { _id, ...data } = task;
    if (!_id) {
      toast.error("Task ID is required to update the task.");
      return false;
    }

    try {
      const res = await axiosInstance.patch(
        ServerApi.updateTask.url(_id),
        data
      );
      setTasks((prevTasks) =>
        prevTasks.map((tsk) => (tsk._id === res.data._id ? res.data : tsk))
      );
      toast.success("Task updated successfully");
      return true;
    } catch (error) {
      toast.error(getErrorMessage(error, "Failed to update task"));
      return false;
    }
  };

  // Load the tasks when a user logs in, and drop them on logout so the next
  // user never sees them
  useEffect(() => {
    setTasks([]);
    if (userId) {
      getTasks();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);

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
