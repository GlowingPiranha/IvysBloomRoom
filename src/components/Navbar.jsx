import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar bg-ivy-navbar navbar-expand-lg navbar-dark text-ivy-verde">
      <div className="container">
        {/* logo e nome del sito che rimanda alla home */}
        <Link className="navbar-brand text-ivy-verde" to="/"><img src="/eye.webp" alt="Ivy's Bloom Room" srcset="" style={{ height: '60px', width: 'auto' }} /> <img src="/ivyscritta.webp" alt="" srcset="" style={{ height: '25px', width: 'auto' }} /></Link>

        {/* Bottone Hamburger solo mobile */}
        <button className="navbar-toggler bg-ivy-toggle" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* I link */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item m-1">
              <Link className="nav-link-ivy" to="/">Home</Link>
            </li>
            <li className="nav-item m-1">
              <Link className="nav-link-ivy" to="/about">About</Link>
            </li>
            <li className="nav-item m-1">
              <Link className="nav-link-ivy" to="/galleria">Galleria</Link>
            </li>
            <li className="nav-item m-1">
              <Link className="nav-link-ivy" to="/tariffario">Tariffario</Link>
            </li>
            <li className="nav-item m-1">
              <Link className="nav-link-ivy" to="contatti">Contatti</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}