import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router-dom";
import router from "./routes";
import { Provider } from "react-redux";
import { store } from "./store/store";
import { UserContextProvider } from "./context/userContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* <Provider store={store}> */}
    <UserContextProvider>
      <RouterProvider router={router} />
    </UserContextProvider>
    {/* </Provider> */}
  </StrictMode>
);
