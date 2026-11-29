//authActions
export const ADD_USER = "ADD_USER";
export const LOGIN = "LOGIN";
export const LOGOUT = "LOGOUT";



//leagueActions
export const ADD_LEAGUE = "ADD_LEAGUE";
export const UPDATE_LEAGUE = "UPDATE_LEAGUE";
export const FETCH_LEAGUES_REQUEST = "FETCH_LEAGUES_REQUEST";
export const FETCH_LEAGUES_SUCCESS = "FETCH_LEAGUES_SUCCESS";
export const FETCH_LEAGUES_FAILURE = "FETCH_LEAGUES_FAILURE";

// à incrémenter quand le mapping des clubs/joueurs change
export const CLUBS_DATA_VERSION = 3;

//clubActions
export const ADD_CLUB = "ADD_CLUB";
export const UPDATE_CLUB = "UPDATE_CLUB";
export const FETCH_CLUBS_REQUEST = "FETCH_CLUBS_REQUEST";
export const FETCH_CLUBS_SUCCESS = "FETCH_CLUBS_SUCCESS";
export const FETCH_CLUBS_FAILURE = "FETCH_CLUBS_FAILURE";

//playerActions
export const ADD_PLAYER = "ADD_PLAYER";
export const UPDATE_PLAYER = "UPDATE_PLAYER";
export const DELETE_PLAYER = "DELETE_PLAYER";
export const FETCH_PLAYERS_REQUEST = "FETCH_PLAYERS_REQUEST";
export const FETCH_PLAYERS_SUCCESS = "FETCH_PLAYERS_SUCCESS";
export const FETCH_PLAYERS_FAILURE = "FETCH_PLAYERS_FAILURE";

//matchActions
export const MATCHES_DATA_VERSION = 1;
export const ADD_MATCH = "ADD_MATCH";
export const UPDATE_MATCH = "UPDATE_MATCH";
export const DELETE_MATCH = "DELETE_MATCH";
export const FETCH_MATCHES_REQUEST = "FETCH_MATCHES_REQUEST";
export const FETCH_MATCHES_SUCCESS = "FETCH_MATCHES_SUCCESS";
export const FETCH_MATCHES_FAILURE = "FETCH_MATCHES_FAILURE";