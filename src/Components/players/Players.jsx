import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { fetchclubs } from "../../Redux/ActionsCreator";
import ListToolbar from "../common/ListToolbar";
import Loader from "../common/Loader";
import PlayerAvatar from "../common/PlayerAvatar";
import { sortBy } from "../common/sortUtils";
import "../../styles/home.css";

export default function Players() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { players, loading, error } = useSelector((state) => state.players);
  const clubs = useSelector((state) => state.clubs.clubs);
  const [search, setSearch] = useState("");
  const [club, setClub] = useState("");
  const [position, setPosition] = useState("");
  const [sort, setSort] = useState("");

  useEffect(() => {
    dispatch(fetchclubs());
  }, [dispatch]);

  const positions = useMemo(
    () => [...new Set(players.map((player) => player.position))].filter(Boolean).sort(),
    [players]
  );

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    const result = players.filter((player) => {
      const matchesSearch =
        !query ||
        [player.name, player.club]
          .some((value) => String(value ?? "").toLowerCase().includes(query));
      return (
        matchesSearch &&
        (!club || player.club === club) &&
        (!position || player.position === position)
      );
    });
    return sortBy(result, sort, {
      name: (player) => player.name,
      number: (player) => Number(player.number) || 0,
      matchs: (player) => Number(player.matchsJoues) || 0,
      buts: (player) => Number(player.buts) || 0,
    });
  }, [players, search, club, position, sort]);

  const reset = () => {
    setSearch("");
    setClub("");
    setPosition("");
    setSort("");
  };

  const handleFilterChange = (name, value) => {
    if (name === "club") setClub(value);
    if (name === "position") setPosition(value);
  };

  return (
    <main className="container">
      <div className="page-head">
        <h1>Joueurs</h1>
        <p className="page-sub">{players.length} joueurs créés.</p>
        <div className="page-actions">
          <Link to="/players/ajouter" className="btn btn-primary">
            Ajouter un joueur
          </Link>
        </div>
      </div>

      {loading && <Loader />}
      {error && <p className="alert alert-error">{error}</p>}

      <ListToolbar
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder="Rechercher un joueur..."
        filters={[
          {
            name: "club",
            label: "Club",
            value: club,
            options: [
              { value: "", label: "Tous les clubs" },
              ...clubs.map((item) => ({ value: item.name, label: item.name })),
            ],
          },
          {
            name: "position",
            label: "Position",
            value: position,
            options: [
              { value: "", label: "Toutes les positions" },
              ...positions.map((item) => ({ value: item, label: item })),
            ],
          },
        ]}
        onFilterChange={handleFilterChange}
        sort={sort}
        onSortChange={setSort}
        sortOptions={[
          { value: "", label: "Trier par..." },
          { value: "name:asc", label: "Nom (A → Z)" },
          { value: "name:desc", label: "Nom (Z → A)" },
          { value: "number:asc", label: "Numéro (croissant)" },
          { value: "matchs:desc", label: "Matchs joués" },
          { value: "buts:desc", label: "Buts" },
        ]}
        onReset={reset}
        count={filtered.length}
        total={players.length}
      />

      {filtered.length === 0 ? (
        <p className="empty-state">Aucun joueur ne correspond à votre recherche.</p>
      ) : (
        <div className="grid">
          {filtered.map((player) => (
            <article className="card entity-card" key={player.id}>
              <PlayerAvatar player={player} />
              <h3 className="entity-title">{player.name}</h3>
              <div className="row row-between">
                <span className="badge">{player.position || "—"}</span>
                <span>N° {player.number || "—"}</span>
              </div>
              <div className="entity-actions">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => navigate(`/players/${player.id}`)}
                >
                  Détails
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => navigate(`/players/${player.id}/modifier`)}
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
