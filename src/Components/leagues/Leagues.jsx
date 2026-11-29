import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { fetchLeagues } from "../../Redux/ActionsCreator";
import Loader from "../common/Loader";
import "../../styles/home.css";

export default function Leagues() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { leagues, loading, error } = useSelector((state) => state.league);

  useEffect(() => {
    dispatch(fetchLeagues());
  }, [dispatch]);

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

      <div className="grid">
        {leagues.map((league) => (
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
    </main>
  );
}
