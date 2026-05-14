import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Instagram, Facebook, ArrowRight } from 'lucide-react';
import { CONTACT_INFO } from '@/src/constants';

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand & Mission */}
        <div>
          <Link to="/" className="flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-gradient-to-tr from-brand-secondary to-brand-primary rounded-xl flex items-center justify-center text-white font-serif font-bold text-xl">
              P
            </div>
            <span className="text-2xl font-serif font-bold tracking-tight">Pose Salon</span>
          </Link>
          <p className="text-brand-gray/60 leading-relaxed mb-6">
            Dedicated to bringing out your inner beauty with luxury hair and skincare treatments in a modern, welcoming environment.
          </p>
          <div className="flex items-center gap-4">
            <a href={CONTACT_INFO.instagram} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-secondary hover:text-white transition-all">
              <Instagram className="w-5 h-5" />
            </a>
            <a href={CONTACT_INFO.facebook} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-secondary hover:text-white transition-all">
              <Facebook className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-serif font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4">
            {['Home', 'About', 'Services', 'Blog', 'Contact'].map((item) => (
              <li key={item}>
                <Link 
                  to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                  className="text-brand-gray/60 hover:text-brand-primary transition-colors flex items-center gap-2 group"
                >
                  <ArrowRight className="w-4 h-4 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-lg font-serif font-bold mb-6">Contact Us</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-brand-primary mt-1 shrink-0" />
              <span className="text-brand-gray/60">{CONTACT_INFO.address}</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-brand-primary shrink-0" />
              <span className="text-brand-gray/60">{CONTACT_INFO.phone}</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-brand-primary shrink-0" />
              <span className="text-brand-gray/60">{CONTACT_INFO.email}</span>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-lg font-serif font-bold mb-6">Newsletter</h4>
          <p className="text-brand-gray/60 mb-4 text-sm">Subscribe to get special offers and beauty tips.</p>
          <div className="flex flex-col gap-2">
            <input 
              type="email" 
              placeholder="Email address" 
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 focus:border-brand-primary outline-none transition-colors"
            />
            <button className="btn-primary py-2 px-4 text-sm w-full">Subscribe</button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-brand-gray/40 text-sm">
        <p>&copy; {new Date().getFullYear()} Pose Salon. All rights reserved.</p>
        <div className="flex gap-8">
          <Link to="/" className="hover:text-brand-primary transition-colors">Privacy Policy</Link>
          <Link to="/" className="hover:text-brand-primary transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
