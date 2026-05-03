import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Hero() {
  return (
    <section className="pt-32 pb-16 md:pt-48 md:pb-32 bg-white overflow-hidden">
      <div className="bnpp-container">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-bnpp-text-primary leading-[1.1] mb-6"
            >
              Bienvenue dans votre banque au quotidien
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-lg md:text-xl text-bnpp-text-secondary mb-8 max-w-lg"
            >
              Des solutions simples et sécurisées pour gérer votre argent où que vous soyez.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 mb-12"
            >
              <button className="btn-primary flex items-center justify-center gap-2 group">
                Ouvrir un compte en ligne
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="btn-secondary flex items-center justify-center">
                Découvrir nos offres
              </button>
            </motion.div>
            
            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="flex flex-wrap gap-x-8 gap-y-4"
            >
              <div className="flex items-center gap-2 text-sm text-bnpp-text-secondary">
                <CheckCircle2 size={18} className="text-bnpp-green-primary" />
                Ouverture en 10 min
              </div>
              <div className="flex items-center gap-2 text-sm text-bnpp-text-secondary">
                <CheckCircle2 size={18} className="text-bnpp-green-primary" />
                Sans engagement
              </div>
              <div className="flex items-center gap-2 text-sm text-bnpp-text-secondary">
                <CheckCircle2 size={18} className="text-bnpp-green-primary" />
                100% sécurisé
              </div>
            </motion.div>
          </motion.div>
          
          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="w-full aspect-[4/3] rounded-2xl bg-gradient-to-br from-bnpp-green-light to-bnpp-green-primary shadow-2xl relative overflow-hidden"
            >
               {/* Abstract inner shapes for "banking" feel */}
               <div className="absolute top-1/4 left-1/4 w-32 h-32 rounded-lg bg-white/20 backdrop-blur-sm transform rotate-12" />
               <div className="absolute bottom-1/4 right-1/4 w-48 h-24 rounded-full bg-white/10 backdrop-blur-sm" />
               <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/10 to-transparent" />
               
               {/* Card mock element */}
               <div className="absolute center inset-0 flex items-center justify-center">
                  <div className="w-[80%] h-[30%] bg-white/20 backdrop-blur-md rounded-xl border border-white/30 shadow-lg flex items-center px-6">
                    <div className="w-10 h-6 bg-yellow-400/80 rounded sm" />
                  </div>
               </div>
            </motion.div>
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-bnpp-green-medium rounded-full blur-3xl opacity-30 animate-pulse" />
            <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-bnpp-green-light rounded-full blur-3xl opacity-20" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
