import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import MatchCard from "../Components/matches/MatchCard";
import { clubs, leagues, matches, players } from "../mockData";
import "../styles/common.css";
import "../styles/home.css";

export function Home() {
  const currentUser = useSelector((state) => state.user.currentUser);
  const accountsCount = useSelector((state) => state.user.users.length);

  return (
    <main className="container">
      <div className="page-head">
        <h1>Tableau de bord</h1>
        <p className="page-sub">Bienvenue {currentUser ?? "manager"}. Voici la situation de la saison 2026/2027.</p>
      </div>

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
          <div className="stat-value">{accountsCount}</div>
          <div className="stat-label">Comptes</div>
        </div>
      </section>

      <section>
        <div className="section-title">
          <h2>Derniers matchs</h2>
          <Link to="/matchs" className="btn btn-sm btn-secondary">Voir tout</Link>
        </div>
        <div className="match-list">
          {matches.slice(0, 3).map((match) => (
            <MatchCard key={match.id} match={match} />
          ))}
        </div>
      </section>
    </main>
  );
}