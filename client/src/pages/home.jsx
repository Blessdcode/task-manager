import SideBar from "@/components/sidebar";
import { Outlet } from "react-router-dom";

const Home = () => {
  return (
    <div className=" h-[90vh]  flex">
        <SideBar />
        <Outlet />
    </div>
  );
};

export default Home;
