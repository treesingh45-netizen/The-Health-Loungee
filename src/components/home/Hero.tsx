import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax/Zoom effect */}
      <motion.div 
        className="absolute inset-0 z-0"
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10, ease: 'easeOut' }}
      >
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
          alt="Luxury Skin Clinic" 
          className="w-full h-full object-cover"
        />
      </motion.div>

      <div className="relative z-20 text-center px-4 max-w-4xl mx-auto mt-20">
        <motion.h1 
          className="text-4xl md:text-6xl lg:text-7xl font-serif text-white mb-6 leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          Reveal Your <span className="text-[var(--color-accent)] italic">Natural Beauty</span>
        </motion.h1>
        
        <motion.p 
          className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto font-light leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          Premium Skin Care & Aesthetic Treatments in Lahore. Personalized solutions using advanced technology and expert dermatologists.
        </motion.p>

        <motion.div 
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <Link 
            to="/contact" 
            className="bg-[var(--color-primary)] text-white px-8 py-4 rounded-full text-base font-medium hover:bg-[var(--color-primary-dark)] transition-all flex items-center gap-2 hover:gap-4 w-full sm:w-auto justify-center"
          >
            Book Appointment <ArrowRight size={20} />
          </Link>
          <a 
            href="https://wa.me/923230101999" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full text-base font-medium hover:bg-white hover:text-[var(--color-primary)] transition-all w-full sm:w-auto justify-center"
          >
            WhatsApp Consultation
          </a>
        </motion.div>
      </div>
    </section>
  );
}
