import {ADD_MATCH,UPDATE_MATCH,DELETE_MATCH,FETCH_MATCHES_REQUEST,FETCH_MATCHES_SUCCESS,FETCH_MATCHES_FAILURE,MATCHES_DATA_VERSION,} from "../ActionsTypes";

const initialState = {
  matchs: [],
  loading: false,
  error: null,
  loaded: false,
  version: 0,
};

export function matchReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_MATCH:
      return { ...state, matchs: [...state.matchs, action.payload] };
    case UPDATE_MATCH:
      return {
        ...state,
        matchs: state.matchs.map((match) =>
          match.id === action.payload.id ? action.payload : match
        ),
      };
    case DELETE_MATCH:
      return {
        ...state,
        matchs: state.matchs.filter((match) => match.id !== action.payload),
      };
    case FETCH_MATCHES_REQUEST:
      return { ...state, loading: true, error: null };
    case FETCH_MATCHES_SUCCESS:
      return {
        ...state,
        matchs: action.payload,
        loading: false,
        loaded: true,
        version: MATCHES_DATA_VERSION,
      };
    case FETCH_MATCHES_FAILURE:
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
}
