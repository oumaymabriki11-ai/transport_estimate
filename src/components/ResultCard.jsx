export default function ResultCard({ result, isBest }) {
    return (
      <div className={`result-card ${isBest ? "best" : ""}`}>
        <h3>{result.transport} {isBest && "⭐"}</h3>
        <p>Distance: {result.distance} km</p>
        <p>Temps: {result.time} h</p>
        <p>Coût: {result.cost} DT</p>
        <p>Consommation essence: {result.fuelUsed} L</p>
        <p>Trafic: {result.trafficFactor}</p>
      </div>
    );
  }
  