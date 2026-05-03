import { motion } from 'motion/react';
import { Users, Star, Headset, Smartphone } from 'lucide-react';

const stats = [
  { icon: Users, value: '2M+', label: 'Clients satisfaits' },
  { icon: Star, value: '98%', label: 'Taux de satisfaction' },
  { icon: Headset, value: '24/7', label: 'Support client' },
  { icon: Smartphone, value: '100%', label: 'Application digitale' },
];

export default function Stats() {
  return (
    <section className="py-16 bg-white border-y border-bnpp-border">
      <div className="bnpp-container">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center text-center"
            >
              <div className="w-12 h-12 bg-bnpp-bg-gray rounded-full flex items-center justify-center text-bnpp-green-primary mb-4">
                <stat.icon size={24} />
              </div>
              <div className="text-3xl font-bold text-bnpp-text-primary mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-bnpp-text-secondary font-medium lowercase first-letter:uppercase">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
