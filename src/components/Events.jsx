import { useState, useEffect } from 'react';

export default function Events() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches
  );
  const [events, setEvents] = useState([]);

  // Busca dados da planilha do Google Sheets
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await fetch(
          'https://docs.google.com/spreadsheets/d/1_r7UMRG-K42GXNjqUcaqUSI1OxAwsRUPElVwxZqQuHE/export?format=csv&gid=0'
        );
        const csvText = await response.text();
        
        // Parse CSV - respeita campos entre aspas
        const parseCSVLine = (line) => {
          const result = [];
          let current = '';
          let inQuotes = false;
          
          for (let i = 0; i < line.length; i++) {
            const char = line[i];
            if (char === '"') {
              inQuotes = !inQuotes;
            } else if (char === ',' && !inQuotes) {
              result.push(current.trim().replace(/^"|"$/g, ''));
              current = '';
            } else {
              current += char;
            }
          }
          result.push(current.trim().replace(/^"|"$/g, ''));
          return result;
        };
        
        const lines = csvText.split('\n');
        const headers = parseCSVLine(lines[0]).map(h => h.trim().toLowerCase());
        
        const parsedEvents = lines.slice(1).filter(line => line.trim()).map((line, index) => {
          const values = parseCSVLine(line);
          const event = {};
          headers.forEach((header, i) => {
            event[header] = values[i] || '';
          });
          
          return {
            id: index + 1,
            title: event.titulo || '',
            badge: event.data || '',
            badgeType: 'upcoming',
            description: event.descricao || '',
            date: event.data || '',
            instagram: event.link || '',
          };
        }).filter(e => e.title && e.date);
        
        setEvents(parsedEvents);
      } catch (error) {
        console.error('Erro ao buscar eventos da planilha:', error);
      }
    };
    
    fetchEvents();
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % events.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + events.length) % events.length);
  };

  // Detecta celular (<768px)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const onChange = (e) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Passagem automática: 7s no celular, 8s no desktop/tablet.
  // O temporizador reinicia a cada troca de slide.
  // No celular não há swipe nem toque nos pontos: o carrossel gira sozinho.
  useEffect(() => {
    const delay = isMobile ? 7000 : 8000;
    const timer = setTimeout(nextSlide, delay);
    return () => clearTimeout(timer);
  }, [currentIndex, isMobile]);

  return (
    <section className="events" id="eventos" aria-label="Eventos da Igreja">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Calendário</span>
          <h2 className="section-title">Agenda IBPV</h2>
          <p className="section-desc">
            Fique por dentro dos próximos eventos e celebrações da nossa igreja
          </p>
        </div>

        <div className="events-carousel">
          <button
            className="carousel-btn carousel-btn--prev"
            onClick={prevSlide}
            aria-label="Evento anterior"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6"/>
            </svg>
          </button>

          <div className="events-track-wrap">
            <div
              className="events-track"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {events.map((event) => (
                <div key={event.id} className="event-card">
                  <div className="event-content">
                    <div className="event-info">
                      <div className={`event-badge ${event.badgeType}`}>
                        {event.badge}
                      </div>
                      <h3 className="event-title">{event.title}</h3>
                      <p className="event-desc">{event.description}</p>
                      {event.date && (
                        <div className="event-meta">
                          <span className="event-date">
                            <span
                              className="event-meta-icon event-meta-icon--date"
                              aria-hidden="true"
                              style={{
                                '--icon-url': `url("${import.meta.env.BASE_URL}assets/images/icons/calendario.png")`,
                              }}
                            />
                            {event.date}
                          </span>
                        </div>
                      )}
                      {event.instagram && (
                        <a
                          href={event.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="event-instagram-btn"
                        >
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                          </svg>
                          Ver no Instagram
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            className="carousel-btn carousel-btn--next"
            onClick={nextSlide}
            aria-label="Próximo evento"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 18l6-6-6-6"/>
            </svg>
          </button>
        </div>

        <div className="carousel-dots">
          {events.map((_, index) => (
            <button
              key={index}
              className={`carousel-dot ${index === currentIndex ? 'active' : ''}`}
              onClick={() => setCurrentIndex(index)}
              disabled={isMobile}
              tabIndex={isMobile ? -1 : 0}
              aria-label={`Ir para evento ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}