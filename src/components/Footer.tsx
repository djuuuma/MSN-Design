import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[var(--color-charcoal)] text-white/80 pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
        {/* Brand */}
        <div>
          <Link to="/">
            <h3 className="text-2xl font-bold text-white mb-3">
              MSN<span className="text-[var(--color-action)]">Design</span>
            </h3>
          </Link>
          <p className="text-sm leading-relaxed max-w-xs">
            Visokokvalitetna direktna štampa na keramici, staklu i porculanu. Više od 30 godina iskustva u Sarajevu.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h4 className="font-bold text-white mb-4">Navigacija</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-[var(--color-action)] transition-colors">Naslovna</Link></li>
            <li><Link to="/usluge" className="hover:text-[var(--color-action)] transition-colors">Naše usluge</Link></li>
            <li><Link to="/klijenti" className="hover:text-[var(--color-action)] transition-colors">Klijenti</Link></li>
            <li><Link to="/kontakt" className="hover:text-[var(--color-action)] transition-colors">Kontakt</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-bold text-white mb-4">Kontakt</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <MapPin size={16} className="text-[var(--color-action)] mt-0.5 shrink-0" />
              <span>Envera Šehovića 4, Sarajevo, 71000, BiH</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={16} className="text-[var(--color-action)] shrink-0" />
              <div>
                <a href="tel:+38733212500" className="hover:text-[var(--color-action)] transition-colors block">+387 (0)33 21 25 00</a>
                <a href="tel:+38761166033" className="hover:text-[var(--color-action)] transition-colors block">+387 (0)61 16 60 33</a>
              </div>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={16} className="text-[var(--color-action)] shrink-0" />
              <a href="mailto:msndesign.sarajevo@hotmail.com" className="hover:text-[var(--color-action)] transition-colors break-all">
                msndesign.sarajevo@hotmail.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-white/10 text-sm text-center">
        &copy; {new Date().getFullYear()} MSN Design d.o.o. Sva prava zadržana.
      </div>
    </footer>
  );
}
