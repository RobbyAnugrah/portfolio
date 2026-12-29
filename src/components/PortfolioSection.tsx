import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  CheckCircle2,
  Code2,
  Cpu,
  ExternalLink,
  FolderGit2,
  Layers,
  X,
} from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import {
  CERTIFICATES,
  PROJECTS,
  TECH_STACK,
  type ProjectItem,
} from '../data/portfolioData';

type TabKey = 'projects' | 'certificates' | 'tech';

const TABS: { key: TabKey; label: string; icon: typeof FolderGit2 }[] = [
  { key: 'projects', label: 'Projects', icon: FolderGit2 },
  { key: 'certificates', label: 'Certificates', icon: Award },
  { key: 'tech', label: 'Tech Stack', icon: Cpu },
];

export function PortfolioSection() {
  const [activeTab, setActiveTab] = useState<TabKey>('projects');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="portfolio" className="relative z-10 mx-auto max-w-6xl px-6 py-24 sm:py-32">
      {/* Header + Tab Switcher */}
      <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-xs font-medium tracking-[0.25em] text-[#6fa0ff] uppercase">
            02 // Karya &amp; Keahlian
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            Portfolio
          </h2>
        </motion.div>

        {/* Tab Bar */}
        <div
          role="tablist"
          aria-label="Portfolio categories"
          className="cosmic-surface inline-flex w-fit flex-wrap gap-1 rounded-2xl border border-white/10 p-1.5"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                id={`tab-${tab.key}`}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.key)}
                className={`relative flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors duration-200 sm:text-sm ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="portfolio-tab-indicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-xl bg-[#2c67ed] shadow-[0_0_22px_-2px_rgba(44,103,237,0.75)]"
                  />
                )}
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        {activeTab === 'projects' && (
          <motion.div
            key="projects"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {PROJECTS.map((project, index) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                whileHover={{ y: -6 }}
                onClick={() => setSelectedProject(project)}
                className="cosmic-surface group flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-white/10 transition-all duration-300 hover:border-[#2c67ed]/55 hover:shadow-[0_16px_44px_-12px_rgba(44,103,237,0.38)]"
              >
                <div className="relative aspect-video overflow-hidden bg-[#050811]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-transparent to-transparent opacity-80" />
                  <span className="absolute top-3 right-3 rounded-full border border-white/15 bg-black/60 px-2.5 py-1 font-mono text-[11px] text-slate-200 backdrop-blur-md">
                    {project.year}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <span className="font-mono text-xs text-[#6fa0ff]">{project.category}</span>
                  <h3 className="mt-1.5 font-display text-xl font-semibold text-white transition-colors group-hover:text-[#6fa0ff]">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-400">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        )}

        {activeTab === 'certificates' && (
          <motion.div
            key="certificates"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-1 gap-6 md:grid-cols-2"
          >
            {CERTIFICATES.map((cert, index) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                whileHover={{ y: -4 }}
                className="cosmic-surface group flex flex-col justify-between rounded-3xl border border-white/10 p-6 transition-all duration-300 hover:border-[#2c67ed]/55 hover:shadow-[0_12px_36px_-12px_rgba(44,103,237,0.35)]"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#2c67ed]/15 text-[#6fa0ff]">
                      <Award className="h-5 w-5" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2c67ed]/30 bg-[#2c67ed]/10 px-3 py-1 font-mono text-[11px] text-[#6fa0ff]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Verified
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-semibold text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-slate-300">{cert.issuer}</p>
                </div>

                <div className="mt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-xs text-slate-500">
                    <span>{cert.date}</span>
                    <span>ID: {cert.credentialId}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {activeTab === 'tech' && (
          <motion.div
            key="tech"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {TECH_STACK.map((tech, index) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                whileHover={{ y: -3 }}
                className="cosmic-surface rounded-2xl border border-white/10 p-5 transition-all duration-300 hover:border-[#2c67ed]/55 hover:shadow-[0_10px_30px_-12px_rgba(44,103,237,0.35)]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2c67ed]/15 text-[#6fa0ff]">
                      {tech.category === 'Frontend' ? (
                        <Code2 className="h-4 w-4" />
                      ) : tech.category === 'Backend & Data' ? (
                        <Layers className="h-4 w-4" />
                      ) : (
                        <Cpu className="h-4 w-4" />
                      )}
                    </span>
                    <h3 className="font-display text-base font-semibold text-white">
                      {tech.name}
                    </h3>
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-[#6fa0ff]">
                    {tech.level}
                  </span>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-400">{tech.description}</p>
                <p className="mt-2 font-mono text-[10px] tracking-wider text-slate-500 uppercase">
                  {tech.category}
                </p>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="cosmic-surface relative w-full max-w-2xl overflow-hidden rounded-3xl border border-white/15 shadow-[0_0_60px_-10px_rgba(44,103,237,0.45)]"
            >
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/60 text-slate-300 transition hover:border-[#2c67ed] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="aspect-video w-full overflow-hidden bg-[#050811]">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-[#6fa0ff]">
                    {selectedProject.category} • {selectedProject.year}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold text-white">
                  {selectedProject.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {selectedProject.longDescription}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/10 bg-white/[0.05] px-3 py-1 font-mono text-xs text-slate-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#2c67ed] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_24px_-4px_rgba(44,103,237,0.75)] transition hover:bg-[#3a75f5]"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live Preview
                  </a>
                  <a
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-[#2c67ed]/60 hover:text-white"
                  >
                    <GithubIcon className="h-4 w-4" />
                    Source Code
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
