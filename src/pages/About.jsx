import React from 'react';
import fotoAbout from '../assets/img_prof_2.webp';

export default function About() {
  return (
    <>
      {/* 1. HERO INTRODUTTIVA */}
      <section className="bg-light py-5 text-center">
        <div className="container py-3">
          <span className="text-ivy-oro text-uppercase small fw-bold" style={{ letterSpacing: '2px' }}>Il Brand</span>
          <h1 className="text-ivy-verde display-5 font-elegant mt-2 mb-3">Ivana Petkovic</h1>
          <p className="text-muted mx-auto" style={{ maxWidth: '700px' }}>
            Spazio dedicato alla bellezza, al benessere e alla valorizzazione dell’unicità di ogni persona.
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
              className="img-fluid rounded shadow shadow-hover"
              style={{ maxHeight: '550px', width: '100%', objectFit: 'cover' }}
            />
          </div>

          {/* Testo dello Storytelling */}
          <div className="col-12 col-md-7 order-md-1">
            <span className="text-ivy-oro fw-bold text-uppercase small" style={{ letterSpacing: '2px' }}>La Mia Storia</span>
            <h2 className="text-ivy-verde my-2 font-elegant">Dall'Ascolto all'Arte dello Sguardo</h2>

            <p className="text-muted">
              Benvenuta nel mio mondo. Sono <strong>Ivana Petkovic</strong>, fondatrice e lash artist di <em>Ivy’s Bloom Room</em>. La mia avventura nasce da un percorso profondo, fatto di empatia, scelta e determinazione.
            </p>

            <p className="text-muted">
              Nata in Serbia e in Italia dal 2011, per oltre otto anni ho lavorato come receptionist in una casa di riposo. Questa esperienza mi ha insegnato l’importanza immensa dell’ascolto sincero, dell’empatia e della cura delle persone. Parallelamente, coltivavo la mia passione per il mondo del beauty e del benessere, che nel 2018 mi ha portata a specializzarmi nei massaggi benessere, rilassanti e drenanti.
            </p>

            <p className="text-muted">
              Nel 2024 ho scelto di lasciare il mio lavoro da dipendente per dedicarmi maggiormente alla mia famiglia e ai miei due figli. È stato proprio in questo periodo che ho deciso di seguire il mio sogno e trasformare la mia passione in una professione autonoma. L’incontro con la mia insegnante di extension ciglia ha rappresentato una svolta importante: sono rimasta affascinata dalla sua tecnica, dalla sua energia e dall’amore che dedicava a ogni singolo lavoro. Da lì è iniziato il mio cammino.
            </p>
          </div>

        </div>
      </section>

      {/* 3. FORMAZIONE TECNICA E SERVIZI */}
      <section className="container py-4">
        <div className="bg-white rounded p-4 p-md-5 shadow-sm border-0">
          <div className="row g-4 align-items-center">

            <div className="col-12 col-md-6">
              <h3 className="text-ivy-verde font-elegant mb-3">Un Percorso di Eccellenza Certificata</h3>
              <p className="text-muted">
                Nell’estate del 2025 ho ottenuto la certificazione ufficiale come Lash Artist specializzata nella tecnica <em>One to One</em>. Credo fermamente nell'aggiornamento continuo per offrire alle mie clienti il massimo standard di sicurezza e bellezza.
              </p>
              <p className="text-muted">
                Successivamente ho continuato a perfezionarmi con corsi di aggiornamento e master professionali, specializzandomi in volume tecnologico, volume russo, laminazione ciglia e formazione professionale. Nel 2026 ho ampliato ulteriormente le mie competenze conseguendo la prestigiosa certificazione in <strong>laminazione coreana</strong>.
              </p>
            </div>

            <div className="col-12 col-md-6">
              <div className="bg-ivy-navbar rounded p-4 border" style={{ borderColor: 'rgba(214, 175, 55, 0.2)' }}>
                <h4 className="text-ivy-verde font-elegant h5 mb-3">I Trattamenti in Studio</h4>
                <ul className="list-unstyled text-muted mb-0">
                  <li className="mb-2">✨ Extension ciglia One to One</li>
                  <li className="mb-2">✨ Volume 2D-5D e Volume Russo</li>
                  <li className="mb-2">✨ Applicazione Ciglia Tecnologiche</li>
                  <li className="mb-2">✨ Laminazione ciglia classica e coreana</li>
                  <li className="mb-2">✨ Massaggi benessere e drenanti</li>
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. I VALORI FONDAMENTALI (I 3 PILASTRI RIVISITATI) */}
      <section className="bg-light py-5 mt-4">
        <div className="container">

          <div className="text-center mb-5 max-w-2xl mx-auto">
            <h3 className="text-ivy-verde font-elegant mb-2">La Filosofia di Ivy’s Bloom Room</h3>
            <p className="text-muted small text-uppercase" style={{ letterSpacing: '2px' }}>Ogni sguardo può fiorire</p>
            <hr className="mx-auto text-ivy-oro" style={{ width: '60px', borderWidth: '2px', opacity: 0.6 }} />
          </div>

          <div className="row g-4">
            {/* Pilastro 1 */}
            <div className="col-12 col-md-4 text-center">
              <div className="p-4 bg-white rounded shadow-sm h-100 border-top" style={{ borderTopColor: 'var(--ivy-oro)', borderTopWidth: '3px' }}>
                <h5 className="text-ivy-verde font-elegant mb-3">Valorizzazione Unica</h5>
                <p className="text-muted small mb-0">
                  Ogni persona è bella a modo suo. Il mio compito non è cambiare chi sei, ma progettare un trattamento sartoriale nato per valorizzare ciò che ti rende unica, aiutandoti a sentirti più sicura e luminosa.
                </p>
              </div>
            </div>

            {/* Pilastro 2 */}
            <div className="col-12 col-md-4 text-center">
              <div className="p-4 bg-white rounded shadow-sm h-100 border-top" style={{ borderTopColor: 'var(--ivy-oro)', borderTopWidth: '3px' }}>
                <h5 className="text-ivy-verde font-elegant mb-3">Qualità e Dettaglio</h5>
                <p className="text-muted small mb-0">
                  Ogni trattamento è un piccolo capolavoro creato con passione, precisione millimetrica e amore. Utilizzo solo tecniche professionali e prodotti di prima qualità per garantire un risultato perfetto e sicuro.
                </p>
              </div>
            </div>

            {/* Pilastro 3 */}
            <div className="col-12 col-md-4 text-center">
              <div className="p-4 bg-white rounded shadow-sm h-100 border-top" style={{ borderTopColor: 'var(--ivy-oro)', borderTopWidth: '3px' }}>
                <h5 className="text-ivy-verde font-elegant mb-3">Benessere e Buona Energia</h5>
                <p className="text-muted small mb-0">
                  Troverai un ambiente intimo, accogliente e rilassante basato sul rispetto e sulla professionalità. Voglio che ogni persona che entra in studio si senta profondamente coccolata, valorizzata e ascoltata.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}