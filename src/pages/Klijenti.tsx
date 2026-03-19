import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Building2, Coffee, ShoppingBag, Landmark } from 'lucide-react';

const clients = [
  { name: 'FK Željezničar', logo: '/Zeljeznicar_logo.svg.png' },
  { name: 'FDS', logo: '/Fabrika_duhana_Sarajevo_logo.png' },
  { name: 'Sarajevo osiguranje', logo: '/sarajevo osiguranje.png' },
  { name: 'Sarajevska pivara', logo: '/sarajevska-pivara-logo.png' },
  { name: 'Raiffeisen Leasing', logo: '/raifaisenn logo.png' },
  { name: 'Mercator', logo: '/Mercator_(лого).svg.png' },
  { name: 'Prima', logo: '/prima.png' },
];

const sectors = [
  {
    icon: Coffee,
    title: 'HoReCa sektor',
    desc: 'Kafiće, restorane i hotele opremamo brendiranim čašama, šoljama i bokalima sa logotipom. Naši proizvodi su otporni na profesionalne mašine za pranje i svakodnevnu upotrebu.',
  },
  {
    icon: Building2,
    title: 'Korporativni klijenti',
    desc: 'Poslovne poklone i promotivne materijale za kompanije, banke i osiguravajuće kuće. Svaki komad je individualno štampan uz puno boja i oštar detalj.',
  },
  {
    icon: ShoppingBag,
    title: 'Maloprodaja i lanci',
    desc: 'Maloprodajne mreže i supermarketi koji žele vlastitu branded liniju posuđa i keramike. Radimo po narudžbi od malih do velikih serija.',
  },
  {
    icon: Landmark,
    title: 'Sportske i kulturne org.',
    desc: 'Sportskim klubovima, institucijama i kulturnim organizacijama nudimo plakete, trofeje i suvenire od stakla i keramike sa gravurama i štampom.',
  },
];

export function Klijenti() {
  const doubled = [...clients, ...clients];

  return (
    <div className="w-full">
      {/* Header */}
      <section className="py-20 px-6 bg-stone-50">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-[var(--color-charcoal)]">Naši Klijenti</h1>
            <p className="text-xl text-stone-600 leading-relaxed max-w-2xl mx-auto">
              Više od 30 godina sarađujemo sa kompanijama svih veličina — od lokalnih kafića do velikih korporacija i sportskih klubova širom Bosne i Hercegovine.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Marquee */}
      <section className="py-14 bg-white border-y border-stone-200">
        <h3 className="text-center text-sm font-bold text-stone-400 uppercase tracking-widest mb-10">Sa ponosom sarađujemo</h3>
        <div className="marquee-wrapper">
          <div className="marquee-track items-center">
            {doubled.map((client, idx) => (
              <img
                key={idx}
                src={client.logo}
                alt={client.name}
                className="h-14 md:h-20 w-auto object-contain mx-12 shrink-0 opacity-80 hover:opacity-100 hover:scale-105 transition-all duration-300 drop-shadow-sm"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Sectors */}
      <section className="py-24 px-6 bg-stone-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Sektori koje opslužujemo</h2>
            <p className="text-stone-500 text-lg">Prilagođavamo se potrebama svakog klijenta.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {sectors.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex gap-6 items-start"
              >
                <div className="shrink-0 w-14 h-14 bg-[var(--color-action)]/10 rounded-xl flex items-center justify-center">
                  <s.icon size={28} className="text-[var(--color-action)]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-3">{s.title}</h3>
                  <p className="text-stone-600 leading-relaxed">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-[var(--color-action)]">
        <div className="max-w-2xl mx-auto text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Postanite naš klijent</h2>
          <p className="text-white/85 mb-8 text-lg">Kontaktirajte nas i dogovorite besplatnu konsultaciju za vaš projekt.</p>
          <Link 
            to="/kontakt" 
            className="inline-block bg-white text-[var(--color-action)] hover:bg-stone-100 px-10 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-lg cursor-pointer"
          >
            Kontaktirajte nas
          </Link>
        </div>
      </section>
    </div>
  );
}
