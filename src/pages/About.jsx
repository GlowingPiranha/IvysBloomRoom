import React from 'react';
import fotoAbout from '../assets/img_prof_2.webp';

export default function About() {
  return (
    <>
      {/* 1. HERO INTRUDUTTIVA */}
      <section className="bg-light py-5 text-center">
        <div className="container py-3">
          <span className="text-ivy-oro text-uppercase small fw-bold" style={{ letterSpacing: '2px' }}>Il Brand</span>
          <h1 className="text-ivy-verde display-5 font-elegant mt-2 mb-3">Ivana Petkovic</h1>
          <p className="text-muted mx-auto" style={{ maxWidth: '600px' }}>
            Fiducia, precisione e passione si uniscono per valorizzare l'unicità di ogni sguardo.
          </p>
        </div>
      </section>

      {/* 2. LA STORIA & LA FOTO */}
      <section className="container py-5">
        <div className="row align-items-center g-5">


          <div className="col-12 col-md-5 text-center order-md-2">
            <img
              src={fotoAbout}
              alt="Ivana Petkovic - Lash Artist"
              className="img-fluid rounded shadow"
              style={{ maxHeight: '500px', width: '100%', objectFit: 'cover' }}
            />
          </div>

          {/* Testo dello Storytelling */}
          <div className="col-12 col-md-7 order-md-1">
            <h2 className="text-ivy-verde mb-4 font-elegant">L'Arte delle Ciglia, la Cura del Dettaglio</h2>
            <p className="text-muted">
              Benvenuta nel mio mondo. Sono <strong>Ivana Petkovic</strong>, fondatrice di <em>ivysbloomroom</em> e Lash Artist professionista specializzata nella cura e nell'estensione dello sguardo.
            </p>
            <p className="text-muted">
              La mia avventura nasce dal desiderio di trasformare un dettaglio del viso nel punto di forza di ogni donna. Dopo anni di formazione specifica, corsi di specializzazione e uno studio approfondito della morfologia oculare, ho creato uno spazio dove la bellezza incontra la sicurezza tecnica.
            </p>
            <p className="text-muted">
              Per me, applicare le ciglia non è un lavoro in serie: è un trattamento sartoriale. Ogni architettura (dall'effetto più naturale al volume più intenso) viene studiata e progettata su misura, rispettando sempre la salute e la struttura delle tue ciglia naturali.
            </p>
          </div>

        </div>
      </section>

      {/* 3. I VALORI FONDAMENTALI (I 3 PILASTRI) */}
      <section className="bg-light py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h3 className="text-ivy-verde font-elegant">La Filosofia dello Studio</h3>
            <hr className="mx-auto text-ivy-oro" style={{ width: '60px', borderWidth: '2px' }} />
          </div>

          <div className="row g-4">
            {/* Pilastro 1 */}
            <div className="col-12 col-md-4 text-center">
              <div className="p-4 bg-white rounded shadow-sm h-100 border-top-oro">
                <h5 className="text-ivy-verde mb-3">Qualità Premium</h5>
                <p className="text-muted small mb-0">
                  Utilizzo esclusivo di colle medicali certificate e fibre ultraleggere di prima scelta per garantire comfort e durata senza appesantire l'occhio.
                </p>
              </div>
            </div>

            {/* Pilastro 2 */}
            <div className="col-12 col-md-4 text-center">
              <div className="p-4 bg-white rounded shadow-sm h-100 border-top-oro">
                <h5 className="text-ivy-verde mb-3">Studio Visagistico</h5>
                <p className="text-muted small mb-0">
                  Nessun trattamento standard. Analizzo la forma dei tuoi occhi e l'orientamento delle ciglia per correggere asimmetrie e far risaltare la tua espressione naturale.
                </p>
              </div>
            </div>

            {/* Pilastro 3 */}
            <div className="col-12 col-md-4 text-center">
              <div className="p-4 bg-white rounded shadow-sm h-100 border-top-oro">
                <h5 className="text-ivy-verde mb-3">Igiene & Sicurezza</h5>
                <p className="text-muted small mb-0">
                  Protocolli di sanificazione rigidi e strumenti sterilizzati per ogni singola seduta. La tua salute e la tua serenità sono la mia priorità assoluta.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}