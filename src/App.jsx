import { BrowserRouter, Routes, Route, Link } from "react-router";
import Home from "./Home";
import About from "./About";
import Recipe from "./Recipe";
import "./styles.css";

export default function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <nav className="nav">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/about" className="nav-link">About</Link>
        </nav>

        <main className="main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/recipe/:id" element={<Recipe />} />
          </Routes>
        </main>

        <footer className="footer">
          CPIT-405 | React Examples
        </footer>
      </div>
    </BrowserRouter>
  );
}
