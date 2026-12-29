import { Sparkles } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-black/50 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-xs text-slate-400 sm:flex-row">
        <div className="flex items-center gap-2 font-display text-sm font-medium text-slate-200">
          <Sparkles className="h-4 w-4 text-[#2c67ed]" />
          <span>Muhammad Robby Anugrah</span>
        </div>

        <p className="text-center font-mono text-slate-500">
          Built with React, Tailwind CSS &amp; Framer Motion
        </p>

        <p className="text-slate-500">
          &copy; {new Date().getFullYear()} Muhammad Robby Anugrah. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
