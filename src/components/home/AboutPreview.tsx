import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export function AboutPreview() {
  return (
    <section className="py-24 px-4 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px w-12 bg-[var(--color-accent)]"></div>
            <span className="text-[var(--color-accent)] font-medium uppercase tracking-widest text-sm">About Us</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">
            Experience Beauty with <span className="italic text-[var(--color-accent)]">Confidence</span>
          </h2>
          <p className="text-[var(--color-text-light)] mb-6 text-lg leading-relaxed">
            At The Health Lounge, we combine advanced dermatology with personalized care to deliver exceptional skin treatments in a luxurious and comfortable environment.
          </p>
          <p className="text-[var(--color-text-light)] mb-10 text-lg leading-relaxed">
            Our experienced specialists focus on healthy, glowing skin using modern technology and internationally recognized procedures.
          </p>
          <Link 
            to="/about"
            className="inline-block border-b-2 border-[var(--color-primary)] text-[var(--color-primary)] font-medium pb-1 hover:text-[var(--color-accent)] hover:border-[var(--color-accent)] transition-colors"
          >
            Discover Our Story
          </Link>
        </motion.div>
        
        <motion.div
          className="relative"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative rounded-t-full overflow-hidden border-8 border-white shadow-2xl z-10 w-4/5 ml-auto">
            <img 
              src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80" 
              alt="Doctor consulting patient" 
              className="w-full h-[600px] object-cover"
            />
          </div>
          <div className="absolute bottom-10 left-0 w-2/3 rounded-2xl overflow-hidden border-8 border-white shadow-2xl z-20">
            <img 
              src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1153&q=80" 
              alt="Luxury clinic interior" 
              className="w-full h-[300px] object-cover"
            />
          </div>
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-[var(--color-accent)]/10 rounded-full blur-2xl z-0"></div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-[var(--color-primary)]/5 rounded-full blur-2xl z-0"></div>
        </motion.div>
      </div>
    </section>
  );
}
