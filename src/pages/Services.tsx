import { motion } from 'motion/react';
import { Droplets, Sparkles, Zap, Scissors } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Services() {
  const serviceCategories = [
    {
      id: 'facials',
      title: 'Facial Treatments',
      icon: <Droplets size={24} />,
      items: ['Hydra Facial', 'Gold Facial', 'Deep Cleansing Facial', 'Acne Facial', 'Anti-aging Facial', 'Skin Brightening'],
      image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 'skin',
      title: 'Skin Treatments',
      icon: <Sparkles size={24} />,
      items: ['Acne Treatment', 'Pigmentation Removal', 'Melasma Treatment', 'Scar Removal', 'Stretch Mark Reduction', 'Rosacea Treatment'],
      image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 'laser',
      title: 'Laser Treatments',
      icon: <Zap size={24} />,
      items: ['Laser Hair Removal', 'Carbon Laser Facial', 'Laser Skin Rejuvenation', 'Tattoo Removal', 'Pigmentation Laser'],
      image: 'https://images.pexels.com/photos/5069508/pexels-photo-5069508.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 'anti-aging',
      title: 'Anti-Aging & Injectables',
      icon: <Sparkles size={24} />,
      items: ['Botox', 'Dermal Fillers', 'Thread Lift', 'PRP Therapy', 'Microneedling'],
      image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 'hair',
      title: 'Hair Treatments',
      icon: <Scissors size={24} />,
      items: ['PRP Hair Restoration', 'Hair Growth Therapy', 'Scalp Treatment', 'Hair Loss Consultation'],
      image: 'https://images.pexels.com/photos/7755473/pexels-photo-7755473.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 'body',
      title: 'Body Treatments',
      icon: <Droplets size={24} />,
      items: ['Body Contouring', 'Fat Reduction', 'Skin Tightening', 'Cellulite Reduction'],
      image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800'
    }
  ];

  return (
    <div className="pt-24 min-h-screen bg-[var(--color-background)]">
      {/* Header */}
      <div className="bg-[var(--color-primary-dark)] text-white py-20 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-serif mb-4">Our Services</h1>
        <p className="text-gray-300 max-w-2xl mx-auto font-light">Comprehensive aesthetic and dermatological treatments tailored to reveal your best self.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="space-y-24">
          {serviceCategories.map((category, idx) => (
            <motion.div 
              key={category.id}
              className={`flex flex-col lg:flex-row gap-12 items-center ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <div className="lg:w-1/2 w-full relative">
                <div className="absolute inset-0 bg-[var(--color-accent)] translate-x-4 translate-y-4 rounded-2xl opacity-20"></div>
                <img src={category.image} alt={category.title} className="w-full h-[400px] object-cover rounded-2xl relative z-10 shadow-xl" />
              </div>
              <div className="lg:w-1/2 w-full">
                <div className="flex items-center gap-4 mb-6 text-[var(--color-primary)]">
                  <div className="p-3 bg-[var(--color-primary)]/10 rounded-full text-[var(--color-primary)]">
                    {category.icon}
                  </div>
                  <h2 className="text-3xl font-serif">{category.title}</h2>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  {category.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-[var(--color-accent)]"></div>
                      <span className="text-[var(--color-text-light)]">{item}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="inline-block bg-[var(--color-primary)] text-white px-8 py-3 rounded-full text-sm font-medium hover:bg-[var(--color-primary-dark)] transition-colors">
                  Book {category.title}
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
