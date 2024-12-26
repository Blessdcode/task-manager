import { Outlet } from "react-router-dom";

// import styles from "./styles";

const App = () => {
  return (
    <div className="">
      {/* <h1>
        To <span className=" text-pink">Do</span>
      </h1> */}
      <Outlet/>
    </div>
  );
};

export default App;
