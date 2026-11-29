import { ADD_CLUB,DELETE_CLUB, } from "../ActionsTypes";

const initialState = {
  clubs: [],
  loading: false,
  error: null
};

export default function clubsReducer(state = initialState, action) {
  switch (action.type) {
    case FETCH_CLUBS_REQUEST:
      return {
        ...state,
        loading: true,
        error: null
      };
    case FETCH_CLUBS_SUCCESS:
      return {
        ...state,
        loading: false,
        clubs: action.payload
      };
    case FETCH_CLUBS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload
      };
    default:
      return state;
  }
}
