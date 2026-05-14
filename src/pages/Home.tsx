import { motion } from 'motion/react';
import { ArrowRight, Star, CheckCircle2, Scissors, Camera, Heart, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SERVICES } from '@/src/constants';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20">
        {/* Background Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-primary/10 rounded-l-[100px] hidden lg:block"></div>
          <div className="absolute top-1/4 -left-10 w-64 h-64 bg-brand-secondary/5 blur-[100px] rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-secondary/10 border border-brand-secondary/20 mb-6 group cursor-default">
              <Star className="w-4 h-4 text-brand-secondary fill-brand-secondary" />
              <span className="text-xs font-bold uppercase tracking-widest text-brand-secondary">Best Luxury Salon in California</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-serif font-black leading-tight mb-6">
              Luxury Hair & <br />
              <span className="text-brand-secondary">Beauty Experience</span> <br />
              at Pose Salon
            </h1>
            <p className="text-brand-dark/60 text-lg md:text-xl leading-relaxed mb-10 max-w-lg">
              Indulge in our premium beauty services designed to elevate your style and rejuvenate your spirit. Our expert stylists are here to transform your vision into reality.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Link to="/services" className="btn-primary w-full sm:w-auto text-center group">
                Book Appointment
                <ArrowRight className="inline-block ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a href="https://wa.me/15595916777" target="_blank" rel="noopener noreferrer" className="btn-outline w-full sm:w-auto text-center">
                WhatsApp Us
              </a>
            </div>

            <div className="mt-12 flex items-center gap-6 p-4 glass rounded-2xl w-fit">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="Customer" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <div>
                <p className="text-sm font-bold text-brand-dark">500+ Happy Clients</p>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                  ))}
                  <span className="text-[10px] text-brand-dark/40 font-medium ml-1">4.9/5 Rating</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative z-10 w-full aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=1200&auto=format&fit=crop" 
                alt="Salon Interior" 
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-1000"
              />
            </div>
            
            {/* Floating Stats */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -bottom-6 -left-6 z-20 glass p-4 rounded-2xl shadow-xl border border-white/20"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-primary/20 flex items-center justify-center text-brand-secondary">
                  <Scissors className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-brand-dark/40 font-bold">Services</p>
                  <p className="text-lg font-serif font-black text-brand-dark">50+</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-brand-secondary uppercase tracking-[0.2em] mb-4">Our Services</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-black mb-6">Signature Treatments</h3>
            <p className="text-brand-dark/60">Experience the perfect blend of innovation and classic beauty techniques designed just for you.</p>
          </div>

          <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {SERVICES.map((service) => (
              <motion.div 
                key={service.id}
                variants={item}
                className="group relative bg-brand-bg rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border border-brand-dark/5"
              >
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <div className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-brand-secondary bg-brand-secondary/10 px-2 py-1 rounded-md">
                      {service.category}
                    </span>
                    <span className="text-xl font-serif font-black text-brand-secondary">
                      ${service.price}+
                    </span>
                  </div>
                  <h4 className="text-xl font-serif font-bold mb-3 group-hover:text-brand-secondary transition-colors">
                    {service.title}
                  </h4>
                  <p className="text-brand-dark/60 text-sm mb-6 line-clamp-2">
                    {service.description}
                  </p>
                  <Link 
                    to="/services" 
                    className="flex items-center gap-2 text-sm font-bold text-brand-dark group/link"
                  >
                    View Details
                    <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
          
          <div className="mt-16 text-center">
            <Link to="/services" className="btn-outline">View All Services</Link>
          </div>
        </div>
      </section>

      {/* Before/After Gallery */}
      <section className="py-24 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold text-brand-secondary uppercase tracking-[0.2em] mb-4">Our Transformations</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-black mb-6">Stunning Results</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=800",
              "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=800",
              "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=800"
            ].map((img, i) => (
              <div key={i} className="group relative rounded-[2rem] overflow-hidden aspect-square border-4 border-white shadow-xl">
                <img src={img} alt="Transformation" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-brand-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-brand-dark pointer-events-none -z-10"></div>
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="relative rounded-[3rem] overflow-hidden border-8 border-white/5">
              <img src="https://images.unsplash.com/photo-1591570915688-e1b5292de457?q=80&w=749&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Experience" className="w-full aspect-[4/5] object-cover" />
            </div>
            <div className="absolute -top-10 -right-10 glass p-8 rounded-3xl hidden md:block border border-white/20">
              <p className="text-5xl font-serif font-black text-brand-secondary mb-1">15+</p>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-dark/40">Years of Experience</p>
            </div>
          </div>

          <div>
            <h2 className="text-sm font-bold text-brand-primary uppercase tracking-[0.2em] mb-4">Why Choose Pose Salon</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-black text-white mb-8">Redefining Beauty Standards</h3>
            
            <div className="space-y-8">
              {[
                { 
                  icon: <CheckCircle2 className="w-6 h-6" />, 
                  title: "Expert Professionals", 
                  desc: "Our team consists of highly trained and certified stylists, makeup artists, and skin specialists." 
                },
                { 
                  icon: <Heart className="w-6 h-6" />, 
                  title: "Personalized Care", 
                  desc: "We listen to your needs and provide customized solutions that match your unique style." 
                },
                { 
                  icon: <Star className="w-6 h-6" />, 
                  title: "Premium Products", 
                  desc: "We use only high-end, clinically proven beauty products that are safe for your hair and skin." 
                }
              ].map((benefit, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-6"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-brand-primary/10 flex items-center justify-center text-brand-primary">
                    {benefit.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-serif font-bold text-white mb-2">{benefit.title}</h4>
                    <p className="text-brand-gray/40 leading-relaxed">{benefit.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Slider Preview */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold text-brand-secondary uppercase tracking-[0.2em] mb-4">Testimonials</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-black mb-6">What Our Clients Say</h3>
          </div>
          <div className="flex gap-8 overflow-x-auto no-scrollbar pb-8 px-4">
            {[
              { name: "Sarah J.", text: "Absolutely the best salon in Dinuba. The staff is professional and the atmosphere is so relaxing.", role: "Royal Client" },
              { name: "Emily R.", text: "I've never loved my hair more. The color specialist here is a true artist!", role: "Vibrant Art Color" },
              { name: "Ashley M.", text: "The bridal makeup package was perfect. They made me feel like a queen on my wedding day.", role: "Happy Bride" }
            ].map((t, i) => (
              <div key={i} className="min-w-[300px] md:min-w-[400px] p-8 rounded-[2.5rem] glass border border-brand-dark/5 shadow-sm hover:shadow-xl transition-all">
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-4 h-4 text-yellow-500 fill-yellow-500" />)}
                </div>
                <p className="text-brand-dark/70 text-lg italic mb-6">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-brand-bg"></div>
                  <div>
                    <p className="font-bold text-brand-dark">{t.name}</p>
                    <p className="text-xs text-brand-secondary font-bold uppercase tracking-widest">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Preview */}
      <section className="py-24 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-sm font-bold text-brand-secondary uppercase tracking-[0.2em] mb-4">Our Experts</h2>
          <h3 className="text-4xl font-serif font-black mb-12">Meet Our Creative Team</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {[
              "https://plus.unsplash.com/premium_photo-1690407617542-2f210cf20d7e?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
              "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400",
              "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400",
              "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400"
            ].map((img, i) => (
              <img key={i} src={img} alt="Team" className="rounded-2xl aspect-[3/4] object-cover shadow-lg" />
            ))}
          </div>
          <Link to="/about" className="btn-outline mt-12 inline-block">Learn More About Us</Link>
        </div>
      </section>

      {/* Social Preview */}
      <section className="py-24 bg-white border-t border-brand-dark/5">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
            <div>
              <h3 className="text-3xl font-serif font-bold">Follow @PoseSalon</h3>
              <p className="text-brand-dark/40">Join our beauty community on Instagram and Facebook</p>
            </div>
            <div className="flex gap-4">
              <a href="#" className="flex items-center gap-2 p-3 glass rounded-xl hover:text-brand-secondary transition-all">
                <Users className="w-5 h-5" />
                <span className="font-bold text-sm">Join Group</span>
              </a>
            </div>
          </div>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-4">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="aspect-square rounded-xl overflow-hidden bg-brand-bg relative group cursor-pointer">
                <img src={`https://picsum.photos/400/400?random=${i}`} alt="Instagram" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-brand-secondary/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                  <Heart className="w-6 h-6 fill-current" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-brand-secondary relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.1),transparent)]"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-serif font-black text-white mb-8">Ready for a Transformation?</h2>
          <p className="text-white/80 text-xl mb-12">Book your appointment today and experience luxury like never before.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link to="/services" className="bg-white text-brand-secondary px-10 py-4 rounded-full font-bold text-lg hover:shadow-2xl transition-all hover:-translate-y-1">
              Book Appointment Now
            </Link>
            <Link to="/contact" className="border-2 border-white/30 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all">
              Contact Our Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
