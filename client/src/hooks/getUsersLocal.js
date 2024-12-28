import { useState } from "react";

export const useGetUserLocal = () => {
  // getting user from local storage
//   const [users, setUsers] = useState([]);
  const storedUser = JSON.parse(localStorage.getItem("user"));
//   console.log(storedUser, "user");
//   setUsers(storedUser);
 
};
