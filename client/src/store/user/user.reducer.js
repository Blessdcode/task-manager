import {
  SET_CURRENT_USER,
  SET_DELETE_USER,
  SET_GET_ALL_USER,
  SET_LOGIN_STATUS,
  SET_LOGIN_USER,
  SET_LOGOUT_USER,
  SET_REGISTER_USER,
  SET_UPDATE_PASSWORD,
  SET_UPDATE_USER,
  SET_VERIFY_EMAIL_USER,
  SET_VERIFY_USER,
} from "./user.types";

const initialState = {
  error: null,
  currentUser: null,
  registeredUser: null,
  loggedInUser: null,
  loggedOutUser: null,
  loginStatus: false,
  allUsers: [],
  updatedUser: null,
  updatedPassword: null,
  verifiedUser: null,
  verifiedEmail: null,
  deletedUser: null,
};

export const userReducer = (state = initialState, action) => {
  const { types, payload } = action;

  switch (types) {
    case SET_CURRENT_USER.SET_CURRENT_USER:
      return { ...state, currentUser: payload };
    case SET_LOGIN_USER.SET_LOGIN_USER:
      return { ...state, loggedInUser: payload };
    case SET_LOGOUT_USER.SET_LOGOUT_USER:
      return { ...state, loggedOutUser: payload };
    case SET_REGISTER_USER.SET_REGISTER_USER:
      return { ...state, registeredUser: payload };
    case SET_LOGIN_STATUS.SET_LOGIN_STATUS:
      return { ...state, loginStatus: payload };
    case SET_GET_ALL_USER.SET_GET_ALL_USER:
      return { ...state, allUsers: payload };
    case SET_UPDATE_USER.SET_UPDATE_USER:
      return { ...state, updatedUser: payload };
    case SET_UPDATE_PASSWORD.SET_UPDATE_PASSWORD:
      return { ...state, updatedPassword: payload };
    case SET_VERIFY_EMAIL_USER.SET_VERIFY_EMAIL_USER:
      return { ...state, verifiedEmail: payload };
    case SET_VERIFY_USER.SET_VERIFY_USER:
      return { ...state, updatedUser: payload };
    case SET_DELETE_USER.SET_DELETE_USER:
      return { ...state, deletedUser: payload };
    default:
      return state;
  }
};
