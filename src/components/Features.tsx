import { motion } from 'motion/react';
import { CreditCard, Landmark, PiggyBank, Home, Smartphone, ShieldCheck } from 'lucide-react';

const features = [
  {
    icon: CreditCard,
    title: 'Cartes bancaires',
    description: 'Des cartes adaptées à vos besoins avec des plafonds personnalisables et une gestion en temps réel.',
    link: 'En savoir plus →'
  },
  {
    icon: Landmark,
    title: 'Comptes courants',
    description: 'Gérez votre argent au quotidien avec un compte gratuit, sans frais de tenue de compte sous conditions.',
    link: 'Découvrir nos comptes →'
  },
  {
    icon: PiggyBank,
    title: 'Épargne',
    description: "Faites fructifier votre argent avec nos solutions d'épargne rémunérées et sécurisées.",
    link: 'Voir les livrets →'
  },
  {
    icon: Home,
    title: 'Crédits immobiliers',
    description: 'Devenez propriétaire avec nos taux compétitifs et un accompagnement personnalisé pas à pas.',
    link: 'Simulez votre prêt →'
  },
  {
    icon: Smartphone,
    title: 'Application mobile',
    description: 'Accédez à vos comptes 24/7 depuis votre smartphone avec la meilleure application bancaire.',
    link: 'En savoir plus →'
  },
  {
    icon: ShieldCheck,
    title: 'Assurances',
    description: 'Protégez ce qui compte vraiment pour vous avec nos formules adaptées à votre style de vie.',
    link: 'Découvrir nos offres →'
  }
];

export default function Features() {
  return (
    <section className="py-20 bg-bnpp-bg-gray">
      <div className="bnpp-container">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-bnpp-text-primary mb-4"
          >
            Nos services bancaires
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-bnpp-text-secondary max-w-2xl mx-auto"
          >
            Tout ce dont vous avez besoin pour gérer votre argent, épargner pour l'avenir et réaliser vos projets.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white p-8 rounded-xl border border-bnpp-border shadow-card hover:shadow-hover hover:border-bnpp-green-primary transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="w-14 h-14 bg-[#E8F5EF] rounded-xl flex items-center justify-center text-bnpp-green-primary mb-6 transition-transform duration-300 group-hover:scale-110">
                <feature.icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-bnpp-text-primary mb-3">
                {feature.title}
              </h3>
              <p className="text-bnpp-text-secondary text-sm leading-relaxed mb-6">
                {feature.description}
              </p>
              <a 
                href="#" 
                className="text-bnpp-green-primary font-semibold text-sm hover:underline flex items-center"
              >
                {feature.link}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
