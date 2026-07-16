import { Link } from 'react-router-dom';
import { Facebook, Instagram, MapPin, Phone, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[var(--color-primary-dark)] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h2 className="font-serif text-2xl font-bold mb-6 tracking-wider text-[var(--color-accent)]">The Health Lounge</h2>
            <p className="text-gray-300 mb-6 text-sm leading-relaxed">
              Premium skin care and aesthetic clinic in Lahore, Pakistan. Combining advanced dermatology with personalized care to deliver exceptional skin treatments in a luxurious environment.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-[var(--color-accent)] transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-gray-300 hover:text-[var(--color-accent)] transition-colors"><Instagram size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-gray-300 hover:text-[var(--color-accent)] text-sm transition-colors">About Us</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-[var(--color-accent)] text-sm transition-colors">Services</Link></li>
              <li><Link to="/pricing" className="text-gray-300 hover:text-[var(--color-accent)] text-sm transition-colors">Pricing</Link></li>
              <li><Link to="/gallery" className="text-gray-300 hover:text-[var(--color-accent)] text-sm transition-colors">Gallery</Link></li>
              <li><Link to="/blog" className="text-gray-300 hover:text-[var(--color-accent)] text-sm transition-colors">Blog</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-[var(--color-accent)] text-sm transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-6">Legal</h3>
            <ul className="space-y-3">
              <li><Link to="/legal" className="text-gray-300 hover:text-[var(--color-accent)] text-sm transition-colors">Privacy Policy</Link></li>
              <li><Link to="/legal" className="text-gray-300 hover:text-[var(--color-accent)] text-sm transition-colors">Terms & Conditions</Link></li>
              <li><Link to="/legal" className="text-gray-300 hover:text-[var(--color-accent)] text-sm transition-colors">Refund Policy</Link></li>
              <li><Link to="/legal" className="text-gray-300 hover:text-[var(--color-accent)] text-sm transition-colors">Cookie Policy</Link></li>
              <li><Link to="/legal" className="text-gray-300 hover:text-[var(--color-accent)] text-sm transition-colors">Medical Disclaimer</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start text-gray-300 text-sm">
                <MapPin size={18} className="mr-3 text-[var(--color-accent)] shrink-0 mt-0.5" />
                <span>Lahore, Pakistan</span>
              </li>
              <li className="flex items-center text-gray-300 text-sm">
                <Phone size={18} className="mr-3 text-[var(--color-accent)] shrink-0" />
                <span>+92 323 0101999</span>
              </li>
              <li className="flex items-center text-gray-300 text-sm">
                <Mail size={18} className="mr-3 text-[var(--color-accent)] shrink-0" />
                <span>info@thehealthlounge.pk</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400">
          <p>Copyright © 2026 The Health Lounge. All Rights Reserved.</p>
          <p className="mt-2 md:mt-0">Designed for luxury aesthetics.</p>
        </div>
      </div>
    </footer>
  );
}
