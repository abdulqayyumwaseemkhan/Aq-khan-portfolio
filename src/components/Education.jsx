// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { GraduationCap, Languages } from "lucide-react";
import { educationData, languagesData } from "../data/portfolioData";

export default function Education() {
  return (
    <section id="education" className="py-16 lg:py-20 border-t border-slate-200/70 dark:border-slate-800/70">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        {/* Education */}
        <div className="lg:col-span-8 space-y-6">
          <div className="space-y-2">
            <span className="section-eyebrow">
              <GraduationCap size={14} /> Academic Background
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white">
              Education
            </h2>
          </div>

          <div className="space-y-4">
            {educationData.map((edu, idx) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="surface-card rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
              >
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    {edu.degree}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {edu.institution}
                  </p>
                </div>
                <span className="font-mono text-xs font-medium px-3 py-1 rounded-lg bg-tealbrand-50 dark:bg-tealbrand-950/60 text-tealbrand-800 dark:text-tealbrand-300 border border-tealbrand-200/80 dark:border-tealbrand-800/60 w-fit shrink-0">
                  {edu.period}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Languages */}
        <div className="lg:col-span-4 space-y-6">
          <div className="space-y-2">
            <span className="section-eyebrow">
              <Languages size={14} /> Communication
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white">
              Languages
            </h2>
          </div>

          <div className="space-y-4">
            {languagesData.map((lang, idx) => (
              <motion.div
                key={lang.name}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="surface-card rounded-2xl p-5 sm:p-6 space-y-1"
              >
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  {lang.name}
                </h3>
                <p className="text-sm text-tealbrand-700 dark:text-tealbrand-400 font-medium">
                  {lang.level}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
