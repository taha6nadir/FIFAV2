import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import "../../styles/home.css";

export default function MatchDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const matchs = useSelector((state) => state.match.matchs);
  const match = matchs.find((item) => item.id === Number(id));

  if (!match) {
    return (
      <main className="container">
        <div className="page-head">
          <h1>Détails du match</h1>
        </div>
        <section className="card">
          <p className="alert alert-error">Match introuvable.</p>
          <div className="form-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate("/matchs")}
            >
              Retour à la page des matchs
            </button>
          </div>
        </section>
      </main>
    );
  }

  const upcoming = match.status === "à venir";
  const homeScore = upcoming ? 0 : match.homeScore ?? 0;
  const awayScore = upcoming ? 0 : match.awayScore ?? 0;
  const duree = upcoming ? 0 : match.duree ?? 0;
  const buteursHome = upcoming ? [] : match.buteursHome ?? [];
  const buteursAway = upcoming ? [] : match.buteursAway ?? [];

  let gagnant = "Match nul";
  if (upcoming) gagnant = "—";
  else if (homeScore > awayScore) gagnant = match.homeClub;
  else if (awayScore > homeScore) gagnant = match.awayClub;

  return (
    <main className="container">
      <div className="page-head">
        <h1>{match.homeClub} — {match.awayClub}</h1>
        <p className="page-sub">Détails du match</p>
      </div>

      <section className="card">
        <div className="stats-grid details-stats">
          <div className="stat-card">
            <div className="stat-value">{gagnant}</div>
            <div className="stat-label">Club gagnant</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{duree}</div>
            <div className="stat-label">Durée (minutes)</div>
          </div>
        </div>

        <p className="entity-meta">Championnat : {match.leagueName || match.league}</p>
        <p className="entity-meta">Pays : {match.country || "—"}</p>
        <p className="entity-meta">Date : {match.date}{match.time ? ` ${match.time}` : ""}</p>
        <p className="entity-meta">Statut : {match.status}</p>

        <div className="match-score-cards">
          <div className="match-score-card">
            <h3>{match.homeClub}</h3>
            <div className="match-score">{homeScore}</div>
            <p className="page-sub">Club à domicile</p>
            <p className="entity-meta">
              Buts : {buteursHome.length ? buteursHome.join(", ") : "—"}
            </p>
          </div>
          <div className="match-score-card">
            <h3>{match.awayClub}</h3>
            <div className="match-score">{awayScore}</div>
            <p className="page-sub">Club à l'extérieur</p>
            <p className="entity-meta">
              Buts : {buteursAway.length ? buteursAway.join(", ") : "—"}
            </p>
          </div>
        </div>

        <div className="form-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate("/matchs")}
          >
            Retour à la page des matchs
          </button>
        </div>
      </section>
    </main>
  );
}
