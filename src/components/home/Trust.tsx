import { motion } from 'motion/react';
import { Award, Sparkles, UserCheck, ShieldCheck } from 'lucide-react';

const features = [
  { icon: Award, title: 'Certified Specialists', desc: 'Expert dermatologists' },
  { icon: Sparkles, title: 'Modern Equipment', desc: 'Latest aesthetic tech' },
  { icon: UserCheck, title: 'Personalized Treatment', desc: 'Custom care plans' },
  { icon: ShieldCheck, title: 'Safe & Hygienic', desc: 'Sterile environment' },
];

export function Trust() {
  return (
    <section className="relative -mt-16 z-30 px-4 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            className="bg-white/90 backdrop-blur-xl p-8 rounded-2xl shadow-xl border border-white/20 text-center group hover:-translate-y-2 transition-transform duration-300"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <div className="w-16 h-16 mx-auto bg-[var(--color-background)] rounded-full flex items-center justify-center mb-6 text-[var(--color-accent)] group-hover:bg-[var(--color-primary)] group-hover:text-white transition-colors">
              <feature.icon size={32} />
            </div>
            <h3 className="font-serif text-xl font-semibold mb-2">{feature.title}</h3>
            <p className="text-[var(--color-text-light)] text-sm">{feature.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
