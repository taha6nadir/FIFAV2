import { useDispatch } from "react-redux";
import { NavLink, useNavigate } from "react-router-dom";
import { logout } from "../../Redux/ActionsCreator";
import "../../styles/common.css";

export function NavBar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function handleLogout() {
    dispatch(logout());
    navigate("/login", { replace: true });
  }
  return (
    <header className="navbar">
      <nav className="navbar-inner" aria-label="Navigation principale">
        <div className="navbar-left">
          <NavLink to="/" end className="navbar-brand">
            <svg className="navbar-logo" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
              <polygon points="12,7 16,10 14.5,15 9.5,15 8,10" fill="currentColor" />
            </svg>
            FIFA Manager
          </NavLink>

          <ul className="navbar-links">
            <li><NavLink to="/" className="navbar-link">Accueil</NavLink></li>
            <li><NavLink to="/about" className="navbar-link">À propos</NavLink></li>
            <li><NavLink to="/leagues" className="navbar-link">Championnats</NavLink></li>
            <li><NavLink to="/clubs" className="navbar-link">Clubs</NavLink></li>
            <li><NavLink to="/matchs" className="navbar-link">Matchs</NavLink></li>
            <li><NavLink to="/players" className="navbar-link">Joueurs</NavLink></li>
          </ul>
        </div>

        <button type="button" className="btn navbar-logout" onClick={handleLogout}>
          Déconnexion
        </button>
      </nav>
    </header>
  );
}