import { createBrowserRouter } from "react-router-dom";
// import { lazy, Suspense } from 'react'
import App from "../App";

const router = createBrowserRouter([
    {
        path:"/",
        element: <App/>,
        // errorElement: 
        children:[]
    }
])

export default router