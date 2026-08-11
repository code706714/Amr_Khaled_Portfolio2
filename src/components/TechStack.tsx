'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { skills, type SkillCategory } from '@/data/skills';

export default function TechStack() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.1 });

  return (
    <section 
      id="stack" 
      ref={containerRef}
      className="py-32 px-8 md:px-16 lg:px-24"
    >
      {/* Header */}
      <div className="mb-20">
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.6 }}
          className="font-mono text-xs tracking-widest text-[rgba(209,206,200,0.4)] mb-8"
        >
          // TECHNICAL STACK
        </motion.p>
        
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-6xl md:text-7xl lg:text-8xl font-black text-[#D1CEC8] leading-[1.1]"
        >
          HOW I<br />
          <span className="text-[#E53935]">B</span>UILD
        </motion.h2>
      </div>

      {/* Skills List */}
      <div className="flex flex-col border-t border-[rgba(209,206,200,0.08)]">
        {skills.map((skill, index) => (
          <SkillRow key={index} skill={skill} index={index} isInView={isInView} />
        ))}
      </div>

      {/* Footer Note */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="mt-16 pt-8 border-t border-[rgba(209,206,200,0.08)]"
      >
        <p className="text-xs font-mono text-[rgba(209,206,200,0.3)] tracking-widest">
          + Prompt Engineering & AI-Assisted Development
        </p>
      </motion.div>
    </section>
  );
}

function SkillRow({ skill, index, isInView }: { skill: SkillCategory, index: number, isInView: boolean }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  // Counter animation setup
  const [displayNumber, setDisplayNumber] = useState('00');
  
  useEffect(() => {
    if (!isInView) return;
    
    // Very subtle counting animation for the numbers
    let current = 0;
    const target = parseInt(skill.number, 10);
    
    if (isNaN(target)) {
      setDisplayNumber(skill.number);
      return;
    }
    
    // delay counter by stagger amount
    const delayTimer = setTimeout(() => {
      const interval = setInterval(() => {
        current += 1;
        if (current >= target) {
          setDisplayNumber(skill.number);
          clearInterval(interval);
        } else {
          setDisplayNumber(current.toString().padStart(2, '0'));
        }
      }, 40);
      
      return () => clearInterval(interval);
    }, 200 + index * 100);
    
    return () => clearTimeout(delayTimer);
  }, [isInView, skill.number, index]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group border-b border-[rgba(209,206,200,0.08)] hover:border-[rgba(209,206,200,0.15)] transition-colors duration-300 cursor-pointer md:cursor-default"
      onClick={() => setIsExpanded(!isExpanded)}
    >
      <motion.div 
        animate={{ x: isHovered ? 8 : 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="py-6 md:grid md:grid-cols-[80px_120px_1fr_1fr] md:items-center flex flex-col gap-2"
      >
        <div className="flex items-center gap-4 md:contents">
          <span className="font-mono text-sm text-[#E53935] tracking-widest transition-opacity duration-300 opacity-80 group-hover:opacity-100">
            {displayNumber}
          </span>
          <span className="uppercase text-xs tracking-[0.3em] text-[rgba(209,206,200,0.4)] font-mono">
            {skill.label}
          </span>
        </div>
        
        <div className="flex justify-between items-center md:contents">
          <h3 className="text-xl md:text-2xl font-medium text-[#D1CEC8]">
            {skill.title}
          </h3>
          <span className="text-[rgba(209,206,200,0.4)] text-xs md:hidden">
            {isExpanded ? '−' : '+'}
          </span>
        </div>
        
        <div className={`grid transition-all duration-300 ${isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'} md:grid-rows-[1fr] md:opacity-100`}>
          <div className="overflow-hidden">
            <p className="font-mono text-sm text-[rgba(209,206,200,0.5)] md:text-right mt-2 md:mt-0 pb-2 md:pb-0">
              {skill.items.join(' / ')}
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
