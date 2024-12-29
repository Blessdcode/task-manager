export const useGetUserInfo = () => {
  const { name, _id, username, email, role, photo, bio, isVerified } =
    JSON.parse(localStorage.getItem("user")) || {};

  return { name, _id, username, email, role, photo, bio, isVerified };
};
