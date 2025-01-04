import { useEffect, useState } from "react";
import { useUserContext } from "../context/userContext";

export const useGetUserInfo = () => {
  const { currentUser } = useUserContext();
  const [user, setUser] = useState({});

  const { name, _id, username, email, role, photo, bio, isVerified } =
    currentUser || {};
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // console.log("User Info:", user);

  return { name, _id, username, email, role, photo, bio, isVerified,user };
};
