import { churchLifeEvents } from '../data/churchLifeEvents';

export default function ChurchLife({ isPage = false }) {
  return (
    <section className={`church-life ${isPage ? 'church-life-page' : ''}`} id="acontece" aria-labelledby="church-life-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Comunitário e celebrativo</span>
          <h2 id="church-life-heading" className="section-title">Acontece na <strong>IBPV</strong></h2>
          <p className="section-desc">
            Momentos de comunhão, adoração e testemunho que marcam a nossa igreja ao longo do ano.
          </p>
        </div>

        <div className={`church-life-layout ${isPage ? 'church-life-layout--page' : ''}`}>
          <div className="church-life-grid">
            {churchLifeEvents.map((event, index) => (
              <article className={`church-life-card ${index === 0 ? 'church-life-card--featured' : ''}`} key={event.title}>
                <img
                  src={event.image}
                  alt={event.title}
                  loading="lazy"
                  decoding="async"
                />
                <div className="church-life-card-overlay" aria-hidden="true"></div>
                <div className="church-life-card-content">
                  <span>{event.subtitle}</span>
                  <h3>{event.title}</h3>
                  <a
                    className="church-life-photo-link"
                    href={`#fotos/${event.folder}`}
                    aria-label={`Ver fotos de ${event.title}`}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M4 7.5h3l1.5-2h7l1.5 2h3A1.5 1.5 0 0 1 21.5 9v9A1.5 1.5 0 0 1 20 19.5H4A1.5 1.5 0 0 1 2.5 18V9A1.5 1.5 0 0 1 4 7.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                      <circle cx="12" cy="13" r="3.25" stroke="currentColor" strokeWidth="1.8" />
                      <path d="M17.5 10h.01" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                    </svg>
                    <span>Ver fotos</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
          {!isPage && (
            <a className="church-life-view-all" href="#acontece" aria-label="Ver tudo sobre o que acontece na IBPV">
              <span>Ver Tudo</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
