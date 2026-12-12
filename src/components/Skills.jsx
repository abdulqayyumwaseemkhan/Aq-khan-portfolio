// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { Layers } from "lucide-react";
import { skillGroups } from "../data/portfolioData";

export default function Skills() {
  return (
    <section id="skills" className="py-16 lg:py-20 border-t border-slate-200/70 dark:border-slate-800/70">
      <div className="space-y-3 mb-10">
        <span className="section-eyebrow">
          <Layers size={14} /> Capabilities
        </span>
        <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white">
          Technical Skills
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skillGroups.map((group, idx) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            className="surface-card rounded-2xl p-6 space-y-4"
          >
            <h3 className="text-sm font-mono font-semibold uppercase tracking-wider text-tealbrand-700 dark:text-tealbrand-400">
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3.5 py-2 rounded-xl text-sm font-medium bg-slate-100 dark:bg-slate-800/80 text-slate-800 dark:text-slate-200 border border-slate-200/70 dark:border-slate-700/70"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
