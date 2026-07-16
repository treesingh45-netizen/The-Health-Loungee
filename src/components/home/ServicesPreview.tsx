import { motion } from 'motion/react';
import { Sparkles, Droplets, Zap, Scissors } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  { icon: Droplets, title: 'Facial Treatments', desc: 'Hydra Facial, Deep Cleansing, Anti-aging' },
  { icon: Sparkles, title: 'Skin Treatments', desc: 'Acne, Pigmentation, Scar Removal' },
  { icon: Zap, title: 'Laser Treatments', desc: 'Hair Removal, Carbon Facial, Tattoo Removal' },
  { icon: Scissors, title: 'Hair & Body', desc: 'PRP Therapy, Body Contouring, Fat Reduction' },
];

export function ServicesPreview() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <div className="flex justify-center items-center gap-4 mb-4">
            <div className="h-px w-12 bg-[var(--color-accent)]"></div>
            <span className="text-[var(--color-accent)] font-medium uppercase tracking-widest text-sm">Our Expertise</span>
            <div className="h-px w-12 bg-[var(--color-accent)]"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif">Premium Treatments</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="bg-[var(--color-background)] p-8 rounded-2xl border border-transparent hover:border-[var(--color-accent)]/30 hover:bg-white hover:shadow-xl transition-all duration-300 group text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="w-20 h-20 mx-auto bg-white rounded-full flex items-center justify-center mb-6 shadow-sm text-[var(--color-primary)] group-hover:scale-110 transition-transform duration-300">
                <service.icon size={32} strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-4">{service.title}</h3>
              <p className="text-[var(--color-text-light)] text-sm leading-relaxed mb-6">
                {service.desc}
              </p>
              <Link 
                to="/services" 
                className="text-sm font-medium text-[var(--color-accent)] hover:text-[var(--color-primary)] transition-colors uppercase tracking-wider"
              >
                Explore Details
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
