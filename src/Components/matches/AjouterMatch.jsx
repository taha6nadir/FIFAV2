import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  addMatch,
  fetchclubs,
  fetchLeagues,
  updateMatch,
} from "../../Redux/ActionsCreator";
import "../../styles/home.css";

const emptyForm = {
  league: "",
  homeClub: "",
  awayClub: "",
  date: "",
  time: "",
  status: "à venir",
  homeScore: 0,
  awayScore: 0,
  duree: 0,
  buteursHome: "",
  buteursAway: "",
};

const fromMatch = (match) => ({
  ...emptyForm,
  league: match.league || "",
  homeClub: match.homeClub || "",
  awayClub: match.awayClub || "",
  date: match.date || "",
  time: match.time || "",
  status: match.status || "à venir",
  homeScore: match.homeScore ?? 0,
  awayScore: match.awayScore ?? 0,
  duree: match.duree ?? 0,
  buteursHome: (match.buteursHome ?? []).join(", "),
  buteursAway: (match.buteursAway ?? []).join(", "),
});

const parseButeurs = (value) =>
  value.split(",").map((name) => name.trim()).filter(Boolean);

export default function AjouterMatch({ match }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const leagues = useSelector((state) => state.league.leagues);
  const clubs = useSelector((state) => state.clubs.clubs);
  const isEdit = Boolean(match);
  const [form, setForm] = useState(match ? fromMatch(match) : emptyForm);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    dispatch(fetchLeagues());
    dispatch(fetchclubs());
  }, [dispatch]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    if (name === "league") {
      setForm((current) => ({ ...current, league: value, homeClub: "", awayClub: "" }));
      return;
    }
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.league || !form.homeClub || !form.awayClub || !form.date) {
      setFormError("Renseignez le championnat, les deux clubs et la date.");
      return;
    }
    if (form.homeClub === form.awayClub) {
      setFormError("Les deux clubs doivent être différents.");
      return;
    }

    const league = leagues.find((item) => (item.slug || item.name) === form.league);
    const mapped = {
      name: `${form.homeClub} - ${form.awayClub}`,
      league: form.league,
      leagueName: league?.name || form.league,
      country: league?.country || "",
      homeClub: form.homeClub,
      awayClub: form.awayClub,
      date: form.date,
      time: form.time,
      status: form.status,
      homeScore: isEdit ? Number(form.homeScore) || 0 : 0,
      awayScore: isEdit ? Number(form.awayScore) || 0 : 0,
      duree: isEdit ? Number(form.duree) || 0 : 0,
      buteursHome: isEdit ? parseButeurs(form.buteursHome) : [],
      buteursAway: isEdit ? parseButeurs(form.buteursAway) : [],
      venue: match?.venue || "",
    };

    dispatch(isEdit ? updateMatch({ ...match, ...mapped }) : addMatch({ id: Date.now(), ...mapped }));
    navigate("/matchs");
  };

  const leagueClubs = clubs.filter((club) => club.league === form.league);

  return (
    <main className="container">
      <div className="page-head">
        <h1>{isEdit ? "Modifier un match" : "Ajouter un match"}</h1>
        <p className="page-sub">
          {isEdit ? "Modifiez les informations du match." : "Créez un nouveau match."}
        </p>
      </div>

      <section className="card form-page">
        <form onSubmit={handleSubmit} noValidate>
          {formError && (
            <div className="alert alert-error" role="alert">{formError}</div>
          )}

          <div className="field">
            <label htmlFor="match-league">Championnat</label>
            <select
              id="match-league"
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
          </div>

          <div className="form-grid">
            <div className="field">
              <label htmlFor="match-home">Club à domicile</label>
              <select
                id="match-home"
                name="homeClub"
                value={form.homeClub}
                onChange={handleChange}
                disabled={!form.league}
              >
                <option value="">— Choisir le club à domicile —</option>
                {leagueClubs.map((club) => (
                  <option key={club.id} value={club.name}>
                    {club.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="match-away">Club à l'extérieur</label>
              <select
                id="match-away"
                name="awayClub"
                value={form.awayClub}
                onChange={handleChange}
                disabled={!form.league}
              >
                <option value="">— Choisir le club à l'extérieur —</option>
                {leagueClubs.map((club) => (
                  <option key={club.id} value={club.name}>
                    {club.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-grid">
            <div className="field">
              <label htmlFor="match-date">Date</label>
              <input
                id="match-date"
                name="date"
                type="date"
                value={form.date}
                onChange={handleChange}
              />
            </div>
            <div className="field">
              <label htmlFor="match-time">Heure</label>
              <input
                id="match-time"
                name="time"
                type="time"
                value={form.time}
                onChange={handleChange}
              />
            </div>
          </div>

          {isEdit && (
            <>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="match-home-score">Score domicile</label>
                  <input
                    id="match-home-score"
                    name="homeScore"
                    type="number"
                    min="0"
                    value={form.homeScore}
                    onChange={handleChange}
                  />
                </div>
                <div className="field">
                  <label htmlFor="match-away-score">Score extérieur</label>
                  <input
                    id="match-away-score"
                    name="awayScore"
                    type="number"
                    min="0"
                    value={form.awayScore}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-grid">
                <div className="field">
                  <label htmlFor="match-buteurs-home">Buteurs domicile (séparés par ,)</label>
                  <input
                    id="match-buteurs-home"
                    name="buteursHome"
                    type="text"
                    value={form.buteursHome}
                    onChange={handleChange}
                  />
                </div>
                <div className="field">
                  <label htmlFor="match-buteurs-away">Buteurs extérieur (séparés par ,)</label>
                  <input
                    id="match-buteurs-away"
                    name="buteursAway"
                    type="text"
                    value={form.buteursAway}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="field">
                <label htmlFor="match-duree">Durée jouée (minutes)</label>
                <input
                  id="match-duree"
                  name="duree"
                  type="number"
                  min="0"
                  value={form.duree}
                  onChange={handleChange}
                />
              </div>
            </>
          )}

          <div className="field">
            <label htmlFor="match-status">Statut</label>
            <select
              id="match-status"
              name="status"
              value={form.status}
              onChange={handleChange}
            >
              <option value="à venir">à venir</option>
              <option value="en cours">en cours</option>
              <option value="terminé">terminé</option>
            </select>
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate("/matchs")}
            >
              Retour à la page des matchs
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
