import { useState } from "react";

export default function SearchForm({ onSearch }) {
  const [depart, setDepart] = useState("");
  const [destination, setDestination] = useState("");
  const [transport, setTransport] = useState("Voiture");
  const [hour, setHour] = useState(8);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch({ depart, destination, transport, hour });
  };

  return (
    <form onSubmit={handleSubmit} className="search-form">
      <input type="text" placeholder="Départ" value={depart} onChange={e => setDepart(e.target.value)} required />
      <input type="text" placeholder="Destination" value={destination} onChange={e => setDestination(e.target.value)} required />
      <select value={transport} onChange={e => setTransport(e.target.value)}>
        <option value="Voiture">Voiture</option>
        <option value="Moto">Moto</option>
        <option value="Bus">Bus</option>
      </select>
      <input type="number" min="0" max="23" value={hour} onChange={e => setHour(Number(e.target.value))} />
      <button type="submit">Rechercher</button>
    </form>
  );
}
