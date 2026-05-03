import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';

export default function CTABanner() {
  return (
    <section className="py-20">
      <div className="bnpp-container">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-bnpp-green-primary to-bnpp-green-dark rounded-3xl p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl"
        >
          {/* Decorative backgrounds */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-bnpp-green-light/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
          
          <div className="relative z-10 max-w-2xl mx-auto">
            <motion.div
               animate={{ rotate: [0, 15, -15, 0] }}
               transition={{ duration: 4, repeat: Infinity }}
               className="inline-block mb-6"
            >
              <Sparkles size={40} className="text-bnpp-green-light" />
            </motion.div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Prêt à ouvrir votre compte ?</h2>
            <p className="text-xl text-bnpp-green-light mb-10 leading-relaxed">
              Rejoignez 2 millions de clients et profitez d'une banque qui s'adapte à votre vie. Sans engagement et 100% en ligne.
            </p>
            <button className="bg-white text-bnpp-green-primary font-bold py-4 px-10 rounded-xl text-lg hover:bg-bnpp-bg-gray transition-all shadow-xl active:scale-95">
              Ouvrir un compte maintenant
            </button>
            <p className="mt-6 text-sm text-bnpp-green-light/80">
              * Offre soumise à conditions. Voir modalités sur le site.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
