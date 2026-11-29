import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { fetchclubs, fetchLeagues } from "../../Redux/ActionsCreator";
import ListToolbar from "../common/ListToolbar";
import Loader from "../common/Loader";
import { sortBy } from "../common/sortUtils";
import "../../styles/home.css";

export default function Clubs() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { clubs, loading, error } = useSelector((state) => state.clubs);
  const leagues = useSelector((state) => state.league.leagues);
  const [search, setSearch] = useState("");
  const [league, setLeague] = useState("");
  const [minPlayers, setMinPlayers] = useState("");
  const [sort, setSort] = useState("");

  useEffect(() => {
    dispatch(fetchclubs());
    dispatch(fetchLeagues());
  }, [dispatch]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    const result = clubs.filter((club) => {
      const matchesSearch =
        !query ||
        [club.name, club.city]
          .some((value) => String(value ?? "").toLowerCase().includes(query));
      return (
        matchesSearch &&
        (!league || club.league === league) &&
        (!minPlayers || (Number(club.players) || 0) >= Number(minPlayers))
      );
    });
    return sortBy(result, sort, {
      name: (club) => club.name,
      players: (club) => Number(club.players) || 0,
      matchs: (club) => Number(club.matchsJoues) || 0,
    });
  }, [clubs, search, league, minPlayers, sort]);

  const reset = () => {
    setSearch("");
    setLeague("");
    setMinPlayers("");
    setSort("");
  };

  return (
    <main className="container">
      <div className="page-head">
        <h1>Clubs</h1>
        <p className="page-sub">{clubs.length} clubs créés.</p>
        <div className="page-actions">
          <Link to="/clubs/ajouter" className="btn btn-primary">
            Ajouter un club
          </Link>
        </div>
      </div>

      {loading && <Loader />}
      {error && <p className="alert alert-error">{error}</p>}

      <ListToolbar
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder="Rechercher un club..."
        filters={[
          {
            name: "league",
            label: "Championnat",
            value: league,
            options: [
              { value: "", label: "Tous les championnats" },
              ...leagues.map((item) => ({
                value: item.slug || item.name,
                label: item.name,
              })),
            ],
          },
          {
            name: "players",
            label: "Nombre de joueurs",
            value: minPlayers,
            options: [
              { value: "", label: "Tous les clubs" },
              { value: "10", label: "10 joueurs ou plus" },
              { value: "20", label: "20 joueurs ou plus" },
              { value: "25", label: "25 joueurs ou plus" },
            ],
          },
        ]}
        onFilterChange={(name, value) => {
          if (name === "league") setLeague(value);
          if (name === "players") setMinPlayers(value);
        }}
        sort={sort}
        onSortChange={setSort}
        sortOptions={[
          { value: "", label: "Trier par..." },
          { value: "name:asc", label: "Nom (A → Z)" },
          { value: "name:desc", label: "Nom (Z → A)" },
          { value: "players:desc", label: "Joueurs (décroissant)" },
          { value: "matchs:desc", label: "Matchs joués" },
        ]}
        onReset={reset}
        count={filtered.length}
        total={clubs.length}
      />

      {filtered.length === 0 ? (
        <p className="empty-state">Aucun club ne correspond à votre recherche.</p>
      ) : (
        <div className="grid">
          {filtered.map((club) => (
            <article className="card entity-card" key={club.id}>
              {club.logo && <img className="club-logo" src={club.logo} alt={`Logo ${club.name}`} />}
              <h3 className="entity-title">{club.name}</h3>
              <div className="entity-actions">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => navigate(`/clubs/${club.id}`)}
                >
                  Détails
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => navigate(`/clubs/${club.id}/modifier`)}
                >
                  Modifier
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
