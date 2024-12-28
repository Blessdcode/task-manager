/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Outlet } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { axiosInstance } from "./lib/axios";
import { ServerApi } from "./api/serverApi";
import { currentUser, loginStatus } from "./store/user/user.action";
import Navigation from "./components/navigation";


const App = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkUser = async () => {
      try {
        const response = await axiosInstance.get(ServerApi.getUser.url);
        dispatch(currentUser(response.data));
        localStorage.setItem("user", JSON.stringify(response.data));

        setLoading(false);
      } catch (error) {
        console.error("Error checking user:", error);
        setLoading(false);
      }
    };

    checkUser();
  }, [dispatch]);

  return (
    <div className="">
      {/* <h1>
        To <span className=" text-pink">Do</span>
      </h1> */}
      <Navigation/>
      <Outlet />
      <ToastContainer />
    </div>
  );
};

export default App;
