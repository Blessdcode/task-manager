/* eslint-disable react/prop-types */
import { Navigate } from "react-router-dom";
import { useUserContext } from "../context/userContext";
import LoadingSpinner from "../components/loaderSpinner";

const ProtectedRoute = ({ children }) => {
  const { currentUser, authChecked } = useUserContext();

  if (!authChecked) {
    return <LoadingSpinner />;
  }

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
