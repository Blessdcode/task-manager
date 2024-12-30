import {
  ADD_TASKS,
  UPDATE_TASKS,
  DELETE_ALL_TASKS,
  DELETE_TASKS,
  GET_ALL_TASKS,
  GET_TASKS,
} from "./tasks.types";

export const createTask = (userId) => ({
  type: ADD_TASKS,
  payload: userId,
});
export const updateTask = (userId) => ({
  type: UPDATE_TASKS,
  payload: userId,
});

export const getTasks = (userId) => ({
  type: GET_TASKS,
  payload: userId,
});
export const getAllTasks = (userId) => ({
  type: GET_ALL_TASKS,
  payload: userId,
});

export const deleteTasks = (userId) => ({
  types: DELETE_TASKS,
  payload: userId,
});
export const deleteAllTasks = () => ({
  types: DELETE_ALL_TASKS,
});
