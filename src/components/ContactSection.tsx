import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Mail,
  Send,
} from 'lucide-react';
import {
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  TwitterIcon,
} from './SocialIcons';

const SOCIAL_LINKS = [
  { name: 'GitHub', handle: '@bynformatic', href: 'https://github.com/bynformatic', icon: GithubIcon },
  { name: 'LinkedIn', handle: 'Robby Anugrah', href: 'https://linkedin.com', icon: LinkedinIcon },
  { name: 'Instagram', handle: '@robbyanugraah', href: 'https://instagram.com/robbyanugraah', icon: InstagramIcon },
  { name: 'Twitter / X', handle: '@RobbyAnugraah', href: 'https://x.com/RobbyAnugraah', icon: TwitterIcon },
];

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [copied, setCopied] = useState(false);

  const emailAddress = 'robianugrah10@gmail.com';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback if clipboard API is unavailable
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return;

    setStatus('sending');
    setTimeout(() => {
      setStatus('sent');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 4000);
    }, 900);
  };

  return (
    <section id="contact" className="relative z-10 mx-auto max-w-6xl px-6 py-24 sm:py-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
        className="mb-14"
      >
        <p className="font-mono text-xs font-medium tracking-[0.25em] text-[#6fa0ff] uppercase">
          03 // Terhubung
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
          Contact Me
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Info & Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-between gap-8 lg:col-span-5"
        >
          <div className="cosmic-surface rounded-3xl border border-white/10 p-6 sm:p-8">
            <h3 className="font-display text-2xl font-semibold text-white">
              Mari berkolaborasi membangun sesuatu yang luar biasa.
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Terbuka untuk peluang kerja Junior Developer, proyek freelance, maupun diskusi
              seputar teknologi web. Kirim pesan langsung melalui form atau hubungi saya lewat
              sosial media di bawah.
            </p>

            {/* Quick Copy Email Box */}
            <div className="mt-6 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/40 p-3.5">
              <div className="flex items-center gap-3 overflow-hidden">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#2c67ed]/15 text-[#6fa0ff]">
                  <Mail className="h-4 w-4" />
                </span>
                <span className="truncate font-mono text-xs text-slate-200 sm:text-sm">
                  {emailAddress}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-[#2c67ed]/60 hover:text-white"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#6fa0ff]" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Social Media Links */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {SOCIAL_LINKS.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="cosmic-surface group flex items-center gap-3 rounded-2xl border border-white/10 p-4 transition-all duration-300 hover:border-[#2c67ed]/60 hover:shadow-[0_0_24px_-6px_rgba(44,103,237,0.45)]"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.04] text-slate-300 transition-colors group-hover:bg-[#2c67ed]/20 group-hover:text-[#6fa0ff]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-sm font-semibold text-white">{social.name}</p>
                    <p className="truncate font-mono text-xs text-slate-400">{social.handle}</p>
                  </div>
                </a>
              );
            })}
          </div>
        </motion.div>

        {/* Right: Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="cosmic-surface rounded-3xl border border-white/10 p-6 sm:p-8 lg:col-span-7"
        >
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-2 block text-xs font-medium text-slate-300">
                  Nama Lengkap
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Nama Anda"
                  className="w-full rounded-xl border border-white/10 bg-black/50 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-[#2c67ed] focus:ring-2 focus:ring-[#2c67ed]/30 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="mb-2 block text-xs font-medium text-slate-300">
                  Alamat Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="nama@email.com"
                  className="w-full rounded-xl border border-white/10 bg-black/50 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-[#2c67ed] focus:ring-2 focus:ring-[#2c67ed]/30 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="mb-2 block text-xs font-medium text-slate-300">
                Subjek
              </label>
              <input
                id="contact-subject"
                type="text"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="Kolaborasi proyek / Peluang kerja"
                className="w-full rounded-xl border border-white/10 bg-black/50 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-[#2c67ed] focus:ring-2 focus:ring-[#2c67ed]/30 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="mb-2 block text-xs font-medium text-slate-300">
                Pesan
              </label>
              <textarea
                id="contact-message"
                rows={5}
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Ceritakan detail proyek atau pesan Anda..."
                className="w-full resize-none rounded-xl border border-white/10 bg-black/50 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-[#2c67ed] focus:ring-2 focus:ring-[#2c67ed]/30 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <button
                id="contact-submit-btn"
                type="submit"
                disabled={status === 'sending'}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#2c67ed] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_28px_-4px_rgba(44,103,237,0.75)] transition-all duration-300 hover:scale-[1.02] hover:bg-[#3a75f5] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === 'sending' ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    <span>Mengirim...</span>
                  </>
                ) : status === 'sent' ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Pesan Terkirim!</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Kirim Pesan</span>
                  </>
                )}
              </button>

              {status === 'sent' && (
                <motion.p
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-xs font-medium text-emerald-400"
                >
                  Terima kasih! Pesan Anda telah diterima.
                </motion.p>
              )}
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
