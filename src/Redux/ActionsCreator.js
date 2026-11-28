import { ADD_USER, LOGIN, LOGOUT } from "./ActionsTypes";

export const AddUser = (user) => ({
  type: ADD_USER,
  payload: user
});

export const login = (username) => ({
  type: LOGIN,
  payload: username
});

export const logout = () => ({
  type: LOGOUT
});
