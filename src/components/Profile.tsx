'use client';

import { motion } from 'framer-motion';

export default function Profile() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } },
  };

  const rightItemVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } },
  };

  return (
    <section className="relative py-32 px-8 md:px-16 lg:px-24 overflow-hidden" id="about">
      {/* Background Decorative Number */}
      <div className="absolute top-10 left-8 md:left-16 lg:left-24 pointer-events-none select-none z-0">
        <span className="text-8xl md:text-9xl font-black text-[rgba(209,206,200,0.04)]">01</span>
      </div>

      <motion.div
        className="relative z-10 max-w-7xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.div variants={itemVariants} className="mb-12">
          <span className="text-xs font-mono tracking-widest text-[rgba(209,206,200,0.4)]">// ABOUT</span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left Column */}
          <motion.div variants={itemVariants} className="flex flex-col justify-center">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-light leading-relaxed text-[#D1CEC8]">
              I build cross-platform mobile applications with{' '}
              <span className="underline decoration-[#E53935] decoration-2 underline-offset-4">Flutter</span>
              , focused on{' '}
              <span className="text-white font-normal">clean architecture</span> and reliable{' '}
              <span className="text-white font-normal">state management</span>.
            </h2>
          </motion.div>

          {/* Right Column */}
          <motion.div variants={containerVariants} className="flex flex-col justify-center">
            <div className="border-t border-[rgba(209,206,200,0.1)]">
              {[
                { label: 'CURRENTLY', value: 'Flutter Developer at Le Birdio' },
                { label: 'FOCUS', value: 'Clean Architecture, BLoC/Cubit, Firebase' },
                { label: 'LANGUAGES', value: 'Arabic (Native), English (B1)' },
                { label: 'TOOLS', value: 'Dart, Dio, Firebase, Git, CI/CD' },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  variants={rightItemVariants}
                  className="py-4 border-b border-[rgba(209,206,200,0.1)] flex flex-col md:flex-row md:items-center justify-between gap-2"
                >
                  <span className="text-xs font-mono tracking-widest uppercase text-[rgba(209,206,200,0.4)]">
                    {item.label}
                  </span>
                  <span className="text-sm font-mono text-[#D1CEC8] text-left md:text-right">
                    {item.value}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
