import { combineReducers } from "redux";
import { userReducer } from "./Reducers/UserReduser";

export const rootReducer = combineReducers({
  user: userReducer,
});