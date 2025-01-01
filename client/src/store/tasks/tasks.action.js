import {
  ADD_TASKS,
  UPDATE_TASKS,
  DELETE_ALL_TASKS,
  DELETE_TASKS,
  GET_ALL_TASKS,
  GET_TASKS,
} from "./tasks.types";

import { axiosInstance } from "../../lib/axios";

export const createTask = (task) => ({
  type: ADD_TASKS,
  payload: task,
});

export const updateTask = (taskId, updatedTask) => ({
  type: UPDATE_TASKS,
  payload: { taskId, updatedTask },
});

export const getTasks = (tasks) => ({
  type: GET_TASKS,
  payload: tasks,
});

export const getAllTasks = (tasks) => ({
  type: GET_ALL_TASKS,
  payload: tasks,
});

export const deleteTask = (taskId) => ({
  type: DELETE_TASKS,
  payload: taskId,
});

export const deleteAllTasks = () => ({
  type: DELETE_ALL_TASKS,
});

// Asynchronous Action Creator to Fetch Tasks from API
export const apiGetTasks = () => async (dispatch) => {
  try {
    const response = await axiosInstance.get("/api/v1/task");
    dispatch(getAllTasks(response.data)); 
  } catch (error) {
    console.error("Error fetching tasks:", error.message);
  }
};
export const apiGetTasksUserId = () => async (dispatch) => {
  try {
    const response = await axiosInstance.get("/api/v1/task:id");
    dispatch(getAllTasks(response.data)); 
  } catch (error) {
    console.error("Error fetching tasks:", error.message);
  }
};

// Asynchronous Action Creator to Create a Task
export const apiCreateTask = (taskData) => async (dispatch) => {
  try {
    const response = await axiosInstance.post("/api/v1/task/create", taskData);
    dispatch(createTask(response.data)); 
  } catch (error) {
    console.error("Error creating task:", error.message);
  }
};

// Asynchronous Action Creator to Update a Task
export const apiUpdateTask = (taskId, updatedTaskData) => async (dispatch) => {
  try {
    const response = await axiosInstance.put(
      `/api/v1/tasks/${taskId}`,
      updatedTaskData
    );
    dispatch(updateTask(taskId, response.data));
  } catch (error) {
    console.error("Error updating task:", error.message);
  }
};

// Asynchronous Action Creator to Delete a Task
export const apiDeleteTask = (taskId) => async (dispatch) => {
  try {
    await axiosInstance.delete(`/api/v1/tasks/${taskId}`);
    dispatch(deleteTask(taskId)); 
  } catch (error) {
    console.error("Error deleting task:", error.message);
  }
};

// Asynchronous Action Creator to Delete All Tasks
export const apiDeleteAllTasks = () => async (dispatch) => {
  try {
    await axiosInstance.delete("/api/v1/tasks");
    dispatch(deleteAllTasks()); 
  } catch (error) {
    console.error("Error deleting all tasks:", error.message);
  }
};
