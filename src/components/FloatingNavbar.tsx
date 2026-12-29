import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

interface NavItem {
  id: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Me' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'contact', label: 'Contact' },
];

export function FloatingNavbar() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      const scrollPosition = window.scrollY + window.innerHeight * 0.35;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-5 left-1/2 z-50 w-max max-w-[94vw] -translate-x-1/2"
    >
      <nav
        aria-label="Primary Navigation"
        className={`relative flex items-center gap-1 rounded-full border px-2 py-1.5 transition-all duration-300 sm:gap-2 sm:px-3 ${
          scrolled
            ? 'border-[#2c67ed]/45 bg-[#070b14]/85 shadow-[0_0_34px_-4px_rgba(44,103,237,0.65),0_12px_30px_rgba(0,0,0,0.85)]'
            : 'border-[#2c67ed]/35 bg-[#070b14]/70 shadow-[0_0_26px_-6px_rgba(44,103,237,0.5),0_8px_24px_rgba(0,0,0,0.75)]'
        } backdrop-blur-xl`}
      >
        {/* Subtle top-edge blue specular highlight */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 -top-px h-px bg-gradient-to-r from-transparent via-[#2c67ed]/90 to-transparent"
        />

        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('home');
          }}
          className="mr-1 hidden items-center gap-1.5 rounded-full px-3 py-1.5 font-display text-xs font-semibold tracking-wider text-white uppercase sm:flex"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#2c67ed]" />
          <span>MRA</span>
        </a>

        <div className="flex items-center gap-0.5 sm:gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                id={`nav-${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                }}
                className={`relative rounded-full px-3 py-1.5 text-xs font-medium transition-colors duration-200 sm:px-4 sm:text-sm ${
                  isActive
                    ? 'text-white'
                    : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full bg-[#2c67ed] shadow-[0_0_20px_rgba(44,103,237,0.75)]"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </div>
      </nav>
    </motion.header>
  );
}
