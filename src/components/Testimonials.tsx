import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Marie L.',
    role: 'Client depuis 5 ans',
    text: "L'application mobile est d'une fluidité incroyable. Je gère tous mes virements et mon épargne en quelques clics. Le service client est toujours disponible quand j'en ai besoin.",
    rating: 5
  },
  {
    name: 'Thomas D.',
    role: 'Entrepreneur',
    text: "J'ai ouvert mon compte professionnel en moins de 15 minutes. L'accompagnement pour mon prêt immobilier a été exemplaire. Une banque qui comprend vraiment les besoins des actifs.",
    rating: 5
  },
  {
    name: 'Sophie G.',
    role: 'Étudiante',
    text: "Offre gratuite pour les jeunes avec tous les avantages d'une grande banque. La sécurité est au rendez-vous et je n'ai jamais eu de frais cachés. Je recommande vivement !",
    rating: 4
  }
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-20 bg-white">
      <div className="bnpp-container">
        <div className="max-w-4xl mx-auto text-center">
          <Quote size={48} className="mx-auto text-bnpp-green-light mb-8 opacity-50" />
          
          <div className="relative h-[300px] md:h-[200px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0"
              >
                <div className="flex justify-center gap-1 mb-6">
                  {[...Array(testimonials[current].rating)].map((_, i) => (
                    <Star key={i} size={18} className="fill-bnpp-green-primary text-bnpp-green-primary" />
                  ))}
                </div>
                <p className="text-xl md:text-2xl font-medium text-bnpp-text-primary leading-relaxed mb-8 italic">
                  "{testimonials[current].text}"
                </p>
                <div>
                  <h4 className="font-bold text-bnpp-text-primary">{testimonials[current].name}</h4>
                  <p className="text-sm text-bnpp-text-secondary">{testimonials[current].role}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex justify-center gap-3 mt-12">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  current === i ? 'bg-bnpp-green-primary w-8' : 'bg-bnpp-border'
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
