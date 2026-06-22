import { Link } from 'react-router-dom';

import imgLettino from '../assets/IMG_6674.webp';
import fotoProfilo from '../assets/img_prof_1.webp';
import fotoDettaglio from '../assets/img_art_1.webp';
import fotoEntrata from '../assets/img_entry.webp';
import fotoCertificato from '../assets/img_prof_3.webp'


export default function Info() {
  return (
    <>
      {/* 1. SEZIONE HERO */}
      <section className="container py-5">
        <div className="row align-items-center g-5">
          {/* Testo */}
          <div className="col-12 col-lg-6 text-center text-lg-start">
            <h1 className="display-4 text-ivy-verde mb-3">
              Dove ogni sguardo fiorisce
            </h1>
            <p className="lead text-muted mb-4">
              Trattamenti professionali e personalizzati per l'esaltazione dello sguardo.
              Nel nostro studio ogni dettaglio è pensato per offrirti un'esperienza di lusso, relax e benessere totale.
            </p>
            <div className="d-grid d-sm-block gap-3">
              <Link to="/tariffario" className="btn btn-ivy px-4 py-2">
                Scopri il Listino
              </Link>
            </div>
          </div>

          {/* Foto Orizzontale Studio */}
          <div className="col-12 col-lg-6 text-center">
            <div className="position-relative d-inline-block">
              <div className="position-absolute top-0 start-0 w-100 h-100 border border-2 rounded" style={{ borderColor: 'var(--ivy-oro)', transform: 'translate(10px, 10px)', zIndex: 0 }}></div>
              <img
                src={imgLettino}
                alt="Studio Ivy's Bloom Room"
                className="img-fluid rounded shadow position-relative"
                style={{ maxHeight: '450px', width: '100%', objectFit: 'cover', zIndex: 1 }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. SEZIONE BIO / FILOSOFIA (CON BORDO ORO) */}
      <section className="container py-5">
        <div className="p-4 p-md-5 border-ivy-oro rounded bg-white shadow-sm">
          <div className="row align-items-center g-4">

            <div className="col-12 col-md-4 text-center">

              <img
                src={fotoProfilo}
                alt="Ivana Petkovic"
                className="img-fluid rounded shadow-sm"
                style={{
                  maxHeight: '420px',
                  width: '100%',
                  maxWidth: '280px',
                  objectFit: 'cover'
                }}
              />

            </div>

            {/* Biografia */}
            <div className="col-12 col-md-8 text-center text-md-start">
              <span className="text-ivy-oro fw-bold text-uppercase small" style={{ letterSpacing: '2px' }}>La Titolare</span>
              <h2 className="text-ivy-verde my-2">Dietro lo Sguardo</h2>
              <p className="text-muted">
                <em>Ogni applicazione firmata <strong>Ivy's Bloom Room</strong> nasce dalla visione di Ivana Petkovic, Lash Artist professionista guidata dalla passione per l'armonia e la valorizzazione della bellezza autentica. Attraverso un percorso fatto di studio costante, specializzazione e analisi attenta della morfologia del viso, lo studio trasforma ogni trattamento in un'esperienza sartoriale unica.</em>
              </p>
              <p className="text-muted mb-0">
                L'attenzione al dettaglio e l'utilizzo di materiali di prima qualità garantiscono un risultato elegante, sicuro e perfettamente cucito sui tuoi lineamenti.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 3. SEZIONE DETTAGLI STUDIO */}
      <section className="container py-5 text-center">
        <h2 className="text-ivy-verde mb-4">Lo Studio</h2>
        <div className="row g-4">

          {/* Box 1: Porta/Ingresso */}
          <div className="col-12 col-md-4">
            <div className="bg-white p-3 rounded shadow-sm border h-100">
              <div className="bg-light rounded mb-3 d-flex align-items-center justify-content-center" style={{ height: '300px' }}>
                <img
                  src={fotoEntrata}
                  alt="Dettaglio"
                  className="img-fluid rounded shadow-sm"
                  style={{
                    maxHeight: '300px',
                    width: '100%',
                    objectFit: 'cover'
                  }}
                />
              </div>
              <h5 className="text-ivy-verde fw-bold">Un caloroso benvenuto</h5>
              <p className="small text-muted mb-0">Un ambiente intimo e riservato pronto ad accoglierti.</p>
            </div>
          </div>

          {/* Box 2: Certificati */}
          <div className="col-12 col-md-4">
            <div className="bg-white p-3 rounded shadow-sm border h-100">
              <div className="bg-light rounded mb-3 d-flex align-items-center justify-content-center" style={{ height: '300px' }}>
                <img
                  src={fotoCertificato}
                  alt="Dettaglio"
                  className="img-fluid rounded shadow-sm"
                  style={{
                    maxHeight: '300px',
                    width: '100%',
                    objectFit: 'cover'
                  }}
                />
              </div>
              <h5 className="text-ivy-verde fw-bold">Competenza Certificata</h5>
              <p className="small text-muted mb-0">Formazione continua e standard professionali elevati per la tua sicurezza.</p>
            </div>
          </div>

          {/* Box 3: Logo 3D / Dettaglio */}
          <div className="col-12 col-md-4">
            <div className="bg-white p-3 rounded shadow-sm border h-100">
              <img
                src={fotoDettaglio}
                alt="Dettaglio"
                className="img-fluid rounded shadow-sm"
                style={{
                  maxHeight: '300px',
                  width: '100%',
                  objectFit: 'cover'
                }}
              />
              <h5 className="text-ivy-verde fw-bold">Cura del Dettaglio</h5>
              <p className="small text-muted mb-0">L'eleganza si vede dalle piccole cose che compongono il nostro spazio.</p>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}