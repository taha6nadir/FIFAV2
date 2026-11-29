import { combineReducers } from "redux";
import { AuthReducer } from "./Reducers/authReducer";
import { leagueReducer } from "./Reducers/leagueReducer";

import { matchReducer } from "./Reducers/matchReducer";

export const rootReducer = combineReducers({
  user: AuthReducer,
  league: leagueReducer,
  match: matchReducer,
});