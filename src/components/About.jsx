// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { Code2, Smartphone, Users } from "lucide-react";
import { profileData } from "../data/portfolioData";

const pillars = [
  {
    icon: <Code2 size={20} />,
    title: "Full-Stack Web",
    desc: "MERN stack applications, institutional portals, and e-commerce platforms.",
  },
  {
    icon: <Smartphone size={20} />,
    title: "Mobile Apps",
    desc: "Cross-platform React Native & Android apps engineered for everyday workflows.",
  },
  {
    icon: <Users size={20} />,
    title: "Technical Instruction",
    desc: "Mentoring developers at Banoqabil on HTML, CSS, JavaScript, React, and real projects.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-16 lg:py-20 border-t border-slate-200/70 dark:border-slate-800/70">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-6 space-y-4"
        >
          <span className="section-eyebrow">Profile</span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white">
            Engineering practical software &amp; mentoring builders.
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            {profileData.aboutBio}
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
            <span className="uppercase tracking-wider font-semibold text-tealbrand-700 dark:text-tealbrand-400">
              Interests:
            </span>
            {profileData.interests.map((interest) => (
              <span
                key={interest}
                className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300"
              >
                {interest}
              </span>
            ))}
          </div>
        </motion.div>

        <div className="lg:col-span-6 grid grid-cols-1 gap-4">
          {pillars.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="surface-card rounded-2xl p-5 flex items-start gap-4 hover:border-tealbrand-500/50 dark:hover:border-tealbrand-400/40"
            >
              <div className="p-2.5 rounded-xl bg-tealbrand-50 dark:bg-tealbrand-950/70 text-tealbrand-700 dark:text-tealbrand-400 shrink-0">
                {item.icon}
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
