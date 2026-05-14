import { useState } from 'react';
import { motion } from 'motion/react';
import { SERVICES } from '@/src/constants';
import { Search, Filter, Scissors, Sparkles, Heart, Star, ShoppingBag } from 'lucide-react';
import BookingModal from '@/src/components/BookingModal';

const CATEGORIES = ['All', 'Hair', 'Makeup', 'Skin', 'Grooming'];

const getIcon = (category: string) => {
  switch (category) {
    case 'Hair': return <Scissors className="w-4 h-4" />;
    case 'Makeup': return <Sparkles className="w-4 h-4" />;
    case 'Skin': return <Heart className="w-4 h-4" />;
    case 'Grooming': return <Star className="w-4 h-4" />;
    default: return <ShoppingBag className="w-4 h-4" />;
  }
};

export default function Services() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState('');

  const filteredServices = SERVICES.filter(service => {
    const matchesCategory = activeCategory === 'All' || service.category === activeCategory;
    const matchesSearch = service.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         service.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleBook = (id: string) => {
    setSelectedServiceId(id);
    setIsBookingOpen(true);
  };

  return (
    <div className="pt-24 pb-20">
      {/* Header */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12">
            <div className="max-w-2xl">
              <h1 className="text-5xl md:text-7xl font-serif font-black mb-6">Our Services</h1>
              <p className="text-brand-dark/60 text-lg">
                Explore our comprehensive range of luxury treatments, expertly designed to enhance your natural beauty and provide an unparalleled salon experience.
              </p>
            </div>
            
            {/* Search and Filter */}
            <div className="flex flex-col md:flex-row items-center gap-4 w-full lg:w-auto">
              <div className="relative w-full md:w-64">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-dark/30" />
                <input 
                  type="text" 
                  placeholder="Search services..." 
                  className="w-full pl-12 pr-4 py-3 rounded-2xl bg-brand-bg outline-none border border-transparent focus:border-brand-primary transition-all"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="flex bg-brand-bg p-1 rounded-2xl w-full md:w-auto overflow-x-auto no-scrollbar">
                {CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-6 py-2 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${
                      activeCategory === cat ? 'bg-white text-brand-secondary shadow-sm' : 'text-brand-dark/40 hover:text-brand-dark'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          {filteredServices.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredServices.map((service, i) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="group bg-white rounded-[2.5rem] overflow-hidden border border-brand-dark/5 hover:border-brand-secondary/20 transition-all hover:shadow-2xl hover:shadow-brand-secondary/5"
                >
                  <div className="aspect-[4/3] overflow-hidden relative">
                    <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute top-6 left-6 flex items-center gap-2 px-3 py-1.5 glass rounded-xl text-[10px] font-bold uppercase tracking-widest text-brand-secondary">
                      {getIcon(service.category)}
                      {service.category}
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-2xl font-serif font-bold group-hover:text-brand-secondary transition-colors leading-tight">
                        {service.title}
                      </h3>
                    </div>
                    <p className="text-brand-dark/60 text-sm mb-8 leading-relaxed">
                      {service.description}
                    </p>
                    <div className="flex items-center justify-between pt-6 border-t border-brand-dark/5">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-brand-dark/30 mb-1">Starting from</p>
                        <p className="text-2xl font-serif font-black text-brand-secondary">${service.price}</p>
                      </div>
                      <button 
                        onClick={() => handleBook(service.id)}
                        className="btn-primary py-2.5 px-6 text-sm"
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="w-20 h-20 bg-brand-bg rounded-full flex items-center justify-center mx-auto mb-6 text-brand-dark/20 text-4xl">?</div>
              <h3 className="text-2xl font-serif font-bold mb-2">No services found</h3>
              <p className="text-brand-dark/40">Try adjusting your search or category filters.</p>
            </div>
          )}
        </div>
      </section>

      {/* FAQ Preview or Small CTA */}
      <section className="py-24 bg-brand-dark text-white rounded-[4rem] mx-4 overflow-hidden relative">
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-brand-primary/10 blur-[100px] rounded-full"></div>
        <div className="max-w-3xl mx-auto text-center px-4">
          <h2 className="text-3xl font-serif font-bold mb-6">Need a custom consultation?</h2>
          <p className="text-brand-gray/60 mb-10 text-lg">
            Not sure which treatment is right for you? Our experts are here to give you a free grooming consultation.
          </p>
          <button 
            onClick={() => handleBook('')}
            className="bg-white text-brand-dark px-10 py-4 rounded-full font-bold hover:scale-105 active:scale-95 transition-all shadow-xl"
          >
            Get Expert Advice
          </button>
        </div>
      </section>

      <BookingModal 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
        initialServiceId={selectedServiceId}
      />
    </div>
  );
}
