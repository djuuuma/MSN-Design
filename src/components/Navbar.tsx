import { NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

const links = [
  { to: '/', label: 'Naslovna', exact: true },
  { to: '/usluge', label: 'Usluge', exact: false },
  { to: '/portfolio', label: 'Portfolio', exact: false },
  { to: '/klijenti', label: 'Klijenti', exact: false },
  { to: '/kontakt', label: 'Kontakt', exact: false },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 glass px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <NavLink to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <span className="text-2xl font-bold tracking-tight text-[var(--color-charcoal)]">
            MSN<span className="text-[var(--color-action)]">Design</span>
          </span>
        </NavLink>
        
        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8 font-medium">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.exact}
              className={({ isActive }) =>
                `transition-colors ${isActive ? 'text-[var(--color-action)] font-semibold' : 'hover:text-[var(--color-action)]'}`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        {/* CTA button */}
        <div className="hidden md:flex items-center gap-4">
          <NavLink
            to="/kontakt"
            className="bg-[var(--color-action)] hover:bg-[var(--color-action-hover)] text-white px-5 py-2 rounded-full font-semibold text-sm transition-all hover:scale-105 cursor-pointer"
          >
            Zatražite ponudu
          </NavLink>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden p-2 hover:bg-black/5 rounded-full transition-colors cursor-pointer"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div className="md:hidden mt-4 pb-4 border-t border-stone-200 flex flex-col gap-4 pt-4">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.exact}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `text-lg font-medium px-2 transition-colors ${isActive ? 'text-[var(--color-action)]' : 'text-[var(--color-charcoal)] hover:text-[var(--color-action)]'}`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <NavLink
            to="/kontakt"
            onClick={() => setOpen(false)}
            className="bg-[var(--color-action)] text-white text-center px-5 py-3 rounded-full font-bold text-sm mt-2 cursor-pointer"
          >
            Zatražite ponudu
          </NavLink>
        </div>
      )}
    </nav>
  );
}
