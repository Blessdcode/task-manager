import SideBar from "@/components/sidebar";
import { Outlet } from "react-router-dom";
import Navigation from "../components/navigation";

const Home = () => {
  return (
      <div className="h-screen flex relative">
        {/* Sidebar */}
        <div className="block md:fixed md:w-[350px]">
          <SideBar />
        </div>
        {/* Main Content */}
        <div className="flex-1 md:ml-[350px] overflow-auto w-full">
    <Navigation/>
          <Outlet />
        </div>
      </div>
  );
};

export default Home;
