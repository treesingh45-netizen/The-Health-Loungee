import { motion } from 'motion/react';
import { ArrowRight, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Blog() {
  const posts = [
    {
      title: 'Top 10 Skin Care Tips for Glowing Skin',
      category: 'Skin Care',
      date: 'Oct 12, 2026',
      excerpt: 'Discover the essential daily routines and products that can help you achieve that natural, healthy glow all year round.',
      image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=800'
    },
    {
      title: 'The Benefits of Hydra Facial Explained',
      category: 'Treatments',
      date: 'Sep 28, 2026',
      excerpt: 'Why is everyone talking about the Hydra Facial? Learn how this non-invasive treatment cleanses, extracts, and hydrates your skin.',
      image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=800'
    },
    {
      title: 'Laser Hair Removal: What You Need to Know',
      category: 'Laser',
      date: 'Sep 15, 2026',
      excerpt: 'Thinking about ditching the razor? Here is your complete guide to laser hair removal, including preparation and aftercare.',
      image: 'https://images.pexels.com/photos/5069508/pexels-photo-5069508.jpeg?auto=compress&cs=tinysrgb&w=800'
    }
  ];

  return (
    <div className="pt-24 min-h-screen bg-[var(--color-background)]">
      <div className="bg-[var(--color-primary-dark)] text-white py-20 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-serif mb-4">Aesthetic Insights</h1>
        <p className="text-gray-300 max-w-2xl mx-auto font-light">Expert advice, beauty tips, and the latest trends in dermatology.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <motion.article 
              key={i}
              className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 flex flex-col"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="relative h-60 overflow-hidden">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-4 left-4 bg-[var(--color-accent)] text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                  {post.category}
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex items-center text-gray-400 text-xs mb-3">
                  <Calendar size={14} className="mr-1" />
                  {post.date}
                </div>
                <h3 className="text-xl font-serif text-[var(--color-primary)] mb-3 leading-tight">{post.title}</h3>
                <p className="text-[var(--color-text-light)] text-sm mb-6 flex-grow">{post.excerpt}</p>
                <Link to="/blog" className="flex items-center text-[var(--color-accent)] font-medium text-sm hover:text-[var(--color-primary)] transition-colors group">
                  Read Article <ArrowRight size={16} className="ml-1 transform group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
