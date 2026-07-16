import { motion } from 'motion/react';
import { Star } from 'lucide-react';

const testimonials = [
  {
    text: "The doctors are extremely professional and my skin has never looked better. Highly recommend the Hydra Facial!",
    author: "Ayesha Malik",
    rating: 5
  },
  {
    text: "Highly recommended clinic in Lahore. The staff is welcoming and the environment is truly luxurious and hygienic.",
    author: "Zainab Ali",
    rating: 5
  },
  {
    text: "Luxury environment and excellent service. My laser hair removal results have been fantastic.",
    author: "Fatima Noor",
    rating: 5
  }
];

export function Testimonials() {
  return (
    <section className="py-24 bg-[var(--color-primary-dark)] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <div className="flex justify-center items-center gap-4 mb-4">
            <div className="h-px w-12 bg-[var(--color-accent)]"></div>
            <span className="text-[var(--color-accent)] font-medium uppercase tracking-widest text-sm">Patient Stories</span>
            <div className="h-px w-12 bg-[var(--color-accent)]"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif">What Our Clients Say</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, index) => (
            <motion.div
              key={index}
              className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="flex mb-4 text-[var(--color-accent)]">
                {[...Array(test.rating)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
              </div>
              <p className="text-gray-300 italic mb-6 leading-relaxed">"{test.text}"</p>
              <p className="font-medium text-white">{test.author}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
