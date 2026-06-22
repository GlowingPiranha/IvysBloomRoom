import React from 'react';

export default function Tariffario() {
  return (
    <div className="container py-5">
      {/* Titolo Principale in Font Elegante */}
      <div className="text-center mb-5">
        <h1 className="display-4 text-ivy-verde">I Nostri Trattamenti</h1>
        <p className="text-muted text-uppercase small" style={{ letterSpacing: '2px' }}>Listino Prezzi</p>
        <hr className="mx-auto" style={{ width: '60px', borderColor: 'var(--ivy-oro)', borderWidth: '2px', opacity: 0.6 }} />
      </div>

      <div className="row justify-content-center">
        <div className="col-12 col-md-10 col-lg-8">

          {/* CATEGORIA 1: LASHES */}
          <div className="mb-5">
            <h3 className="text-ivy-verde border-bottom pb-2 mb-4 font-elegant">Extension Ciglia & Sguardo</h3>

            {/* Singolo Servizio con Linea Tratteggiata di Collegamento */}
            <div className="d-flex align-items-baseline mb-3">
              <div>
                <h5 className="mb-0 fw-bold">Set One to One</h5>
                <small className="text-muted">Effetto classico o bagnato</small>
              </div>
              <div className="flex-grow-1 mx-2 border-bottom border-secondary border-opacity-25" style={{ borderStyle: 'dotted' }}></div>
              <span className="font-elegant text-ivy-verde fw-bold fs-5 text-nowrap">45 €</span>
            </div>

            <div className="d-flex align-items-baseline mb-3">
              <div>
                <h5 className="mb-0 fw-bold">Set Volume Soft 2D/3D</h5>
              </div>
              <div className="flex-grow-1 mx-2 border-bottom border-secondary border-opacity-25" style={{ borderStyle: 'dotted' }}></div>
              <span className="font-elegant text-ivy-verde fw-bold fs-5 text-nowrap">45 €</span>
            </div>

            <div className="d-flex align-items-baseline mb-3">
              <div>
                <h5 className="mb-0 fw-bold">Set Volume Glam 4D/5D</h5>
              </div>
              <div className="flex-grow-1 mx-2 border-bottom border-secondary border-opacity-25" style={{ borderStyle: 'dotted' }}></div>
              <span className="font-elegant text-ivy-verde fw-bold fs-5 text-nowrap">50 €</span>
            </div>

            <div className="d-flex align-items-baseline mb-3">
              <div>
                <h5 className="mb-0 fw-bold">Set Personalizzato</h5>
              </div>
              <div className="flex-grow-1 mx-2 border-bottom border-secondary border-opacity-25" style={{ borderStyle: 'dotted' }}></div>
              <span className="font-elegant text-ivy-verde fw-bold fs-5 text-nowrap">50 €</span>
            </div>

            <div className="d-flex align-items-baseline mb-3">
              <div>
                <h5 className="mb-0 fw-bold">Refill</h5>
                <small className="text-muted">Entro 3 settimane</small>
              </div>
              <div className="flex-grow-1 mx-2 border-bottom border-secondary border-opacity-25" style={{ borderStyle: 'dotted' }}></div>
              <span className="font-elegant text-ivy-verde fw-bold fs-5 text-nowrap">35 €</span>
            </div>

            <div className="d-flex align-items-baseline mb-3">
              <div>
                <h5 className="mb-0 fw-bold">Rimozione Professionale</h5>
              </div>
              <div className="flex-grow-1 mx-2 border-bottom border-secondary border-opacity-25" style={{ borderStyle: 'dotted' }}></div>
              <span className="font-elegant text-ivy-verde fw-bold fs-5 text-nowrap">10 €</span>
            </div>
          </div>

          {/* CATEGORIA 2: LAMINAZIONE */}
          <div className="mb-5">
            <h3 className="text-ivy-verde border-bottom pb-2 mb-4 font-elegant">Laminazione Ciglia</h3>

            <div className="d-flex align-items-baseline mb-3">
              <div>
                <h5 className="mb-0 fw-bold">Laminazione Classica + Tinta</h5>
              </div>
              <div className="flex-grow-1 mx-2 border-bottom border-secondary border-opacity-25" style={{ borderStyle: 'dotted' }}></div>
              <span className="font-elegant text-ivy-verde fw-bold fs-5 text-nowrap">35 €</span>
            </div>

            <div className="d-flex align-items-baseline mb-3">
              <div>
                <h5 className="mb-0 fw-bold">Laminazione Coreana Luxury</h5>
                <small className="text-muted">Lift + Tinta certificata</small>
              </div>
              <div className="flex-grow-1 mx-2 border-bottom border-secondary border-opacity-25" style={{ borderStyle: 'dotted' }}></div>
              <span className="font-elegant text-ivy-verde fw-bold fs-5 text-nowrap">45 €</span>
            </div>
          </div>

          {/* CATEGORIA 3: RITUALI BENESSERE */}
          <div className="mb-5">
            <h3 className="text-ivy-verde border-bottom pb-2 mb-4 font-elegant">Rituali Benessere & Relax</h3>

            <div className="d-flex align-items-baseline mb-3">
              <div>
                <h5 className="mb-0 fw-bold">Rituale Total Body 50'</h5>
              </div>
              <div className="flex-grow-1 mx-2 border-bottom border-secondary border-opacity-25" style={{ borderStyle: 'dotted' }}></div>
              <span className="font-elegant text-ivy-verde fw-bold fs-5 text-nowrap">50 €</span>
            </div>

            <div className="d-flex align-items-baseline mb-3">
              <div>
                <h5 className="mb-0 fw-bold">Rituale Total Body 60'</h5>
                <small className="text-muted">+ glow facciale</small>
              </div>
              <div className="flex-grow-1 mx-2 border-bottom border-secondary border-opacity-25" style={{ borderStyle: 'dotted' }}></div>
              <span className="font-elegant text-ivy-verde fw-bold fs-5 text-nowrap">55 €</span>
            </div>

            <div className="d-flex align-items-baseline mb-3">
              <div>
                <h5 className="mb-0 fw-bold">Rituale Parziale Relax 30'</h5>
              </div>
              <div className="flex-grow-1 mx-2 border-bottom border-secondary border-opacity-25" style={{ borderStyle: 'dotted' }}></div>
              <span className="font-elegant text-ivy-verde fw-bold fs-5 text-nowrap">35 €</span>
            </div>
          </div>

          {/* Nota bene a fondo pagina */}
          <div className="p-3 text-center border rounded shadow-sm" style={{ borderColor: 'var(--ivy-oro)', backgroundColor: 'var(--ivy-crema-nav)' }}>
            <p className="small mb-0 text-muted italic">
              * Riceviamo esclusivamente su appuntamento. I prezzi possono variare in base alle specifiche esigenze tecniche.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}