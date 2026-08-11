'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Link from 'next/link';
import { Image as ImageIcon, ArrowRight } from 'lucide-react';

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
import { projects } from '@/data/projects';
import type { Project } from '@/data/projects';

const fadeUpVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

function TechTags({ technologies }: { technologies: string[] }) {
  return (
    <motion.div 
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="flex flex-wrap gap-2 mt-6"
    >
      {technologies.map((tech, idx) => (
        <motion.span 
          key={idx}
          variants={fadeUpVariant}
          className="px-3 py-1 text-xs font-mono tracking-wider uppercase border border-[rgba(209,206,200,0.1)] text-[rgba(209,206,200,0.5)] hover:border-[#E53935] hover:text-[#E53935] transition-colors duration-300"
        >
          {tech}
        </motion.span>
      ))}
    </motion.div>
  );
}

function VisualPlaceholder({ aspect = 'aspect-[4/3]', className = '', imageUrl }: { aspect?: string, className?: string, imageUrl?: string }) {
  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`relative w-full bg-[rgba(209,206,200,0.03)] border border-[rgba(209,206,200,0.08)] rounded-sm flex flex-col items-center justify-center overflow-hidden group cursor-pointer ${aspect} ${className}`}
    >
      {imageUrl ? (
        <div className="absolute inset-0 p-8 flex items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src={imageUrl} 
            alt="Project Screenshot" 
            className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105" 
          />
        </div>
      ) : (
        <>
          <div className="absolute inset-2 border border-dashed border-[rgba(209,206,200,0.1)] rounded-sm pointer-events-none" />
          <ImageIcon className="w-8 h-8 text-[rgba(209,206,200,0.2)] mb-4 group-hover:text-[#E53935] transition-colors duration-500" />
          <span className="font-mono text-xs text-[rgba(209,206,200,0.4)] tracking-widest uppercase group-hover:text-[rgba(209,206,200,0.8)] transition-colors duration-500">
            Screenshot Placeholder
          </span>
        </>
      )}
    </motion.div>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <motion.div variants={fadeUpVariant} className="flex items-center gap-6 mt-8">
      <Link 
        href={`/projects/${project.id}`}
        className="flex items-center gap-2 uppercase text-xs tracking-widest text-[#D1CEC8] border-b border-[#E53935]/30 hover:border-[#E53935] pb-1 transition-colors duration-300 group"
      >
        View Details 
        <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" />
      </Link>
      {project.githubUrl && (
        <a 
          href={project.githubUrl} 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-[rgba(209,206,200,0.6)] hover:text-[#E53935] transition-colors duration-300 flex items-center gap-2"
          title="View on GitHub"
        >
          <GithubIcon className="w-5 h-5" />
        </a>
      )}
    </motion.div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const renderLayout = () => {
    switch (project.layout) {
      case 'right':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1">
              <motion.div variants={fadeUpVariant} className="text-6xl md:text-7xl font-black font-mono text-[#E53935] opacity-80 mb-6">{project.number}</motion.div>
              <motion.div variants={fadeUpVariant} className="text-xs md:text-sm font-mono tracking-[0.2em] uppercase text-[rgba(209,206,200,0.5)] mb-2">{project.subtitle}</motion.div>
              <motion.h3 variants={fadeUpVariant} className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-[#D1CEC8] mb-6">{project.title}</motion.h3>
              <motion.p variants={fadeUpVariant} className="text-sm md:text-base text-[rgba(209,206,200,0.6)] max-w-lg leading-relaxed">{project.description}</motion.p>
              <TechTags technologies={project.technologies} />
              <ProjectLinks project={project} />
            </div>
            <div className="lg:col-span-7 order-1 lg:order-2">
              <motion.div variants={fadeUpVariant}>
                <VisualPlaceholder imageUrl={project.imageUrl} />
              </motion.div>
            </div>
          </div>
        );

      case 'left':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">
            <div className="lg:col-span-7">
              <motion.div variants={fadeUpVariant}>
                <VisualPlaceholder imageUrl={project.imageUrl} />
              </motion.div>
            </div>
            <div className="lg:col-span-5">
              <motion.div variants={fadeUpVariant} className="text-6xl md:text-7xl font-black font-mono text-[#E53935] opacity-80 mb-6">{project.number}</motion.div>
              <motion.div variants={fadeUpVariant} className="text-xs md:text-sm font-mono tracking-[0.2em] uppercase text-[rgba(209,206,200,0.5)] mb-2">{project.subtitle}</motion.div>
              <motion.h3 variants={fadeUpVariant} className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-[#D1CEC8] mb-6">{project.title}</motion.h3>
              <motion.p variants={fadeUpVariant} className="text-sm md:text-base text-[rgba(209,206,200,0.6)] max-w-lg leading-relaxed">{project.description}</motion.p>
              <TechTags technologies={project.technologies} />
              <ProjectLinks project={project} />
            </div>
          </div>
        );

      case 'center':
        return (
          <div className="flex flex-col items-center text-center">
            <motion.div variants={fadeUpVariant} className="text-6xl md:text-7xl font-black font-mono text-[#E53935] opacity-80 mb-4">{project.number}</motion.div>
            <motion.div variants={fadeUpVariant} className="text-xs md:text-sm font-mono tracking-[0.2em] uppercase text-[rgba(209,206,200,0.5)] mb-2">{project.subtitle}</motion.div>
            <motion.h3 variants={fadeUpVariant} className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-[#D1CEC8] mb-12">{project.title}</motion.h3>
            
            <motion.div variants={fadeUpVariant} className="w-full mb-12">
              <VisualPlaceholder aspect="aspect-[16/9]" imageUrl={project.imageUrl} />
            </motion.div>
            
            <motion.p variants={fadeUpVariant} className="text-sm md:text-base text-[rgba(209,206,200,0.6)] max-w-2xl leading-relaxed mb-6">{project.description}</motion.p>
            <TechTags technologies={project.technologies} />
            <ProjectLinks project={project} />
          </div>
        );

      case 'asymmetric':
        return (
          <div className="relative py-12 md:py-24">
            <motion.div variants={fadeUpVariant} className="w-full lg:w-[60%] ml-auto">
              <VisualPlaceholder aspect="aspect-[4/3] md:aspect-[16/9]" imageUrl={project.imageUrl} />
            </motion.div>
            
            <motion.div 
              variants={fadeUpVariant} 
              className="lg:absolute left-0 top-1/2 lg:-translate-y-1/2 w-full lg:w-[50%] mt-8 lg:mt-0 lg:p-12 lg:bg-[#0D0D0D]/90 lg:backdrop-blur-sm z-10"
            >
              <div className="text-6xl md:text-7xl font-black font-mono text-[#E53935] opacity-80 mb-6">{project.number}</div>
              <div className="text-xs md:text-sm font-mono tracking-[0.2em] uppercase text-[rgba(209,206,200,0.5)] mb-2">{project.subtitle}</div>
              <h3 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-[#D1CEC8] mb-6">{project.title}</h3>
              <p className="text-sm md:text-base text-[rgba(209,206,200,0.6)] max-w-lg leading-relaxed">{project.description}</p>
              <TechTags technologies={project.technologies} />
              <ProjectLinks project={project} />
            </motion.div>
          </div>
        );

      case 'wide':
        return (
          <div className="border-t border-[rgba(209,206,200,0.1)] pt-12 md:pt-20">
            <div className="flex flex-col md:flex-row md:items-baseline gap-4 md:gap-12 mb-12">
              <motion.div variants={fadeUpVariant} className="text-6xl md:text-7xl font-black font-mono text-[#E53935] opacity-80">{project.number}</motion.div>
              <div>
                <motion.div variants={fadeUpVariant} className="text-xs md:text-sm font-mono tracking-[0.2em] uppercase text-[rgba(209,206,200,0.5)] mb-2">{project.subtitle}</motion.div>
                <motion.h3 variants={fadeUpVariant} className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-[#D1CEC8]">{project.title}</motion.h3>
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-8">
                <motion.div variants={fadeUpVariant}>
                  <VisualPlaceholder aspect="aspect-[16/9] lg:aspect-[21/9]" imageUrl={project.imageUrl} />
                </motion.div>
              </div>
              <div className="lg:col-span-4">
                <motion.p variants={fadeUpVariant} className="text-sm md:text-base text-[rgba(209,206,200,0.6)] leading-relaxed mb-6">{project.description}</motion.p>
                <TechTags technologies={project.technologies} />
                <ProjectLinks project={project} />
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <motion.div 
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className="mb-32 md:mb-48 last:mb-0"
    >
      {renderLayout()}
    </motion.div>
  );
}

export default function SelectedWork() {
  return (
    <section id="work" className="py-32 px-8 md:px-16 lg:px-24 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-32">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-mono text-xs tracking-widest text-[rgba(209,206,200,0.4)] mb-8"
          >
            // SELECTED WORK
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-7xl lg:text-8xl font-black leading-[0.9] tracking-tight text-[#D1CEC8]"
          >
            SELECTED<br />
            <span className="text-[#E53935]">W</span>ORK
          </motion.h2>
        </div>

        <div className="flex flex-col">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
