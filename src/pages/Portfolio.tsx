import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

const portfolioItems = [
  {
    title: "Kuhinjski zid od fuziranog stakla (Varijanta 1)",
    client: "Privatni klijent",
    category: "Fuzirano staklo",
    image: "/kuhinja moj rad.png",
  },
  {
    title: "Kuhinjski zid od fuziranog stakla (Varijanta 2)",
    client: "Privatni klijent",
    category: "Fuzirano staklo",
    image: "/kuhinja moj rad2.png",
  },
  {
    title: "Promo šolje za kafiće i restorane",
    client: "HoReCa",
    category: "Keramika",
    image: "/moj rad puno soljica.png",
  },
  {
    title: "Brendirana šolja sa logotipom",
    client: "Korporativni klijent",
    category: "Keramika",
    image: "/moj rad soljica.png",
  },
  {
    title: "Brendirana staklena pepeljara",
    client: "Caffe Bar",
    category: "Staklo",
    image: "/pepeljara.png",
  },
];

export function Portfolio() {
  return (
    <div className="w-full">
      {/* Header */}
      <section className="py-20 px-6 bg-stone-50">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-[var(--color-charcoal)]">Naš Portfolio</h1>
            <p className="text-xl text-stone-600 leading-relaxed max-w-2xl mx-auto">
              Pogledajte neke od naših najznačajnijih projekata rađenih za klijente širom Bosne i Hercegovine.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {portfolioItems.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative overflow-hidden rounded-2xl bg-stone-100 shadow-sm hover:shadow-xl transition-all"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-6">
                  <span className="text-xs font-bold uppercase tracking-widest text-[var(--color-action)] mb-2 block">
                    {item.category}
                  </span>
                  <h3 className="text-xl font-bold text-[var(--color-charcoal)] mb-1">
                    {item.title}
                  </h3>
                  <p className="text-stone-500 text-sm">
                    Klijent: {item.client}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-[var(--color-action)]">
        <div className="max-w-3xl mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Želite nešto slično?</h2>
          <p className="text-white/85 text-lg mb-8">Kontaktirajte nas za personaliziranu ponudu prilagođenu vašim potrebama.</p>
          <Link 
            to="/kontakt" 
            className="inline-block bg-white text-[var(--color-action)] hover:bg-stone-100 px-10 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-lg cursor-pointer"
          >
            Zatražite ponudu
          </Link>
        </div>
      </section>
    </div>
  );
}
