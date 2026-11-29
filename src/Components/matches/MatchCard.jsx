import "../../styles/home.css";

export default function MatchCard({ match, homeLogo, awayLogo }) {
  const score = match.status === "à venir"
    ? "vs"
    : `${match.homeScore ?? 0} - ${match.awayScore ?? 0}`;

  return (
    <article className="match-card">
      <div className="match-main">
        <div className="match-team match-team-home">
          {homeLogo && <img className="match-logo" src={homeLogo} alt="" />}
          {match.homeClub}
        </div>
        <div className="match-center">
          <span className="match-vs">{score}</span>
          <span className="match-date">{match.date}{match.time ? ` ${match.time}` : ""}</span>
        </div>
        <div className="match-team match-team-away">
          {match.awayClub}
          {awayLogo && <img className="match-logo" src={awayLogo} alt="" />}
        </div>
      </div>
      <div className="match-foot">
        <span className="match-league">{match.leagueName || match.league}</span>
        <span className={`badge ${match.status === "terminé" ? "badge-ok" : match.status === "en cours" ? "badge-warn" : ""}`}>
          {match.status}
        </span>
      </div>
    </article>
  );
}
