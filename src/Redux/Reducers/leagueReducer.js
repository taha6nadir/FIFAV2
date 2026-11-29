import {ADD_LEAGUE, UPDATE_LEAGUE} from "../ActionsTypes";
import {FETCH_LEAGUES_REQUEST, FETCH_LEAGUES_SUCCESS, FETCH_LEAGUES_FAILURE} from "../ActionsTypes";

const initialState = {
  leagues: [],
  loading: false,
  error: null,
  loaded: false,

};

export function leagueReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_LEAGUE:
        return {
            ...state,
            leagues: [...state.leagues, action.payload]
        };
    case UPDATE_LEAGUE:
        return {
            ...state,
            leagues: state.leagues.map(league => league.id === action.payload.id ? action.payload : league)
        };
    case FETCH_LEAGUES_REQUEST:
        return {
            ...state,
            leagues: [],
            loading: true,
            error: null
        };
    case FETCH_LEAGUES_SUCCESS:
        return {
            ...state,
            leagues: action.payload,
            loading: false,
            loaded: true
        };
    case FETCH_LEAGUES_FAILURE:
        return {
            ...state,
            leagues: [],
            loading: false,
            error: action.payload
        };
    default:
        return state;
  }
}