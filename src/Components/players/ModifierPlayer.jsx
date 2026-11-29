import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import AjouterPlayer from "./AjouterPlayer";
import "../../styles/home.css";

export default function ModifierPlayer() {
  const { id } = useParams();
  const navigate = useNavigate();
  const players = useSelector((state) => state.players.players);
  const player = players.find((item) => item.id === Number(id));

  if (!player) {
    return (
      <main className="container">
        <div className="page-head">
          <h1>Modifier un joueur</h1>
        </div>
        <section className="card">
          <p className="alert alert-error">Joueur introuvable.</p>
          <div className="form-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate("/players")}
            >
              Retour à la page des joueurs
            </button>
          </div>
        </section>
      </main>
    );
  }

  return <AjouterPlayer player={player} />;
}
