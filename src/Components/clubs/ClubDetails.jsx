import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { fetchLeagues } from "../../Redux/ActionsCreator";
import "../../styles/home.css";

export default function ClubDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const clubs = useSelector((state) => state.clubs.clubs);
  const players = useSelector((state) => state.players.players);
  const leagues = useSelector((state) => state.league.leagues);

  useEffect(() => {
    dispatch(fetchLeagues());
  }, [dispatch]);

  const club = clubs.find((item) => item.id === Number(id));

  if (!club) {
    return (
      <main className="container">
        <div className="page-head">
          <h1>Détails du club</h1>
        </div>
        <section className="card">
          <p className="alert alert-error">Club introuvable.</p>
          <div className="form-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate("/clubs")}
            >
              Retour à la page des clubs
            </button>
          </div>
        </section>
      </main>
    );
  }

  const league = leagues.find((item) => (item.slug || item.name) === club.league);
  const clubPlayers = players.filter((player) => player.club === club.name);

  return (
    <main className="container">
      <div className="page-head">
        <h1>{club.name}</h1>
        <p className="page-sub">Détails du club</p>
      </div>

      <section className="card">
        <div className="row">
          {club.logo && (
            <img className="club-logo-large" src={club.logo} alt={`Logo ${club.name}`} />
          )}
          <div>
            <h2>{club.name} {club.abbreviation && `(${club.abbreviation})`}</h2>
            <p className="entity-meta">{club.country} — {club.city}</p>
            <p className="page-sub">Championnat : {league?.name || club.league}</p>
          </div>
        </div>

        <div className="stats-grid details-stats">
          <div className="stat-card">
            <div className="stat-value">{club.players ?? 0}</div>
            <div className="stat-label">Joueurs</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{club.matchsJoues ?? 0}</div>
            <div className="stat-label">Matchs joués</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{club.matchsGagnes ?? 0}</div>
            <div className="stat-label">Matchs gagnés</div>
          </div>
        </div>

        <div className="form-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate("/clubs")}
          >
            Retour à la page des clubs
          </button>
        </div>
      </section>

      <h2 className="section-title">Joueurs</h2>
      <div className="grid">
        {clubPlayers.map((player) => (
          <article className="card entity-card" key={player.id}>
            <h3 className="entity-title">{player.name}</h3>
            <p className="entity-meta">{player.club}</p>
            <div className="row row-between">
              <span className="badge">{player.position}</span>
              <span>N° {player.number}</span>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
