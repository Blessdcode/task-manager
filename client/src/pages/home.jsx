import SideBar from "@/components/sidebar";

const Home = () => {
  return (
    <div className="h-screen flex">
      <SideBar />

      <div className="flex-1 p-4 mt-10">
        <h1 className="text-2xl font-bold">Welcome to the Dashboard</h1>
        <p className="mt-4">
          This is the main content area. Click the menu icon to toggle the
          sidebar.
        </p>
      </div>
    </div>
  );
};

export default Home;
