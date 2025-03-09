import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { useUserContext } from "../context/userContext";
import LoadingSpinner from "../components/loaderSpinner";

const ProtectedRoute = ({ children }) => {
  const { currentUser, userStatus, getUser } = useUserContext();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const verifyUser = async () => {
      const isLoggedIn = await userStatus();
      if (isLoggedIn) {
         await new Promise((resolve) => setTimeout(resolve, 500));
        await getUser(); // Fetch user data if logged in
      }
      setIsLoading(false); // Allow rendering after status check
    };

    verifyUser();
  }, [userStatus, getUser]);

  if (isLoading) {
    return <LoadingSpinner/>
  }

  if (!currentUser || !currentUser._id) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
