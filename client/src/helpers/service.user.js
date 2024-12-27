import {axiosInstance} from "@/lib/axios";
import { ServerApi } from "@/api/serverApi";
import { currentUser } from "@/store/user/user.action";

export const createUser = async (user) => {
  try {
    const response = await axiosInstance.post(ServerApi.register.url, user);
    return response.data;
  } catch (error) {
    console.error("Error creating user:", error);
    throw new Error("Failed to create user. Please try again later.");
  }
};

export const registerUser = (user) => async (dispatch) => {
  try {
    const response = await createUser(user);
    dispatch(currentUser(response));
  } catch (error) {
    console.error("Error registering user:", error);
    throw new Error("Failed to register user. Please try again later.");
  }
};
