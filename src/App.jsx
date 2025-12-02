import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import RouteEditor from "./pages/RouteEditor";

export default function App() {
  return (
    <Router>
      <nav>
        <Link to="/">Home</Link> | <Link to="/edit">Edit Routes</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/edit" element={<RouteEditor />} />
      </Routes>
    </Router>
  );
}
