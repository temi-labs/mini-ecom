
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Send, Globe, Award, Leaf } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="space-y-32 pb-24">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop" 
            className="w-full h-full object-cover scale-105 animate-pulse-slow"
            alt="Editorial Fashion"
          />
          <div className="absolute inset-0 bg-black/20 dark:bg-black/40 transition-colors" />
        </div>
        
        <div className="container mx-auto px-4 md:px-12 relative z-10 text-white space-y-8">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-7xl md:text-9xl font-bold tracking-tighter leading-none">
              A New <br /> Perspective.
            </h1>
            <p className="text-lg md:text-xl font-light tracking-wide max-w-lg opacity-90">
              Timeless silhouettes designed for the contemporary wardrobe. Explore the SOHO Autumn/Winter collection.
            </p>
          </div>
          
          <div className="flex space-x-6">
            <Link 
              to="/category/Explore" 
              className="bg-white text-black px-12 py-5 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-black hover:text-white transition-all transform hover:scale-105 flex items-center space-x-3"
            >
              <span>Explore Collection</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
        <div className="space-y-12">
          <div className="space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.4em] text-soho-accent">The SOHO Story</p>
            <h2 className="text-6xl font-serif italic text-gray-900 dark:text-white leading-tight">
              Honest materials, <br /> timeless design.
            </h2>
          </div>
          
          <div className="space-y-6 text-gray-500 dark:text-gray-400 leading-relaxed font-light text-lg">
            <p>
              Founded in the heart of London, SOHO was born from a desire to strip fashion back to its core. We believe that true luxury isn't found in logos, but in the tactile reality of high-quality fabrics and the precision of a perfect cut.
            </p>
            <p>
              Our collections are intentional, designed to transcend seasons and outlive trends. We work exclusively with family-owned mills in Italy and Portugal to ensure that every stitch reflects our commitment to ethical craftsmanship.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-8 border-t border-gray-100 dark:border-gray-800 pt-12">
            <div className="space-y-3">
              <Globe className="text-soho-accent" size={24} />
              <p className="text-[10px] font-bold uppercase tracking-widest dark:text-gray-300">Ethically <br /> Sourced</p>
            </div>
            <div className="space-y-3">
              <Award className="text-soho-accent" size={24} />
              <p className="text-[10px] font-bold uppercase tracking-widest dark:text-gray-300">Premium <br /> Quality</p>
            </div>
            <div className="space-y-3">
              <Leaf className="text-soho-accent" size={24} />
              <p className="text-[10px] font-bold uppercase tracking-widest dark:text-gray-300">Sustainable <br /> Future</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 relative">
          <div className="space-y-6 pt-12">
            <img src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=600&auto=format&fit=crop" className="rounded-3xl shadow-xl grayscale hover:grayscale-0 transition-all duration-700" alt="Detail 1" />
            <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=600&auto=format&fit=crop" className="rounded-3xl shadow-xl" alt="Detail 2" />
          </div>
          <div className="space-y-6">
            <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=600&auto=format&fit=crop" className="rounded-3xl shadow-xl" alt="Detail 3" />
            <img src="https://images.unsplash.com/photo-1537832816519-689ad163238b?q=80&w=600&auto=format&fit=crop" className="rounded-3xl shadow-xl grayscale hover:grayscale-0 transition-all duration-700" alt="Detail 4" />
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="bg-gray-50 dark:bg-gray-900/50 py-32 transition-colors">
        <div className="max-w-7xl mx-auto px-4 md:px-12 text-center space-y-16">
          <div className="space-y-4">
            <h2 className="text-5xl font-bold tracking-tight dark:text-white">Curated Collections</h2>
            <p className="text-gray-500 max-w-xl mx-auto">Explore the range that defines modern minimalism.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Women', img: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=600' },
              { name: 'Man', img: 'https://images.unsplash.com/photo-1488161628813-24466fbda278?q=80&w=600' },
              { name: 'Children', img: 'https://images.unsplash.com/photo-1519234221762-1b655b6a4ff2?q=80&w=600' }
            ].map((cat) => (
              <Link 
                key={cat.name} 
                to={`/category/${cat.name}`} 
                className="group relative h-[600px] overflow-hidden rounded-[3rem] block"
              >
                <img src={cat.img} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt={cat.name} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-12 left-0 w-full text-center">
                  <h3 className="text-white text-3xl font-bold tracking-widest uppercase">{cat.name}</h3>
                  <p className="text-white/60 text-xs font-bold uppercase tracking-[0.3em] mt-2 group-hover:text-white transition-colors">View Collection</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="max-w-4xl mx-auto px-4 md:px-12 text-center space-y-16">
        <div className="space-y-6">
          <h2 className="text-5xl font-bold tracking-tight dark:text-white">Get in Touch</h2>
          <p className="text-gray-500 font-serif italic text-xl">We'd love to hear from you. Our team is here to help with sizing, styling, or order inquiries.</p>
        </div>

        <form className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Name</label>
            <input type="text" className="w-full bg-transparent border-b border-gray-200 dark:border-gray-800 py-3 focus:border-black dark:focus:border-white outline-none transition-all dark:text-white" placeholder="Enter your name" />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Email Address</label>
            <input type="email" className="w-full bg-transparent border-b border-gray-200 dark:border-gray-800 py-3 focus:border-black dark:focus:border-white outline-none transition-all dark:text-white" placeholder="you@example.com" />
          </div>
          <div className="col-span-1 md:col-span-2 space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Your Message</label>
            <textarea rows={4} className="w-full bg-transparent border-b border-gray-200 dark:border-gray-800 py-3 focus:border-black dark:focus:border-white outline-none transition-all resize-none dark:text-white" placeholder="How can we help?"></textarea>
          </div>
          <div className="col-span-1 md:col-span-2 pt-8">
            <button className="w-full bg-black dark:bg-soho-accent text-white py-6 rounded-2xl font-bold uppercase tracking-widest text-xs flex items-center justify-center space-x-3 hover:scale-[1.02] transition-all shadow-xl shadow-black/10">
              <Send size={18} />
              <span>Send Message</span>
            </button>
          </div>
        </form>
      </section>

      <style>{`
        @keyframes pulse-slow {
          0%, 100% { transform: scale(1.05); }
          50% { transform: scale(1.08); }
        }
        .animate-pulse-slow {
          animation: pulse-slow 20s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default Home;
