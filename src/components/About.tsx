import { motion } from 'motion/react';
import { Heart, Users, Sparkles } from 'lucide-react';

const cards = [
  {
    icon: Heart,
    title: "Our Mission",
    description: "Creating a personalized boutique shopping experience where every woman feels beautiful, confident, and celebrated."
  },
  {
    icon: Users,
    title: "Size Inclusivity",
    description: "Fashion is for everyone. We proudly offer a carefully curated selection of stylish clothing in sizes Small through 4X."
  },
  {
    icon: Sparkles,
    title: "Seasonal Trends",
    description: "Stay ahead of the curve with our constantly updated collections featuring the latest styles, colors, and silhouettes."
  }
];

export function About() {
  return (
    <section id="about" className="py-24 px-4 md:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <motion.h2 
          className="font-serif text-4xl md:text-5xl mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Welcome to Denim & Pearls
        </motion.h2>
        <motion.div 
          className="w-24 h-1 bg-pastel-pink mx-auto"
          initial={{ width: 0 }}
          whileInView={{ width: 96 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {cards.map((card, index) => (
          <motion.div
            key={index}
            className="bg-white p-8 rounded-2xl shadow-sm border border-pastel-green/30 hover:shadow-md transition-shadow"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            whileHover={{ y: -5 }}
          >
            <div className="w-12 h-12 bg-pastel-pink rounded-full flex items-center justify-center mb-6 text-ink">
              <card.icon size={24} strokeWidth={1.5} />
            </div>
            <h3 className="font-serif text-2xl mb-3">{card.title}</h3>
            <p className="text-ink/70 leading-relaxed font-light">
              {card.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
