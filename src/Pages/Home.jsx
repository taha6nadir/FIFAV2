import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { fetchclubs, fetchLeagues, fetchMatchs } from "../Redux/ActionsCreator";
import MatchCard from "../Components/matches/MatchCard";
import Loader from "../Components/common/Loader";
import "../styles/common.css";
import "../styles/home.css";

export function Home() {
  const dispatch = useDispatch();
  const currentUser = useSelector((state) => state.user.currentUser);
  const accountsCount = useSelector((state) => state.user.users.length);
  const { leagues, loading: leaguesLoading, error: leaguesError } = useSelector((state) => state.league);
  const { clubs, loading: clubsLoading, error: clubsError } = useSelector((state) => state.clubs);
  const { players, loading: playersLoading, error: playersError } = useSelector((state) => state.players);
  const { matchs, loading: matchsLoading, error: matchsError } = useSelector((state) => state.match);

  useEffect(() => {
    dispatch(fetchLeagues());
    dispatch(fetchclubs());
    dispatch(fetchMatchs());
  }, [dispatch]);

  const loading = leaguesLoading || clubsLoading || playersLoading || matchsLoading;
  const errors = [leaguesError, clubsError, playersError, matchsError].filter(Boolean);
  const prochainsMatchs = matchs
    .filter((match) => match.status === "à venir")
    .sort((a, b) => String(a.date).localeCompare(String(b.date)))
    .slice(0, 5);

  const logosByClub = new Map(clubs.map((club) => [club.name, club.logo]));

  return (
    <main className="container">
      <div className="page-head">
        <h1>Tableau de bord</h1>
        <p className="page-sub">
          Bienvenue {currentUser ?? "manager"}. Voici la situation de la saison 2026/2027.
        </p>
      </div>

      {loading && <Loader />}
      {errors.map((error, index) => (
        <p className="alert alert-error" key={index}>{error}</p>
      ))}

      <section className="stats-grid" aria-label="Statistiques de la saison">
        <div className="stat-card">
          <div className="stat-value">{leagues.length}</div>
          <div className="stat-label">Championnats</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{clubs.length}</div>
          <div className="stat-label">Clubs</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{players.length}</div>
          <div className="stat-label">Joueurs</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{matchs.length}</div>
          <div className="stat-label">Matchs</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{accountsCount}</div>
          <div className="stat-label">Comptes</div>
        </div>
      </section>

      <section>
        <div className="section-title">
          <h2>Prochains matchs</h2>
          <Link to="/matchs" className="btn btn-sm btn-secondary">Voir tout</Link>
        </div>
        <div className="match-list">
          {prochainsMatchs.length ? (
            prochainsMatchs.map((match) => (
              <MatchCard
                key={match.id}
                match={match}
                homeLogo={logosByClub.get(match.homeClub)}
                awayLogo={logosByClub.get(match.awayClub)}
              />
            ))
          ) : (
            <p className="empty-state">Aucun match à venir.</p>
          )}
        </div>
      </section>
    </main>
  );
}
