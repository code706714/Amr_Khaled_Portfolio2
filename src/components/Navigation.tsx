'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { name: 'WORK', id: 'work', number: '01' },
  { name: 'EXPERIENCE', id: 'experience', number: '02' },
  { name: 'STACK', id: 'stack', number: '03' },
  { name: 'CONTACT', id: 'contact', number: '04' },
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [hoveredSection, setHoveredSection] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -80% 0px' }
    );

    NAV_LINKS.forEach((link) => {
      const element = document.getElementById(link.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const handleScrollTo = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          isScrolled ? 'bg-[#0D0D0D]/90 backdrop-blur-sm' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
          {/* Logo */}
          <div 
            className="font-mono text-xs cursor-pointer z-50 tracking-widest" 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <span className="font-bold text-[#D1CEC8]">AMR</span>
            <span style={{ color: 'rgba(209,206,200,0.5)' }}> / SYSTEM</span>
          </div>

          {/* Desktop Nav */}
          <nav 
            className="hidden md:flex items-center gap-10"
            onMouseLeave={() => setHoveredSection(null)}
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              const isHovered = hoveredSection === link.id;
              const showIndicator = isHovered || (isActive && !hoveredSection);

              return (
                <button
                  key={link.id}
                  onClick={() => handleScrollTo(link.id)}
                  onMouseEnter={() => setHoveredSection(link.id)}
                  className="relative flex items-center text-xs tracking-[0.2em] uppercase transition-colors duration-300"
                  style={{
                    color: isActive || isHovered ? '#D1CEC8' : 'rgba(209,206,200,0.6)',
                  }}
                >
                  {showIndicator && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute -left-4 w-1.5 h-1.5 rounded-full bg-[#E53935]"
                      initial={false}
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                  {link.name}
                </button>
              );
            })}
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden flex flex-col justify-center items-center w-8 h-8 z-50 group relative"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            <motion.span
              animate={isMobileMenuOpen ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }}
              className="w-6 h-[2px] bg-[#D1CEC8] block absolute transition-colors group-hover:bg-[#E53935]"
            />
            <motion.span
              animate={isMobileMenuOpen ? { rotate: -45, y: 0 } : { rotate: 0, y: 4 }}
              className="w-6 h-[2px] bg-[#D1CEC8] block absolute transition-colors group-hover:bg-[#E53935]"
            />
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#0D0D0D]/98 flex flex-col justify-center px-8"
          >
            <nav className="flex flex-col gap-10">
              {NAV_LINKS.map((link, i) => (
                <motion.button
                  key={link.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  onClick={() => handleScrollTo(link.id)}
                  className="flex items-baseline gap-6 text-left group"
                >
                  <span className="font-mono text-[#E53935] text-sm">{link.number}</span>
                  <span
                    className="text-3xl uppercase tracking-widest transition-colors duration-300"
                    style={{
                      color: activeSection === link.id ? '#D1CEC8' : 'rgba(209,206,200,0.6)',
                    }}
                  >
                    {link.name}
                  </span>
                </motion.button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
