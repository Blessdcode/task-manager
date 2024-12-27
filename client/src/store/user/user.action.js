import {
  SET_CURRENT_USER,
  SET_DELETE_USER,
  SET_GET_ALL_USER,
  SET_GET_USER,
  SET_LOGIN_STATUS,
  SET_LOGIN_USER,
  SET_LOGOUT_USER,
  SET_REGISTER_USER,
  SET_UPDATE_PASSWORD,
  SET_UPDATE_USER,
  SET_VERIFY_EMAIL_USER,
  SET_VERIFY_USER,
} from "./user.types";

export const currentUser = (userId) => ({
  type: SET_CURRENT_USER,
  payload: userId,
});

export const registerUser = (user) => ({
  type: SET_REGISTER_USER,
  payload: user,
});

export const loginUser = (user) => ({
  type: SET_LOGIN_USER,
  payload: user,
});

export const logoutUser = () => ({
  type: SET_LOGOUT_USER,
});

export const getUser = (userId) => ({
  type: SET_GET_USER,
  payload: userId,
});

export const getAllUser = (user) => ({
  type: SET_GET_ALL_USER,
  payload: user,
});

export const loginStatus = (status) => ({
  type: SET_LOGIN_STATUS,
  payload: status,
});

export const deleteUser = (userId) => ({
  type: SET_DELETE_USER,
  payload: userId,
});

export const updatePassword = (userId) => ({
  type: SET_UPDATE_PASSWORD,
  payload: userId,
});

export const updateUser = (userId) => ({
  type: SET_UPDATE_USER,
  payload: userId,
});

export const verifyUser = (user) => ({
  type: SET_VERIFY_USER,
  payload: user,
});

export const verifyEmail = (userId) => ({
  type: SET_VERIFY_EMAIL_USER,
  payload: userId,
});
