import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import PlayerAvatar from "../common/PlayerAvatar";
import "../../styles/home.css";

export default function PlayerDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const players = useSelector((state) => state.players.players);
  const player = players.find((item) => item.id === Number(id));

  if (!player) {
    return (
      <main className="container">
        <div className="page-head">
          <h1>Détails du joueur</h1>
        </div>
        <section className="card">
          <p className="alert alert-error">Joueur introuvable.</p>
          <div className="form-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate("/players")}
            >
              Retour à la page des joueurs
            </button>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="container">
      <div className="page-head">
        <h1>{player.name}</h1>
        <p className="page-sub">Détails du joueur</p>
      </div>

      <section className="card">
        <div className="row">
          <PlayerAvatar player={player} large />
          <div>
            <h2>{player.name}</h2>
            <p className="entity-meta">Âge : {player.age || "—"}</p>
            <p className="entity-meta">{player.country || "—"}</p>
            <p className="page-sub">Club : {player.club || "—"}</p>
            <div className="row row-between">
              <span className="badge">{player.position || "—"}</span>
              <span>N° {player.number || "—"}</span>
            </div>
          </div>
        </div>

        <div className="stats-grid details-stats">
          <div className="stat-card">
            <div className="stat-value">{player.matchsJoues ?? 0}</div>
            <div className="stat-label">Matchs joués</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{player.buts ?? 0}</div>
            <div className="stat-label">Buts</div>
          </div>
        </div>

        <div className="form-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate("/players")}
          >
            Retour à la page des joueurs
          </button>
        </div>
      </section>
    </main>
  );
}
