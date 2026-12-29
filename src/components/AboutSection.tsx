import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Briefcase, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION, EXPERIENCE, STATS } from '../data/portfolioData';

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1200;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);
      if (current !== start) {
        start = current;
        setCount(current);
      }
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        setCount(target);
      }
    };

    requestAnimationFrame(tick);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="relative z-10 mx-auto max-w-6xl px-6 py-24 sm:py-32">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
        className="mb-14"
      >
        <p className="font-mono text-xs font-medium tracking-[0.25em] text-[#6fa0ff] uppercase">
          01 // Tentang Saya
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
          About Me
        </h2>
      </motion.div>

      {/* Top Row: Profile Photo + Bio + Stats */}
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Profile Photo Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-xs lg:col-span-4 lg:max-w-none"
        >
          <div className="relative aspect-square overflow-hidden rounded-3xl border border-white/10 bg-[#080d18] p-2 shadow-[0_0_50px_-15px_rgba(44,103,237,0.45)]">
            <img
              src={`${import.meta.env.BASE_URL}images/profile.jpg`}
              alt="Muhammad Robby Anugrah — UI/UX Designer & Fullstack Developer"
              className="h-full w-full rounded-2xl object-cover"
            />
            <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/10" />
          </div>

          {/* Floating Location Tag */}
          <div className="cosmic-surface mt-4 flex items-center justify-between rounded-2xl border border-white/10 px-4 py-3 text-xs text-slate-300">
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#2c67ed]" />
              Jakarta, Indonesia
            </span>
            <span className="font-mono text-[#6fa0ff]">Semester 5</span>
          </div>
        </motion.div>

        {/* Bio & Project Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="lg:col-span-8"
        >
          <h3 className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Mengubah ide menjadi pengalaman digital yang fungsional dan estetis.
          </h3>
          <p className="mt-4 text-base leading-relaxed text-slate-400">
            Halo! Saya <span className="font-medium text-white">Muhammad Robby Anugrah</span>,
            mahasiswa Semester 5 S1 Teknik Informatika di{' '}
            <span className="text-slate-200">Institut Bisnis Dan Informatika Kosgoro 1957</span>{' '}
            (angkatan 2024) dengan fokus pada Rekayasa Perangkat Lunak, Pengembangan Web Modern,
            dan Sistem Terdistribusi. Saat ini saya aktif di komunitas riset web, menjadi asisten
            praktikum, serta terus mengasah keahlian sebagai{' '}
            <span className="text-slate-200">UI/UX Designer</span> dan{' '}
            <span className="text-slate-200">Fullstack Developer</span>.
          </p>

          {/* Project Statistics */}
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {STATS.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.12 + idx * 0.08 }}
                className="cosmic-surface group rounded-2xl border border-white/10 p-4 transition-all duration-300 hover:border-[#2c67ed]/50 hover:shadow-[0_0_24px_-6px_rgba(44,103,237,0.4)]"
              >
                <div className="font-display text-2xl font-bold text-white sm:text-3xl">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <p className="mt-1 text-xs font-medium text-slate-400">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom Row: Education & Experience */}
      <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Education Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="cosmic-surface rounded-3xl border border-white/10 p-6 sm:p-8"
        >
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2c67ed]/15 text-[#6fa0ff]">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-xl font-semibold text-white">Riwayat Pendidikan</h3>
              <p className="text-xs text-slate-400">Academic & Intensive Tracks</p>
            </div>
          </div>

          <div className="space-y-7 border-l border-white/10 pl-5">
            {EDUCATION.map((item) => (
              <div key={item.title} className="relative">
                <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#2c67ed] shadow-[0_0_10px_#2c67ed]" />
                <span className="font-mono text-xs text-[#6fa0ff]">{item.period}</span>
                <h4 className="mt-1 font-display text-base font-semibold text-white">
                  {item.title}
                </h4>
                <p className="text-sm font-medium text-slate-300">{item.organization}</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.description}</p>
                {item.highlights && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {item.highlights.map((hl) => (
                      <span
                        key={hl}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-slate-300"
                      >
                        {hl}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Experience Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="cosmic-surface rounded-3xl border border-white/10 p-6 sm:p-8"
        >
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2c67ed]/15 text-[#6fa0ff]">
              <Briefcase className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-xl font-semibold text-white">Pengalaman</h3>
              <p className="text-xs text-slate-400">Professional & Engineering Roles</p>
            </div>
          </div>

          <div className="space-y-7 border-l border-white/10 pl-5">
            {EXPERIENCE.map((item) => (
              <div key={item.title} className="relative">
                <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#2c67ed] shadow-[0_0_10px_#2c67ed]" />
                <span className="font-mono text-xs text-[#6fa0ff]">{item.period}</span>
                <h4 className="mt-1 font-display text-base font-semibold text-white">
                  {item.title}
                </h4>
                <p className="text-sm font-medium text-slate-300">{item.organization}</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.description}</p>
                {item.highlights && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {item.highlights.map((hl) => (
                      <span
                        key={hl}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-slate-300"
                      >
                        {hl}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
