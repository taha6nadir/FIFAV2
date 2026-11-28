import { leagues } from "../../mockData";
import "../../styles/home.css";

export default function Leagues() {
  return (
    <main className="container">
      <div className="page-head">
        <h1>Championnats</h1>
        <p className="page-sub">Les compétitions suivies pour la saison 2026/2027.</p>
      </div>

      <div className="grid">
        {leagues.map((league) => (
          <article className="card entity-card" key={league.id}>
            <h3 className="entity-title">{league.name}</h3>
            <p className="entity-meta">{league.country}</p>
            <div className="row row-between">
              <span className="badge badge-ok">{league.season}</span>
              <span>{league.clubs} clubs</span>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
