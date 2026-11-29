import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import AjouterMatch from "./AjouterMatch";
import "../../styles/home.css";

export default function ModifierMatch() {
  const { id } = useParams();
  const navigate = useNavigate();
  const matchs = useSelector((state) => state.match.matchs);
  const match = matchs.find((item) => item.id === Number(id));

  if (!match) {
    return (
      <main className="container">
        <div className="page-head">
          <h1>Modifier un match</h1>
        </div>
        <section className="card">
          <p className="alert alert-error">Match introuvable.</p>
          <div className="form-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate("/matchs")}
            >
              Retour à la page des matchs
            </button>
          </div>
        </section>
      </main>
    );
  }

  return <AjouterMatch match={match} />;
}
