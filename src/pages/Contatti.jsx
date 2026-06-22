import React from 'react';

export default function Contatti() {
  const whatsappLink = "https://wa.me/393456789012?text=Ciao%20Ivana%2C%20vorrei%20richiedere%20informazioni%20per%20un%20appuntamento%21";

  return (
    <>
      {/* 1. HERO */}
      <section className="bg-light py-5 text-center">
        <div className="container py-3">
          <span className="text-ivy-oro text-uppercase small fw-bold" style={{ letterSpacing: '2px' }}>Prenota un Trattamento</span>
          <h1 className="text-ivy-verde display-5 font-elegant mt-2 mb-3">Contatti</h1>
          <p className="text-muted mx-auto" style={{ maxWidth: '600px' }}>
            Hai domande sui trattamenti o vuoi riservare il tuo appuntamento? Scegli il canale che preferisci, siamo a tua completa disposizione.
          </p>
        </div>
      </section>

      {/* 2. CORPO PRINCIPALE: INFO & MAPPA */}
      <section className="container py-5">
        <div className="row g-5">

          {/* Colonna Sinistra: Canali di Contatto ed Orari */}
          <div className="col-12 col-lg-5">
            <h3 className="text-ivy-verde font-elegant mb-4">Informazioni Utili</h3>

            {/* Box Canale Preferenziale: WhatsApp */}
            <div className="p-4 rounded border-ivy-oro bg-white shadow-sm mb-4">
              <h5 className="text-ivy-verde d-flex align-items-center mb-3">
                <i className="fab fa-whatsapp text-success me-2 fa-lg"></i>
                Canale Preferenziale
              </h5>
              <p className="text-muted small">
                Il modo più rapido per richiedere la disponibilità di date e orari è scriverci direttamente su WhatsApp.
              </p>
              <a href="https://wa.me/393534924730" className="text-decoration-none text-dark fw-semibold">
                <i className='fab fa-whatsapp text-success me-2 fa-lg'></i>
                +39 353 492 4730
              </a>
            </div>

            {/* Altri Contatti Rapidi */}
            <div className="mb-4 ps-2">
              <div className="d-flex align-items-start mb-3">
                <i className="fas fa-map-marker-alt text-ivy-oro mt-1 me-3 fa-lg"></i>
                <div>
                  <h6 className="mb-1 text-ivy-verde fw-bold">Sede dello Studio</h6>
                  <p className="text-muted small mb-0">Via delle Settefontane 18A, Trieste (TS)</p>
                </div>
              </div>

              <div className="d-flex align-items-start mb-3">
                <i className="fab fa-instagram text-ivy-oro mt-1 me-3 fa-lg"></i>
                <div>
                  <h6 className="mb-1 text-ivy-verde fw-bold">Social Media</h6>
                  <p className="text-muted small mb-0">
                    <a href="https://instagram.com/ivysbloomroom_trieste" className="text-decoration-none text-muted" target="_blank" rel="noreferrer">
                      @ivysbloomroom
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <hr className="my-4 opacity-25" />

            {/* Orari di Ricevimento */}
            <div className="ps-2">
              <h5 className="text-ivy-verde font-elegant mb-3">Orari</h5>
              <ul className="list-unstyled text-muted small">
                <li className="d-flex justify-content-between mb-2 pb-1 border-bottom border-light">
                  <span>Lunedì - Venerdì</span>
                  <span className="fw-semibold text-dark">09:00 - 15:00</span>
                </li>
                <li className="d-flex justify-content-between mb-2 pb-1 border-bottom border-light">
                  <span>Pomeriggio</span>
                  <span className='fw-semibold text-dark'>Solo su appuntamento</span>
                </li>
                <li className="d-flex justify-content-between mb-2 pb-1 border-bottom border-light">
                  <span>Sabato e Domenica</span>
                  <span className="fw-semibold text-dark">Solo su appuntamento</span>
                </li>

              </ul>

            </div>
          </div>

          {/* Colonna Destra: Mappa Interattiva */}
          <div className="col-12 col-lg-7">
            <h3 className="text-ivy-verde font-elegant mb-4">Come Raggiungerci</h3>
            {/* Contenitore Mappa */}
            <div className="ratio ratio-4x3 rounded shadow-sm overflow-hidden border">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2789.3393165628972!2d13.7844764!3d45.6440072!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x477b6be38a520e6d%3A0xe50eb4f709d6b76f!2sIvy%E2%80%99s%20bloom%20room!5e0!3m2!1sit!2sit!4v1780351024714!5m2!1sit!2sit"
                title="Mappa dello studio ivysbloomroom"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>


            </div>
          </div>

        </div>
      </section>
    </>
  );
}