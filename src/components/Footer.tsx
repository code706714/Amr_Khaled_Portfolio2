'use client';

const Footer = () => {
  return (
    <footer className="py-8 px-8 md:px-16 lg:px-24 border-t border-[#D1CEC8]/[0.08]">
      <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row justify-between items-center gap-4">
        <span className="font-mono text-xs text-[#D1CEC8]/30 tracking-widest">
          © 2026 AMR KHALED
        </span>
        <span className="font-mono text-[10px] text-[#D1CEC8]/30 tracking-widest uppercase">
          DESIGNED & BUILT WITH INTENTION
        </span>
      </div>
    </footer>
  );
};

export default Footer;
