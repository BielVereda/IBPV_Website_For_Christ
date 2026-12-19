import { useEffect, useState } from 'react';

const heroImages = [
  'assets/images/hero/hero.jpg',
  'assets/images/hero/27092026-IMG_1446.jpg',
  'assets/images/hero/27092026-IMG_1467.jpg',
  'assets/images/hero/27092026-IMG_1475.jpg',
  'assets/images/hero/27092026-IMG_1604.jpg',
  'assets/images/hero/DSC_0037.jpg',
  'assets/images/hero/DSC_0038.jpg',
  'assets/images/hero/IMG_6828.jpg',
];

export default function Hero() {
  const [offsetY, setOffsetY] = useState(0);
  const [{
    active: activeImage,
    previous: previousImage,
    transitioning,
  }, setSlide] = useState({
    active: 0,
    previous: null,
    transitioning: false,
  });

  useEffect(() => {
    const handleScroll = () => {
      if (window.matchMedia('(min-width: 768px)').matches) {
        setOffsetY(window.scrollY * 0.25);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    let cancelled = false;
    let intervalId;

    const preloads = heroImages.map((path, index) => new Promise((resolve) => {
      const image = new Image();
      image.decoding = 'async';
      image.onload = () => {
        image.decode()
          .then(() => resolve({ index, loaded: true }))
          .catch((error) => {
            console.error(`Não foi possível decodificar a imagem do hero: ${path}`, error);
            resolve({ index, loaded: false });
          });
      };
      image.onerror = () => {
        console.error(`Não foi possível carregar a imagem do hero: ${path}`);
        resolve({ index, loaded: false });
      };
      image.src = `${import.meta.env.BASE_URL}${path}`;
    }));

    Promise.all(preloads).then((results) => {
      if (cancelled) return;

      const loadedIndexes = results.filter((result) => result.loaded).map((result) => result.index);
      if (loadedIndexes.length === 0) {
        console.error('Nenhuma imagem do hero foi carregada.');
        return;
      }

      setSlide({ active: loadedIndexes[0], previous: null, transitioning: false });
      if (loadedIndexes.length < 2) return;

      intervalId = window.setInterval(() => {
        setSlide(({ active }) => {
          const currentPosition = loadedIndexes.indexOf(active);
          const nextPosition = (currentPosition + 1) % loadedIndexes.length;
          return {
            active: loadedIndexes[nextPosition],
            previous: active,
            transitioning: true,
          };
        });
      }, 6000);
    });

    return () => {
      cancelled = true;
      window.clearInterval(intervalId);
    };
  }, []);

  return (
    <section className="hero" id="inicio" aria-label="Seção inicial">
      <div className="hero-bg">
        {heroImages.map((image, index) => {
          const imageClasses = [
            'hero-img',
            index === activeImage && 'is-active',
            index === previousImage && 'is-previous',
            index === activeImage && transitioning && 'is-transitioning',
          ].filter(Boolean).join(' ');

          return (
            <img
              key={image}
              src={`${import.meta.env.BASE_URL}${image}`}
              alt=""
              aria-hidden="true"
              className={imageClasses}
              loading="eager"
              decoding="async"
              style={{ transform: `translateY(${offsetY}px)` }}
            />
          );
        })}
        <div className="hero-overlay"></div>
      </div>
      <div className="hero-content container">
        <div className="hero-badge">
          <span className="badge-dot" aria-hidden="true"></span>
          Bem-vindo à IBPV
        </div>
        <h1 className="hero-title">
          Uma Igreja que<br />
          <em>ama</em>, <em>acolhe</em><br />
          &amp; <em>discipula</em>.
        </h1>
        <p className="hero-subtitle">
          Venha fazer parte dessa história. Uma história escrita com fé, esperança e amor.
        </p>
        <div className="hero-actions">
          <a href="#cultos" className="btn btn-ghost" id="hero-cultos">Ver horários de culto</a>
          <a
            href="https://www.youtube.com/igrejabatistapedraviva"
            target="_blank"
            rel="noopener noreferrer"
            className="btn hero-live-btn"
            id="hero-youtube-link-btn"
          >
            <svg className="live-signal" width="32" height="18" viewBox="0 0 32 18" fill="none" aria-hidden="true">
              <path d="M9.34 2.34A9 9 0 0 0 9.34 15.66" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" opacity="0.3">
                <animate attributeName="opacity" values="0.3;1;0.3" dur="1.6s" begin="0.35s" repeatCount="indefinite" />
              </path>
              <path d="M11.6 5.1A5.2 5.2 0 0 0 11.6 12.9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" opacity="0.3">
                <animate attributeName="opacity" values="0.3;1;0.3" dur="1.6s" begin="0s" repeatCount="indefinite" />
              </path>
              <circle cx="16" cy="9" r="2.6" fill="currentColor">
                <animate attributeName="opacity" values="1;0.35;1" dur="1.6s" repeatCount="indefinite" />
                <animate attributeName="r" values="2.6;2;2.6" dur="1.6s" repeatCount="indefinite" />
              </circle>
              <path d="M20.4 5.1A5.2 5.2 0 0 1 20.4 12.9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" opacity="0.3">
                <animate attributeName="opacity" values="0.3;1;0.3" dur="1.6s" begin="0s" repeatCount="indefinite" />
              </path>
              <path d="M22.66 2.34A9 9 0 0 1 22.66 15.66" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" opacity="0.3">
                <animate attributeName="opacity" values="0.3;1;0.3" dur="1.6s" begin="0.35s" repeatCount="indefinite" />
              </path>
            </svg>
            Assistir ao vivo
          </a>
        </div>
        <div className="hero-scroll" aria-hidden="true">
          <span className="scroll-label">Rolar para baixo</span>
          <div className="scroll-icon">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M10 4v12M4 10l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
