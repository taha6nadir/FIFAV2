import MatchCard from "./MatchCard";
import { matches } from "../../mockData";
import "../../styles/home.css";

export default function Matchs() {
  return (
    <main className="container">
      <div className="page-head">
        <h1>Matchs</h1>
        <p className="page-sub">Résultats et rencontres à venir de la saison.</p>
      </div>

      <div className="match-list">
        {matches.map((match) => (
          <MatchCard key={match.id} match={match} />
        ))}
      </div>
    </main>
  );
}
