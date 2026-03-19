import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Star, Quote, ShieldCheck, Award, Zap, CheckCircle2 } from 'lucide-react';
import { HeroGeometric } from '@/src/components/ui/shape-landing-hero';

const reviews = [
  {
    text: "Sarađujemo s MSN Design-om već nekoliko godina. Štampa na čašama za naš kafić je izuzetnog kvaliteta — boja ne blijedi ni nakon stotinu pranja.",
    name: "Amir Hodžić",
    role: 'Vlasnik kafića „Aroma", Sarajevo',
    img: "11",
  },
  {
    text: "Naručili smo gravirane šolje s logom firme kao poslovne poklone. Rezultat je bio fantastičan — svi su bili oduševljeni. Preporučujem svima!",
    name: "Selma Begić",
    role: "Menadžer marketinga, Raiffeisen Leasing",
    img: "12",
  },
  {
    text: "Profesionalan tim, brza isporuka i savršena štampa. Kuhinjski zidovi od fuziranog stakla koje su napravili za nas su pravo remek-djelo.",
    name: "Damir Kovač",
    role: "Privatni klijent, Sarajevo",
    img: "13",
  },
];

export function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <HeroGeometric />

      {/* Trust bar - UI UX Pro Max */}
      <section className="py-16 px-6 relative overflow-hidden bg-gradient-to-br from-stone-50 via-white to-stone-100 border-y border-stone-200 shadow-[inset_0_1px_0_rgba(255,255,255,1)]">
        {/* Abstract background elements */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[var(--color-action)]/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 text-center relative z-10">
          {[
            { val: '30+', label: 'Godina iskustva', icon: <Award className="w-6 h-6" /> },
            { val: '5.000+', label: 'Zadovoljnih klijenata', icon: <ShieldCheck className="w-6 h-6" /> },
            { val: '950°C', label: 'Max. temp. pečenja', icon: <Zap className="w-6 h-6" /> },
            { val: '100%', label: 'Otpornost na pranje', icon: <CheckCircle2 className="w-6 h-6" /> },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="flex flex-col items-center group bg-white/60 backdrop-blur-md border border-white/80 p-6 md:p-8 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-action)]/0 to-[var(--color-action)]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="w-14 h-14 rounded-full bg-stone-50 group-hover:bg-[var(--color-action)]/10 flex items-center justify-center text-[var(--color-action)] mb-4 transition-colors duration-300 group-hover:scale-110">
                {s.icon}
              </div>
              <div className="flex items-center gap-1.5 mb-2 group-hover:stat-pulse">
                <span className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-br from-[var(--color-charcoal)] to-stone-500">{s.val}</span>
              </div>
              <p className="text-xs md:text-sm text-stone-500 font-bold uppercase tracking-widest mt-1">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="usluge" className="py-24 px-6 bg-stone-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Naše Usluge</h2>
            <p className="text-stone-500 font-script text-2xl">Tradicija kvaliteta i preciznosti.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'Direktna štampa',
                desc: 'Profesionalna štampa na keramici, staklu i porculanu. Dugotrajne boje koje ne blede.',
                delay: 0,
              },
              {
                title: 'Fuzirano staklo',
                desc: 'Ručna izrada unikatnih predmeta, zdjela, plaketa i staklenih kuhinjskih zidova.',
                delay: 0.1,
              },
              {
                title: 'HoReCa program',
                desc: 'Kompletna rješenja za brendiranje ugostiteljskog inventara po najvišim standardima.',
                delay: 0.2,
              },
              {
                title: 'Ekspertska obrada',
                desc: 'Termička obrada u kontrolisanim uslovima do 950°C za maksimalnu trajnost.',
                delay: 0.3,
              },
            ].map((s) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: s.delay }}
                className="card-expert"
              >
                <div className="w-12 h-12 bg-[var(--color-action)]/10 rounded-xl flex items-center justify-center text-[var(--color-action)] mb-6 mx-auto group-hover:scale-110 transition-transform">
                  <CheckCircle2 size={24} />
                </div>
                <h3 className="text-xl font-bold mb-4">{s.title}</h3>
                <p className="text-stone-600 leading-relaxed text-sm">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Signal: Expert Certifications */}
      <section className="py-12 bg-white border-y border-stone-100">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center items-center gap-12 grayscale opacity-40">
          <div className="flex items-center gap-2"><ShieldCheck size={32} /><span className="font-bold text-sm tracking-tighter">SIGURNA OBRADA</span></div>
          <div className="flex items-center gap-2"><Award size={32} /><span className="font-bold text-sm tracking-tighter">PREMIUM KVALITET</span></div>
          <div className="flex items-center gap-2"><Zap size={32} /><span className="font-bold text-sm tracking-tighter">BRZA ISPORUKA</span></div>
          <div className="flex items-center gap-2 text-[var(--color-trust)] opacity-100"><ShieldCheck size={32} /><span className="font-bold text-sm tracking-tighter">VERIFIKOVAN B2B PARTNER</span></div>
        </div>
      </section>

      {/* Clients Marquee */}
      <section id="klijenti" className="py-16 px-6 border-t border-stone-200 bg-white">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-center text-sm font-bold text-stone-400 uppercase tracking-widest mb-10">Sa ponosom sarađujemo</h3>
          <div className="marquee-wrapper">
            <div className="marquee-track items-center">
              {[
                { name: 'FK Željezničar', logo: '/Zeljeznicar_logo.svg.png' },
                { name: 'FDS', logo: '/Fabrika_duhana_Sarajevo_logo.png' },
                { name: 'Sarajevo osiguranje', logo: '/sarajevo osiguranje.png' },
                { name: 'Sarajevska pivara', logo: '/sarajevska-pivara-logo.png' },
                { name: 'Raiffeisen Leasing', logo: '/raifaisenn logo.png' },
                { name: 'Mercator', logo: '/Mercator_(лого).svg.png' },
                { name: 'Prima', logo: '/prima.png' },
                { name: 'FK Željezničar', logo: '/Zeljeznicar_logo.svg.png' },
                { name: 'FDS', logo: '/Fabrika_duhana_Sarajevo_logo.png' },
                { name: 'Sarajevo osiguranje', logo: '/sarajevo osiguranje.png' },
                { name: 'Sarajevska pivara', logo: '/sarajevska-pivara-logo.png' },
                { name: 'Raiffeisen Leasing', logo: '/raifaisenn logo.png' },
                { name: 'Mercator', logo: '/Mercator_(лого).svg.png' },
                { name: 'Prima', logo: '/prima.png' },
              ].map((client, idx) => (
                <img
                  key={idx}
                  src={client.logo}
                  alt={client.name}
                  className="h-12 md:h-16 w-auto object-contain mx-10 shrink-0 opacity-80 hover:opacity-100 hover:scale-105 transition-all duration-300 drop-shadow-sm"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-24 px-6 bg-stone-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Šta kažu naši klijenti</h2>
            <div className="flex justify-center gap-1 text-[var(--color-action)]">
              {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((r, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm flex flex-col"
              >
                <Quote size={28} className="text-[var(--color-action)] mb-4 opacity-60" />
                <p className="text-stone-600 mb-6 italic leading-relaxed flex-grow">"{r.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-stone-200 overflow-hidden shrink-0">
                    <img
                      src={`https://i.pravatar.cc/150?img=${r.img}`}
                      alt={r.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <p className="font-bold text-[var(--color-charcoal)]">{r.name}</p>
                    <p className="text-xs text-stone-500">{r.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 px-6 bg-[var(--color-action)]">
        <div className="max-w-3xl mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Spremi za narudžbu?</h2>
          <p className="text-white/85 text-lg mb-8">Kontaktirajte nas danas i dobijte besplatnu konsultaciju o vašem projektu.</p>
          <Link
            to="/kontakt"
            className="inline-flex bg-white text-[var(--color-action)] hover:bg-[var(--color-charcoal)] hover:text-white px-10 py-5 rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-xl cursor-pointer relative overflow-hidden before:absolute before:inset-0 before:rounded-[inherit] before:bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.4)_50%,transparent_75%,transparent_100%)] before:bg-[length:250%_250%,100%_100%] before:bg-[position:200%_0,0_0] before:bg-no-repeat before:transition-[background-position_0s_ease] before:duration-1000 hover:before:bg-[position:-100%_0,0_0]"
          >
            Kontaktirajte nas
          </Link>
        </div>
      </section>
    </div>
  );
}
