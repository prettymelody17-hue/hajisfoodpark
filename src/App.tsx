/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Phone, MessageCircle, MapPin, Menu as MenuIcon, Instagram, Clock, Star, ChevronRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { cn } from './lib/utils';

// --- Shared Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'About', path: '/about' },
    { name: 'Reviews', path: '/reviews' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-8 py-5",
      isScrolled ? "bg-brand-black/90 backdrop-blur-md border-b elegant-border" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-brand-orange rounded-full flex items-center justify-center font-bold text-black transition-transform group-hover:scale-110">H</div>
          <span className="text-xl font-bold tracking-tight uppercase font-serif">Hajis <span className="text-brand-orange">Food Park</span></span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex gap-10 text-[11px] uppercase tracking-[0.2em] font-bold opacity-80">
          {navLinks.map((link) => {
            const location = useLocation();
            const isActive = location.pathname === link.path;
            return (
              <Link 
                key={link.name} 
                to={link.path} 
                className={cn("hover:text-brand-orange transition-colors", isActive && "text-brand-orange")}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:block px-5 py-2 border border-brand-orange text-brand-orange text-xs font-bold uppercase rounded-sm">
            12 PM – 12 AM
          </div>
          {/* Mobile Toggle */}
          <button className="lg:hidden text-white hover:text-brand-orange transition-colors" onClick={() => setIsMobileMenuOpen(true)}>
            <MenuIcon size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 bg-brand-black z-[60] flex flex-col p-8"
          >
            <div className="flex justify-end">
              <button onClick={() => setIsMobileMenuOpen(false)}><X size={32} /></button>
            </div>
            <div className="flex flex-col gap-8 mt-12 text-3xl font-bold">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.path} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="hover:text-brand-orange transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <div className="mt-auto flex flex-col gap-4">
               <a 
                href="https://wa.me/910000000000" 
                className="bg-brand-orange text-white py-4 rounded-xl text-center font-bold flex items-center justify-center gap-2"
              >
                <MessageCircle size={20} /> Order on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-brand-black pt-32 pb-48 px-8 border-t elegant-border relative overflow-hidden">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-20">
      <div className="col-span-1 md:col-span-2">
        <h3 className="text-4xl font-serif italic mb-8">
          Hajis <span className="text-brand-orange uppercase font-sans font-bold not-italic">Food Park</span>
        </h3>
        <p className="text-muted mb-10 max-w-sm leading-relaxed text-sm">
          Experience the warmth of family dining and the heat of our signature grills. Padaparamba's favorite destination since 2012.
        </p>
        <div className="flex gap-6">
          <a href="#" className="text-white/40 hover:text-brand-orange transition-colors"><Instagram size={20}/></a>
          <a href="#" className="text-white/40 hover:text-brand-orange transition-colors"><MessageCircle size={20}/></a>
        </div>
      </div>
      <div>
        <h4 className="label-mini text-brand-orange mb-8">Quick Links</h4>
        <ul className="flex flex-col gap-6 text-[10px] uppercase tracking-widest font-bold">
          <li><Link to="/menu" className="text-white/40 hover:text-white transition-colors">Menu</Link></li>
          <li><Link to="/gallery" className="text-white/40 hover:text-white transition-colors">Gallery</Link></li>
          <li><Link to="/about" className="text-white/40 hover:text-white transition-colors">About</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="label-mini text-brand-orange mb-8">Contact</h4>
        <ul className="flex flex-col gap-6 text-[10px] uppercase tracking-widest font-bold">
          <li className="text-white/40">Padaparamba-Perinthalmanna Road, <br/>Malappuram, Kerala</li>
          <li className="text-brand-orange">+91 90000 00000</li>
          <li className="text-white/40">12:00 PM - 12:00 AM</li>
        </ul>
      </div>
    </div>
    <div className="max-w-7xl mx-auto mt-32 pt-12 border-t elegant-border flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-[0.3em] font-bold text-white/20">
      <span>© {new Date().getFullYear()} Haji's Food Park.</span>
      <span className="flex gap-8">
        <a href="#" className="hover:text-white transition-colors">Privacy</a>
        <a href="#" className="hover:text-white transition-colors">Terms</a>
      </span>
    </div>
  </footer>
);

const StickyMobileNav = () => (
  <div className="sticky-mobile-nav divide-x divide-gray-200 shadow-2xl">
    <a href="https://wa.me/910000000000" target="_blank" rel="noopener noreferrer" className="flex-1 flex flex-col items-center justify-center gap-1 active:bg-gray-100">
      <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
        <MessageCircle size={16} className="text-white" />
      </div>
      <span className="font-bold uppercase text-[9px] tracking-widest">WhatsApp</span>
    </a>
    <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="flex-1 flex flex-col items-center justify-center gap-1 active:bg-gray-100">
      <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center">
        <MapPin size={16} className="text-white" />
      </div>
      <span className="font-bold uppercase text-[9px] tracking-widest">Directions</span>
    </a>
    <a href="tel:+919846000000" className="flex-1 flex flex-col items-center justify-center gap-1 active:bg-gray-100 bg-gray-50">
      <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center">
        <Phone size={16} className="text-white" />
      </div>
      <span className="font-bold uppercase text-[9px] tracking-widest">Call Us</span>
    </a>
  </div>
);

// --- Pages ---

const Home = () => {
  const dishes = [
    { name: 'Kuzhimandhi', price: '₹180', img: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&q=80&w=800', desc: 'Slow-cooked rice with aromatic spices and tender meat.' },
    { name: 'Special Shawarma', price: '₹90', img: 'https://images.unsplash.com/photo-1561651823-34feb02250e4?auto=format&fit=crop&q=80&w=800', desc: 'Fire-roasted goodness wrapped in freshly baked kuboos.' },
    { name: 'Peri Peri Alfaham', price: '₹160', img: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&q=80&w=800', desc: 'Spicy, grilled to perfection with signature peri peri sauce.' },
  ];

  return (
    <div className="pt-0">
      {/* Hero Section */}
      <section className="relative h-screen flex border-b elegant-border">
        {/* Left: Hero Text */}
        <div className="w-full lg:w-1/2 p-12 flex flex-col justify-center relative lg:border-r elegant-border bg-gradient-to-br from-brand-black to-brand-charcoal overflow-hidden">
          <div className="absolute top-24 left-12">
            <span className="text-brand-orange text-xs font-bold uppercase tracking-[0.3em] mb-4 block animate-pulse">Padaparamba's Finest</span>
            <div className="w-12 h-1 bg-brand-orange"></div>
          </div>
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="mt-12"
          >
            <h1 className="text-6xl md:text-8xl font-bold leading-[0.9] tracking-tighter mb-8 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
              AUTHENTIC <br/>
              <span className="italic font-serif font-light text-gray-500">Flavors</span> <br/>
              <span className="text-brand-orange">DELIVERED.</span>
            </h1>
            
            <p className="text-lg text-gray-400 max-w-md leading-relaxed mb-10">
              Experience the warmth of family dining and the heat of our signature grills. The preferred destination for authentic flavors in Padaparamba.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/menu" className="bg-white text-black px-10 py-5 font-bold text-xs uppercase tracking-widest hover:bg-brand-orange hover:text-white transition-all text-center">
                View Full Menu
              </Link>
              <Link to="/about" className="bg-brand-black border border-white/20 text-white px-10 py-5 font-bold text-xs uppercase tracking-widest hover:border-brand-orange transition-all text-center">
                Our Story
              </Link>
            </div>
          </motion.div>

          {/* Decorative Sideways Label */}
          <div className="absolute top-1/2 left-4 -rotate-90 origin-left text-[10px] text-white/10 uppercase tracking-[0.5em] font-medium hidden md:block">
            Open Daily Since 2012 — Estd. Padaparamba
          </div>
        </div>

        {/* Right: Featured Dish (Desktop) */}
        <div className="hidden lg:flex w-1/2 flex-col">
          <div className="h-1/2 bg-zinc-900 relative overflow-hidden flex items-center justify-center group">
            <img 
              src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1200" 
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 opacity-60"
              alt="Signature AlFaham"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-black to-transparent opacity-80 z-10" />
            <div className="text-center z-20">
              <span className="bg-black/60 backdrop-blur-md px-4 py-1.5 text-[10px] uppercase tracking-widest border border-white/10 mb-2 inline-block font-bold">Signature Dish</span>
              <h2 className="text-5xl font-serif italic text-white">The Smoky Alfaham</h2>
            </div>
            {/* Glow effect */}
            <div className="absolute -right-20 -top-20 w-64 h-64 bg-brand-orange/10 blur-[120px]" />
          </div>

          <div className="h-1/2 grid grid-cols-2 bg-brand-charcoal">
            <div className="border-r border-t elegant-border p-8 flex flex-col justify-between hover:bg-white/5 cursor-pointer transition-colors group">
              <div>
                <span className="text-brand-orange font-mono text-xs">01.</span>
                <h3 className="text-2xl font-bold mt-2">Classic Mandi</h3>
                <p className="text-xs text-gray-500 mt-2 leading-relaxed">Slow-cooked rice with aromatic spices and tender meat.</p>
              </div>
              <div className="flex justify-between items-center mt-6">
                <span className="text-lg font-bold">₹240</span>
                <Link to="/menu" className="text-[10px] uppercase tracking-widest text-white/40 group-hover:text-brand-orange transition-colors">Digital Menu</Link>
              </div>
            </div>
            <div className="border-t elegant-border p-8 flex flex-col justify-between bg-brand-orange text-black">
              <div className="text-center flex flex-col items-center justify-center h-full">
                <span className="text-[10px] uppercase font-bold tracking-widest mb-2 opacity-70">Google Rating</span>
                <div className="flex gap-1 text-black mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-base font-bold italic leading-tight">"Best Mandi in Malappuram! The family vibe is amazing."</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Items Section (Mobile View & List) */}
      <section className="py-24 px-8 lg:px-20 border-b elegant-border bg-[#050505]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div className="relative">
              <span className="label-mini text-brand-orange mb-4 block">Recommended Selection</span>
              <h3 className="text-5xl md:text-7xl font-bold tracking-tighter">OUR SIGNATURES</h3>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 elegant-border divide-y md:divide-y-0 md:divide-x border elegant-border">
            {dishes.map((dish, i) => (
              <div key={dish.name} className="p-10 group bg-brand-charcoal hover:bg-zinc-900 transition-colors">
                <span className="text-brand-orange font-mono text-sm">0{i + 1}.</span>
                <div className="aspect-square my-8 overflow-hidden">
                  <img src={dish.img} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt={dish.name} />
                </div>
                <h4 className="text-2xl font-bold mb-2 group-hover:text-brand-orange transition-colors uppercase tracking-tight">{dish.name}</h4>
                <p className="text-muted text-sm mb-6 max-w-xs">{dish.desc}</p>
                <div className="flex justify-between items-center border-t elegant-border pt-6">
                  <span className="text-xl font-bold">{dish.price}</span>
                  <a href="https://wa.me/910000000000" className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-40 hover:opacity-100 hover:text-brand-orange transition-all">Order via WA</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About/History Minimal Section */}
      <section className="py-32 px-8 lg:px-20 bg-brand-black overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="relative">
             <div className="absolute -top-10 -left-10 w-40 h-40 bg-brand-orange/5 blur-3xl rounded-full" />
             <h2 className="text-brand-orange label-mini mb-6">Our Heritage</h2>
             <h3 className="text-5xl md:text-8xl font-bold mb-10 leading-[0.9] tracking-tighter">
                ESTABLISHED <br/>
                <span className="italic font-serif font-light text-gray-500">Since</span> <br/>
                <span className="text-white">2012.</span>
             </h3>
             <p className="text-lg text-gray-400 mb-12 leading-relaxed max-w-lg">
                For over a decade, Haji’s Food Park has been dedicated to serving the finest Arabic and Kerala cuisine in Malappuram. Our commitment to authentic ingredients and heritage cooking techniques has made us a local landmark.
             </p>
             <Link to="/about" className="inline-flex items-center gap-4 text-sm font-bold uppercase tracking-[0.3em] hover:text-brand-orange transition-colors group">
                Read the fully story <ChevronRight className="group-hover:translate-x-2 transition-transform" />
             </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
             <div className="aspect-[3/4] bg-zinc-900 border elegant-border overflow-hidden rounded-sm rotate-3 hover:rotate-0 transition-transform duration-500">
                <img src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" alt="Grill" />
             </div>
             <div className="aspect-[3/4] bg-zinc-900 border elegant-border overflow-hidden rounded-sm -rotate-6 hover:rotate-0 transition-transform duration-500 mt-12">
                <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" alt="Interior" />
             </div>
          </div>
        </div>
      </section>

      {/* Reviews Preview */}
      <section className="py-24 px-8 lg:px-20 border-b elegant-border bg-brand-black">
        <div className="max-w-7xl mx-auto text-center">
          <span className="label-mini text-brand-orange mb-6 block">Customer Feedback</span>
          <h3 className="text-5xl md:text-7xl font-bold tracking-tighter mb-16 uppercase italic font-serif">What They Say</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Anas Khan", text: "Best shawarma in the region! The atmosphere at night is just amazing.", init: "AK" },
              { name: "Muhammed R.", text: "The Kuzhimandhi here is consistently good. Highly recommended for families.", init: "MR" },
              { name: "Sruthi S.", text: "Nice ambiance and very delicious food. The peri peri alfaham is a must try.", init: "SS" }
            ].map((rev, i) => (
              <div key={i} className="glass-card p-10 text-left hover:bg-brand-orange hover:text-black transition-all group">
                <div className="flex gap-1 mb-6 text-brand-orange group-hover:text-black">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-lg italic leading-relaxed mb-8 flex-grow">"{rev.text}"</p>
                <div className="flex items-center gap-4 pt-6 border-t border-white/10 group-hover:border-black/20">
                  <div className="w-10 h-10 rounded-full bg-brand-orange/20 flex items-center justify-center font-bold text-brand-orange group-hover:bg-black group-hover:text-brand-orange transition-colors">{rev.init}</div>
                  <h5 className="font-bold uppercase tracking-widest text-xs">{rev.name}</h5>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-8 lg:px-20">
        <div className="max-w-7xl mx-auto bg-brand-orange p-16 md:p-24 text-center relative overflow-hidden group rounded-sm">
          <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          <h3 className="text-5xl md:text-8xl font-bold mb-10 text-black leading-none tracking-tighter relative z-10">
            JOIN US <br/> FOR DINNER.
          </h3>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 relative z-10">
            <a href="https://wa.me/910000000000" className="w-full sm:w-auto bg-black text-white px-12 py-5 font-bold uppercase tracking-widest text-xs hover:scale-105 transition-transform">
              Book a Table
            </a>
            <Link to="/menu" className="w-full sm:w-auto border-2 border-black text-black px-12 py-5 font-bold uppercase tracking-widest text-xs hover:bg-black hover:text-white transition-all">
              View Menu
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

const MenuPage = () => {
  const categories = ['All', 'Mandi', 'Alfaham', 'Shawarma', 'Starters', 'Drinks'];
  const [activeTab, setActiveTab] = useState('All');

  const menuItems = [
    { name: 'Kuzhimandhi (Beef)', price: '₹140/₹260', category: 'Mandi', tags: ['Bestseller'] },
    { name: 'Kuzhimandhi (Mutton)', price: '₹220/₹420', category: 'Mandi', tags: [] },
    { name: 'Peri Peri Alfaham', price: '₹160', category: 'Alfaham', tags: ['Spicy'] },
    { name: 'Special Shawarma Roll', price: '₹90', category: 'Shawarma', tags: [] },
    { name: 'Plate Shawarma', price: '₹160', category: 'Shawarma', tags: [] },
    { name: 'Arabic Salad', price: '₹60', category: 'Starters', tags: [] },
    { name: 'Chicken Broasted 4pc', price: '₹320', category: 'Starters', tags: [] },
    { name: 'Avocado Shake', price: '₹120', category: 'Drinks', tags: [] },
  ];

  const filteredItems = activeTab === 'All' ? menuItems : menuItems.filter(i => i.category === activeTab);

  return (
    <div className="pt-40 pb-24 px-8 max-w-7xl mx-auto">
      <div className="mb-20">
        <span className="label-mini text-brand-orange mb-4 block">Visual Selection</span>
        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-4">THE MENU.</h1>
        <p className="text-gray-500 max-w-md">Experience the authenticity of Arabic cuisine with our curated selection of dishes.</p>
      </div>

      <div className="flex overflow-x-auto pb-4 mb-16 gap-6 no-scrollbar border-b elegant-border">
        {categories.map(cat => (
          <button 
            key={cat}
            onClick={() => setActiveTab(cat)}
            className={cn(
              "text-xs uppercase tracking-widest font-bold pb-4 transition-all relative",
              activeTab === cat ? "text-brand-orange after:absolute after:bottom-[-1px] after:left-0 after:right-0 after:h-[2px] after:bg-brand-orange" : "text-white/40 hover:text-white"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10 border elegant-border">
        {filteredItems.map((item) => (
          <motion.div 
            layout
            key={item.name}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-10 bg-brand-black flex justify-between items-start group hover:bg-brand-charcoal transition-colors"
          >
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h4 className="text-2xl font-bold tracking-tight uppercase group-hover:text-brand-orange transition-colors">{item.name}</h4>
                {item.tags.map(tag => (
                   <span key={tag} className="text-[9px] px-2 py-0.5 border border-brand-orange text-brand-orange font-bold uppercase">{tag}</span>
                ))}
              </div>
              <p className="text-white/40 text-[10px] uppercase tracking-widest font-bold">{item.category}</p>
            </div>
            <div className="text-right">
              <span className="text-xl font-bold">{item.price}</span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-20 p-12 text-center border elegant-border bg-brand-charcoal">
        <h3 className="text-2xl font-serif italic mb-6">Prefer a physical copy?</h3>
        <button className="bg-white text-black px-10 py-4 text-xs font-bold uppercase tracking-widest hover:bg-brand-orange hover:text-white transition-all">
          Download Menu PDF
        </button>
      </div>
    </div>
  );
};

const GalleryPage = () => {
    const images = [
        'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1560614382-3334f6bb8da9?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&q=80&w=800',
    ];

    return (
        <div className="pt-40 pb-24 px-8 max-w-7xl mx-auto">
            <div className="mb-20">
                <span className="label-mini text-brand-orange mb-4 block">Visual Journey</span>
                <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-4 uppercase">GALLERY.</h1>
                <p className="text-muted text-lg max-w-lg leading-relaxed">Capturing the fire, the flavor, and the family moments at Padaparamba’s finest food park.</p>
            </div>

            <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
                {images.map((img, i) => (
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: i * 0.1 }}
                        key={i} 
                        className="overflow-hidden border elegant-border group"
                    >
                        <img src={img} alt={`Gallery ${i}`} className="w-full grayscale hover:grayscale-0 transition-all duration-700 cursor-pointer group-hover:scale-105" />
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

const ContactPage = () => {
    return (
        <div className="pt-40 pb-24 px-8 max-w-7xl mx-auto">
             <div className="mb-20">
                <span className="label-mini text-brand-orange mb-4 block">Get in Touch</span>
                <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-4">REACH OUT.</h1>
                <p className="text-muted text-lg max-w-2xl leading-relaxed">Have a catering request or planning a large family gathering? We're here to help.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-32">
                <div className="p-10 border elegant-border bg-brand-charcoal">
                    <h2 className="text-3xl font-serif italic mb-10 text-white">Send an Inquiry</h2>
                    <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                        <div className="space-y-3">
                            <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">Full Name</label>
                            <input type="text" className="w-full bg-brand-black border elegant-border rounded-sm px-6 py-4 outline-none focus:border-brand-orange transition-colors font-medium" placeholder="Ex: Rahul Sharma" />
                        </div>
                        <div className="space-y-3">
                            <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">Contact Number</label>
                            <input type="tel" className="w-full bg-brand-black border elegant-border rounded-sm px-6 py-4 outline-none focus:border-brand-orange transition-colors font-medium" placeholder="+91" />
                        </div>
                        <div className="space-y-3">
                            <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">Details</label>
                            <textarea rows={5} className="w-full bg-brand-black border elegant-border rounded-sm px-6 py-4 outline-none focus:border-brand-orange transition-colors font-medium" placeholder="Tell us about your event..." />
                        </div>
                        <button className="w-full bg-brand-orange text-white font-bold py-5 text-xs uppercase tracking-widest hover:bg-white hover:text-black transition-all">
                            Send WhatsApp Inquiry
                        </button>
                    </form>
                </div>

                <div className="flex flex-col justify-center space-y-16">
                    <div className="space-y-8">
                        <div>
                             <h3 className="label-mini text-brand-orange mb-4">Location</h3>
                             <p className="text-2xl font-bold leading-tight">Padaparamba-Perinthalmanna Road, <br/>Malappuram, Kerala</p>
                        </div>
                        <div>
                             <h3 className="label-mini text-brand-orange mb-4">Reservations</h3>
                             <p className="text-2xl font-bold">+91 90000 00000</p>
                             <p className="text-2xl font-bold text-muted">+91 90000 11111</p>
                        </div>
                        <div>
                             <h3 className="label-mini text-brand-orange mb-4">Hours</h3>
                             <p className="text-2xl font-bold uppercase">Daily 12 PM – 12 AM</p>
                             <p className="text-muted text-sm mt-1">Open on all holidays</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="relative h-[500px] border elegant-border grayscale hover:grayscale-0 transition-all duration-700">
                <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.273!2d76.10!3d11.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTHCsDAwJzAwLjAiTiA3NiswNicwMC4wIkU!5e0!3m2!1sen!2sin!4v1631535414163!5m2!1sen!2sin" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen 
                    loading="lazy"
                    className="opacity-70"
                ></iframe>
                <div className="absolute inset-0 pointer-events-none border-[20px] border-brand-black/20" />
            </div>
        </div>
    );
};

const AboutPage = () => (
  <div className="pt-40 pb-24 px-8 max-w-7xl mx-auto">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
      <div className="order-2 lg:order-1">
        <span className="label-mini text-brand-orange mb-6 block">Our Heritage</span>
        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-10 leading-[0.9] uppercase">
          Estd. <br/><span className="text-brand-orange italic font-serif">Two Thousand</span> <br/> Twelve.
        </h1>
        <p className="text-xl text-white/70 mb-8 leading-relaxed font-serif italic">
          "What started as a small passion project in the heart of Padaparamba has now become the community's favorite food park."
        </p>
        <p className="text-lg text-gray-400 mb-12 leading-relaxed">
          At Haji's, we believe that food is more than just sustenance—it's a reason for families to gather and friends to celebrate. Our chefs specialize in authentic Arabic and Kerala fusion, using traditional wood-fire grills to ensure the unmistakable smoky aroma our patrons love.
        </p>
        <div className="grid grid-cols-3 gap-px bg-white/10 border elegant-border">
          <div className="p-8 bg-brand-black">
            <h4 className="text-3xl font-bold text-brand-orange">10k+</h4>
            <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold mt-2">Happy Guests</p>
          </div>
          <div className="p-8 bg-brand-black">
            <h4 className="text-3xl font-bold text-brand-orange">50+</h4>
            <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold mt-2">Delicacies</p>
          </div>
          <div className="p-8 bg-brand-black">
            <h4 className="text-3xl font-bold text-brand-orange">15+</h4>
            <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold mt-2">Specialists</p>
          </div>
        </div>
      </div>
      <div className="order-1 lg:order-2">
        <div className="aspect-[4/5] overflow-hidden border elegant-border relative">
          <img 
            src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=1000" 
            className="w-full h-full object-cover grayscale" 
            alt="Chef at Work"
          />
          <div className="absolute inset-0 bg-brand-orange/10 mix-blend-overlay" />
          <div className="absolute bottom-10 left-10 right-10">
            <div className="w-12 h-1 bg-brand-orange mb-4"></div>
            <p className="text-white font-bold text-2xl tracking-tighter uppercase italic">"Crafting memories <br/> through taste."</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const ReviewsPage = () => (
  <div className="pt-40 pb-24 px-8 max-w-7xl mx-auto">
    <div className="mb-20">
      <span className="label-mini text-brand-orange mb-4 block">Guest Experiences</span>
      <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-4 uppercase">VOICES.</h1>
      <p className="text-muted text-lg max-w-lg leading-relaxed">Don't just take our word for it—listen to the regulars who make Haji's their second home.</p>
    </div>
    
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border elegant-border">
      {[
        { name: "Rahul V", role: "Local Guide", text: "The Mandi is beyond words. Best in Padaparamba area. Very spacious for families.", rating: 5, init: "RV" },
        { name: "Fathima S", role: "Customer", text: "Fresh juice and their Broasted chicken are my kids' favorite. Very clean environment.", rating: 5, init: "FS" },
        { name: "George P", role: "Food Blogger", text: "A hidden gem! The peri peri alfaham is literally fire. Great night vibe.", rating: 5, init: "GP" },
        { name: "Ameen K", role: "Local Resident", text: "Best place for late night cravings. Always fresh even at 11 PM.", rating: 4, init: "AK" },
        { name: "Suresh Babu", role: "Customer", text: "Excellent parking space and quick service. Perfect for travelers.", rating: 5, init: "SB" },
        { name: "Nisha Mol", role: "Customer", text: "The best shawarma I've had recently. Authentic Arabic touch.", rating: 5, init: "NM" }
      ].map((rev, i) => (
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: i * 0.05 }}
          key={i} 
          className="p-12 bg-brand-black flex flex-col h-full hover:bg-brand-charcoal transition-colors group"
        >
          <div className="flex gap-1 mb-8 text-brand-orange">
            {[...Array(5)].map((_, j) => (
              <Star key={j} className={cn("w-3 h-3 fill-current", j >= rev.rating && "opacity-20")} />
            ))}
          </div>
          <p className="text-xl text-white/80 italic font-serif leading-relaxed mb-10 flex-grow">"{rev.text}"</p>
          <div className="flex items-center gap-4 pt-8 border-t elegant-border group-hover:border-white/20">
             <div className="w-10 h-10 rounded-full bg-brand-orange flex items-center justify-center font-bold text-black text-xs">{rev.init}</div>
             <div>
                <h5 className="font-bold uppercase tracking-widest text-[10px]">{rev.name}</h5>
                <p className="text-[9px] text-white/40 uppercase tracking-widest font-bold">{rev.role}</p>
             </div>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);

// --- Main App ---

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen selection:bg-brand-orange selection:text-white flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/reviews" element={<ReviewsPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
        <StickyMobileNav />
      </div>
    </Router>
  );
}

// Utility to scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}
