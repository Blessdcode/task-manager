import { combineReducers } from "redux";

import { userReducer } from "../store/user/user.reducer";
import { taskReducers } from "./tasks/tasks.reducer";

export const rootReducer = combineReducers({
  user: userReducer,
  task: taskReducers,
});
