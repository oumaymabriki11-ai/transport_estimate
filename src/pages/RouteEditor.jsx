import { useState } from "react";
import { getSavedRoutes, updateRoute, deleteRoute } from "../utils/storage";

export default function RouteEditor() {
  const [routes, setRoutes] = useState(getSavedRoutes());
  const [editIndex, setEditIndex] = useState(null);
  const [editData, setEditData] = useState({ depart: "", destination: "", transport: "", hour: 0 });

  const handleEditClick = (index) => {
    setEditIndex(index);
    setEditData({ ...routes[index] });
  };

  const handleSave = () => {
    updateRoute(editIndex, editData);
    setRoutes(getSavedRoutes());
    setEditIndex(null);
  };

  const handleDelete = (index) => {
    deleteRoute(index);
    setRoutes(getSavedRoutes());
    if(editIndex === index) setEditIndex(null);
  };

  return (
    <div className="container mt-4">
      <h1>Edit Routes</h1>
      {routes.map((r, idx) => (
        <div key={idx} className="card mb-3 p-3">
          {editIndex === idx ? (
            <div>
              <input
                type="text"
                value={editData.depart}
                onChange={(e) => setEditData({ ...editData, depart: e.target.value })}
                placeholder="Depart"
              />
              <input
                type="text"
                value={editData.destination}
                onChange={(e) => setEditData({ ...editData, destination: e.target.value })}
                placeholder="Destination"
              />
              <input
                type="text"
                value={editData.transport}
                onChange={(e) => setEditData({ ...editData, transport: e.target.value })}
                placeholder="Transport"
              />
              <input
                type="number"
                value={editData.hour}
                onChange={(e) => setEditData({ ...editData, hour: Number(e.target.value) })}
                placeholder="Heure"
              />
              <button onClick={handleSave}>Save</button>
              <button onClick={() => setEditIndex(null)}>Cancel</button>
            </div>
          ) : (
            <div>
              <p>{r.depart} ➔ {r.destination} | {r.transport} | Heure: {r.hour}</p>
              <p>Date: {new Date(r.dateSaved).toLocaleString()}</p>
              <button onClick={() => handleEditClick(idx)}>Modifier</button>
              <button onClick={() => handleDelete(idx)}>Supprimer</button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
