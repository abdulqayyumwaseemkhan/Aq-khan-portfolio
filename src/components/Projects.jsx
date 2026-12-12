import { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { ArrowUpRight, FolderGit2, Layers, Smartphone } from "lucide-react";
import { featuredProjects, otherProjects, profileData } from "../data/portfolioData";

const FILTERS = ["All", "Web", "Mobile", "In Progress"];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects =
    activeFilter === "All"
      ? otherProjects
      : otherProjects.filter((project) => project.filterTypes.includes(activeFilter));

  return (
    <section id="projects" className="py-16 lg:py-20 border-t border-slate-200/70 dark:border-slate-800/70 space-y-16">
      {/* Featured Projects */}
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="section-eyebrow">
              <Layers size={14} /> Selected Work
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white">
              Featured Projects
            </h2>
          </div>

          <a
            href={profileData.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-tealbrand-700 dark:text-tealbrand-400 hover:underline w-fit"
          >
            <span>GitHub Profile</span>
            <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="space-y-6">
          {featuredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="surface-card rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 hover:border-tealbrand-500/50 dark:hover:border-tealbrand-400/40 group"
            >
              {/* Visual Preview */}
              <div
                className={`lg:col-span-5 relative min-h-[220px] sm:min-h-[260px] overflow-hidden ${
                  project.isLogo
                    ? "bg-gradient-to-br from-tealbrand-50 via-white to-slate-100 dark:from-[#0E1A1F] dark:via-[#111820] dark:to-[#0C1218] flex items-center justify-center p-8"
                    : "bg-slate-100 dark:bg-slate-900"
                }`}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className={
                    project.isLogo
                      ? "max-h-44 w-auto object-contain transition-transform duration-500 group-hover:scale-105"
                      : "w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  }
                />
              </div>

              {/* Details */}
              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-tealbrand-700 dark:text-tealbrand-400">
                      {project.stackLabel}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-tealbrand-50 dark:bg-tealbrand-950/70 text-tealbrand-800 dark:text-tealbrand-300 border border-tealbrand-200/80 dark:border-tealbrand-800/60">
                      <span className="w-1.5 h-1.5 rounded-full bg-tealbrand-600 dark:bg-tealbrand-400" />
                      {project.status}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 dark:text-white">
                    {project.title}
                  </h3>

                  <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-tealbrand-700 hover:bg-tealbrand-800 dark:bg-tealbrand-500 dark:hover:bg-tealbrand-400 text-white dark:text-slate-950 text-sm font-semibold transition-colors"
                  >
                    <span>{project.urlLabel}</span>
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Other Projects Grid with Filters */}
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="section-eyebrow">
              <FolderGit2 size={14} /> Archive &amp; Active Builds
            </span>
            <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 dark:text-white">
              More Projects
            </h3>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-tealbrand-700 dark:bg-tealbrand-500 text-white dark:text-slate-950"
                      : "bg-white dark:bg-[#111820] border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-tealbrand-500/50"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35, delay: idx * 0.03 }}
              className="surface-card rounded-2xl overflow-hidden flex flex-col justify-between hover:border-tealbrand-500/50 dark:hover:border-tealbrand-400/40 group"
            >
              <div>
                {/* Preview / Placeholder */}
                <div className="relative h-44 bg-slate-100 dark:bg-[#0D1319] border-b border-slate-200/80 dark:border-slate-800/80 overflow-hidden flex items-center justify-center">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className={
                        project.isLogo
                          ? "h-24 w-24 object-contain transition-transform duration-300 group-hover:scale-105"
                          : "w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      }
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-tealbrand-50/70 to-slate-100 dark:from-[#0F1B20] dark:to-[#0B1016] px-4 text-center">
                      <span className="font-mono text-lg font-bold tracking-wider text-tealbrand-700 dark:text-tealbrand-400">
                        {project.placeholderCode}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {project.stackLabel}
                      </span>
                    </div>
                  )}

                  {project.badgeLogo && (
                    <div className="absolute bottom-3 right-3 w-10 h-10 rounded-xl bg-white/95 dark:bg-[#111820]/95 p-1.5 border border-slate-200 dark:border-slate-700 shadow-soft">
                      <img
                        src={project.badgeLogo}
                        alt=""
                        className="w-full h-full object-contain"
                      />
                    </div>
                  )}

                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold bg-white/90 dark:bg-[#111820]/90 text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700/80 backdrop-blur-sm">
                    {project.status}
                  </span>
                </div>

                {/* Body */}
                <div className="p-5 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-tealbrand-700 dark:text-tealbrand-400">
                      {project.stackLabel}
                    </span>
                    {project.filterTypes.includes("Mobile") && (
                      <Smartphone size={14} className="text-slate-400" aria-hidden="true" />
                    )}
                  </div>

                  <h4 className="text-lg font-bold text-slate-900 dark:text-white leading-snug">
                    {project.title}
                  </h4>

                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2">
                {project.url ? (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-tealbrand-700 dark:text-tealbrand-400 hover:underline"
                  >
                    <span>Visit Project</span>
                    <ArrowUpRight size={15} />
                  </a>
                ) : (
                  <span className="text-xs font-mono text-slate-400 dark:text-slate-500">
                    Link available upon release
                  </span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
