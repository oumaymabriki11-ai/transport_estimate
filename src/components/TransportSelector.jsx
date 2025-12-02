import { bestTransport } from "../services/calculator";

export default function TransportSelector({ results }) {
  if (!results.length) return null;
  const best = bestTransport(results);

  return (
    <div className="best-transport">
      <h2>Meilleure option: {best.transport} ⭐</h2>
      <p>Distance: {best.distance} km</p>
      <p>Temps: {best.time} h</p>
      <p>Coût: {best.cost} DT</p>
    </div>
  );
}
