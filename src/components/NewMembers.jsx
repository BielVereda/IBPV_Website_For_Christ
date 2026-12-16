export default function NewMembers() {
  return (
    <section className="new-members" id="novos-membros" aria-label="Inscrição para novos membros">
      <div className="container">
        <div className="new-members-grid">
          <div className="new-members-visual">
            <img
              src="assets/images/general/sala_de_novos_membros.png"
              alt="Sala de Novos Membros"
              className="new-members-image"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="new-members-content">
            <span className="section-eyebrow">Faça parte da família IBPV</span>
            <p className="section-desc">
              Deseja se tornar membro da IBPV? Preencha o formulário para manifestar seu interesse em participar da Sala de Novos Membros.
            </p>
            <div className="new-members-cta">
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSc-4xveXg7i7BEVwFrf3u5-jVszYwzRg-mAuZCbD3q8w6krSw/viewform?pli=1"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-full"
              >
                <img
                  src="assets/images/icons/form.png"
                  alt=""
                  aria-hidden="true"
                  className="btn-form-icon"
                  width="22"
                  height="22"
                  loading="lazy"
                  decoding="async"
                />
                Inscrever-se via Google Forms
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
