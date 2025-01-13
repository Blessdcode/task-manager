/* eslint-disable no-unused-vars */
import { Outlet } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import { Toaster } from "react-hot-toast";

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
