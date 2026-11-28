import { Link } from "react-router-dom";
import "../../styles/common.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <div className="footer-brand">
            <svg className="footer-logo" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
              <polygon points="12,7 16,10 14.5,15 9.5,15 8,10" fill="currentColor" />
            </svg>
            FIFA Manager
          </div>
          <p className="footer-text">
            Gestion des championnats, des clubs, des joueurs et des matchs de la saison.
          </p>
        </div>

        <nav className="footer-col" aria-label="Pages du site">
          <h2 className="footer-title">Navigation</h2>
          <ul className="footer-links">
            <li><Link to="/">Accueil</Link></li>
            <li><Link to="/leagues">Championnats</Link></li>
            <li><Link to="/clubs">Clubs</Link></li>
            <li><Link to="/matchs">Matchs</Link></li>
            <li><Link to="/players">Joueurs</Link></li>
          </ul>
        </nav>

        <div className="footer-col">
          <h2 className="footer-title">Projet</h2>
          <p>
            Module M204, Développer en FrontEnd<br />
            OFPPT, année 2026/2027
          </p>
        </div>
      </div>

      <div className="footer-bottom">© 2026 FIFA Manager. TP9 réalisé avec React et Redux.</div>
    </footer>
  );
}