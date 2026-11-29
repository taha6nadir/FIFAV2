import { ADD_MATCH, UPDATE_MATCH, DELETE_MATCH } from "../ActionsTypes";

const MatchState = {
  matchs: []
};

export function matchReducer(state = MatchState, action) {
  switch (action.type) {
    case ADD_MATCH:
      return {
        ...state,
        matchs: [...state.matchs, action.payload]
      };
    case UPDATE_MATCH:
      return {
        ...state,
        matchs: state.matchs.map(match => match.id === action.payload.id ? action.payload : match)
      };
    case DELETE_MATCH:
      return {
        ...state,
        matchs: state.matchs.filter(match => match.id !== action.payload)
      };
    default:
      return state;
  }
}