// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";
import { experienceData } from "../data/portfolioData";

export default function Experience() {
  return (
    <section id="experience" className="py-16 lg:py-20 border-t border-slate-200/70 dark:border-slate-800/70">
      <div className="space-y-3 mb-10">
        <span className="section-eyebrow">
          <Briefcase size={14} /> Career
        </span>
        <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white">
          Experience
        </h2>
      </div>

      <div className="relative pl-6 sm:pl-8 border-l-2 border-slate-200 dark:border-slate-800 space-y-8">
        {experienceData.map((item, idx) => (
          <motion.div
            key={`${item.company}-${item.period}`}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            className="relative"
          >
            {/* Timeline Node */}
            <span
              aria-hidden="true"
              className="absolute -left-[31px] sm:-left-[39px] top-6 w-3.5 h-3.5 rounded-full bg-tealbrand-600 dark:bg-tealbrand-400 ring-4 ring-[#F8FAFC] dark:ring-[#090D11]"
            />

            <div className="surface-card rounded-2xl p-6 sm:p-7 hover:border-tealbrand-500/40 dark:hover:border-tealbrand-400/40">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                    {item.role}
                  </h3>
                  <p className="text-sm sm:text-base font-medium text-tealbrand-700 dark:text-tealbrand-400">
                    {item.company}
                    {item.location ? ` · ${item.location}` : ""}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 font-mono text-xs font-medium w-fit shrink-0">
                  <Calendar size={12} className="text-tealbrand-700 dark:text-tealbrand-400" />
                  {item.period}
                </span>
              </div>

              <ul className="space-y-2 text-sm sm:text-base text-slate-600 dark:text-slate-400">
                {item.highlights.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5 leading-relaxed">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-tealbrand-600 dark:bg-tealbrand-400 shrink-0" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
