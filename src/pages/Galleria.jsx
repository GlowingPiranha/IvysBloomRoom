import { useState } from 'react';
import Lightbox from 'yet-another-react-lightbox';
import "yet-another-react-lightbox/styles.css"

import imgCopertina from '../assets/img_art_2.webp';
import imgRisultatoMain from '../assets/img_c_1.webp';
import imgAzzurriOpen from '../assets/img_c_2.webp';
import imgVerdiVolume from '../assets/img_c_8.webp';
import imgChiuso from '../assets/img_c_10.webp';
import imgNatural from '../assets/img_c_13.webp';
import imgInclusiva from '../assets/img_c_4.webp';



const fotoGallery = [
  { id: 1, src: imgRisultatoMain, alt: "Extension Ciglia - Effetto Sguardo Aperto" },
  { id: 2, src: imgAzzurriOpen, alt: "Extension Ciglia - Definizione Light Volume" },
  { id: 3, src: imgVerdiVolume, alt: "Extension Ciglia - Volume Russo Intenso" },
  { id: 4, src: imgChiuso, alt: "Extension Ciglia - Geometria e Pulizia" },
  { id: 5, src: imgNatural, alt: "Laminazione Ciglia - Curvatura Naturale" },
  { id: 6, src: imgInclusiva, alt: "Extension Ciglia - Intensità su Misura" },
];

export default function Galleria() {

  const [index, setIndex] = useState(-1);

  const slides = fotoGallery.map((foto) => ({
    src: foto.src,
    alt: foto.alt,
  }));


  return (
    <>
      {/* 1. HERO DELLA GALLERIA */}
      <div className="position-relative overflow-hidden bg-dark text-white text-center py-5" style={{ minHeight: '300px' }}>

        <img
          src={imgCopertina}
          alt="Dettaglio applicazione ciglia"
          className="position-absolute top-50 start-50 translate-middle w-100 h-100"
          style={{ objectFit: 'cover', opacity: '0.4', zIndex: 0 }}
        />
        <div className="position-relative container py-5" style={{ zIndex: 1 }}>
          <h1 className="display-4 font-elegant mb-2" style={{ letterSpacing: '1px' }}>I Nostri Lavori</h1>
          <p className="text-uppercase small text-white-50" style={{ letterSpacing: '3px' }}>
            L'arte di valorizzare lo sguardo
          </p>
          <hr className="mx-auto text-white" style={{ width: '50px', borderWidth: '2px' }} />
        </div>
      </div>

      {/* 2. GRIGLIA FOTO */}
      <section className="container py-5">
        <div className="text-center mb-5">
          <p className="lead text-muted">
            Sfoglia la selezione dei nostri migliori risultati. Ogni trattamento è personalizzato per sposarsi armonicamente con i lineamenti del viso.
          </p>
        </div>

        {/* Griglia: 1 colonna su mobile, 2 su tablet, 3 su desktop grandi */}
        <div className="row g-4 justify-content-center">
          {fotoGallery.map((foto, idx) => (
            <div key={foto.id} className="col-12 col-sm-6 col-lg-4">
              <div className="card h-100 border-0 bg-transparent shadow-hover" style={{ cursor: 'pointer' }} onClick={() => setIndex(idx)}>
                <div className="position-relative overflow-hidden rounded bg-white" style={{ aspectRatio: '3/4' }}>
                  <img
                    src={foto.src}
                    alt={foto.alt}
                    className="w-100 h-100 img-fluid img-gallery-zoom"
                    style={{ objectFit: 'cover' }}
                  />
                </div>

              </div>
            </div>
          ))}
        </div>
      </section>

      <Lightbox
        open={index >= 0}
        close={() => setIndex(-1)}
        index={index}
        slides={slides}
      />
    </>
  );
}