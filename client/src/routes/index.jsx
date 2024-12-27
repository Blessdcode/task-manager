import { createBrowserRouter } from "react-router-dom";
// import { lazy, Suspense } from 'react'
import App from "../App";
import RegisterForm from "@/components/register.form";
import LoginForm from "@/components/login.form";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    // errorElement:
    children: [
      {
        path: "/register",
        element: <RegisterForm />,
      },
      {
        path: "/login",
        element: <LoginForm />,
      },
    ],
  },
]);

export default router;
