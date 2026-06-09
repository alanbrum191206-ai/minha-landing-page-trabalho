import { useState } from 'react';
import { navLinks } from '../constants';

const Nav = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-jet/95 backdrop-blur-sm border-b border-white/10">
      <nav className="max-w-[1440px] mx-auto px-8 sm:px-16 py-5 flex justify-between items-center">
        <a href="#home" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-electric">
            <span className="text-white font-bold text-sm font-montserrat">AB</span>
          </div>
          <span className="font-palanquin font-bold text-white text-xl tracking-wide">
            Alan Brum
          </span>
        </a>

        <ul className="flex-1 flex justify-center items-center gap-10 max-lg:hidden">
          {navLinks.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="font-montserrat text-sm font-medium text-white/70 hover:text-white transition-colors"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="https://www.instagram.com/the_alan.oficial/"
          target="_blank"
          rel="noreferrer"
          className="hidden lg:inline-flex items-center justify-center rounded-full bg-electric px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-electric-lt"
        >
          Fale comigo
        </a>

        <button
          className="hidden max-lg:flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span className={`block h-0.5 w-6 bg-white transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block h-0.5 w-6 bg-white transition-all ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block h-0.5 w-6 bg-white transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </nav>

      {menuOpen && (
        <div className="lg:hidden bg-jet border-t border-white/10 px-8 py-6 flex flex-col gap-5">
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="font-montserrat text-base font-medium text-white/80 hover:text-white transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href="https://www.instagram.com/the_alan.oficial/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-electric px-5 py-3 text-sm font-semibold text-white"
          >
            Fale comigo
          </a>
        </div>
      )}
    </header>
  );
};

export default Nav;
