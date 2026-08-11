'use client';

import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <section id="contact" className="py-32 md:py-48 px-8 md:px-16 lg:px-24 min-h-[80vh] flex items-center">
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
          className="flex flex-col gap-16"
        >
          <div className="space-y-8">
            <span className="font-mono text-xs tracking-widest text-[#D1CEC8]/40">
              // CONTACT
            </span>
            
            <h2 className="text-5xl md:text-6xl lg:text-8xl font-black leading-[0.9] tracking-tight text-[#D1CEC8]">
              <div className="overflow-hidden pb-2">
                <motion.span 
                  initial={{ y: "100%" }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const, delay: 0.1 }}
                  className="block"
                >
                  LET'S BUILD
                </motion.span>
              </div>
              <div className="overflow-hidden pb-2">
                <motion.span 
                  initial={{ y: "100%" }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const, delay: 0.2 }}
                  className="block"
                >
                  SOMETHING
                </motion.span>
              </div>
              <div className="overflow-hidden pb-2">
                <motion.span 
                  initial={{ y: "100%" }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const, delay: 0.3 }}
                  className="block"
                >
                  USEFUL<span className="text-[#E53935]">.</span>
                </motion.span>
              </div>
            </h2>
          </div>

          <div className="flex flex-col md:flex-row gap-16 md:gap-32">
            <div className="space-y-4">
              <span className="block font-mono text-xs tracking-widest text-[#D1CEC8]/40 uppercase">
                Email
              </span>
              <a 
                href="mailto:amrdevelper@gmail.com"
                className="inline-block text-lg md:text-xl font-mono text-[#D1CEC8] hover:text-[#E53935] transition-colors duration-300 underline decoration-[#D1CEC8]/20 hover:decoration-[#E53935] underline-offset-8"
              >
                amrdevelper@gmail.com
              </a>
            </div>

            <div className="space-y-4">
              <span className="block font-mono text-xs tracking-widest text-[#D1CEC8]/40 uppercase">
                Phone
              </span>
              <a 
                href="tel:+201034789781"
                className="inline-block text-lg md:text-xl font-mono text-[#D1CEC8] hover:text-[#E53935] transition-colors duration-300 underline decoration-[#D1CEC8]/20 hover:decoration-[#E53935] underline-offset-8"
              >
                +201034789781
              </a>
            </div>
          </div>

          <div className="pt-8 flex">
            <motion.a 
              whileHover="hover"
              href="mailto:amrdevelper@gmail.com"
              className="inline-flex items-center gap-4 px-8 py-4 border-2 border-[#E53935] text-[#E53935] text-sm tracking-[0.2em] uppercase font-medium hover:bg-[#E53935] hover:text-[#0D0D0D] transition-all duration-300"
            >
              START A CONVERSATION
              <motion.span
                variants={{
                  hover: { x: 4 }
                }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="text-lg"
              >
                →
              </motion.span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
