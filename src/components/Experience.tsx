"use client";

import { motion } from "framer-motion";
import { experiences, trainings } from "@/data/experience";

export default function Experience() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } },
  };

  return (
    <section id="experience" className="py-32 px-8 md:px-16 lg:px-24 bg-[#0D0D0D] text-[#D1CEC8]">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="max-w-6xl mx-auto"
      >
        <motion.p variants={itemVariants} className="font-mono text-xs tracking-widest text-[rgba(209,206,200,0.4)] mb-8">
          // EXPERIENCE
        </motion.p>
        
        <motion.h2 variants={itemVariants} className="text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-24">
          WHERE I'VE <br className="md:hidden" /><span className="text-[#E53935]">W</span>ORKED
        </motion.h2>

        <div className="relative pl-6 md:pl-10 border-l-2 border-[#E53935] mb-32">
          {experiences.map((exp, index) => (
            <motion.div 
              key={index} 
              variants={itemVariants}
              className={`relative pb-20 ${index !== experiences.length - 1 ? 'border-b border-[rgba(209,206,200,0.1)] mb-20' : ''}`}
            >
              <div className="absolute w-4 h-4 bg-[#0D0D0D] border-2 border-[#E53935] rounded-full -left-[31px] md:-left-[47px] top-2 z-10" />
              
              <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-6">
                <div>
                  <h3 className="text-3xl md:text-4xl font-black tracking-tight">{exp.company}</h3>
                  <p className="text-lg font-light mt-2">{exp.role}</p>
                </div>
                
                <div className="flex items-center gap-3 mt-4 md:mt-0">
                  <span className="font-mono text-sm text-[rgba(209,206,200,0.4)]">{exp.period}</span>
                  {exp.current && (
                    <div className="flex items-center gap-2">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E53935] opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E53935]"></span>
                      </span>
                      <span className="text-[10px] font-mono text-[#E53935] tracking-widest">CURRENT</span>
                    </div>
                  )}
                </div>
              </div>

              <ul className="space-y-4">
                {exp.responsibilities.map((resp, idx) => (
                  <li key={idx} className="flex items-start gap-4">
                    <span className="bg-[#E53935] mt-[10px] h-[2px] w-3 flex-shrink-0 block" />
                    <span className="text-[#D1CEC8] font-light leading-relaxed">{resp}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {trainings && trainings.length > 0 && (
          <motion.div variants={itemVariants} className="pt-16 border-t border-[rgba(209,206,200,0.1)]">
            <h3 className="text-xl font-bold tracking-widest mb-12 uppercase">Training</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {trainings.map((training, index) => (
                <div key={index} className="flex flex-col gap-2">
                  {training.certificateUrl ? (
                    <a
                      href={training.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-[#D1CEC8] hover:text-[#E53935] transition-colors duration-300 inline-flex items-center gap-2 group"
                    >
                      {training.institution}
                      <span className="text-[10px] font-mono tracking-widest text-[#E53935] opacity-0 group-hover:opacity-100 transition-opacity uppercase">
                        View Certificate ↗
                      </span>
                    </a>
                  ) : (
                    <h4 className="font-bold text-[#D1CEC8]">{training.institution}</h4>
                  )}
                  <p className="font-mono text-sm text-[rgba(209,206,200,0.4)]">{training.program}</p>
                  {training.highlights && training.highlights.length > 0 && (
                    <ul className="mt-2 space-y-1">
                      {training.highlights.map((highlight, idx) => (
                        <li key={idx} className="text-sm text-[rgba(209,206,200,0.6)] flex items-start gap-2">
                          <span className="bg-[#E53935] mt-[8px] h-[1px] w-2 flex-shrink-0 block" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
