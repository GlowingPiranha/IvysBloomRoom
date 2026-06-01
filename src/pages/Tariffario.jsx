export default function Tariffario() {
  return (
    <div className="container py-5">
      {/* Titolo Principale in Font Elegante */}
      <div className="text-center mb-5">
        <h1 className="display-4 text-ivy-verde">I Nostri Trattamenti</h1>
        <p className="text-muted text-uppercase small" style={{ letterSpacing: '2px' }}>Price list</p>
        <hr className="mx-auto" style={{ width: '60px', borderColor: 'var(--ivy-oro)', borderWidth: '2px' }} />
      </div>

      <div className="row justify-content-center">
        < div className="col-12 col-md-8 col-lg-6">

          {/* CATEGORIA 1: LASHES */}
          <div className="mb-5">
            <h3 className="text-ivy-verde border-bottom pb-2 mb-3">Extension ciglia tecnologiche</h3>

            {/* Singolo Servizio */}
            <div className="d-flex justify-content-between align-items-baseline mb-3">
              <div>
                <h5 className="mb-0 fw-bold">Set one to one</h5>
                <small className="text-muted">Effetto classico o bagnato</small>
              </div>
              <span className="font-elegant text-ivy-verde fw-bold fs-5">45 €</span>
            </div>

            <div className="d-flex justify-content-between align-items-baseline mb-3">
              <div>
                <h5 className="mb-0 fw-bold">Set volume soft 2D/3D</h5>
              </div>
              <span className="font-elegant text-ivy-verde fw-bold fs-5">45 €</span>
            </div>

            <div className="d-flex justify-content-between align-items-baseline mb-3">
              <div>
                <h5 className="mb-0 fw-bold">Set volume glam 4D/5D</h5>
              </div>
              <span className="font-elegant text-ivy-verde fw-bold fs-5">50 €</span>
            </div>

            <div className="d-flex justify-content-between align-items-baseline mb-3">
              <div>
                <h5 className="mb-0 fw-bold">Set personalizzato</h5>
              </div>
              <span className="font-elegant text-ivy-verde fw-bold fs-5">50 €</span>
            </div>

            <div className="d-flex justify-content-between align-items-baseline mb-3">
              <div>
                <h5 className="mb-0 fw-bold">Refill</h5>
                <small className="text-muted">Entro 3 settimane</small>
              </div>
              <span className="font-elegant text-ivy-verde fw-bold fs-5">35 €</span>
            </div>

            <div className="d-flex justify-content-between align-items-baseline mb-3">
              <div>
                <h5 className="mb-0 fw-bold">Rimozione professionale</h5>
              </div>
              <span className="font-elegant text-ivy-verde fw-bold fs-5">10 €</span>
            </div>


            {/* CATEGORIA 2: ALTRI SERVIZI */}
            <div className="mb-5">
              <h3 className="text-ivy-verde border-bottom pb-2 mb-3">Laminazione ciglia</h3>

              <div className="d-flex justify-content-between align-items-baseline mb-3">
                <div>
                  <h5 className="mb-0 fw-bold">Laminazione classica + tinta</h5>
                </div>
                <span className="font-elegant text-ivy-verde fw-bold fs-5">35 €</span>
              </div>


              <div className="d-flex justify-content-between align-items-baseline mb-3">
                <div>
                  <h5 className="mb-0 fw-bold">Laminazione coreana luxury</h5>
                  <small className="text-muted">Lift + tinta</small>
                </div>
                <span className="font-elegant text-ivy-verde fw-bold fs-5">45 €</span>
              </div>

            </div>



            <div className="mb-5">
              <h3 className="text-ivy-verde border-bottom pb-2 mb-3">Rituali benessere & relax</h3>

              <div className="d-flex justify-content-between align-items-baseline mb-3">
                <div>
                  <h5 className="mb-0 fw-bold">Rituale total body 50'</h5>
                </div>
                <span className="font-elegant text-ivy-verde fw-bold fs-5">50 €</span>
              </div>


              <div className="d-flex justify-content-between align-items-baseline mb-3">
                <div>
                  <h5 className="mb-0 fw-bold">Rituale total body 60'</h5>
                  <small className="text-muted">+ glow facciale</small>
                </div>
                <span className="font-elegant text-ivy-verde fw-bold fs-5">55 €</span>
              </div>

              <div className="d-flex justify-content-between align-items-baseline mb-3">
                <div>
                  <h5 className="mb-0 fw-bold">Rituale parziale relax 30'</h5>
                </div>
                <span className="font-elegant text-ivy-verde fw-bold fs-5">35 €</span>
              </div>

            </div>
          </div>

          {/* Nota bene a fondo pagina */}
          <div className="p-3 text-center border rounded" style={{ borderColor: 'var(--ivy-oro)', backgroundColor: 'var(--ivy-crema-nav)' }}>
            <p className="small mb-0 text-muted">
              * I prezzi possono variare in base alle specifiche esigenze.
            </p>
          </div>

        </div>
      </div>

    </div>

  );
}