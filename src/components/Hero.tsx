'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
);

const WhatsappIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
);

const MailIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
);

const GithubIcon = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" 
    height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
    <path d="M9 18c-4.51 2-5-2-7-2"/>
  </svg>
);

const FLOW_ITEMS = ['FLUTTER', 'ARCHITECTURE', 'STATE', 'DATA', 'SHIP'];

export default function Hero() {
  const [activeItem, setActiveItem] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveItem((prev) => (prev + 1) % FLOW_ITEMS.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const letterVariants = {
    hidden: { y: '100%', opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] as const } 
    }
  };

  const containerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  };

  const fadeUpVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] as const } 
    }
  };

  const AnimatedWord = ({ text, highlightFirstChar = false }: { text: string, highlightFirstChar?: boolean }) => {
    return (
      <span className="flex overflow-hidden pb-2 -mb-2">
        {text.split('').map((char, index) => (
          <motion.span
            key={index}
            variants={letterVariants}
            className={highlightFirstChar && index === 0 ? 'text-[#E53935]' : 'text-[#D1CEC8]'}
          >
            {char}
          </motion.span>
        ))}
      </span>
    );
  };

  return (
    <section className="relative min-h-screen w-full flex flex-col justify-center px-8 md:px-16 lg:px-24 bg-[#0D0D0D] overflow-hidden selection:bg-[#E53935]/30 selection:text-white">
      
      <div className="flex flex-col lg:flex-row w-full max-w-[1440px] mx-auto justify-between items-start lg:items-center mt-12 lg:mt-0 z-10">
        
        {/* Left Column - Main Content */}
        <motion.div 
          className="flex flex-col w-full lg:w-2/3"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={fadeUpVariants} className="mb-8">
            <p className="text-xs font-mono tracking-widest text-[#D1CEC8]/40">
              // AMR KHALED
            </p>
          </motion.div>

          <div className="flex flex-col mb-8">
            <h1 className="text-[clamp(4rem,12vw,10rem)] font-black leading-[0.85] tracking-[-0.04em] flex flex-col">
              <AnimatedWord text="AMR" />
              <AnimatedWord text="KHALED" highlightFirstChar={true} />
            </h1>
          </div>

          <motion.div variants={fadeUpVariants} className="w-full max-w-xl border-t border-[#D1CEC8]/10 pt-8 mt-2">
            <h2 className="text-xl md:text-2xl tracking-[0.15em] uppercase font-light text-[#D1CEC8] mb-6">
              FLUTTER DEVELOPER
            </h2>
            <p className="text-base text-[#D1CEC8]/60 max-w-md leading-relaxed">
              Mid-level Flutter developer building cross-platform mobile applications. Focused on clean architecture, scalable state management, and shipping reliable products.
            </p>
          </motion.div>

          <motion.div variants={fadeUpVariants} className="flex flex-wrap items-center gap-8 mt-12">
            <a 
              href="#work" 
              className="uppercase text-sm tracking-widest text-[#D1CEC8] border-b-2 border-[#E53935] pb-1 hover:text-[#E53935] transition-colors duration-300"
            >
              VIEW SELECTED WORK →
            </a>
            <a 
              href="https://drive.google.com/file/d/1a6rNR8I18VIJRlvygu9TawQuaKv3hR0f/view"
              target="_blank"
              rel="noopener noreferrer"
              className="uppercase text-sm tracking-widest text-[#E53935] border border-[#E53935] px-5 py-2 hover:bg-[#E53935] hover:text-[#0D0D0D] transition-all duration-300"
            >
              DOWNLOAD CV ↗
            </a>
          </motion.div>

          <motion.div variants={fadeUpVariants} className="flex items-center gap-6 mt-8">
            <a 
              href="https://github.com/code706714" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[#D1CEC8]/60 hover:text-[#E53935] transition-colors duration-300"
              title="GitHub"
            >
              <GithubIcon className="w-6 h-6" />
            </a>
            <a 
              href="https://www.linkedin.com/in/amr-khaled-619668393/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[#D1CEC8]/60 hover:text-[#E53935] transition-colors duration-300"
              title="LinkedIn"
            >
              <LinkedinIcon className="w-6 h-6" />
            </a>
            <a 
              href="https://wa.me/201034789781" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[#D1CEC8]/60 hover:text-[#E53935] transition-colors duration-300"
              title="WhatsApp"
            >
              <WhatsappIcon className="w-6 h-6" />
            </a>
            <a 
              href="mailto:amrdevelper@gmail.com" 
              className="text-[#D1CEC8]/60 hover:text-[#E53935] transition-colors duration-300"
              title="Email"
            >
              <MailIcon className="w-6 h-6" />
            </a>
          </motion.div>
        </motion.div>

        {/* Right Column - Visual Element */}
        <div className="mt-20 lg:mt-0 lg:w-1/3 flex justify-start lg:justify-end">
          <div className="flex lg:flex-col items-center lg:items-end space-x-4 lg:space-x-0 lg:space-y-4 overflow-x-auto lg:overflow-visible w-full pb-4 lg:pb-0 scrollbar-hide">
            {FLOW_ITEMS.map((item, index) => (
              <React.Fragment key={item}>
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1 + index * 0.1, duration: 0.8, ease: [0.25, 0.1, 0.25, 1] as const }}
                  className={`text-sm font-mono tracking-[0.2em] transition-colors duration-500 whitespace-nowrap ${
                    activeItem === index ? 'text-[#E53935]' : 'text-[#D1CEC8]/30'
                  }`}
                >
                  {item}
                </motion.div>
                {index < FLOW_ITEMS.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 + index * 0.1, duration: 0.8 }}
                    className="hidden lg:block w-[1px] h-8 bg-[#D1CEC8]/15 mr-4" // Aligning with the text slightly
                    style={{ marginRight: 'clamp(1rem, 5%, 2rem)' }} // Roughly centering under the average word width
                  />
                )}
                {index < FLOW_ITEMS.length - 1 && (
                  <div className="block lg:hidden w-4 h-[1px] bg-[#D1CEC8]/15 flex-shrink-0" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center justify-center opacity-70 hover:opacity-100 transition-opacity"
      >
        <span className="text-[10px] font-mono tracking-widest text-[#D1CEC8]/40 mb-3" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>
          SCROLL
        </span>
        <div className="w-[1px] h-16 bg-[#D1CEC8]/10 overflow-hidden relative">
          <motion.div 
            className="w-full h-1/2 bg-[#D1CEC8]/40 absolute top-0"
            animate={{ 
              y: ['-100%', '200%']
            }}
            transition={{ 
              repeat: Infinity, 
              duration: 1.5,
              ease: "linear"
            }}
          />
        </div>
      </motion.div>
      
    </section>
  );
}
