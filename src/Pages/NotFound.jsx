import { Link } from "react-router-dom";
import "../styles/home.css";

export default function NotFound() {
  return (
    <main className="notfound">
      <h1 className="notfound-code" aria-label="Erreur 404">
        4
        <svg className="notfound-ball" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <polygon points="12,7 16,10 14.5,15 9.5,15 8,10" fill="currentColor" />
        </svg>
        4
      </h1>

      <span className="notfound-card" aria-hidden="true"></span>
      <h2>Hors-jeu !</h2>
      <p>Cette page n’existe pas ou a été déplacée. Retournez sur le terrain.</p>

      <Link to="/" className="btn btn-primary">Retour à l’accueil</Link>
    </main>
  );
}