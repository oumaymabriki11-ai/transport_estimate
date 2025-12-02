import { useState, useEffect } from "react";
import SearchForm from "../components/SearchForm";
import ResultCard from "../components/ResultCard";
import TransportSelector from "../components/TransportSelector";
import { calculateRoute } from "../services/calculator";
import transportsData from "../../public/data.json";
import { saveRoute, getSavedRoutes } from "../utils/storage";

export default function Home() {
  const [results, setResults] = useState([]);
  const [savedRoutes, setSavedRoutes] = useState(getSavedRoutes());
  const [lastResult, setLastResult] = useState(null);

  const handleSearch = ({ depart, destination, transport, hour }) => {
   
    const route = { depart, destination, distance: 50 };
    const transportList = transportsData.transports.filter(t => t.type === transport);
    const calcResults = transportList.map(t => calculateRoute(route, t, hour));

    setResults(calcResults);
    const best = calcResults[0];

    
    saveRoute({ ...best, depart, destination, hour });
    setSavedRoutes(getSavedRoutes());
    setLastResult(best);
  };

  return (
    <div className="home">
      <h1>Transport Estimate</h1>
      <SearchForm onSearch={handleSearch} />
      <TransportSelector results={results} />
      <div className="results-list">
        {results.map((res, idx) => (
          <ResultCard key={idx} result={res} isBest={false} />
        ))}
      </div>

      {lastResult && (
        <div>
          <h2>Last Result</h2>
          <ResultCard result={lastResult} isBest={true} />
        </div>
      )}

      <h2>Saved Routes</h2>
      <ul>
        {savedRoutes.map((r, idx) => (
          <li key={idx}>
            {r.depart} ➔ {r.destination} | {r.transport} | Heure: {r.hour}
          </li>
        ))}
      </ul>
    </div>
  );
}
