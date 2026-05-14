import { motion } from 'motion/react';
import { Search, ArrowUpRight, TrendingUp, Clock, User } from 'lucide-react';
import { Link } from 'react-router-dom';

const BLOG_POSTS = [
  {
    id: 1,
    title: "10 Essential Hair Care Tips for Summer",
    category: "Hair Care",
    author: "Jessica Smith",
    date: "May 10, 2026",
    img: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?q=80&w=800",
    excerpt: "Learn how to protect your hair from sun damage, humidity, and chlorine this summer season..."
  },
  {
    id: 2,
    title: "The Ultimate Guide to Bridal Makeup Trends 2026",
    category: "Trends",
    author: "Sophia Lee",
    date: "May 05, 2026",
    img: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=800",
    excerpt: "From dewy skin to bold lips, discover the hottest bridal looks that will define weddings this year..."
  },
  {
    id: 3,
    title: "Why Regular Facials are a Must for Glowing Skin",
    category: "Skin Care",
    author: "Michael Chen",
    date: "April 28, 2026",
    img: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=800",
    excerpt: "Discover the science behind professional facials and why consistency is key to a flawless complexion..."
  },
  {
    id: 4,
    title: "Mastering the Art of the Perfect Blowout at Home",
    category: "Styling",
    author: "Elena Rodriguez",
    date: "April 20, 2026",
    img: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=800",
    excerpt: "Achieve salon-quality results in your own bathroom with these simple tools and professional techniques..."
  }
];

export default function Blog() {
  return (
    <div className="pt-24 pb-20">
      {/* Header */}
      <section className="py-20 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h1 className="text-5xl md:text-7xl font-serif font-black mb-6">Beauty Blog</h1>
              <p className="text-brand-dark/60 text-lg max-w-xl">
                Your daily dose of beauty inspiration, hair care tips, and the latest salon trends.
              </p>
            </motion.div>
            <div className="relative w-full md:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-dark/30" />
              <input 
                type="text" 
                placeholder="Search articles..." 
                className="w-full pl-12 pr-4 py-3 rounded-2xl bg-white outline-none border border-transparent shadow-sm focus:shadow-md transition-all"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {BLOG_POSTS.slice(0, 2).map((post) => (
              <motion.div 
                key={post.id}
                whileHover={{ y: -5 }}
                className="group relative h-[500px] rounded-[3rem] overflow-hidden shadow-xl"
              >
                <img src={post.img} alt={post.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-10">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-3 py-1 rounded-full bg-brand-primary text-white text-[10px] font-bold uppercase tracking-widest">{post.category}</span>
                    <span className="text-white/60 text-xs flex items-center gap-1"><Clock className="w-3 h-3" /> {post.date}</span>
                  </div>
                  <h2 className="text-3xl font-serif font-bold text-white mb-4 group-hover:text-brand-primary transition-colors">{post.title}</h2>
                  <p className="text-white/60 text-sm line-clamp-2 mb-6">{post.excerpt}</p>
                  <Link to={`/blog`} className="inline-flex items-center gap-2 text-white font-bold text-sm border-b border-white/20 pb-1 hover:border-brand-primary transition-all group/link">
                    Read Story
                    <ArrowUpRight className="w-4 h-4 group-hover/link:-translate-y-1 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BLOG_POSTS.slice(2).map((post) => (
              <motion.div 
                key={post.id}
                whileHover={{ y: -5 }}
                className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-lg transition-all border border-brand-dark/5"
              >
                <div className="aspect-video overflow-hidden">
                  <img src={post.img} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <TrendingUp className="w-4 h-4 text-brand-secondary" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-brand-secondary">{post.category}</span>
                  </div>
                  <h3 className="text-xl font-serif font-bold text-brand-dark mb-4 line-clamp-2">{post.title}</h3>
                  <div className="flex items-center justify-between pt-6 border-t border-brand-dark/5">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-brand-bg overflow-hidden">
                        <User className="w-full h-full p-1 text-brand-dark/30" />
                      </div>
                      <span className="text-xs font-medium text-brand-dark/60">{post.author}</span>
                    </div>
                    <span className="text-[10px] text-brand-dark/30 font-bold uppercase">{post.date}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pagination Placeholder */}
      <div className="flex justify-center mt-20">
        <nav className="flex items-center gap-2">
          {[1, 2, 3].map(n => (
            <button key={n} className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold transition-all ${n === 1 ? 'bg-brand-secondary text-white shadow-lg' : 'bg-white text-brand-dark/40 hover:bg-brand-bg'}`}>
              {n}
            </button>
          ))}
          <button className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-brand-dark/40 hover:bg-brand-bg font-bold">
            <ArrowUpRight className="w-5 h-5 rotate-45" />
          </button>
        </nav>
      </div>
    </div>
  );
}
