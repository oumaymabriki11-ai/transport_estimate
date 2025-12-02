const ROUTES_KEY = "savedRoutes";

export function getSavedRoutes() {
  const saved = localStorage.getItem(ROUTES_KEY);
  return saved ? JSON.parse(saved) : [];
}

export function saveRoute(route) {
  const routes = getSavedRoutes();
  routes.push(route);
  localStorage.setItem(ROUTES_KEY, JSON.stringify(routes));
}

export function updateRoute(index, updatedRoute) {
  const routes = getSavedRoutes();
  routes[index] = updatedRoute;
  localStorage.setItem(ROUTES_KEY, JSON.stringify(routes));
}

export function deleteRoute(index) {
  const routes = getSavedRoutes();
  routes.splice(index, 1);
  localStorage.setItem(ROUTES_KEY, JSON.stringify(routes));
}
