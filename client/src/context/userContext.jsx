/* eslint-disable react/prop-types */
/* eslint-disable react-refresh/only-export-components */
import { useContext, useState, useEffect, createContext } from "react";
import { toast } from "react-hot-toast";
import { axiosInstance } from "../lib/axios";
import { ServerApi } from "../api/serverApi";
import { getErrorMessage } from "../utils/errorMessage";

const UserContext = createContext({
  currentUser: null,
});

// registerUser, loginUser and updateUser throw an Error with a readable message
// when they fail, so the calling form can show it.
export const UserContextProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(false);
  // False until the existing session, if any, has been looked up
  const [authChecked, setAuthChecked] = useState(false);

  // Register User
  const registerUser = async (data) => {
    setLoading(true);
    try {
      await axiosInstance.post(ServerApi.register.url, data);
    } catch (error) {
      throw new Error(getErrorMessage(error, "Failed to register user"));
    } finally {
      setLoading(false);
    }
  };

  // Login User
  const loginUser = async (data) => {
    setLoading(true);
    try {
      await axiosInstance.post(ServerApi.login.url, data);
      // Also confirms that the browser accepted the session cookie
      await getUser();
    } catch (error) {
      throw new Error(getErrorMessage(error, "Failed to log in user"));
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
    } catch (error) {
      toast.error(getErrorMessage(error, "Failed to log out"));
    } finally {
      setLoading(false);
    }
  };

  // Get Current User
  const getUser = async () => {
    const res = await axiosInstance.get(ServerApi.getUser.url);
    setCurrentUser(res.data);
  };

  // Update user details
  const updateUser = async (data) => {
    setLoading(true);
    try {
      const res = await axiosInstance.put(ServerApi.updateUser.url, data);
      setCurrentUser((prevUser) => ({ ...prevUser, ...res.data }));
      toast.success("User updated successfully");
    } catch (error) {
      throw new Error(getErrorMessage(error, "Failed to update user"));
    } finally {
      setLoading(false);
    }
  };

  // Send the verification email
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
      await axiosInstance.post(ServerApi.verifyEmail.url);
      toast.success("Check your email, verification link sent successfully");
    } catch (error) {
      toast.error(getErrorMessage(error, "Failed to send verification email"));
    } finally {
      setLoading(false);
    }
  };

  // Restore the session once, when the app starts
  useEffect(() => {
    // Earlier versions stored the user (including the token) and tasks here
    localStorage.removeItem("user");
    localStorage.removeItem("tasks");

    const restoreSession = async () => {
      try {
        await getUser();
      } catch (error) {
        // 401 only means that nobody is logged in
        if (error.response?.status !== 401) {
          toast.error(getErrorMessage(error, "Could not reach the server"));
        }
      } finally {
        setAuthChecked(true);
      }
    };

    restoreSession();
  }, []);

  const value = {
    registerUser,
    loginUser,
    logoutUser,
    getUser,
    loading,
    authChecked,
    currentUser,
    updateUser,
    verifyEmail,
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

export const useUserContext = () => {
  return useContext(UserContext);
};
