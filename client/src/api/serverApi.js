export const ServerApi = {
  register: {
    url: "/api/v1/register",
    method: "POST",
  },
  login: {
    url: "/api/v1/login",
    method: "POST",
  },
  logout: {
    url: "/api/v1/logout",
    method: "POST",
  },
  getUser: {
    url: "/api/v1/get-user",
    method: "GET",
  },
  updateUser: {
    url: "/api/v1/update-user",
    method: "PUT",
  },
  verifyEmail: {
    url: "/api/v1/verify-email",
    method: "POST",
  },
  verifyUser: {
    url: (token) => `/api/v1/verify-user/${encodeURIComponent(token)}`,
    method: "POST",
  },
  createTasks: {
    url: "/api/v1/task/create",
    method: "Post",
  },
  getTasks: {
    url: "/api/v1/task",
    method: "Get",
  },
  getTask: {
    url: "/api/v1/task",
    method: "Get",
  },
  updateTask: {
    url: (id) => `/api/v1/task/${id}`,
    method: "PATCH",
  },
  deleteTask: {
    url: "/api/v1/task",
    method: "Delete",
  },
};

// export default ServerApi;
