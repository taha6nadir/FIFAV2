import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { store } from "../../Redux/store";
import { login } from "../../Redux/ActionsCreator";
import "../../styles/auth.css";

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(""); // ex: "login ou mot de passe n’est pas valide"

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username || !password) {
      setError("Veuillez remplir tous les champs.");
      return;
    }
    if (!store.getState().user.users.some(user => user.username === username && user.password === password)) {
      setError("Nom d'utilisateur ou mot de passe incorrect.");
      return;
    }
    setError("");
    setUsername("");
    setPassword("");
    dispatch(login(username));
    navigate("/", { replace: true });
  };

  return (
    <main className="auth">
      <aside className="auth-pitch">
        {/* Lignes du terrain */}
        <svg viewBox="0 0 400 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect x="30" y="30" width="340" height="540" />
          <line x1="30" y1="300" x2="370" y2="300" />
          <circle cx="200" cy="300" r="70" />
          <rect x="105" y="30" width="190" height="90" />
          <rect x="105" y="480" width="190" height="90" />
        </svg>
        <div className="auth-pitch-text">
          <div className="auth-brand">FIFA Manager</div>
          <h2>Toute la saison sur un seul terrain.</h2>
          <p>Championnats, clubs, joueurs et matchs : gérez-les au même endroit.</p>
        </div>
      </aside>

      <section className="auth-panel">
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <h1>Connexion</h1>
        <p className="auth-sub">Connectez-vous pour gérer la saison.</p>

        {error && <div className="alert alert-error" role="alert">{error}</div>}

        <div className="field">
          <label htmlFor="username">Nom d’utilisateur</label>
          <input
            id="username" type="text" autoComplete="username"
            value={username} onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="password">Mot de passe</label>
          <input
            id="password" type="password" autoComplete="current-password"
            value={password} onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button type="submit" className="btn btn-primary btn-block">Se connecter</button>

        <p className="auth-switch">
          Si vous n’êtes pas inscrit,<Link to="/register"> inscrivez-vous maintenant !!!</Link>
        </p>
      </form>
    </section>
    </main>
  );
}
