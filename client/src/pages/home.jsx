import SideBar from "@/components/sidebar";
import { Outlet } from "react-router-dom";

const Home = () => {
  return (
    <div className=" h-full  flex relative">
      <div className="md:fixed">
        <SideBar />
      </div>
      <div className="md:ml-[350px]">
        <Outlet />
      </div>
    </div>
  );
};

export default Home;
