import {
  ADD_TASKS,
  UPDATE_TASKS,
  DELETE_ALL_TASKS,
  DELETE_TASKS,
  GET_ALL_TASKS,
  GET_TASKS,
} from "./tasks.types";

const initialState = {
  tasks: [],
  error: null,
};

export const taskReducers = (state = initialState, action) => {
  switch (action.type) {
    case GET_ALL_TASKS:
      return { ...state, tasks: action.payload };

    case ADD_TASKS:
      return { ...state, tasks: [...state.tasks, action.payload] };

    case UPDATE_TASKS:
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.taskId ? action.payload.updatedTask : task
        ),
      };

    case DELETE_TASKS:
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload),
      };

    case DELETE_ALL_TASKS:
      return { ...state, tasks: [] };

    default:
      return state;
  }
};


