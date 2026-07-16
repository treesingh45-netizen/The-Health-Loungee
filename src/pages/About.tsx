import { motion } from 'motion/react';
import { Award, Heart, Shield, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

export function About() {
  const doctors = [
    {
      name: 'Dr. Sarah Ahmed',
      role: 'Lead Dermatologist',
      qualifications: 'MBBS, FCPS (Dermatology)',
      experience: '12+ Years Experience',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=600'
    },
    {
      name: 'Dr. Ali Khan',
      role: 'Aesthetic Physician',
      qualifications: 'MBBS, Dip. Aesthetic Medicine (UK)',
      experience: '8+ Years Experience',
      image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=600'
    },
    {
      name: 'Dr. Fatima Hassan',
      role: 'Laser Specialist',
      qualifications: 'MBBS, MCPS (Dermatology)',
      experience: '10+ Years Experience',
      image: 'https://images.pexels.com/photos/5207104/pexels-photo-5207104.jpeg?auto=compress&cs=tinysrgb&w=800'
    }
  ];

  return (
    <div className="pt-24 min-h-screen bg-[var(--color-background)]">
      {/* Header Image */}
      <div className="relative h-[400px] w-full">
        <div className="absolute inset-0 bg-black/50 z-10"></div>
        <img src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=2000" alt="Clinic Interior" className="w-full h-full object-cover" />
        <div className="absolute inset-0 z-20 flex items-center justify-center text-center">
          <div>
            <h1 className="text-5xl font-serif text-white mb-4">Our Story</h1>
            <p className="text-xl text-gray-200 font-light">Redefining aesthetic care in Lahore.</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-serif text-[var(--color-primary)] mb-6">A Legacy of Care & Excellence</h2>
            <p className="text-[var(--color-text-light)] mb-4 leading-relaxed">
              Founded with the vision to provide internationally recognized dermatological and aesthetic treatments in Pakistan, The Health Lounge has grown into a premier destination for skin and body care in Lahore.
            </p>
            <p className="text-[var(--color-text-light)] mb-4 leading-relaxed">
              We believe that true beauty comes from healthy skin. Our patient-first philosophy ensures that every treatment plan is carefully customized to address your unique concerns, skin type, and aesthetic goals.
            </p>
            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="flex items-center gap-3">
                <Award className="text-[var(--color-accent)]" />
                <span className="font-medium">Certified Doctors</span>
              </div>
              <div className="flex items-center gap-3">
                <Shield className="text-[var(--color-accent)]" />
                <span className="font-medium">FDA Approved Tech</span>
              </div>
              <div className="flex items-center gap-3">
                <Heart className="text-[var(--color-accent)]" />
                <span className="font-medium">Patient First</span>
              </div>
              <div className="flex items-center gap-3">
                <Star className="text-[var(--color-accent)]" />
                <span className="font-medium">5-Star Service</span>
              </div>
            </div>
          </motion.div>
          <motion.div
            className="grid grid-cols-2 gap-4"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=600" alt="Clinic 1" className="rounded-2xl shadow-lg mt-8" />
            <img src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=600" alt="Clinic 2" className="rounded-2xl shadow-lg mb-8" />
          </motion.div>
        </div>

        {/* Experts Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif text-[var(--color-primary)] mb-4">Meet Our Experts</h2>
          <p className="text-[var(--color-text-light)] max-w-2xl mx-auto">Our team of highly qualified dermatologists and aesthetic physicians are dedicated to delivering safe and effective results.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {doctors.map((doc, i) => (
            <motion.div 
              key={i}
              className="bg-white rounded-2xl overflow-hidden shadow-xl border border-gray-100 group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="relative h-80 overflow-hidden">
                <img src={doc.image} alt={doc.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <Link to="/contact" className="w-full bg-[var(--color-accent)] text-white text-center py-2 rounded-full text-sm font-medium hover:bg-white hover:text-[var(--color-primary)] transition-colors">Book Consultation</Link>
                </div>
              </div>
              <div className="p-6 text-center">
                <h3 className="text-xl font-serif text-[var(--color-primary)] mb-1">{doc.name}</h3>
                <p className="text-[var(--color-accent)] font-medium text-sm mb-3">{doc.role}</p>
                <p className="text-gray-500 text-xs mb-1">{doc.qualifications}</p>
                <p className="text-gray-500 text-xs">{doc.experience}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
