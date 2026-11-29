import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addLeague, updateLeague } from "../../Redux/ActionsCreator";
import "../../styles/home.css";

const emptyForm = {
  name: "",
  country: "",
  season: "",
  year: "",
  matchs: 0,
  clubs: 0,
  status: "active",
};

const fromLeague = (league) => ({
  name: league.name,
  country: league.country,
  season: league.season,
  year: league.year ?? "",
  matchs: league.statistics?.matchs ?? 0,
  clubs: league.statistics?.clubs ?? 0,
  status: league.status,
});

export default function AjouterLeague({ league }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isEdit = Boolean(league);
  const [form, setForm] = useState(league ? fromLeague(league) : emptyForm);
  const [formError, setFormError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name.trim()) {
      setFormError("Le nom du championnat est obligatoire.");
      return;
    }

    const mapped = {
      name: form.name.trim(),
      country: form.country.trim(),
      season: form.season.trim(),
      year: form.year === "" ? null : Number(form.year),
      statistics: {
        matchs: Number(form.matchs) || 0,
        clubs: Number(form.clubs) || 0,
      },
      status: form.status,
    };

    dispatch(
      isEdit
        ? updateLeague({ ...league, ...mapped })
        : addLeague({ id: Date.now(), ...mapped })
    );
    navigate("/leagues");
  };

  return (
    <main className="container">
      <div className="page-head">
        <h1>{isEdit ? "Modifier un championnat" : "Ajouter un championnat"}</h1>
        <p className="page-sub">
          {isEdit
            ? "Modifiez les informations du championnat."
            : "Créez un nouveau championnat."}
        </p>
      </div>

      <section className="card form-page">
        <form onSubmit={handleSubmit} noValidate>
          {formError && (
            <div className="alert alert-error" role="alert">{formError}</div>
          )}

          <div className="field">
            <label htmlFor="league-name">Nom</label>
            <input
              id="league-name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
            />
          </div>

          <div className="form-grid">
            <div className="field">
              <label htmlFor="league-country">Pays</label>
              <input
                id="league-country"
                name="country"
                type="text"
                value={form.country}
                onChange={handleChange}
              />
            </div>
            <div className="field">
              <label htmlFor="league-season">Saison</label>
              <input
                id="league-season"
                name="season"
                type="text"
                value={form.season}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-grid">
            <div className="field">
              <label htmlFor="league-year">Année</label>
              <input
                id="league-year"
                name="year"
                type="number"
                min="0"
                value={form.year}
                onChange={handleChange}
              />
            </div>
            <div className="field">
              <label htmlFor="league-status">Statut</label>
              <select
                id="league-status"
                name="status"
                value={form.status}
                onChange={handleChange}
              >
                <option value="active">Actif</option>
                <option value="inactive">Inactif</option>
              </select>
            </div>
          </div>

          <div className="form-grid">
            <div className="field">
              <label htmlFor="league-matchs">Matchs</label>
              <input
                id="league-matchs"
                name="matchs"
                type="number"
                min="0"
                value={form.matchs}
                onChange={handleChange}
              />
            </div>
            <div className="field">
              <label htmlFor="league-clubs">Clubs</label>
              <input
                id="league-clubs"
                name="clubs"
                type="number"
                min="0"
                value={form.clubs}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate("/leagues")}
            >
              Retour à la page des championnats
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
