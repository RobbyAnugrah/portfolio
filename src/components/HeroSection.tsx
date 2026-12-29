import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Rocket } from 'lucide-react';
import { TYPING_ROLES } from '../data/portfolioData';

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = TYPING_ROLES[roleIndex];
    let timeoutId: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayedText.length < currentRole.length) {
      timeoutId = setTimeout(() => {
        setDisplayedText(currentRole.slice(0, displayedText.length + 1));
      }, 75);
    } else if (!isDeleting && displayedText.length === currentRole.length) {
      timeoutId = setTimeout(() => {
        setIsDeleting(true);
      }, 1700);
    } else if (isDeleting && displayedText.length > 0) {
      timeoutId = setTimeout(() => {
        setDisplayedText(currentRole.slice(0, displayedText.length - 1));
      }, 42);
    } else if (isDeleting && displayedText.length === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % TYPING_ROLES.length);
    }

    return () => clearTimeout(timeoutId);
  }, [displayedText, isDeleting, roleIndex]);

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-24 pb-16"
    >
      {/* Animated Orbital Rings behind Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
          className="relative h-[360px] w-[360px] rounded-full border border-[#2c67ed]/15 sm:h-[520px] sm:w-[520px] md:h-[640px] md:w-[640px]"
        >
          <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#2c67ed] shadow-[0_0_16px_4px_rgba(44,103,237,0.8)]" />
        </motion.div>

        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
          className="absolute h-[480px] w-[480px] rounded-full border border-white/[0.05] sm:h-[700px] sm:w-[700px] md:h-[860px] md:w-[860px]"
        >
          <span className="absolute top-1/2 -right-1 h-2 w-2 -translate-y-1/2 rounded-full bg-slate-300/70 shadow-[0_0_10px_2px_rgba(255,255,255,0.4)]" />
        </motion.div>
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-4 font-mono text-xs font-medium tracking-[0.28em] text-[#6fa0ff] uppercase sm:text-sm"
        >
          Welcome to my digital universe
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-4xl font-bold tracking-[-0.03em] text-white sm:text-6xl md:text-7xl"
        >
          Muhammad Robby Anugrah
        </motion.h1>

        {/* Self-typing alternating role */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-5 flex min-h-[2.75rem] items-center justify-center sm:min-h-[3.25rem]"
        >
          <span className="font-mono text-xl font-medium tracking-tight text-slate-300 sm:text-2xl md:text-3xl">
            <span className="text-[#2c67ed]">&gt;_</span>{' '}
            <span className="text-white">{displayedText}</span>
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.85, repeat: Infinity, ease: 'linear' }}
              className="ml-1 inline-block h-6 w-[3px] translate-y-1 bg-[#2c67ed] shadow-[0_0_10px_#2c67ed] sm:h-7"
            />
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg"
        >
          Mahasiswa Teknik Informatika Semester 5 yang berfokus mengembangkan
          keahlian di bidang UI/UX Design dan Fullstack Development untuk
          menghadirkan produk digital yang modern dan berdampak.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            id="cta-explore-portfolio"
            href="#portfolio"
            className="group inline-flex items-center gap-2.5 rounded-full bg-[#2c67ed] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_28px_-2px_rgba(44,103,237,0.75)] transition-all duration-300 hover:scale-[1.03] hover:bg-[#3a75f5] hover:shadow-[0_0_36px_0px_rgba(44,103,237,0.9)]"
          >
            <Rocket className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            <span>Lihat Portfolio</span>
          </a>

          <a
            id="cta-contact-me"
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-slate-200 backdrop-blur-md transition-all duration-300 hover:border-[#2c67ed]/60 hover:bg-[#2c67ed]/10 hover:text-white"
          >
            <span>Hubungi Saya</span>
            <ArrowUpRight className="h-4 w-4 text-[#6fa0ff]" />
          </a>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About Me"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-xs font-mono tracking-widest text-slate-500 uppercase transition-colors hover:text-[#6fa0ff]"
      >
        <span>Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-4 w-4 text-[#2c67ed]" />
        </motion.div>
      </motion.a>
    </section>
  );
}
