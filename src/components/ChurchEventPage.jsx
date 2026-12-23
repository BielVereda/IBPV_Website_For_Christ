import { churchLifeEvents } from '../data/churchLifeEvents';

export default function ChurchEventPage({ slug }) {
  const event = churchLifeEvents.find((item) => item.folder === slug);

  if (!event) {
    return (
      <main className="church-event-page">
        <section className="church-event-heading">
          <div className="container">
            <h1 className="section-title">Evento não encontrado</h1>
            <a className="church-event-back" href="#acontece">Voltar para Acontece na IBPV</a>
          </div>
        </section>
      </main>
    );
  }

  const albumBase = `${import.meta.env.BASE_URL}assets/images/aconteceu/${event.folder}`;

  return (
    <main className="church-event-page">
      <section className="church-event-heading" aria-labelledby="church-event-title">
        <div className="container">
          <a className="church-event-back" href="#acontece">← Acontece na IBPV</a>
          <span className="section-eyebrow">Galeria de fotos</span>
          <h1 id="church-event-title" className="section-title">{event.title}</h1>
          <p>{event.description}</p>
        </div>
      </section>

      <section className="church-event-gallery" aria-label={`Fotos de ${event.title}`}>
        <div className="container">
          {event.photos.length > 0 ? (
            <div className="church-event-photo-grid">
              {event.photos.map((photo) => (
                <figure className="church-event-photo" key={photo}>
                  <img src={`${albumBase}/${photo}`} alt={`${event.title} — ${photo}`} loading="lazy" decoding="async" />
                </figure>
              ))}
            </div>
          ) : (
            <p className="church-event-empty">
              As fotos deste evento serão publicadas aqui em breve.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
