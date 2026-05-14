import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Instagram, Facebook, Send, Clock, MessageSquare } from 'lucide-react';
import { CONTACT_INFO } from '@/src/constants';

export default function Contact() {
  return (
    <div className="pt-24 pb-20">
      {/* Header */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-5xl md:text-7xl font-serif font-black mb-6">Get in Touch</h1>
            <p className="text-brand-dark/60 text-lg max-w-2xl mx-auto leading-relaxed">
              Have questions or want to learn more about our services? Our friendly team is here to help you.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-12 lg:items-start">
          {/* Contact Info Cards */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-brand-secondary rounded-[2.5rem] p-10 text-white shadow-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 blur-[60px] group-hover:bg-white/20 transition-all"></div>
              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-8">
                <Phone className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-serif font-bold mb-4">Call Us Directly</h3>
              <p className="text-white/60 mb-8 leading-relaxed">Our consultants are available during business hours for immediate assistance.</p>
              <p className="text-2xl font-bold tracking-tight">{CONTACT_INFO.phone}</p>
            </div>

            <div className="bg-white rounded-[2.5rem] p-10 border border-brand-dark/5 shadow-sm hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-2xl bg-brand-bg flex items-center justify-center mb-8 text-brand-secondary">
                <Mail className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-serif font-bold mb-4">Email Inquiry</h3>
              <p className="text-brand-dark/60 mb-8 leading-relaxed">Write to us for business inquiries or detailed treatment questions.</p>
              <p className="text-lg font-bold text-brand-dark">{CONTACT_INFO.email}</p>
            </div>

            <div className="bg-white rounded-[2.5rem] p-10 border border-brand-dark/5 shadow-sm hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-2xl bg-brand-bg flex items-center justify-center mb-8 text-brand-secondary">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-serif font-bold mb-4">Our Location</h3>
              <p className="text-brand-dark/60 mb-8 leading-relaxed">{CONTACT_INFO.address}</p>
              <a 
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT_INFO.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-secondary font-bold text-sm underline underline-offset-4"
              >
                Open in Maps
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-[3rem] p-8 md:p-16 border border-brand-dark/5 shadow-sm">
              <div className="flex items-center gap-3 mb-10">
                <div className="w-10 h-10 rounded-full bg-brand-secondary/10 flex items-center justify-center text-brand-secondary">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <h2 className="text-3xl font-serif font-bold">Write to Us</h2>
              </div>
              
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-brand-dark/40 px-2">First Name</label>
                    <input 
                      type="text" 
                      placeholder="Jane" 
                      className="w-full p-4 rounded-2xl bg-brand-bg outline-none border border-transparent focus:border-brand-primary transition-all text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-brand-dark/40 px-2">Last Name</label>
                    <input 
                      type="text" 
                      placeholder="Doe" 
                      className="w-full p-4 rounded-2xl bg-brand-bg outline-none border border-transparent focus:border-brand-primary transition-all text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-brand-dark/40 px-2">Email Address</label>
                    <input 
                      type="email" 
                      placeholder="jane@example.com" 
                      className="w-full p-4 rounded-2xl bg-brand-bg outline-none border border-transparent focus:border-brand-primary transition-all text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-brand-dark/40 px-2">Service Interest</label>
                    <select className="w-full p-4 rounded-2xl bg-brand-bg outline-none border border-transparent focus:border-brand-primary transition-all text-sm">
                      <option>Hair Styling</option>
                      <option>Makeup</option>
                      <option>Skincare</option>
                      <option>Consultation</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-brand-dark/40 px-2">Your Message</label>
                  <textarea 
                    placeholder="Tell us how we can help you..." 
                    className="w-full p-4 rounded-2xl bg-brand-bg outline-none border border-transparent focus:border-brand-primary transition-all text-sm h-32 resize-none"
                  />
                </div>

                <button className="btn-primary w-full md:w-auto px-12 py-4 text-lg flex items-center justify-center gap-2 group">
                  Send Message
                  <Send className="w-4 h-4 group-hover:-translate-y-1 group-hover:translate-x-1 transition-all" />
                </button>
              </form>
            </div>

            {/* Business Hours */}
            <div className="mt-12 glass rounded-[2.5rem] p-10 flex flex-col md:flex-row gap-12">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-2xl bg-brand-secondary/10 flex items-center justify-center text-brand-secondary mb-4">
                  <Clock className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-serif font-bold">Business Hours</h4>
                <p className="text-brand-dark/40 text-xs mt-2 uppercase tracking-widest font-bold">Dinuba Location</p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 flex-grow">
                {CONTACT_INFO.hours.slice(0, 4).map((h, i) => (
                  <div key={i} className="space-y-1">
                    <p className="font-bold text-sm">{h.day}</p>
                    <p className="text-xs text-brand-dark/60">{h.time}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Embed */}
      <section className="py-24 max-w-7xl mx-auto px-4">
        <div className="rounded-[4rem] overflow-hidden grayscale hover:grayscale-0 transition-all h-[500px] border border-brand-dark/5 shadow-2xl relative">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3209.686523914589!2d-119.3900!3d36.5440!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8094900000000000%3A0x0000000000000000!2s403%20N%20L%20St%2C%20Dinuba%2C%20CA%2093618!5e0!3m2!1sen!2sus!4v1715674000000!5m2!1sen!2sus" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Pose Salon Location"
          ></iframe>
          <div className="absolute top-10 left-10 glass p-6 rounded-3xl max-w-xs hidden md:block">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-brand-secondary flex items-center justify-center text-white">
                <MapPin className="w-5 h-5" />
              </div>
              <p className="font-bold text-sm">We are here!</p>
            </div>
            <p className="text-xs text-brand-dark/60 leading-relaxed">
              Find us easily in Dinuba. We have dedicated parking space for our clients.
            </p>
          </div>
        </div>
      </section>

      {/* Social Join */}
      <section className="py-24 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-sm font-bold text-brand-secondary uppercase tracking-[0.2em] mb-4">Follow Us</h2>
          <h3 className="text-4xl font-serif font-black mb-12">Connect With #PoseSalon</h3>
          <div className="flex items-center justify-center gap-8">
            <a href={CONTACT_INFO.instagram} className="group">
              <div className="w-20 h-20 rounded-[2rem] bg-white border border-brand-dark/5 shadow-sm flex items-center justify-center group-hover:bg-brand-secondary group-hover:text-white group-hover:-translate-y-2 transition-all">
                <Instagram className="w-8 h-8" />
              </div>
              <p className="mt-4 font-bold text-xs uppercase tracking-widest text-brand-dark/40">Instagram</p>
            </a>
            <a href={CONTACT_INFO.facebook} className="group">
              <div className="w-20 h-20 rounded-[2rem] bg-white border border-brand-dark/5 shadow-sm flex items-center justify-center group-hover:bg-brand-secondary group-hover:text-white group-hover:-translate-y-2 transition-all">
                <Facebook className="w-8 h-8" />
              </div>
              <p className="mt-4 font-bold text-xs uppercase tracking-widest text-brand-dark/40">Facebook</p>
            </a>
            <a href={`https://wa.me/${CONTACT_INFO.whatsapp}`} className="group">
              <div className="w-20 h-20 rounded-[2rem] bg-white border border-brand-dark/5 shadow-sm flex items-center justify-center group-hover:bg-green-500 group-hover:text-white group-hover:-translate-y-2 transition-all">
                <Phone className="w-8 h-8" />
              </div>
              <p className="mt-4 font-bold text-xs uppercase tracking-widest text-brand-dark/40">WhatsApp</p>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
