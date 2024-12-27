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
  types: SET_CURRENT_USER,
  payload: userId,
});

export const registerUser = (user) => ({
  types: SET_REGISTER_USER,
  payload: user,
});

export const loginUser = (user) => ({
  types: SET_LOGIN_USER,
  payload: user,
});

export const logoutUser = () => ({
  types: SET_LOGOUT_USER,
});

export const getUser = (userId) => ({
  types: SET_GET_USER,
  payload: userId,
});

export const getAllUser = (user) => ({
  types: SET_GET_ALL_USER,
  payload: user,
});

export const loginStatus = (status) => ({
  types: SET_LOGIN_STATUS,
  payload: status,
});

export const deleteUser = (userId) => ({
  types: SET_DELETE_USER,
  payload: userId,
});

export const updatePassword = (userId) => ({
  types: SET_UPDATE_PASSWORD,
  payload: userId,
});

export const updateUser = (userId) => ({
  types: SET_UPDATE_USER,
  payload: userId,
});

export const verifyUser = (user) => ({
  types: SET_VERIFY_USER,
  payload: user,
});

export const verifyEmail = (userId) => ({
  types: SET_VERIFY_EMAIL_USER,
    payload: userId,
});
