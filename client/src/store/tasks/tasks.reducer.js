import {
  ADD_TASKS,
  DELETE_TASKS,
  GET_ALL_TASKS,
  GET_TASKS,
  UPDATE_TASKS,
  DELETE_ALL_TASKS,
} from "./tasks.types";

const initialState = {
  tasks: [],
  error: null,
  deleteTasks: null,
  deleteAllTasks: null,
  updateTask: [],
  getTask: [],
  getAllTasks: [],
};

export const taskReducers = (state = initialState, action) => {
  const { types, payload } = action;

  switch (types) {
    case ADD_TASKS.ADD_TASKS:
      return { ...state, tasks: payload };
    case GET_TASKS.GET_TASKS:
      return { ...state, getTask: payload };
    case GET_ALL_TASKS.GET_ALL_TASKS:
      return { ...state, getAllTasks: payload };
    case UPDATE_TASKS.UPDATE_TASKS:
      return { ...state, updateTask: payload };
    case DELETE_ALL_TASKS.DELETE_ALL_TASKS:
      return { ...state, deleteAllTasks: payload };
    case DELETE_TASKS.DELETE_TASKS:
      return { ...state, deleteTasks: payload };

    default:
      return state;
  }
};
