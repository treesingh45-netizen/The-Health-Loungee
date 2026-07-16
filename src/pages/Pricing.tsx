import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Pricing() {
  const plans = [
    {
      name: 'Basic Skin Consultation',
      price: '3,000',
      period: '',
      popular: false,
      features: ['Skin Analysis', 'Consultation with Dermatologist', 'Personalized Treatment Plan', 'Product Recommendations'],
    },
    {
      name: 'Facial Glow Package',
      price: '8,500',
      period: '',
      popular: true,
      features: ['Deep Cleansing', 'Premium Facial', 'Hydration Mask', 'Face & Neck Massage', 'Post-treatment Care Guide'],
    },
    {
      name: 'Premium Skin Care Package',
      price: '18,000',
      period: '',
      popular: false,
      features: ['Expert Consultation', 'Advanced Facial', 'Laser Session (Targeted)', 'PRP Therapy', 'Free Follow-up'],
    },
    {
      name: 'VIP Beauty Membership',
      price: '40,000',
      period: '/month',
      popular: false,
      features: ['Priority Booking', 'Monthly Premium Facial', 'Unlimited Skin Consultations', 'Exclusive 15% Off Products', 'Free Follow-up Sessions'],
    }
  ];

  return (
    <div className="pt-24 min-h-screen bg-[var(--color-background)]">
      {/* Header */}
      <div className="bg-[var(--color-primary-dark)] text-white py-20 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-serif mb-4">Transparent Pricing</h1>
        <p className="text-gray-300 max-w-2xl mx-auto font-light">Invest in your skin with our premium, competitively priced treatment packages.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              className={`relative bg-white rounded-2xl shadow-xl overflow-hidden border ${plan.popular ? 'border-[var(--color-accent)] shadow-2xl scale-105 z-10' : 'border-gray-100'} flex flex-col`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              {plan.popular && (
                <div className="bg-[var(--color-accent)] text-white text-center py-2 text-xs font-bold uppercase tracking-widest">
                  Most Popular
                </div>
              )}
              <div className="p-8 flex-grow">
                <h3 className="text-xl font-serif text-[var(--color-primary)] mb-2">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-sm text-gray-500">PKR</span>
                  <span className="text-4xl font-bold text-[var(--color-primary)] ml-1">{plan.price}</span>
                  <span className="text-sm text-gray-500">{plan.period}</span>
                </div>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-3">
                      <Check size={18} className="text-[var(--color-accent)] shrink-0 mt-0.5" />
                      <span className="text-[var(--color-text-light)] text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-8 pt-0 mt-auto">
                <Link
                  to="/contact"
                  className={`block w-full text-center py-3 rounded-full text-sm font-medium transition-colors ${
                    plan.popular
                      ? 'bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-dark)]'
                      : 'bg-gray-100 text-[var(--color-primary)] hover:bg-gray-200'
                  }`}
                >
                  Book Now
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
