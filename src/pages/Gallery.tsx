import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export function Gallery() {
  const [filter, setFilter] = useState('all');
  
  const categories = ['all', 'acne', 'laser', 'facial', 'hair'];
  
  const images = [
    { id: 1, category: 'facial', src: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=800', title: 'Hydra Facial Result' },
    { id: 2, category: 'laser', src: 'https://images.pexels.com/photos/5069508/pexels-photo-5069508.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Laser Hair Removal' },
    { id: 3, category: 'acne', src: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=800', title: 'Acne Scar Treatment' },
    { id: 4, category: 'hair', src: 'https://images.pexels.com/photos/7755473/pexels-photo-7755473.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'PRP Hair Therapy' },
    { id: 5, category: 'facial', src: 'https://images.unsplash.com/photo-1506003058866-e05e581dc41d?auto=format&fit=crop&q=80&w=800', title: 'Anti-Aging Facial' },
    { id: 6, category: 'laser', src: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=800', title: 'Carbon Laser Peel' },
  ];

  const filteredImages = filter === 'all' ? images : images.filter(img => img.category === filter);

  return (
    <div className="pt-24 min-h-screen bg-[var(--color-background)]">
      <div className="bg-[var(--color-primary-dark)] text-white py-20 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-serif mb-4">Results Gallery</h1>
        <p className="text-gray-300 max-w-2xl mx-auto font-light">Real patients, real results. Browse our transformative treatments.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-colors capitalize ${
                filter === cat 
                  ? 'bg-[var(--color-primary)] text-white' 
                  : 'bg-white text-[var(--color-primary)] hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredImages.map(img => (
              <motion.div
                key={img.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="relative group rounded-2xl overflow-hidden shadow-lg aspect-square"
              >
                <img src={img.src} alt={img.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-6 text-center">
                  <h3 className="text-white font-serif text-xl translate-y-4 group-hover:translate-y-0 transition-transform duration-300">{img.title}</h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
