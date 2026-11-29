import { ADD_USER, LOGIN, LOGOUT } from "./ActionsTypes";
import { ADD_LEAGUE, UPDATE_LEAGUE,FETCH_LEAGUES_REQUEST,FETCH_LEAGUES_SUCCESS,FETCH_LEAGUES_FAILURE } from "./ActionsTypes";
import { ADD_MATCH, UPDATE_MATCH, DELETE_MATCH } from "./ActionsTypes";
export const AddUser = (user) => ({
  type: ADD_USER,
  payload: user
});

export const login = (username) => ({
  type: LOGIN,
  payload: username
});

export const logout = () => ({
  type: LOGOUT
});



//league actions
const LEAGUE_SLUGS = ["eng.1", "esp.1", "fra.1", "ita.1"];

const COUNTRY_FR = {
  England: "Angleterre",
  Spain: "Espagne",
  Italy: "Italie",
  France: "France",
};

export const fetchLeagues = () => {
  return async (dispatch, getState) => {
    if (getState().league.loaded) return;
    dispatch(fetchLeaguesRequest());
    try {
      const response = await fetch('https://worldcup26.ir/get/soccer/leagues?available=true');
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      const leagues = data.leagues
        .filter((league) => LEAGUE_SLUGS.includes(league.slug))
        .map((league) => ({
          id: Number(league.id),
          name: league.abbreviation || league.name,
          country: COUNTRY_FR[league.country] || league.country,
          season: league.season?.display_name ?? "",
          year: league.season?.year ?? null,
          statistics: {
            matchs: league.coverage?.matches ?? 0,
            clubs: league.coverage?.clubs ?? 0,
          },
          status: league.active ? "active" : "inactive",
        }));
      dispatch(fetchLeaguesSuccess(leagues));
    } catch (error) {
      dispatch(fetchLeaguesFailure(error.message));
    }
  };
}

export const addLeague = (league) => ({
  type: ADD_LEAGUE,
  payload: league
});

export const updateLeague = (league) => ({
  type: UPDATE_LEAGUE,
  payload: league
});

export const fetchLeaguesRequest = () => ({
  type: FETCH_LEAGUES_REQUEST
});

export const fetchLeaguesSuccess = (leagues) => ({
  type: FETCH_LEAGUES_SUCCESS,
  payload: leagues
});

export const fetchLeaguesFailure = (error) => ({
  type: FETCH_LEAGUES_FAILURE,
  payload: error
});




//match actions
export const addMatch = (match) => ({
  type: ADD_MATCH,
  payload: match
});

export const updateMatch = (match) => ({
  type: UPDATE_MATCH,
  payload: match
});

export const deleteMatch = (matchId) => ({
  type: DELETE_MATCH,
  payload: matchId
});
