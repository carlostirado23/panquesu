import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const HOME_LINKS = [
  ['Inicio',   'inicio'],
  ['Sedes',    'sedes'],
  ['Nosotros', 'nosotros'],
  ['Contacto', 'contacto'],
];

export default function Navbar() {
  const [open, setOpen]         = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location                = useLocation();
  const isMenuPage              = location.pathname === '/menu';

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const href = (anchor) => isMenuPage ? `/#${anchor}` : `#${anchor}`;
  const solid = scrolled || isMenuPage || open;

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 text-tinta transition-colors duration-300 border-b ${
      solid ? 'bg-mantequilla/95 backdrop-blur border-tinta/15' : 'bg-transparent border-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-3 flex items-center justify-between">

        {/* Logo */}
        <a href={isMenuPage ? '/' : '#inicio'} className="font-titular text-2xl leading-none transition-colors hover:text-corozo">
          Horno Sinú
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {HOME_LINKS.map(([label, anchor]) => (
            <a
              key={label}
              href={href(anchor)}
              className="nav-link font-texto font-medium text-sm tracking-wide transition-colors hover:text-corozo"
            >
              {label}
            </a>
          ))}
          <Link
            to="/menu"
            aria-current={isMenuPage ? 'page' : undefined}
            className={`inline-flex items-center min-h-[44px] px-6 rounded-full font-texto font-semibold text-sm tracking-[0.12em] uppercase transition-colors ${
              isMenuPage
                ? 'bg-corozo text-mantequilla'
                : 'bg-tinta text-mantequilla hover:bg-corozo'
            }`}
          >
            Menú
          </Link>
        </div>

        {/* Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden w-11 h-11 flex flex-col items-center justify-center"
          aria-label="Menú"
          aria-expanded={open}
        >
          <div className={`w-6 h-0.5 bg-current mb-1.5 transition-all ${open ? 'rotate-45 translate-y-2' : ''}`} />
          <div className={`w-6 h-0.5 bg-current mb-1.5 transition-all ${open ? 'opacity-0' : ''}`} />
          <div className={`w-6 h-0.5 bg-current transition-all ${open ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden px-5 pb-8 pt-2">
          {HOME_LINKS.map(([label, anchor]) => (
            <a
              key={label}
              href={href(anchor)}
              onClick={() => setOpen(false)}
              className="block font-titular text-3xl py-3 border-t border-tinta/15 transition-colors hover:text-corozo"
            >
              {label}
            </a>
          ))}
          <Link
            to="/menu"
            onClick={() => setOpen(false)}
            className="block font-titular text-3xl py-3 border-t border-tinta/15 text-corozo"
          >
            Menú
          </Link>
        </div>
      )}
    </nav>
  );
}
