import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { fetchLeagues } from "../../Redux/ActionsCreator";
import ListToolbar from "../common/ListToolbar";
import Loader from "../common/Loader";
import { sortBy } from "../common/sortUtils";
import "../../styles/home.css";

export default function Leagues() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { leagues, loading, error } = useSelector((state) => state.league);
  const [search, setSearch] = useState("");
  const [country, setCountry] = useState("");
  const [status, setStatus] = useState("");
  const [sort, setSort] = useState("");

  useEffect(() => {
    dispatch(fetchLeagues());
  }, [dispatch]);

  const countries = useMemo(
    () => [...new Set(leagues.map((league) => league.country))].filter(Boolean).sort(),
    [leagues]
  );

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    const result = leagues.filter((league) => {
      const matchesSearch =
        !query ||
        [league.name, league.country, league.season]
          .some((value) => String(value ?? "").toLowerCase().includes(query));
      return (
        matchesSearch &&
        (!country || league.country === country) &&
        (!status || league.status === status)
      );
    });
    return sortBy(result, sort, {
      name: (league) => league.name,
      country: (league) => league.country,
      clubs: (league) => league.statistics?.clubs ?? 0,
    });
  }, [leagues, search, country, status, sort]);

  const reset = () => {
    setSearch("");
    setCountry("");
    setStatus("");
    setSort("");
  };

  const handleFilterChange = (name, value) => {
    if (name === "country") setCountry(value);
    if (name === "status") setStatus(value);
  };

  return (
    <main className="container">
      <div className="page-head">
        <h1>Championnats</h1>
        <p className="page-sub">
          {leagues.length} championnats suivis pour la saison 2026/2027.
        </p>
        <div className="page-actions">
          <Link to="/leagues/ajouter" className="btn btn-primary">
            Ajouter un championnat
          </Link>
        </div>
      </div>

      {loading && <Loader />}
      {error && <p className="alert alert-error">{error}</p>}

      <ListToolbar
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder="Rechercher un championnat..."
        filters={[
          {
            name: "country",
            label: "Pays",
            value: country,
            options: [
              { value: "", label: "Tous les pays" },
              ...countries.map((item) => ({ value: item, label: item })),
            ],
          },
          {
            name: "status",
            label: "Statut",
            value: status,
            options: [
              { value: "", label: "Tous les statuts" },
              { value: "active", label: "Actif" },
              { value: "inactive", label: "Inactif" },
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
          { value: "country:asc", label: "Pays (A → Z)" },
          { value: "clubs:desc", label: "Nombre de clubs" },
        ]}
        onReset={reset}
        count={filtered.length}
        total={leagues.length}
      />

      {filtered.length === 0 ? (
        <p className="empty-state">Aucun championnat ne correspond à votre recherche.</p>
      ) : (
        <div className="grid">
          {filtered.map((league) => (
            <article className="card entity-card" key={league.id}>
              <h3 className="entity-title">{league.name}</h3>
              <p className="entity-meta">{league.country}</p>
              <div className="row row-between">
                <span className="badge badge-ok">{league.season}</span>
              </div>
              <div className="entity-actions">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => navigate(`/leagues/${league.id}`)}
                >
                  Détails
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => navigate(`/leagues/${league.id}/modifier`)}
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
