/* eslint-disable no-unused-vars */
import {
  useContext,
  useState,
  useEffect,
  createContext,
  useReducer,
} from "react";
import { toast } from "react-hot-toast";
import { axiosInstance } from "../lib/axios";
import { ServerApi } from "../api/serverApi";
import { createAction } from "../utils/createAction";

const UserContext = createContext({
  setCurrentUser: () => null,
  currentUser: null,
});

export const USER_ACTION_TYPES = {
  SET_CURRENT_USER: "SET_CURRENT_USER",
};

const userReducer = (state, action) => {
  const { type, payload } = action;
  switch (type) {
    case USER_ACTION_TYPES.SET_CURRENT_USER:
      return {
        ...state,
        currentUser: payload,
      };
    default:
      throw new Error(`Unhandled type ${type} in userReducer`);
  }
};

const INITIAL_STATE = {
  currentUser: null,
};

export const UserContextProvider = ({ children }) => {
  const [{ currentUser }, dispatch] = useReducer(userReducer, INITIAL_STATE);

  const setCurrentUser = (user) => {
    dispatch(createAction(USER_ACTION_TYPES.SET_CURRENT_USER, user));
  };

  const [loading, setLoading] = useState(false);

  // Register User
  const registerUser = async (data) => {
    setLoading(true);
    try {
      const res = await axiosInstance.post(ServerApi.register.url, data);
    } catch (error) {
      console.error("Error registering user", error);
      toast.error(error.response?.data?.message || "Failed to register user");
    } finally {
      setLoading(false);
    }
  };

  // Login User
  const loginUser = async (data) => {
    setLoading(true);
    try {
      const res = await axiosInstance.post(ServerApi.login.url, data);
      await new Promise((resolve) => setTimeout(resolve, 500));

      await getUser();
      toast.success("User logged in successfully");
      localStorage.setItem("user", JSON.stringify(res.data));
      // console.log(res, "user");
    } catch (error) {
      console.error("Error logging in user", error);
      toast.error(error.response?.data?.message || "Failed to log in user");
    } finally {
      setLoading(false);
    }
  };

  // Logout User
  const logoutUser = async () => {
    setLoading(true);
    try {
      await axiosInstance.post(ServerApi.logout.url);
      setCurrentUser(null);

      toast.success("User logged out successfully");
      localStorage.removeItem("tasks");
      localStorage.removeItem("user");
    } catch (error) {
      console.error("Error logging out user", error);
      toast.error(error.response?.data?.message || "Failed to log out");
    } finally {
      setLoading(false);
    }
  };

  // Get Current User
  const getUser = async () => {
    setLoading(true);
    try {
      const res = await axiosInstance.get(ServerApi.getUser.url);
      if (res?.data) {
      setCurrentUser(res.data);
    }
    } catch (error) {
      console.error("Error fetching user data", error);
      toast.error(error.response?.data?.message || "Failed to fetch user");
    } finally {
      setLoading(false);
    }
  };

  // Check User Status
  const userStatus = async () => {
    setLoading(true);
    try {
      const res = await axiosInstance.get(ServerApi.userStatus.url);
      return !!res?.data;
    } catch (error) {
      console.error("Error getting user login status", error);
      toast.error(error.response.data.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  // update user details
  const updateUser = async (data) => {
    setLoading(true);

    try {
      const res = await axiosInstance.put(ServerApi.updateUser.url, data);

      // update the user state
      setCurrentUser((prevState) => {
        return {
          ...prevState,
          ...res.data,
        };
      });

      toast.success("User updated successfully");

      setLoading(false);
    } catch (error) {
      // console.log("Error updating user details", error);
      setLoading(false);
      toast.error(error.response.data.message);
    }
  };

  // Verify Email
  const verifyEmail = async () => {
    if (!currentUser) {
      toast.error("User is not logged in");
      return;
    }

    if (currentUser.isVerified) {
      toast.error("Email already verified");
      return;
    }

    setLoading(true);
    try {
      const res = await axiosInstance.get(ServerApi.verifyEmail.url);
      toast.success("Check Your Email, verification Link sent successfully");
    } catch (error) {
      console.error("Error getting user login status", error);
      toast.error(error.response.data.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

useEffect(() => {
  let isMounted = true;

  const checkLoginAndFetchUser = async () => {
    const isLoggedIn = await userStatus();
    if (isLoggedIn && isMounted) {
      await getUser();
    }
  };
  checkLoginAndFetchUser();

  return () => { isMounted = false; };
}, []);
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem("user", JSON.stringify(currentUser));
    }
  }, [currentUser]);

  const value = {
    registerUser,
    loginUser,
    logoutUser,
    getUser,
    userStatus,
    loading,
    currentUser,
    updateUser,
    verifyEmail,
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

export const useUserContext = () => {
  return useContext(UserContext);
};
