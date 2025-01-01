import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router-dom";
import router from "./routes";
import { Provider } from "react-redux";
import { store } from "./store/store";
import { UserContextProvider } from "./context/userContext";
import { TaskContextProvider } from "./context/task.Context";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <UserContextProvider>
        <TaskContextProvider>
          <RouterProvider router={router} />
        </TaskContextProvider>
      </UserContextProvider>
    </Provider>
  </StrictMode>
);
