import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { fetchclubs, fetchMatchs } from "../../Redux/ActionsCreator";
import ListToolbar from "../common/ListToolbar";
import Loader from "../common/Loader";
import { sortBy } from "../common/sortUtils";
import "../../styles/home.css";

export default function Matchs() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { matchs, loading, error } = useSelector((state) => state.match);
  const clubs = useSelector((state) => state.clubs.clubs);
  const [search, setSearch] = useState("");
  const [league, setLeague] = useState("");
  const [status, setStatus] = useState("");
  const [sort, setSort] = useState("");

  useEffect(() => {
    dispatch(fetchMatchs());
    dispatch(fetchclubs());
  }, [dispatch]);

  const logosByClub = useMemo(
    () => new Map(clubs.map((club) => [club.name, club.logo])),
    [clubs]
  );

  const leagueOptions = useMemo(() => {
    const options = new Map();
    matchs.forEach((match) => {
      if (match.league) options.set(match.league, match.leagueName || match.league);
    });
    return [...options.entries()].map(([value, label]) => ({ value, label }));
  }, [matchs]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    const result = matchs.filter((match) => {
      const matchesSearch =
        !query ||
        [match.homeClub, match.awayClub]
          .some((value) => String(value ?? "").toLowerCase().includes(query));
      return (
        matchesSearch &&
        (!league || match.league === league) &&
        (!status || match.status === status)
      );
    });
    return sortBy(result, sort, {
      date: (match) => `${match.date ?? ""} ${match.time ?? ""}`,
      home: (match) => match.homeClub,
      away: (match) => match.awayClub,
    });
  }, [matchs, search, league, status, sort]);

  const reset = () => {
    setSearch("");
    setLeague("");
    setStatus("");
    setSort("");
  };

  const handleFilterChange = (name, value) => {
    if (name === "league") setLeague(value);
    if (name === "status") setStatus(value);
  };

  return (
    <main className="container">
      <div className="page-head">
        <h1>Matchs</h1>
        <p className="page-sub">{matchs.length} matchs créés.</p>
        <div className="page-actions">
          <Link to="/matchs/ajouter" className="btn btn-primary">
            Ajouter un match
          </Link>
        </div>
      </div>

      {loading && <Loader />}
      {error && <p className="alert alert-error">{error}</p>}

      <ListToolbar
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder="Rechercher un match..."
        filters={[
          {
            name: "league",
            label: "Championnat",
            value: league,
            options: [
              { value: "", label: "Tous les championnats" },
              ...leagueOptions,
            ],
          },
          {
            name: "status",
            label: "Statut",
            value: status,
            options: [
              { value: "", label: "Tous les statuts" },
              { value: "à venir", label: "à venir" },
              { value: "en cours", label: "en cours" },
              { value: "terminé", label: "terminé" },
            ],
          },
        ]}
        onFilterChange={handleFilterChange}
        sort={sort}
        onSortChange={setSort}
        sortOptions={[
          { value: "", label: "Trier par..." },
          { value: "date:asc", label: "Date (plus proche)" },
          { value: "date:desc", label: "Date (plus récente)" },
          { value: "home:asc", label: "Club à domicile (A → Z)" },
        ]}
        onReset={reset}
        count={filtered.length}
        total={matchs.length}
      />

      {filtered.length === 0 ? (
        <p className="empty-state">Aucun match ne correspond à votre recherche.</p>
      ) : (
        <div className="grid">
          {filtered.map((match) => (
            <article className="card entity-card" key={match.id}>
              <h3 className="entity-title match-card-teams">
                <span className="match-card-team match-card-team-home">
                  {logosByClub.get(match.homeClub) && (
                    <img className="club-logo-inline" src={logosByClub.get(match.homeClub)} alt="" />
                  )}
                  <span className="match-card-name">{match.homeClub}</span>
                </span>
                <span className="match-card-sep">—</span>
                <span className="match-card-team match-card-team-away">
                  <span className="match-card-name">{match.awayClub}</span>
                  {logosByClub.get(match.awayClub) && (
                    <img className="club-logo-inline" src={logosByClub.get(match.awayClub)} alt="" />
                  )}
                </span>
              </h3>
              <span className={`badge ${match.status === "terminé" ? "badge-ok" : match.status === "en cours" ? "badge-warn" : ""}`}>
                {match.status}
              </span>
              {match.status === "terminé" && (
                <p className="match-result">
                  {match.homeScore} - {match.awayScore}
                </p>
              )}
              <div className="entity-actions">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => navigate(`/matchs/${match.id}`)}
                >
                  Détails
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => navigate(`/matchs/${match.id}/modifier`)}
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
