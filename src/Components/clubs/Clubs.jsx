
import "../../styles/home.css";

export default function Clubs() {
  return (
    <main className="container">
      <div className="page-head">
        <h1>Clubs</h1>
        <p className="page-sub">Les équipes engagées dans les championnats.</p>
      </div>

      <div className="grid">
        {/* {clubs.map((club) => ( */}
          {/* <article className="card entity-card" key={club.id}> */}
            {/* <h3 className="entity-title">{club.name}</h3> */}
            {/* <p className="entity-meta">{club.city}</p> */}
            <div className="row row-between">
              {/* <span className="badge">{club.league}</span> */}
              {/* <span>{club.players} joueurs</span> */}
            </div>
          {/* </article> */}
        {/* ))} */}
      </div>
    </main>
  );
}
