import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import AjouterLeague from "./AjouterLeague";
import "../../styles/home.css";

export default function ModifierLeague() {
  const { id } = useParams();
  const navigate = useNavigate();
  const leagues = useSelector((state) => state.league.leagues);
  const league = leagues.find((item) => item.id === Number(id));

  if (!league) {
    return (
      <main className="container">
        <div className="page-head">
          <h1>Modifier un championnat</h1>
        </div>
        <section className="card">
          <p className="alert alert-error">Championnat introuvable.</p>
          <div className="form-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate("/leagues")}
            >
              Retour à la page des championnats
            </button>
          </div>
        </section>
      </main>
    );
  }

  return <AjouterLeague league={league} />;
}
