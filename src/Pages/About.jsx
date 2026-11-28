import "../styles/home.css";

export default function About() {
  return (
    <main className="container about">
      <h1>À propos</h1>

      <div className="card about-card">
        <p>
          FIFA Manager est une application web destinée à une fédération de football.
          Elle centralise la gestion des compétitions de la saison : championnats,
          clubs, joueurs et matchs.
        </p>
        <p>
          Les administrateurs peuvent consulter les informations, ajouter et modifier
          les équipes, gérer les effectifs, programmer les rencontres et enregistrer
          les scores une fois les matchs terminés.
        </p>
      </div>

      <section className="about-section">
        <h2 className="section-title">Fonctionnalités</h2>
        <div className="feature-grid">
          <article className="feature">
            <div className="feature-num">01</div>
            <h3>Championnats</h3>
            <p>Créer, modifier et consulter les ligues et leurs statistiques.</p>
          </article>
          <article className="feature">
            <div className="feature-num">02</div>
            <h3>Clubs</h3>
            <p>Gérer les équipes, leur logo, leur ville et leur championnat.</p>
          </article>
          <article className="feature">
            <div className="feature-num">03</div>
            <h3>Joueurs</h3>
            <p>Suivre l’effectif de chaque club : poste, âge et numéro de maillot.</p>
          </article>
          <article className="feature">
            <div className="feature-num">04</div>
            <h3>Matchs</h3>
            <p>Programmer les rencontres et enregistrer scores et buteurs.</p>
          </article>
          <article className="feature">
            <div className="feature-num">05</div>
            <h3>Authentification</h3>
            <p>Inscription, connexion et déconnexion des administrateurs.</p>
          </article>
        </div>
      </section>

      <section className="about-section">
        <h2 className="section-title">Technologies</h2>
        <ul className="tech-list">
          <li>React 18</li>
          <li>Redux</li>
          <li>Redux Thunk</li>
          <li>React Router</li>
          <li>HTML et CSS</li>
        </ul>
      </section>

      <section className="about-section">
        <h2 className="section-title">Le projet</h2>
        <div className="card">
          <dl className="team-list">
            <dt>Réalisé par</dt>
            <dd>Taha</dd>
            <dt>Formatrice</dt>
            <dd>Hafsa Mhand Ouammi</dd>
            <dt>Filière</dt>
            <dd>DEVOWFS, 2ème année</dd>
            <dt>Module</dt>
            <dd>M204, Développer en FrontEnd</dd>
            <dt>Établissement</dt>
            <dd>OFPPT, ISMO Tétouan</dd>
          </dl>
        </div>
      </section>
    </main>
  );
}