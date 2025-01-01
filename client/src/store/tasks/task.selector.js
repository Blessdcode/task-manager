export const selectTasksState = (state) => state.tasks || {}; // Fallback to empty object

export const selectAllTasks = (state) => selectTasksState(state).tasks || []; // Fallback to empty array

export const selectTaskById = (state, taskId) =>
  selectAllTasks(state).find((task) => task.id === taskId);


export const selectTasksByUser = (state, userId) =>
  state.tasks.tasks.filter((task) => task.userId === userId || [] )
