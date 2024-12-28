import { createBrowserRouter } from "react-router-dom";
// import { lazy, Suspense } from 'react'
import App from "../App";
import Home from "@/pages/home";
import RegisterForm from "@/components/register.form";
import LoginForm from "@/components/login.form";
import Dashboard from "@/pages/dashboard";
import MyTask from "@/pages/my-task";
import Setting from "@/pages/settings";
import VitalTask from "@/pages/vital-task";
import TaskCategories from "@/pages/task-categories";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    // errorElement:
    children: [
      {
        path: "/",
        element: <Home />,
        children: [
          {
            path: "/dashboard",
            element: <Dashboard />,
          },
          {
            path: "/my-task",
            element: <MyTask />,
          },
          {
            path: "/settings",
            element: <Setting />,
          },
          {
            path: "/vital-tasks",
            element: <VitalTask />,
          },
          {
            path: "/task-categories",
            element: <TaskCategories />,
          },
        ],
      },
    ],
  },
  {
    path: "/register",
    element: <RegisterForm />,
  },
  {
    path: "/login",
    element: <LoginForm />,
  },
]);

export default router;
