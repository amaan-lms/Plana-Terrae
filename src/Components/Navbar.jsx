import { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function InteractiveNavbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#" },
    { name: "About", href: "#about" },
    { name: "Focus Area", href: "#focusarea" },
    { name: "Services", href: "#services" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-[100] transition-all duration-700 ease-in-out ${
        scrolled 
          ? "py-4 bg-white/80 backdrop-blur-md border-b border-slate-200/50 shadow-sm" 
          : "py-8 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo */}
          <div className="relative z-[110] group cursor-pointer">
            <h1 className="text-xl md:text-2xl font-medium tracking-tight text-slate-900">
              Plana <span className="italic font-serif text-sky-600 group-hover:text-emerald-600 transition-colors duration-500">Terrae</span>
            </h1>
            <motion.div 
              className="h-px bg-sky-600/30 w-full origin-left"
              initial={{ scaleX: 0 }}
              whileHover={{ scaleX: 1 }}
              transition={{ duration: 0.4 }}
            />
          </div>

          {/* Nav Links with Magic Slider Effect */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((item, idx) => (
              <a
                key={item.name}
                href={item.href}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`relative px-5 py-2 text-[11px] font-bold uppercase tracking-[0.15em] transition-colors duration-500 ${
                  hoveredIndex === idx || hoveredIndex === null ? "text-slate-900" : "text-slate-400"
                }`}
              >
                {item.name}
                {hoveredIndex === idx && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-slate-100 rounded-full -z-10"
                    transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
                  />
                )}
              </a>
            ))}
          </nav>

          {/* Action Button */}
          <div className="hidden md:flex items-center gap-6">
            <button className="group flex items-center gap-3 bg-slate-900 text-white px-6 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-sky-700 transition-all duration-500 shadow-xl shadow-slate-200">
              Inquire Now
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden relative z-[110] p-2 text-slate-900"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Full-Screen Mobile Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed inset-0 bg-white z-[100] md:hidden flex flex-col justify-center px-10"
          >
            {/* Background Accent for Mobile Menu */}
            <div className="absolute top-0 right-0 w-full h-full opacity-5 pointer-events-none bg-[size:40px_40px] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)]" />

            <div className="space-y-6">
              {navLinks.map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <a
                    href={item.href}
                    className="text-4xl font-medium text-slate-900 hover:text-sky-600 transition-colors"
                    onClick={() => setOpen(false)}
                  >
                    {item.name}
                  </a>
                </motion.div>
              ))}
            </div>

            <motion.button 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-12 w-full bg-slate-900 text-white py-5 rounded-2xl font-bold tracking-[0.2em] text-xs uppercase"
            >
              Start Consulting
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}