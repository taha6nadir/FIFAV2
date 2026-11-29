import {
  ADD_PLAYER,
  UPDATE_PLAYER,
  FETCH_PLAYERS_REQUEST,
  FETCH_PLAYERS_SUCCESS,
  FETCH_PLAYERS_FAILURE,
  CLUBS_DATA_VERSION,
} from "../ActionsTypes";

const initialState = {
  players: [],
  loading: false,
  error: null,
  loaded: false,
  version: 0,
};

export default function playersReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_PLAYER:
      return { ...state, players: [...state.players, action.payload] };
    case UPDATE_PLAYER:
      return {
        ...state,
        players: state.players.map((player) =>
          player.id === action.payload.id ? action.payload : player
        ),
      };
    case FETCH_PLAYERS_REQUEST:
      return { ...state, loading: true, error: null };
    case FETCH_PLAYERS_SUCCESS:
      return {
        ...state,
        players: action.payload,
        loading: false,
        loaded: true,
        version: CLUBS_DATA_VERSION,
      };
    case FETCH_PLAYERS_FAILURE:
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
}
