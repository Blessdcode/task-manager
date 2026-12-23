import { useUserContext } from "../context/userContext";

export const useGetUserInfo = () => {
  const { currentUser } = useUserContext();
  const { name, _id, username, email, role, photo, bio, isVerified } =
    currentUser || {};

  return { name, _id, username, email, role, photo, bio, isVerified };
};
