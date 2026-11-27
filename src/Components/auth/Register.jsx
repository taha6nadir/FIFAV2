import { useState } from "react";
import { Link } from "react-router-dom";
import "../../styles/auth.css";

export default function Register() {
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");


  const handleSubmit = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError("Les mots de passe ne correspondent pas.");
      return;
    } else {
      // TODO (Redux) : dispatch(register(user)) puis navigate("/login")
      setError("");
      }
    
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
        <h1>Inscription</h1>
        <p className="auth-sub">Créez votre compte administrateur.</p>

        {error && <div className="alert alert-error" role="alert">{error}</div>}

        <div className="form-grid">
          <div className="field">
            <label htmlFor="nom">Nom</label>
            <input id="nom" name="nom" type="text" autoComplete="family-name" value={nom} onChange={(e) => setNom(e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="prenom">Prénom</label>
            <input id="prenom" name="prenom" type="text" autoComplete="given-name" value={prenom} onChange={(e) => setPrenom(e.target.value)} />
          </div>
        </div>

        <div className="field">
          <label htmlFor="username">Nom d’utilisateur</label>
          <input id="username" name="username" type="text" autoComplete="username" value={username} onChange={(e) => setUsername(e.target.value)} />
        </div>

        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>

        <div className="form-grid">
          <div className="field">
            <label htmlFor="password">Mot de passe</label>
            <input id="password" name="password" type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="confirmPassword">Confirmation</label>
            <input id="confirmPassword" name="confirmPassword" type="password" autoComplete="new-password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
          </div>
        </div>

        <button type="submit" className="btn btn-primary btn-block">S’inscrire</button>

        <p className="auth-switch">
          Déjà inscrit ? <Link to="/login">Se connecter</Link>
        </p>
      </form>
    </section>
    </main>
  );
}