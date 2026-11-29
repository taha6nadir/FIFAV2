import { ADD_USER, LOGIN, LOGOUT, CLUBS_DATA_VERSION } from "./ActionsTypes";
import { ADD_LEAGUE, UPDATE_LEAGUE,FETCH_LEAGUES_REQUEST,FETCH_LEAGUES_SUCCESS,FETCH_LEAGUES_FAILURE } from "./ActionsTypes";
import { ADD_CLUB, UPDATE_CLUB, FETCH_CLUBS_REQUEST, FETCH_CLUBS_SUCCESS, FETCH_CLUBS_FAILURE } from "./ActionsTypes";
import { ADD_PLAYER, UPDATE_PLAYER, FETCH_PLAYERS_REQUEST, FETCH_PLAYERS_SUCCESS, FETCH_PLAYERS_FAILURE } from "./ActionsTypes";
import { ADD_MATCH, UPDATE_MATCH, FETCH_MATCHES_REQUEST, FETCH_MATCHES_SUCCESS, FETCH_MATCHES_FAILURE, MATCHES_DATA_VERSION } from "./ActionsTypes";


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



////////////////////////////////////////////////////league actions
const LEAGUE_SLUGS = ["eng.1", "esp.1", "fra.1", "ita.1"];

const COUNTRY_FR = {
  England: "Angleterre",
  Spain: "Espagne",
  Italy: "Italie",
  France: "France",
};

const LEAGUE_COUNTRY = {
  "eng.1": "Angleterre",
  "esp.1": "Espagne",
  "ita.1": "Italie",
  "fra.1": "France",
};

const LEAGUE_NAME = {
  "eng.1": "Premier League",
  "esp.1": "LALIGA",
  "ita.1": "Serie A",
  "fra.1": "Ligue 1",
};

const matchStatus = (state) => {
  if (state === "post") return "terminé";
  if (state === "in") return "en cours";
  return "à venir";
};

const NATIONALITY_FR = {
  Spain: "Espagne",
  England: "Angleterre",
  France: "France",
  Italy: "Italie",
  Germany: "Allemagne",
  Portugal: "Portugal",
  Brazil: "Brésil",
  Argentina: "Argentine",
  Netherlands: "Pays-Bas",
  Belgium: "Belgique",
  Croatia: "Croatie",
  Denmark: "Danemark",
  Uruguay: "Uruguay",
  Colombia: "Colombie",
  Japan: "Japon",
  Senegal: "Sénégal",
  Morocco: "Maroc",
  Nigeria: "Nigeria",
  Egypt: "Égypte",
  Ghana: "Ghana",
  Cameroon: "Cameroun",
  Switzerland: "Suisse",
  Serbia: "Serbie",
  Turkey: "Turquie",
  USA: "États-Unis",
};

const playerStat = (player, name) => {
  const categories = player.statistics?.splits?.categories ?? [];
  for (const category of categories) {
    const stat = category.stats?.find((item) => item.name === name);
    if (stat) return Number(stat.value ?? stat.displayValue) || 0;
  }
  return 0;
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
          slug: league.slug,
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

//////////////////////////////////////////////////clubs actions
export const fetchclubs = () => {
  return async (dispatch, getState) => {
    const current = getState();
    if (current.clubs.loaded && current.clubs.version === CLUBS_DATA_VERSION) return;
    dispatch(fetchClubsRequest());
    dispatch(fetchPlayersRequest());

    try {
      const clubs = [];
      const players = [];

      for (const slug of LEAGUE_SLUGS) {
        const [response, standingsResponse] = await Promise.all([
          fetch(`https://worldcup26.ir/get/soccer/${slug}/clubs`),
          fetch(`https://worldcup26.ir/get/soccer/${slug}/standings`),
        ]);
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const data = await response.json();
        const leagueClubs = data.clubs ?? [];

        const standingsByTeam = new Map();
        if (standingsResponse.ok) {
          try {
            const standingsData = await standingsResponse.json();
            const entries = standingsData.children?.[0]?.standings?.entries ?? [];
            entries.forEach((entry) => {
              const statValue = (name) =>
                Number(entry.stats?.find((stat) => stat.name === name)?.displayValue) || 0;
              standingsByTeam.set(String(entry.team?.id), {
                gamesPlayed: statValue("gamesPlayed"),
                wins: statValue("wins"),
                abbreviation: entry.team?.abbreviation || "",
              });
            });
          } catch {
            // standings indisponibles : les stats restent à 0
          }
        }

        const details = await Promise.all(leagueClubs.map(async (club) => {
          try {
            const detailResponse = await fetch(
              `https://worldcup26.ir/get/soccer/${slug}/clubs/${club.id}`
            );
            if (!detailResponse.ok) return { roster: [] };
            return await detailResponse.json();
          } catch {
            return { roster: [] };
          }
        }));

        leagueClubs.forEach((club, index) => {
          const clubName = club.displayName || club.name;
          const roster = details[index]?.roster ?? [];

          const standing = standingsByTeam.get(String(club.id)) ?? {};

          clubs.push({
            id: Number(club.id),
            name: clubName,
            abbreviation: standing.abbreviation || club.abbreviation || "",
            city: club.city || club.location || "",
            country: LEAGUE_COUNTRY[slug] || "",
            league: slug,
            logo: club.logo || "",
            players: roster.length,
            matchsJoues: standing.gamesPlayed ?? 0,
            matchsGagnes: standing.wins ?? 0,
          });

          roster.forEach((player) => {
            const citizenship = player.citizenship || "";
            players.push({
              id: Number(player.id),
              name: player.displayName || player.fullName || "",
              age: Number(player.age) || 0,
              country: NATIONALITY_FR[citizenship] || citizenship,
              club: clubName,
              position: player.position?.displayName || "",
              number: player.jersey || "",
              photo: player.headshot?.href || "",
              matchsJoues: playerStat(player, "appearances"),
              buts: playerStat(player, "totalGoals"),
            });
          });
        });
      }

      const isLocal = (item) => item.local || Number(item.id) > 1000000;
      const state = getState();
      const localClubs = state.clubs.clubs.filter(isLocal);
      const localPlayers = state.players.players.filter(isLocal);

      dispatch(fetchClubsSuccess([...clubs, ...localClubs]));
      dispatch(fetchPlayersSuccess([...players, ...localPlayers]));
    } catch (error) {
      dispatch(fetchClubsFailure(error.message));
      dispatch(fetchPlayersFailure(error.message));
    }
  };
};

export const addClub = (club) => ({
  type: ADD_CLUB,
  payload: club
});

export const updateClub = (club) => ({
  type: UPDATE_CLUB,
  payload: club
});

export const fetchClubsRequest = () => ({
  type: FETCH_CLUBS_REQUEST
});

export const fetchClubsSuccess = (clubs) => ({
  type: FETCH_CLUBS_SUCCESS,
  payload: clubs
});

export const fetchClubsFailure = (error) => ({
  type: FETCH_CLUBS_FAILURE,
  payload: error
});

//players actions
export const addPlayer = (player) => ({
  type: ADD_PLAYER,
  payload: player
});

export const updatePlayer = (player) => ({
  type: UPDATE_PLAYER,
  payload: player
});

export const fetchPlayersRequest = () => ({
  type: FETCH_PLAYERS_REQUEST
});

export const fetchPlayersSuccess = (players) => ({
  type: FETCH_PLAYERS_SUCCESS,
  payload: players
});

export const fetchPlayersFailure = (error) => ({
  type: FETCH_PLAYERS_FAILURE,
  payload: error
});

//////////////////////////////////////////////////match actions
export const fetchMatchs = () => {
  return async (dispatch, getState) => {
    const current = getState();
    if (current.match.loaded && current.match.version === MATCHES_DATA_VERSION) return;
    dispatch(fetchMatchesRequest());

    try {
      const matchs = [];

      for (const slug of LEAGUE_SLUGS) {
        const firstResponse = await fetch(
          `https://worldcup26.ir/get/soccer/${slug}/fixtures?status=all&page=1&limit=100`
        );
        if (!firstResponse.ok) throw new Error(`HTTP ${firstResponse.status}`);
        const firstData = await firstResponse.json();
        const events = [...(firstData.events ?? [])];

        for (let page = 2; page <= (firstData.pageCount ?? 1); page += 1) {
          const response = await fetch(
            `https://worldcup26.ir/get/soccer/${slug}/fixtures?status=all&page=${page}&limit=100`
          );
          if (!response.ok) throw new Error(`HTTP ${response.status}`);
          const data = await response.json();
          events.push(...(data.events ?? []));
        }

        events.forEach((event) => {
          const competition = event.competitions?.[0];
          const home = competition?.competitors?.find((item) => item.homeAway === "home");
          const away = competition?.competitors?.find((item) => item.homeAway === "away");
          const status = matchStatus(event.status?.type?.state);
          const upcoming = status === "à venir";

          const buteursHome = [];
          const buteursAway = [];
          (competition?.details ?? []).forEach((detail) => {
            if (!detail.scoringPlay || detail.type?.text !== "Goal") return;
            const athletes = Array.isArray(detail.athletesInvolved)
              ? detail.athletesInvolved
              : [];
            const names = athletes
              .map((athlete) => athlete.displayName || athlete.fullName || "")
              .filter(Boolean);
            const target = String(detail.team?.id) === String(home?.team?.id)
              ? buteursHome
              : buteursAway;
            names.forEach((name) => target.push(name));
          });

          matchs.push({
            id: Number(event.id),
            name: event.shortName || event.name || "",
            league: slug,
            leagueName: LEAGUE_NAME[slug] || slug,
            country: LEAGUE_COUNTRY[slug] || "",
            date: event.date ? event.date.slice(0, 10) : "",
            time: event.date ? event.date.slice(11, 16) : "",
            homeClub: home?.team?.displayName || "",
            awayClub: away?.team?.displayName || "",
            homeScore: upcoming ? 0 : Number(home?.score) || 0,
            awayScore: upcoming ? 0 : Number(away?.score) || 0,
            duree: upcoming ? 0 : Math.round((Number(event.status?.clock) || 0) / 60),
            status,
            venue: event.venue?.displayName || "",
            buteursHome: upcoming ? [] : buteursHome,
            buteursAway: upcoming ? [] : buteursAway,
          });
        });
      }

      const state = getState();
      const isLocal = (item) => item.local || Number(item.id) > 1000000;
      const localMatchs = state.match.matchs.filter(isLocal);

      dispatch(fetchMatchesSuccess([...matchs, ...localMatchs]));
    } catch (error) {
      dispatch(fetchMatchesFailure(error.message));
    }
  };
};

export const addMatch = (match) => ({
  type: ADD_MATCH,
  payload: match
});

export const updateMatch = (match) => ({
  type: UPDATE_MATCH,
  payload: match
});

export const fetchMatchesRequest = () => ({
  type: FETCH_MATCHES_REQUEST
});

export const fetchMatchesSuccess = (matchs) => ({
  type: FETCH_MATCHES_SUCCESS,
  payload: matchs
});

export const fetchMatchesFailure = (error) => ({
  type: FETCH_MATCHES_FAILURE,
  payload: error
});