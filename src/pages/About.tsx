import { motion } from 'motion/react';
import { CONTACT_INFO } from '@/src/constants';
import { Star, Heart, Award, Sparkles } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-24 pb-20">
      {/* Header */}
      <section className="py-20 bg-brand-bg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/10 blur-[100px] rounded-full"></div>
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl md:text-7xl font-serif font-black mb-6">Our Story</h1>
            <p className="text-brand-dark/60 text-lg max-w-2xl mx-auto">
              Dedicated to beauty, creativity, and the art of transformation since 2010.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="space-y-4">
              <img src="https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?q=80&w=800&auto=format&fit=crop" alt="Salon" className="rounded-3xl w-full h-64 object-cover" />
              <img src="https://images.unsplash.com/photo-1560869713-7d0a29430803?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Stylist" className="rounded-3xl w-full h-80 object-cover" />
            </div>
            <div className="space-y-4 pt-12">
              <img src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=800&auto=format&fit=crop" alt="Makeup" className="rounded-3xl w-full h-80 object-cover" />
              <img src="https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=800&auto=format&fit=crop" alt="Product" className="rounded-3xl w-full h-64 object-cover" />
            </div>
          </motion.div>

          <div>
            <h2 className="text-sm font-bold text-brand-secondary uppercase tracking-[0.2em] mb-4">Our Philosophy</h2>
            <h3 className="text-4xl font-serif font-black mb-8">Empowering Beauty Through Artistry</h3>
            <div className="space-y-6 text-brand-dark/60 leading-relaxed">
              <p>
                At Pose Salon, we believe that beauty is an individual expression of confidence and self-love. Our journey began with a simple mission: to create a space where luxury meets authenticity.
              </p>
              <p>
                Every client who walks through our doors is treated to a personalized experience. We don't just follow trends; we create styles that complement your unique features and reflect your personality. Our commitment to excellence is reflected in every service we provide.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 mt-12">
              {[
                { icon: <Heart className="text-pink-500" />, label: "Passionate" },
                { icon: <Star className="text-yellow-500" />, label: "Premium" },
                { icon: <Award className="text-brand-primary" />, label: "Certified" },
                { icon: <Sparkles className="text-purple-500" />, label: "Innovative" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-brand-bg flex items-center justify-center">
                    {item.icon}
                  </div>
                  <span className="font-bold text-brand-dark">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-sm font-bold text-brand-secondary uppercase tracking-[0.2em] mb-4">Meet the Artists</h2>
            <h3 className="text-4xl font-serif font-black mb-6">Expert Creative Team</h3>
            <p className="text-brand-dark/60">Our professionals are dedicated to delivering the highest level of service and creativity.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Jessica Smith", role: "Master Stylist", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=800" },
              { name: "Elena Rodriguez", role: "Color Specialist", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=800" },
              { name: "Michael Chen", role: "Skin Expert", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800" },
              { name: "Sophia Lee", role: "Makeup Artist", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800" },
            ].map((member, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="group relative overflow-hidden rounded-[2.5rem] aspect-[3/4]"
              >
                <img src={member.img} alt={member.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent opacity-60"></div>
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <h4 className="text-xl font-serif font-bold text-white mb-1">{member.name}</h4>
                  <p className="text-brand-primary text-sm font-bold tracking-widest uppercase">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Location Card */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto glass rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/5 blur-[80px] -z-10"></div>
          <h2 className="text-4xl font-serif font-black mb-8">Visit Us in Dinuba</h2>
          <p className="text-brand-dark/60 text-lg mb-12 max-w-2xl mx-auto">
            Experience the luxury yourself. We are located in the heart of Dinuba, California, ready to welcome you.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-12 text-left">
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-secondary">Address</p>
              <p className="text-lg font-medium">{CONTACT_INFO.address}</p>
            </div>
            <div className="w-px h-12 bg-brand-dark/10 hidden md:block"></div>
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-secondary">Contact</p>
              <p className="text-lg font-medium">{CONTACT_INFO.phone}</p>
              <p className="text-brand-dark/40">{CONTACT_INFO.email}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
