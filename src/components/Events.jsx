import { useState, useEffect, useLayoutEffect, useRef } from 'react';

const parseEventDate = (value) => {
  if (!value) return null;

  const normalized = value.trim().toLowerCase();
  let match = normalized.match(/(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (match) {
    return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  }

  match = normalized.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  if (match) {
    return new Date(Number(match[3]), Number(match[2]) - 1, Number(match[1]));
  }

  match = normalized.match(/(\d{1,2})\/(\d{1,2})/);
  if (match) {
    return new Date(new Date().getFullYear(), Number(match[2]) - 1, Number(match[1]));
  }

  const months = [
    'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
    'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro',
  ];
  match = normalized.match(/(\d{1,2})\s+de\s+([a-zç]+)/);
  if (match) {
    const monthIndex = months.findIndex((month) => month === match[2]);
    if (monthIndex !== -1) {
      const yearMatch = normalized.match(/\b(20\d{2}|19\d{2})\b/);
      const year = yearMatch ? Number(yearMatch[1]) : new Date().getFullYear();
      return new Date(year, monthIndex, Number(match[1]));
    }
  }

  return null;
};

const startOfToday = () => {
  const today = new Date();
  return new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
};

export default function Events() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches
  );
  const [events, setEvents] = useState([]);
  const trackWrapRef = useRef(null);
  const activeCardRef = useRef(null);

  // Busca dados da planilha do Google Sheets
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await fetch(
          'https://docs.google.com/spreadsheets/d/1_r7UMRG-K42GXNjqUcaqUSI1OxAwsRUPElVwxZqQuHE/export?format=csv&gid=0'
        );
        const csvText = await response.text();
        
        // Parse the full CSV so quoted fields can contain commas and newlines.
        const parseCSV = (text) => {
          const rows = [];
          let row = [];
          let current = '';
          let inQuotes = false;

          for (let i = 0; i < text.length; i++) {
            const char = text[i];

            if (char === '"') {
              if (inQuotes && text[i + 1] === '"') {
                current += '"';
                i++;
              } else {
                inQuotes = !inQuotes;
              }
            } else if (char === ',' && !inQuotes) {
              row.push(current.trim());
              current = '';
            } else if ((char === '\n' || char === '\r') && !inQuotes) {
              row.push(current.trim());
              rows.push(row);
              row = [];
              current = '';
              if (char === '\r' && text[i + 1] === '\n') i++;
            } else {
              current += char;
            }
          }

          if (current || row.length) {
            row.push(current.trim());
            rows.push(row);
          }

          return rows;
        };

        const rows = parseCSV(csvText);
        const headers = rows[0].map((header) => header.replace(/^\uFEFF/, '').toLowerCase());

        const parsedEvents = rows.slice(1).filter((row) => row.some((value) => value.trim())).map((values, index) => {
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

        const today = startOfToday();
        const sortedEvents = [...parsedEvents].sort((first, second) => {
          const firstDate = parseEventDate(first.date);
          const secondDate = parseEventDate(second.date);
          const firstTime = firstDate ? firstDate.getTime() : null;
          const secondTime = secondDate ? secondDate.getTime() : null;

          if (firstTime === null && secondTime === null) return 0;
          if (firstTime === null) return 1;
          if (secondTime === null) return -1;

          const firstPassed = firstTime < today;
          const secondPassed = secondTime < today;

          if (firstPassed !== secondPassed) return firstPassed ? 1 : -1;
          if (firstPassed) return secondTime - firstTime;
          return firstTime - secondTime;
        }).map((event) => {
          const eventDate = parseEventDate(event.date);
          let badge = 'Data a confirmar';
          let badgeType = 'past';

          if (eventDate) {
            const eventTime = eventDate.getTime();
            if (eventTime === today) {
              badge = 'Hoje';
              badgeType = 'upcoming';
            } else if (eventTime > today) {
              badge = 'Próximo';
              badgeType = 'upcoming';
            } else {
              badge = 'Realizado';
              badgeType = 'past';
            }
          }

          return {
            ...event,
            badge,
            badgeType,
          };
        });

        setEvents(sortedEvents);
      } catch (error) {
        console.error('Erro ao buscar eventos da planilha:', error);
      }
    };
    
    fetchEvents();
  }, []);

  const nextSlide = () => {
    if (events.length < 2) return;
    setCurrentIndex((prev) => (prev + 1) % events.length);
  };

  const prevSlide = () => {
    if (events.length < 2) return;
    setCurrentIndex((prev) => (prev - 1 + events.length) % events.length);
  };

  useLayoutEffect(() => {
    const activeCard = activeCardRef.current;
    const trackWrap = trackWrapRef.current;
    if (!activeCard || !trackWrap) return undefined;

    const observer = new ResizeObserver(() => {
      const style = window.getComputedStyle(trackWrap);
      const verticalPadding = parseFloat(style.paddingTop) + parseFloat(style.paddingBottom);
      trackWrap.style.height = `${activeCard.getBoundingClientRect().height + verticalPadding}px`;
    });
    observer.observe(activeCard);
    return () => observer.disconnect();
  }, [currentIndex, events]);

  // Detecta celular (<768px)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const onChange = (e) => setIsMobile(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Passagem automática: 7s no celular, 8s no desktop/tablet.
  // O temporizador reinicia a cada troca de slide.
  // No celular não há swipe nem toque nos pontos: o carrossel gira sozinho.
  useEffect(() => {
    if (events.length < 2) return undefined;
    const delay = isMobile ? 7000 : 8000;
    const timer = setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % events.length);
    }, delay);
    return () => clearTimeout(timer);
  }, [currentIndex, isMobile, events.length]);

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

          <div className="events-track-wrap" ref={trackWrapRef}>
            <div
              className="events-track"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {events.map((event, index) => (
                <div
                  key={event.id}
                  ref={index === currentIndex ? activeCardRef : null}
                  className="event-card"
                >
                  <div className="event-content">
                    <div className="event-info">
                      <div className="event-status-row">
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
                        <div className={`event-badge ${event.badgeType}`}>
                          {event.badge}
                        </div>
                      </div>
                      <h3 className="event-title">{event.title}</h3>
                      <div className="event-desc">
                        {event.description.split(/\r?\n+/).map((paragraph, index) => (
                          paragraph.trim() && (
                            <p key={index}>{paragraph.trim()}</p>
                          )
                        ))}
                      </div>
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