import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import "../../styles/home.css";

export default function LeagueDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const leagues = useSelector((state) => state.league.leagues);
  const league = leagues.find((item) => item.id === Number(id));

  if (!league) {
    return (
      <main className="container">
        <div className="page-head">
          <h1>Détails du championnat</h1>
        </div>
        <section className="card">
          <p className="alert alert-error">Championnat introuvable.</p>
          <div className="form-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate("/leagues")}
            >
              Retour à la page des championnats
            </button>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="container">
      <div className="page-head">
        <h1>{league.name}</h1>
        <p className="page-sub">Détails du championnat</p>
      </div>

      <section className="card">
        <div className="row row-between">
          <h2>{league.name}</h2>
          <span className={`badge ${league.status === "active" ? "badge-ok" : "badge-warn"}`}>
            {league.status === "active" ? "Actif" : "Inactif"}
          </span>
        </div>

        <p className="entity-meta">Pays : {league.country}</p>
        <p className="page-sub">Saison : {league.season} — {league.year ?? "—"}</p>

        <div className="stats-grid details-stats">
          <div className="stat-card">
            <div className="stat-value">{league.statistics?.matchs ?? 0}</div>
            <div className="stat-label">Matchs</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{league.statistics?.clubs ?? 0}</div>
            <div className="stat-label">Clubs</div>
          </div>
        </div>

        <div className="form-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate("/leagues")}
          >
            Retour à la page des championnats
          </button>
        </div>
      </section>
    </main>
  );
}
