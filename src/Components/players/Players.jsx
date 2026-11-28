import { players } from "../../mockData";
import "../../styles/home.css";

export default function Players() {
  return (
    <main className="container">
      <div className="page-head">
        <h1>Joueurs</h1>
        <p className="page-sub">L’effectif suivi cette saison.</p>
      </div>

      <div className="grid">
        {players.map((player) => (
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
