import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Outlet } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  onAuthStateChangedListener,
  setAuthState,
} from "./helpers/authListener";
import { currentUser } from "./store/user/user.action";

const App = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChangedListener((user) => {
      setAuthState(user);
      dispatch(currentUser(user));
      setLoading(false);
    });

    return () => {
      unsubscribe();
    };
  }, [dispatch]);

  return (
    <div className="">
      {/* <h1>
        To <span className=" text-pink">Do</span>
      </h1> */}
      <Outlet />
      <ToastContainer />
    </div>
  );
};

export default App;
