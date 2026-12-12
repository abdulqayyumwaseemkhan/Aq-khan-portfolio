// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiBootstrap,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiSqlite,
  SiGit,
  SiGithub,
  SiVercel,
  SiAdobephotoshop,
  SiAdobeillustrator,
  SiCoreldraw,
  SiFigma,
  SiCanva,
  SiAdobepremierepro,
  SiAdobeaftereffects,
  SiBlender,
  SiAndroid,
} from "react-icons/si";
import { Database, FileText, Layers, Presentation, Smartphone, Table } from "lucide-react";

const skillGroups = [
  {
    category: "Frontend Web",
    prominent: true,
    skills: [
      { name: "HTML5", icon: <SiHtml5 className="text-orange-500" /> },
      { name: "CSS3", icon: <SiCss3 className="text-blue-500" /> },
      { name: "JavaScript", icon: <SiJavascript className="text-yellow-400" /> },
      { name: "TypeScript", icon: <SiTypescript className="text-blue-500" /> },
      { name: "React", icon: <SiReact className="text-cyan-400" /> },
      { name: "Next.js", icon: <SiNextdotjs className="text-slate-900 dark:text-white" /> },
      { name: "Bootstrap 5", icon: <SiBootstrap className="text-purple-500" /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss className="text-sky-400" /> },
    ],
  },
  {
    category: "Backend & Databases",
    prominent: true,
    skills: [
      { name: "Node.js", icon: <SiNodedotjs className="text-green-500" /> },
      { name: "Express", icon: <SiExpress className="text-slate-800 dark:text-slate-200" /> },
      { name: "MongoDB", icon: <SiMongodb className="text-green-600" /> },
      { name: "SQL", icon: <Database size={16} className="text-tealbrand-600 dark:text-tealbrand-400" /> },
      { name: "SQLite", icon: <SiSqlite className="text-sky-500" /> },
    ],
  },
  {
    category: "Mobile App Development",
    prominent: true,
    skills: [
      { name: "React Native", icon: <SiReact className="text-cyan-400" /> },
      { name: "Android", icon: <SiAndroid className="text-emerald-500" /> },
      { name: "Cross-Platform", icon: <Smartphone size={16} className="text-tealbrand-600 dark:text-tealbrand-400" /> },
    ],
  },
  {
    category: "Design & Video Editing",
    prominent: false,
    skills: [
      { name: "Premiere Pro", icon: <SiAdobepremierepro className="text-purple-500" /> },
      { name: "After Effects", icon: <SiAdobeaftereffects className="text-indigo-400" /> },
      { name: "Photoshop", icon: <SiAdobephotoshop className="text-blue-500" /> },
      { name: "Illustrator", icon: <SiAdobeillustrator className="text-orange-500" /> },
      { name: "CorelDRAW", icon: <SiCoreldraw className="text-green-500" /> },
      { name: "Figma", icon: <SiFigma className="text-pink-500" /> },
      { name: "Canva", icon: <SiCanva className="text-cyan-400" /> },
      { name: "Blender", icon: <SiBlender className="text-orange-500" /> },
    ],
  },
  {
    category: "Tools & MS Office",
    prominent: false,
    skills: [
      { name: "Git", icon: <SiGit className="text-orange-500" /> },
      { name: "GitHub", icon: <SiGithub className="text-slate-900 dark:text-white" /> },
      { name: "Vercel", icon: <SiVercel className="text-slate-900 dark:text-white" /> },
      { name: "MS Word", icon: <FileText size={16} className="text-blue-500" /> },
      { name: "MS Excel", icon: <Table size={16} className="text-emerald-500" /> },
      { name: "MS PowerPoint", icon: <Presentation size={16} className="text-orange-500" /> },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-16 lg:py-20 border-t border-slate-200/70 dark:border-slate-800/70">
      <div className="space-y-3 mb-10">
        <span className="section-eyebrow">
          <Layers size={14} /> Capabilities
        </span>
        <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white">
          Technical Skills &amp; Tools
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
            className={`surface-card rounded-2xl p-6 space-y-4 ${
              group.prominent
                ? "border-tealbrand-500/30 dark:border-tealbrand-500/25"
                : ""
            } ${idx === 0 ? "md:col-span-2" : ""}`}
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-mono font-semibold uppercase tracking-wider text-tealbrand-700 dark:text-tealbrand-400">
                {group.category}
              </h3>
              {group.prominent && (
                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-tealbrand-50 dark:bg-tealbrand-950/70 text-tealbrand-700 dark:text-tealbrand-300 border border-tealbrand-200/70 dark:border-tealbrand-800/60">
                  Core Stack
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-2.5">
              {group.skills.map((skill) => (
                <span
                  key={skill.name}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium bg-slate-100/90 dark:bg-slate-800/80 text-slate-800 dark:text-slate-200 border border-slate-200/70 dark:border-slate-700/70 hover:border-tealbrand-500/50 dark:hover:border-tealbrand-400/50 transition-colors"
                >
                  <span className="text-base flex items-center justify-center shrink-0">
                    {skill.icon}
                  </span>
                  <span>{skill.name}</span>
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
