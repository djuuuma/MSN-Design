import { motion } from 'motion/react';

export function Usluge() {
  return (
    <div className="w-full">
      <section className="py-24 px-6 bg-stone-50 min-h-screen">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold mb-6 text-[var(--color-charcoal)]">Naše Usluge</h1>
            <p className="text-stone-500 font-script text-3xl mb-12">Tradicija kvaliteta i preciznosti.</p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-4xl mx-auto bg-white p-10 rounded-3xl shadow-sm text-left text-lg leading-relaxed text-stone-700 space-y-6"
            >
              <p>
                Osnovna djelatnost firme <strong>"MSN Design" d.o.o Sarajevo</strong> je štampa na proizvode od keramike, stakla, arkopala i porculana, kao i proizvodnja predmeta (zdjele, kuhinjski zidovi, plakete i dr.) od fuzioniranog i topljenog stakla.
              </p>
              <p>
                Štampa i dekorisanje predmeta (čaše, šolje, tanjiri i dr.) se vrši najkvalitetnijim tehničko-tehnološkim metodama, koje se završavaju termičkom obradom (staklo-580°C, keramika-800°C, topljeno staklo-950°C) pečenjem boje u posebnim pećima zapremine 600 l vođenim mikroprocesorom za kontrolu temperature i vremena. Samo tako obrađeni predmeti postaju otporni na fizičko i hemijsko djelovanje.
              </p>
              <p>
                Specijalizovani smo za proizvodnju <strong>termopreslikača</strong> (preslikača za pečenje) za staklo i keramiku, koje izrađujemo od najkvalitetnijih boja (H32 i H64 professional) za klijente koji posjeduju vlastite peći za termičku obradu.
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow-sm text-center hover:shadow-md transition-shadow"
            >
              <h3 className="text-xl font-bold mb-4">Direktna štampa</h3>
              <p className="text-stone-600">Profesionalna štampa na keramici, staklu, arcopalu i porculanu sa visokom otpornošću.</p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm text-center hover:shadow-md transition-shadow"
            >
              <h3 className="text-xl font-bold mb-4">Fuzirano staklo</h3>
              <p className="text-stone-600">Proizvodnja predmeta od fuziranog i kaljenog stakla (kreiranje zdjela, plaketa, kuhinjskih zidova).</p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white p-8 rounded-2xl shadow-sm text-center hover:shadow-md transition-shadow"
            >
              <h3 className="text-xl font-bold mb-4">HoReCa program</h3>
              <p className="text-stone-600">Brendiranje i štampa na čaše, flaše, pepeljare i šolje za kafiće i restorane.</p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-white p-8 rounded-2xl shadow-sm text-center hover:shadow-md transition-shadow"
            >
              <h3 className="text-xl font-bold mb-4">Industrijska kvaliteta</h3>
              <p className="text-stone-600">Svi naši otisci prolaze rigorozne kontrole i termičku obradu koja garantuje postojanost u industrijskim uslovima.</p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
