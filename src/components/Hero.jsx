// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { ArrowDownRight, Download, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { profileData } from "../data/portfolioData";

export default function Hero() {
  return (
    <section className="pt-28 sm:pt-36 pb-16 lg:pb-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="lg:col-span-7 space-y-6 text-center lg:text-left"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-tealbrand-50 dark:bg-tealbrand-950/60 border border-tealbrand-200 dark:border-tealbrand-800/70 text-tealbrand-800 dark:text-tealbrand-300 text-xs font-mono font-medium">
            <MapPin size={13} />
            <span>{profileData.location}</span>
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.08]">
              {profileData.name}
            </h1>
            <p className="text-lg sm:text-xl font-semibold text-tealbrand-700 dark:text-tealbrand-400">
              {profileData.role}{" "}
              <span className="text-slate-400 dark:text-slate-600 font-normal">|</span>{" "}
              <span className="text-slate-700 dark:text-slate-300 font-medium">
                {profileData.subRole}
              </span>
            </p>
          </div>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            {profileData.heroLine}
          </p>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-tealbrand-700 hover:bg-tealbrand-800 dark:bg-tealbrand-500 dark:hover:bg-tealbrand-400 text-white dark:text-slate-950 font-semibold text-sm sm:text-base transition-colors shadow-soft"
            >
              <span>View Projects</span>
              <ArrowDownRight size={18} />
            </a>
            <a
              href={profileData.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white dark:bg-[#111820] border border-slate-200 dark:border-slate-800 hover:border-tealbrand-500/60 dark:hover:border-tealbrand-400/60 text-slate-800 dark:text-slate-100 font-semibold text-sm sm:text-base transition-colors"
            >
              <Download size={17} className="text-tealbrand-700 dark:text-tealbrand-400" />
              <span>Download CV</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-transparent hover:border-slate-200 dark:hover:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-tealbrand-700 dark:hover:text-tealbrand-400 font-semibold text-sm sm:text-base transition-colors"
            >
              <span>Contact Me</span>
            </a>
          </div>

          <div className="flex items-center justify-center lg:justify-start gap-3 pt-2">
            {[
              { icon: <Github size={18} />, href: profileData.githubUrl, label: "GitHub" },
              { icon: <Linkedin size={18} />, href: profileData.linkedinUrl, label: "LinkedIn" },
              { icon: <Mail size={18} />, href: `mailto:${profileData.email}`, label: "Email" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={item.label}
                className="w-10 h-10 rounded-xl surface-card flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-tealbrand-700 dark:hover:text-tealbrand-400 hover:border-tealbrand-500/50 transition-colors"
              >
                {item.icon}
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          className="lg:col-span-5 flex justify-center lg:justify-end"
        >
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[360px] lg:h-[360px]">
            <div className="absolute -inset-3 rounded-[2.25rem] bg-gradient-to-br from-tealbrand-500/20 via-transparent to-tealbrand-700/15 dark:from-tealbrand-400/20 dark:to-tealbrand-600/10 blur-xl" />
            <div className="relative w-full h-full rounded-[2rem] overflow-hidden surface-card p-2">
              <img
                src={profileData.profileImage}
                alt={profileData.name}
                className="w-full h-full object-cover rounded-[1.5rem]"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
