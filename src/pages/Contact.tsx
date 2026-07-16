import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { useForm } from 'react-hook-form';

type FormData = {
  name: string;
  phone: string;
  email: string;
  service: string;
  date: string;
  message: string;
};

export function Contact() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    console.log(data);
    alert('Appointment request received! We will contact you shortly to confirm.');
    reset();
  };

  return (
    <div className="pt-24 min-h-screen bg-[var(--color-background)]">
      {/* Header */}
      <div className="bg-[var(--color-primary-dark)] text-white py-20 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-serif mb-4">Contact & Booking</h1>
        <p className="text-gray-300 max-w-2xl mx-auto font-light">Schedule your consultation or treatment with our expert team.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-serif text-[var(--color-primary)] mb-8">Get in Touch</h2>
            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white shadow-sm rounded-full text-[var(--color-accent)] shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-medium text-lg mb-1">Clinic Address</h3>
                  <p className="text-[var(--color-text-light)]">Lahore, Pakistan<br />(Full address provided upon booking)</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white shadow-sm rounded-full text-[var(--color-accent)] shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-medium text-lg mb-1">Phone & WhatsApp</h3>
                  <p className="text-[var(--color-text-light)]">+92 323 0101999</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white shadow-sm rounded-full text-[var(--color-accent)] shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="font-medium text-lg mb-1">Email Address</h3>
                  <p className="text-[var(--color-text-light)]">support@thehealthlounge.pk</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white shadow-sm rounded-full text-[var(--color-accent)] shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h3 className="font-medium text-lg mb-1">Business Hours</h3>
                  <p className="text-[var(--color-text-light)]">Monday–Saturday: 10 AM – 8 PM<br />Sunday: Closed</p>
                </div>
              </div>
            </div>

            {/* Google Map Placeholder */}
            <div className="w-full h-64 bg-gray-200 rounded-2xl overflow-hidden shadow-inner">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d108985.27554902158!2d74.25985834999999!3d31.483152!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39190483e58107d9%3A0xc23abe6ccc7e2462!2sLahore%2C%20Punjab%2C%20Pakistan!5e0!3m2!1sen!2s!4v1716301234567!5m2!1sen!2s" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Location Map"
              ></iframe>
            </div>
          </motion.div>

          {/* Booking Form */}
          <motion.div
            className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-gray-100"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-3xl font-serif text-[var(--color-primary)] mb-2">Book Appointment</h2>
            <p className="text-[var(--color-text-light)] mb-8">Fill out the form below and we will confirm your schedule.</p>
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <input 
                    {...register('name', { required: true })}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:border-transparent transition-all"
                    placeholder="Jane Doe"
                  />
                  {errors.name && <span className="text-red-500 text-xs mt-1">Name is required</span>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                  <input 
                    {...register('phone', { required: true })}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:border-transparent transition-all"
                    placeholder="+92 300 0000000"
                  />
                  {errors.phone && <span className="text-red-500 text-xs mt-1">Phone is required</span>}
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <input 
                    type="email"
                    {...register('email', { required: true })}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:border-transparent transition-all"
                    placeholder="jane@example.com"
                  />
                  {errors.email && <span className="text-red-500 text-xs mt-1">Email is required</span>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Date</label>
                  <input 
                    type="date"
                    {...register('date', { required: true })}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:border-transparent transition-all"
                  />
                  {errors.date && <span className="text-red-500 text-xs mt-1">Date is required</span>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Service of Interest</label>
                <select 
                  {...register('service', { required: true })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:border-transparent transition-all bg-white"
                >
                  <option value="">Select a service...</option>
                  <option value="consultation">Skin Consultation</option>
                  <option value="facial">Facial Treatment</option>
                  <option value="laser">Laser Treatment</option>
                  <option value="anti-aging">Anti-Aging / Botox</option>
                  <option value="hair">Hair Treatment / PRP</option>
                  <option value="other">Other</option>
                </select>
                {errors.service && <span className="text-red-500 text-xs mt-1">Please select a service</span>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Additional Message (Optional)</label>
                <textarea 
                  {...register('message')}
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:border-transparent transition-all"
                  placeholder="Tell us about your skin concerns..."
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full bg-[var(--color-primary)] text-white py-4 rounded-full text-base font-medium hover:bg-[var(--color-primary-dark)] transition-colors shadow-lg shadow-[var(--color-primary)]/20"
              >
                Request Appointment
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
