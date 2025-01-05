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
import Account from "@/pages/account";
import ProtectedRoute from "./protected.route";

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
            element: (
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            ),
          },
          {
            path: "/my-task",
            element: (
              <ProtectedRoute>
                <MyTask />
              </ProtectedRoute>
            ),
          },
          {
            path: "/settings",
            element: (
              <ProtectedRoute>
                <Setting />
              </ProtectedRoute>
            ),
          },
          {
            path: "/vital-tasks",
            element: (
              <ProtectedRoute>
                <VitalTask />
              </ProtectedRoute>
            ),
          },
          {
            path: "/account",
            element: (
              <ProtectedRoute>
                <Account />
              </ProtectedRoute>
            ),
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
