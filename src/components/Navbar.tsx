import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { CONTACT_INFO } from '@/src/constants';

const NAV_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => setIsOpen(false), [location]);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 py-3',
        scrolled ? 'glass py-2' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <motion.div
            whileHover={{ rotate: 10 }}
            className="w-10 h-10 bg-gradient-to-tr from-brand-secondary to-brand-primary rounded-xl flex items-center justify-center text-white font-serif font-bold text-xl shadow-lg border border-white/20"
          >
            P
          </motion.div>
          <span className="text-2xl font-serif font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-brand-dark to-brand-secondary/80">
            Pose Salon
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={cn(
                'text-sm font-medium tracking-wide transition-colors hover:text-brand-secondary relative py-1',
                location.pathname === link.href ? 'text-brand-secondary' : 'text-brand-dark/70'
              )}
            >
              {link.name}
              {location.pathname === link.href && (
                <motion.div
                  layoutId="nav-underline"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-secondary rounded-full"
                />
              )}
            </Link>
          ))}
          <Link
            to="/services"
            className="btn-primary py-2 px-6 text-sm"
          >
            Book Now
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-brand-dark"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 glass border-t border-brand-dark/5 p-4 md:hidden flex flex-col gap-4 shadow-2xl"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={cn(
                  'text-lg font-medium py-2 px-4 rounded-xl transition-colors',
                  location.pathname === link.href ? 'bg-brand-secondary/10 text-brand-secondary' : 'text-brand-dark/70'
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/services"
              className="btn-primary text-center mt-2"
            >
              Book Appointment
            </Link>
            
            <div className="flex items-center gap-3 px-4 pt-4 border-t border-brand-dark/5">
              <div className="w-10 h-10 rounded-full bg-brand-secondary/10 flex items-center justify-center text-brand-secondary">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-brand-dark/50 font-medium">Call Us</p>
                <p className="text-sm font-bold text-brand-dark">{CONTACT_INFO.phone}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
