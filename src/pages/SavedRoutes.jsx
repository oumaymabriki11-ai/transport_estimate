import { useState, useEffect } from "react";
import { getRoutes, deleteRoute } from "../utils/storage";
import ResultCard from "../components/ResultCard";
import { Link } from "react-router-dom";

function SavedRoutes() {
  const [routes, setRoutes] = useState([]);

  useEffect(() => {
    fetchRoutes();
  }, []);

  const fetchRoutes = async () => {
    const data = await getRoutes();
    setRoutes(data);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Voulez-vous vraiment supprimer cette route ?")) {
      await deleteRoute(id);
      fetchRoutes();
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Routes sauvegardées</h2>
      {routes.length === 0 ? (
        <p>Aucune route enregistrée.</p>
      ) : (
        routes.map((r) => (
          <div key={r.id} className="mb-3">
            <ResultCard route={r} />
            <div className="mb-2">
              <Link to={`/edit/${r.id}`} className="btn btn-warning me-2">
                Modifier
              </Link>
              <button
                className="btn btn-danger"
                onClick={() => handleDelete(r.id)}
              >
                Supprimer
              </button>
            </div>
            <hr />
          </div>
        ))
      )}
    </div>
  );
}

export default SavedRoutes;
