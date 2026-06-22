import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

export default function Layout() {
  return (
    <>
      <Navbar />
      <main style={{ minHeight: '80vh' }}>

        <Outlet />
      </main>

      {/* FOOTER ELEGANTE */}
      <footer className="bg-white border-top py-5 mt-5">
        <div className="container">
          <div className="row g-4 text-center text-md-start">

            {/* 1. Nome Brand e Filosofia Rapida */}
            <div className="col-12 col-md-4">
              <h5 className="text-ivy-verde font-elegant mb-3">Ivy's Bloom Room</h5>
              <p className="text-muted small">
                Trattamenti sartoriali di extension e laminazione ciglia, progettati su misura per valorizzare l'unicità del tuo sguardo.
              </p>
            </div>

            {/* 2. Orari di Apertura */}
            <div className="col-12 col-md-4">
              <h5 className="text-ivy-verde small text-uppercase fw-bold mb-3" style={{ letterSpacing: '1px' }}>Orari di Apertura</h5>
              <ul className="list-unstyled text-muted small mb-0">
                <li className="mb-1">Lunedì - Venerdì: <span className="fw-semibold text-dark">09:00 - 15:00</span></li>
                <li className='mb-1'>Pomeriggio: <span className='fw-semibold text-dark'>solo su appuntamento</span></li>
                <li className="mb-1">Sabato e Domenica: <span className="fw-semibold text-dark">solo su appuntamento</span></li>
              </ul>
            </div>

            {/* 3. Contatti e Social */}
            <div className="col-12 col-md-4">
              <h5 className="text-ivy-verde small text-uppercase fw-bold mb-3" style={{ letterSpacing: '1px' }}>Contatti & Prenotazioni</h5>
              <p className="text-muted small mb-1">
                Via delle Settefontane 18A, Trieste (TS)
              </p>
              <p className="text-muted small mb-2">
                <a href="https://wa.me/393534924730" className="text-decoration-none text-dark fw-semibold">
                  <i className='fab fa-whatsapp text-success me-2 fa-lg'></i>
                  +39 353 492 4730</a>
              </p>
              <div>
                <a href="https://instagram.com/ivysbloomroom_trieste" className="btn btn-outline-dark btn-sm rounded-pill px-3" target="_blank" rel="noreferrer">
                  <i className='fab fa-instagram me-2'></i>
                  Seguimi su instagram
                </a>
              </div>
            </div>

          </div>

          <hr className="my-4 text-muted opacity-25" />

          {/* Copyright e Dati Fiscali Nazionali */}
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-center text-muted small">
            <p className="mb-2 mb-md-0">© 2026 ivysbloomroom. Tutti i diritti riservati.</p>
            <p className="mb-0">
              <span className="me-3">Ivana Petkovic</span>
              <span>P.IVA 01440700324</span>
            </p>
          </div>

        </div>
      </footer>
    </>
  );
}