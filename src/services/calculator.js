export function calculateRoute(route, transport, hour) {
    const trafficFactor = getTrafficFactor(hour);
    const distance = route.distance;
    const speed = transport.avgSpeed * (1 - trafficFactor);
    const time = distance / speed;
    const fuelUsed = transport.fuelConsumptionPerKm * distance;
    const cost = transport.pricePerKm * distance;
  
    return {
      transport: transport.type,
      distance,
      time: time.toFixed(2),
      fuelUsed: fuelUsed.toFixed(2),
      cost: cost.toFixed(2),
      trafficFactor: (trafficFactor * 100).toFixed(0) + '%'
    };
  }
  
  function getTrafficFactor(hour) {
    if ((hour >= 7 && hour <= 9) || (hour >= 17 && hour <= 19)) return 0.5;
    if ((hour >= 9 && hour < 12) || (hour > 14 && hour < 17)) return 0.3;
    return 0.1;
  }
  
  export function bestTransport(results) {
    return results.sort((a, b) => (a.cost + a.time) - (b.cost + b.time))[0];
  }
  