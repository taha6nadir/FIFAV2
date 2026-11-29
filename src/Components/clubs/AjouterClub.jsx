import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addClub, fetchLeagues, updateClub } from "../../Redux/ActionsCreator";
import "../../styles/home.css";

const emptyForm = {
  name: "",
  abbreviation: "",
  city: "",
  league: "",
  logo: "",
};

const fromClub = (club) => ({
  name: club.name,
  abbreviation: club.abbreviation || "",
  city: club.city || "",
  league: club.league || "",
  logo: club.logo || "",
});

export default function AjouterClub({ club }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { leagues, loading: leaguesLoading, error: leaguesError } = useSelector(
    (state) => state.league
  );
  const isEdit = Boolean(club);
  const [form, setForm] = useState(club ? fromClub(club) : emptyForm);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    dispatch(fetchLeagues());
  }, [dispatch]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name.trim()) {
      setFormError("Le nom du club est obligatoire.");
      return;
    }
    if (!form.league) {
      setFormError("Veuillez sélectionner un championnat.");
      return;
    }

    const league = leagues.find((item) => (item.slug || item.name) === form.league);
    const mapped = {
      name: form.name.trim(),
      abbreviation: form.abbreviation.trim().toUpperCase(),
      city: form.city.trim(),
      league: form.league,
      country: league?.country || "",
      logo: form.logo.trim(),
      players: club?.players ?? 0,
      matchsJoues: club?.matchsJoues ?? 0,
      matchsGagnes: club?.matchsGagnes ?? 0,
    };

    dispatch(
      isEdit
        ? updateClub({ ...club, ...mapped })
        : addClub({ id: Date.now(), ...mapped })
    );
    navigate("/clubs");
  };

  return (
    <main className="container">
      <div className="page-head">
        <h1>{isEdit ? "Modifier un club" : "Ajouter un club"}</h1>
        <p className="page-sub">
          {isEdit ? "Modifiez les informations du club." : "Créez un nouveau club."}
        </p>
      </div>

      <section className="card form-page">
        <form onSubmit={handleSubmit} noValidate>
          {formError && (
            <div className="alert alert-error" role="alert">{formError}</div>
          )}

          <div className="field">
            <label htmlFor="club-name">Nom</label>
            <input
              id="club-name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
            />
          </div>

          <div className="form-grid">
            <div className="field">
              <label htmlFor="club-abbreviation">Abréviation</label>
              <input
                id="club-abbreviation"
                name="abbreviation"
                type="text"
                value={form.abbreviation}
                onChange={handleChange}
              />
            </div>
            <div className="field">
              <label htmlFor="club-city">Ville</label>
              <input
                id="club-city"
                name="city"
                type="text"
                value={form.city}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="club-league">Championnat</label>
            <select
              id="club-league"
              name="league"
              value={form.league}
              onChange={handleChange}
            >
              <option value="">— Choisir un championnat —</option>
              {leagues.map((league) => (
                <option key={league.id} value={league.slug || league.name}>
                  {league.name}
                </option>
              ))}
            </select>
            {leaguesLoading && (
              <p className="page-sub">Chargement des championnats...</p>
            )}
            {leaguesError && (
              <p className="alert alert-error">{leaguesError}</p>
            )}
            {!leaguesLoading && !leaguesError && leagues.length === 0 && (
              <p className="alert alert-error">Aucun championnat disponible.</p>
            )}
          </div>

          <div className="field">
            <label htmlFor="club-logo">Logo (URL)</label>
            <input
              id="club-logo"
              name="logo"
              type="text"
              value={form.logo}
              onChange={handleChange}
            />
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate("/clubs")}
            >
              Retour à la page des clubs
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
