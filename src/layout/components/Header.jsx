import { Link } from "react-router-dom";

function Header() {
  return (
    <nav className="navbar">
      <h2 className="logo">Tiend@</h2>

      <div className="nav-links">
        <Link to="/">Inicio</Link>
        <Link to="/">Artículos</Link>
        <Link to="/props">Props</Link>
      </div>

      <div className="search">
        <input type="text" placeholder="Buscar productos..." />
        <button>Buscar</button>
      </div>
    </nav>
  );
}

export default Header;