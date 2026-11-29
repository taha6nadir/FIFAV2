import { combineReducers } from "redux";
import { AuthReducer } from "./Reducers/authReducer";
import { leagueReducer } from "./Reducers/leagueReducer";
import clubsReducer from "./Reducers/clubsReducer";
import playersReducer from "./Reducers/playersReducer";
import { matchReducer } from "./Reducers/matchReducer";

export const rootReducer = combineReducers({
  user: AuthReducer,
  league: leagueReducer,
  clubs: clubsReducer,
  players: playersReducer,
  match: matchReducer,
});
