import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState(
    () => window.location.hash.slice(1) || 'inicio'
  );
  const [isChurchLifePage, setIsChurchLifePage] = useState(
    () => window.location.hash === '#acontece' || window.location.hash.startsWith('#fotos/')
  );
  const [isChurchEventPage, setIsChurchEventPage] = useState(
    () => window.location.hash.startsWith('#fotos/')
  );

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1);
      setActiveSection(hash || 'inicio');
      setIsChurchLifePage(hash === 'acontece' || hash.startsWith('fotos/'));
      setIsChurchEventPage(hash.startsWith('fotos/'));
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // IntersectionObserver for active section
    const sections = document.querySelectorAll('section[id]');
    const sectionObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.35 }
    );
    sections.forEach((s) => sectionObs.observe(s));

    return () => {
      window.removeEventListener('scroll', handleScroll);
      sectionObs.disconnect();
    };
  }, []);

  // Menu em formato de "cartão" no canto: não trava a rolagem da página.
  // Fecha ao tocar fora dele ou ao apertar Esc.
  useEffect(() => {
    if (!isOpen) return;
    const handleOutside = (e) => {
      if (!e.target.closest('#navMenu') && !e.target.closest('#navToggle')) {
        setIsOpen(false);
      }
    };
    const handleKey = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('pointerdown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('pointerdown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [isOpen]);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const navLinks = isChurchLifePage ? [
    { id: 'inicio', label: 'Home' },
  ] : [
    { id: 'acontece', label: 'Acontece na IBPV' },
    { id: 'sobre', label: 'Sobre Nós' },
    { id: 'ministerios', label: 'Ministérios' },
    { id: 'escola-biblica', label: 'Escola Bíblica' },
    { id: 'cultos', label: 'Nossos Cultos' },
    { id: 'batismo', label: 'Batismo' },
    { id: 'novos-membros', label: 'Novos Membros' },
    { id: 'oracao', label: 'Pedido de Oração' },
    { id: 'oferta', label: 'Dízimos & Ofertas' },
  ];

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''} ${isChurchLifePage ? 'navbar--church-life' : ''} ${isChurchEventPage ? 'navbar--church-event' : ''}`} id="navbar" role="banner">
      <div className="nav-container">
        <a href="#inicio" className="nav-logo" aria-label="Igreja Batista Pedra Viva - Página inicial" onClick={closeMenu}>
          <img src="assets/images/icons/logo-ibpv-branca.svg" alt="Igreja Batista Pedra Viva" className="logo-img logo-img--white" />
          <img src="assets/images/icons/logo-ibpv-roxa.png" alt="" aria-hidden="true" className="logo-img logo-img--purple" />
        </a>

        <button
          className={`nav-toggle ${isOpen ? 'active' : ''}`}
          id="navToggle"
          aria-label={isOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
          aria-expanded={isOpen}
          aria-controls="navMenu"
          onClick={toggleMenu}
        >
          <span className="burger-line"></span>
          <span className="burger-line"></span>
          <span className="burger-line"></span>
        </button>

        <nav data-lenis-prevent className={`nav-menu ${isOpen ? 'open' : ''}`} id="navMenu" role="navigation" aria-label="Menu principal">
          <ul className="nav-list" role="list">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`nav-link ${activeSection === link.id ? 'active' : ''}`}
                  onClick={closeMenu}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}