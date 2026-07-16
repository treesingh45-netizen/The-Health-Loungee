import { motion } from 'motion/react';

const stats = [
  { value: '2500+', label: 'Happy Clients' },
  { value: '8+', label: 'Years Experience' },
  { value: '20+', label: 'Professional Treatments' },
  { value: '98%', label: 'Satisfied Patients' },
];

export function Stats() {
  return (
    <section className="py-20 bg-[var(--color-background)] border-t border-b border-[var(--color-primary)]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="text-4xl md:text-5xl font-serif text-[var(--color-accent)] mb-2 font-bold">{stat.value}</div>
              <div className="text-[var(--color-primary)] font-medium text-sm uppercase tracking-wider">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
