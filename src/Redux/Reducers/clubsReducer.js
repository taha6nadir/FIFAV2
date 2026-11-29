import {
  ADD_CLUB,
  UPDATE_CLUB,
  FETCH_CLUBS_REQUEST,
  FETCH_CLUBS_SUCCESS,
  FETCH_CLUBS_FAILURE,
  CLUBS_DATA_VERSION,
} from "../ActionsTypes";

const initialState = {
  clubs: [],
  loading: false,
  error: null,
  loaded: false,
  version: 0,
};

export default function clubsReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_CLUB:
      return { ...state, clubs: [...state.clubs, action.payload] };
    case UPDATE_CLUB:
      return {
        ...state,
        clubs: state.clubs.map((club) =>
          club.id === action.payload.id ? action.payload : club
        ),
      };
    case FETCH_CLUBS_REQUEST:
      return { ...state, loading: true, error: null };
    case FETCH_CLUBS_SUCCESS:
      return {
        ...state,
        clubs: action.payload,
        loading: false,
        loaded: true,
        version: CLUBS_DATA_VERSION,
      };
    case FETCH_CLUBS_FAILURE:
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
}
