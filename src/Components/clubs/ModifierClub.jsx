import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import AjouterClub from "./AjouterClub";
import "../../styles/home.css";

export default function ModifierClub() {
  const { id } = useParams();
  const navigate = useNavigate();
  const clubs = useSelector((state) => state.clubs.clubs);
  const club = clubs.find((item) => item.id === Number(id));

  if (!club) {
    return (
      <main className="container">
        <div className="page-head">
          <h1>Modifier un club</h1>
        </div>
        <section className="card">
          <p className="alert alert-error">Club introuvable.</p>
          <div className="form-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate("/clubs")}
            >
              Retour à la page des clubs
            </button>
          </div>
        </section>
      </main>
    );
  }

  return <AjouterClub club={club} />;
}
