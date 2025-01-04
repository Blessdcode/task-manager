/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Outlet } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import  { Toaster } from 'react-hot-toast';

import { axiosInstance } from "./lib/axios";
import { ServerApi } from "./api/serverApi";
import { currentUser, loginStatus } from "./store/user/user.action";
import Navigation from "./components/navigation";
import Home from "./pages/home";
import Sidebar from "./components/sidebar";


const App = () => {
 

  return (
    <div className="">
      {/* <Navigation /> */}
      <Outlet />
      <Toaster />
    </div>
  );
};

export default App;
