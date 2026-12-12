import { profileData } from "../data/portfolioData";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#0B0F14] py-10 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left space-y-1">
          <a
            href="#"
            className="text-xl font-display font-extrabold text-slate-900 dark:text-white"
          >
            {profileData.shortName.slice(0, 2)}
            <span className="text-tealbrand-600 dark:text-tealbrand-400">.</span>
          </a>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {profileData.role} · {profileData.location}
          </p>
        </div>

        <nav className="flex flex-wrap justify-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-400" aria-label="Footer Navigation">
          <a href="#about" className="hover:text-tealbrand-700 dark:hover:text-tealbrand-400 transition-colors">
            About
          </a>
          <a href="#experience" className="hover:text-tealbrand-700 dark:hover:text-tealbrand-400 transition-colors">
            Experience
          </a>
          <a href="#projects" className="hover:text-tealbrand-700 dark:hover:text-tealbrand-400 transition-colors">
            Projects
          </a>
          <a href="#skills" className="hover:text-tealbrand-700 dark:hover:text-tealbrand-400 transition-colors">
            Skills
          </a>
          <a href="#contact" className="hover:text-tealbrand-700 dark:hover:text-tealbrand-400 transition-colors">
            Contact
          </a>
        </nav>

        <p className="text-xs text-slate-500 dark:text-slate-400 text-center sm:text-right">
          © {currentYear} {profileData.name}
        </p>
      </div>
    </footer>
  );
}
