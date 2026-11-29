import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addPlayer, fetchclubs, updatePlayer } from "../../Redux/ActionsCreator";
import "../../styles/home.css";

const emptyForm = {
  name: "",
  age: "",
  country: "",
  club: "",
  position: "",
  number: "",
  photo: "",
  matchsJoues: 0,
  buts: 0,
};

const fromPlayer = (player) => ({
  name: player.name,
  age: player.age ?? "",
  country: player.country || "",
  club: player.club || "",
  position: player.position || "",
  number: player.number ?? "",
  photo: player.photo || "",
  matchsJoues: player.matchsJoues ?? 0,
  buts: player.buts ?? 0,
});

export default function AjouterPlayer({ player }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { clubs, loading: clubsLoading, error: clubsError } = useSelector(
    (state) => state.clubs
  );
  const isEdit = Boolean(player);
  const [form, setForm] = useState(player ? fromPlayer(player) : emptyForm);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    dispatch(fetchclubs());
  }, [dispatch]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name.trim()) {
      setFormError("Le nom du joueur est obligatoire.");
      return;
    }
    if (!form.club) {
      setFormError("Veuillez sélectionner un club.");
      return;
    }

    const club = clubs.find((item) => item.name === form.club);
    const mapped = {
      name: form.name.trim(),
      age: Number(form.age) || 0,
      country: form.country.trim() || club?.country || "",
      club: form.club,
      position: form.position.trim(),
      number: form.number === "" ? "" : Number(form.number),
      photo: form.photo.trim(),
      matchsJoues: Number(form.matchsJoues) || 0,
      buts: Number(form.buts) || 0,
    };

    dispatch(isEdit ? updatePlayer({ ...player, ...mapped }) : addPlayer({ id: Date.now(), ...mapped }));
    navigate("/players");
  };

  return (
    <main className="container">
      <div className="page-head">
        <h1>{isEdit ? "Modifier un joueur" : "Ajouter un joueur"}</h1>
        <p className="page-sub">
          {isEdit ? "Modifiez les informations du joueur." : "Créez un nouveau joueur."}
        </p>
      </div>

      <section className="card form-page">
        <form onSubmit={handleSubmit} noValidate>
          {formError && (
            <div className="alert alert-error" role="alert">{formError}</div>
          )}

          <div className="field">
            <label htmlFor="player-name">Nom</label>
            <input
              id="player-name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
            />
          </div>

          <div className="form-grid">
            <div className="field">
              <label htmlFor="player-country">Pays d'origine</label>
              <input
                id="player-country"
                name="country"
                type="text"
                value={form.country}
                onChange={handleChange}
              />
            </div>
            <div className="field">
              <label htmlFor="player-club">Club</label>
              <select
                id="player-club"
                name="club"
                value={form.club}
                onChange={handleChange}
              >
                <option value="">— Choisir un club —</option>
                {clubs.map((club) => (
                  <option key={club.id} value={club.name}>
                    {club.name}
                  </option>
                ))}
              </select>
              {clubsLoading && <p className="page-sub">Chargement des clubs...</p>}
              {clubsError && <p className="alert alert-error">{clubsError}</p>}
              {!clubsLoading && !clubsError && clubs.length === 0 && (
                <p className="alert alert-error">Aucun club disponible.</p>
              )}
            </div>
          </div>

          <div className="form-grid">
            <div className="field">
              <label htmlFor="player-position">Position</label>
              <input
                id="player-position"
                name="position"
                type="text"
                value={form.position}
                onChange={handleChange}
              />
            </div>
            <div className="field">
              <label htmlFor="player-number">Numéro</label>
              <input
                id="player-number"
                name="number"
                type="number"
                min="0"
                value={form.number}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-grid">
            <div className="field">
              <label htmlFor="player-age">Âge</label>
              <input
                id="player-age"
                name="age"
                type="number"
                min="0"
                value={form.age}
                onChange={handleChange}
              />
            </div>
            <div className="field">
              <label htmlFor="player-photo">Photo (URL)</label>
              <input
                id="player-photo"
                name="photo"
                type="text"
                value={form.photo}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-grid">
            <div className="field">
              <label htmlFor="player-matchs">Matchs joués</label>
              <input
                id="player-matchs"
                name="matchsJoues"
                type="number"
                min="0"
                value={form.matchsJoues}
                onChange={handleChange}
              />
            </div>
            <div className="field">
              <label htmlFor="player-buts">Buts</label>
              <input
                id="player-buts"
                name="buts"
                type="number"
                min="0"
                value={form.buts}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate("/players")}
            >
              Retour à la page des joueurs
            </button>
            <button type="submit" className="btn btn-primary">
              {isEdit ? "Enregistrer" : "Ajouter"}
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
