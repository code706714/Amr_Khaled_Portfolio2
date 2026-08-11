"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

const steps = [
  { num: "01", label: "UNDERSTAND", desc: "Requirements & Context" },
  { num: "02", label: "ARCHITECT", desc: "Structure & Patterns" },
  { num: "03", label: "BUILD", desc: "Implementation & Code" },
  { num: "04", label: "DEBUG", desc: "Testing & Refinement" },
  { num: "05", label: "SHIP", desc: "Delivery & Deployment" },
];

function DesktopStep({
  step,
  index,
  total,
  scrollYProgress,
}: {
  step: (typeof steps)[0];
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
}) {
  const stepStart = index / total;
  const stepEnd = (index + 1) / total;

  const opacity = useTransform(
    scrollYProgress,
    [Math.max(0, stepStart - 0.1), stepStart, stepEnd, Math.min(1, stepEnd + 0.1)],
    [0.3, 1, 1, 0.3]
  );

  return (
    <motion.div
      className="flex flex-col items-center text-center w-48 bg-[#0D0D0D] px-2"
      style={{ opacity }}
    >
      <div className="text-4xl font-mono font-bold text-[#E53935] mb-6 bg-[#0D0D0D]">
        {step.num}
      </div>
      <div className="text-sm tracking-[0.3em] uppercase text-[#D1CEC8] mb-2 font-black">
        {step.label}
      </div>
      <div className="text-xs font-mono text-[rgba(209,206,200,0.4)]">
        {step.desc}
      </div>
    </motion.div>
  );
}

function MobileStep({
  step,
  index,
  total,
  scrollYProgress,
}: {
  step: (typeof steps)[0];
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
}) {
  const stepStart = index / total;
  const stepEnd = (index + 1) / total;

  const opacity = useTransform(
    scrollYProgress,
    [Math.max(0, stepStart - 0.1), stepStart, stepEnd, Math.min(1, stepEnd + 0.1)],
    [0.3, 1, 1, 0.3]
  );

  return (
    <motion.div className="flex flex-col relative" style={{ opacity }}>
      <div className="absolute -left-12 top-1 text-3xl font-mono font-bold text-[#E53935] bg-[#0D0D0D] px-1">
        {step.num}
      </div>
      <div className="text-sm tracking-[0.3em] uppercase text-[#D1CEC8] mb-2 font-black">
        {step.label}
      </div>
      <div className="text-xs font-mono text-[rgba(209,206,200,0.4)]">
        {step.desc}
      </div>
    </motion.div>
  );
}

export default function HowIBuild() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  return (
    <section className="py-32 px-8 md:px-16 lg:px-24 bg-[#0D0D0D] text-[#D1CEC8]" ref={containerRef}>
      <div className="max-w-7xl mx-auto">
        <p className="font-mono text-xs tracking-widest text-[rgba(209,206,200,0.4)] mb-8">
          // PROCESS
        </p>

        <h2 className="text-5xl md:text-6xl font-black tracking-tighter mb-24">
          HOW I <span className="text-[#E53935]">B</span>UILD
        </h2>

        {/* Desktop View */}
        <div className="hidden lg:flex items-start justify-between relative">
          {/* Background Line */}
          <div className="absolute top-6 left-0 right-0 h-[1px] bg-[rgba(209,206,200,0.1)]" />

          {/* Animated Progress Line Fill */}
          <motion.div
            className="absolute top-6 left-0 h-[1px] bg-[#E53935] origin-left"
            style={{
              scaleX: scrollYProgress,
              width: "100%",
            }}
          />

          {steps.map((step, index) => (
            <DesktopStep
              key={index}
              step={step}
              index={index}
              total={steps.length}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </div>

        {/* Mobile / Tablet View */}
        <div className="lg:hidden flex flex-col space-y-16 relative pl-8">
          {/* Background Line */}
          <div className="absolute top-0 bottom-0 left-[19px] w-[1px] bg-[rgba(209,206,200,0.1)]" />

          {/* Animated Progress Line Fill */}
          <motion.div
            className="absolute top-0 left-[19px] w-[1px] bg-[#E53935] origin-top"
            style={{
              scaleY: scrollYProgress,
              height: "100%",
            }}
          />

          {steps.map((step, index) => (
            <MobileStep
              key={index}
              step={step}
              index={index}
              total={steps.length}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
