import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { useState } from 'react';

export function Kontakt() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // In production this would POST to a backend / form service
    setSent(true);
  }

  return (
    <div className="w-full">
      {/* Header */}
      <section className="py-20 px-6 bg-stone-50">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-[var(--color-charcoal)]">Kontaktirajte nas</h1>
            <p className="text-xl text-stone-600 leading-relaxed">
              Imate pitanja ili želite naručiti? Pišite nam ili nazovite — odgovaramo u toku radnog dana.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact grid */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Info */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
            <h2 className="text-2xl font-bold mb-8 text-[var(--color-charcoal)]">Podaci o firmi</h2>
            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 shrink-0 bg-[var(--color-action)]/10 rounded-xl flex items-center justify-center">
                  <MapPin size={22} className="text-[var(--color-action)]" />
                </div>
                <div>
                  <p className="font-semibold text-[var(--color-charcoal)] mb-1">Adresa</p>
                  <p className="text-stone-600">Envera Šehovića 4<br />Sarajevo, 71000<br />Bosna i Hercegovina</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 shrink-0 bg-[var(--color-action)]/10 rounded-xl flex items-center justify-center">
                  <Phone size={22} className="text-[var(--color-action)]" />
                </div>
                <div>
                  <p className="font-semibold text-[var(--color-charcoal)] mb-1">Telefon</p>
                  <a href="tel:+38733212500" className="text-stone-600 hover:text-[var(--color-action)] transition-colors block">+387 (0)33 21 25 00</a>
                  <a href="tel:+38761166033" className="text-stone-600 hover:text-[var(--color-action)] transition-colors block">+387 (0)61 16 60 33</a>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 shrink-0 bg-[var(--color-action)]/10 rounded-xl flex items-center justify-center">
                  <Mail size={22} className="text-[var(--color-action)]" />
                </div>
                <div>
                  <p className="font-semibold text-[var(--color-charcoal)] mb-1">E-mail</p>
                  <a href="mailto:msndesign.sarajevo@hotmail.com" className="text-[var(--color-action)] hover:underline">
                    msndesign.sarajevo@hotmail.com
                  </a>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 shrink-0 bg-[var(--color-action)]/10 rounded-xl flex items-center justify-center">
                  <Clock size={22} className="text-[var(--color-action)]" />
                </div>
                <div>
                  <p className="font-semibold text-[var(--color-charcoal)] mb-1">Radno vrijeme</p>
                  <p className="text-stone-600">Ponedeljak – Petak: 08:00 – 16:00</p>
                  <p className="text-stone-600">Subota – Nedjelja: Zatvoreno</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
            <h2 className="text-2xl font-bold mb-8 text-[var(--color-charcoal)]">Pošaljite upit</h2>
            {sent ? (
              <div className="bg-green-50 border border-green-200 rounded-2xl p-10 text-center">
                <p className="text-2xl font-bold text-green-700 mb-2">Hvala vam!</p>
                <p className="text-stone-600">Vaša poruka je uspješno poslana. Javićemo se uskoro.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">Ime i prezime</label>
                    <input
                      type="text"
                      required
                      placeholder="npr. Amir Hodžić"
                      className="w-full px-4 py-3 border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-action)] transition-shadow"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">E-mail adresa</label>
                    <input
                      type="email"
                      required
                      placeholder="vas@email.com"
                      className="w-full px-4 py-3 border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-action)] transition-shadow"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">Tema upita</label>
                  <input
                    type="text"
                    required
                    placeholder="npr. Brendiranje čaša za kafić"
                    className="w-full px-4 py-3 border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-action)] transition-shadow"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">Poruka</label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Opišite nam vaš projekt ili upit..."
                    className="w-full px-4 py-3 border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-action)] transition-shadow resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-[var(--color-action)] hover:bg-[var(--color-action-hover)] text-white py-4 rounded-xl font-bold text-lg transition-all transform hover:scale-[1.02] shadow-lg cursor-pointer"
                >
                  Pošaljite upit
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>

      {/* Map embed */}
      {/* Removed Google Maps as there is no real physical store for retail customers */}
    </div>
  );
}
