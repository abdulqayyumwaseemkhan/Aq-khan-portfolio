import { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  AlertCircle,
} from "lucide-react";
import { profileData } from "../data/portfolioData";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${profileData.email}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            _subject: formData.subject || `Portfolio Inquiry from ${formData.name}`,
            message: formData.message,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to send message. Please try email directly.");
      }

      const data = await response.json();
      if (data.success === "true" || data.success === true || response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        throw new Error("Unable to send message right now.");
      }
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err.message || "Something went wrong. Please reach out via email or WhatsApp."
      );
    }
  };

  const contactItems = [
    {
      icon: <Mail size={18} />,
      label: "Email",
      value: profileData.email,
      href: `mailto:${profileData.email}`,
    },
    {
      icon: <Phone size={18} />,
      label: "Phone / WhatsApp",
      value: profileData.phone,
      href: profileData.whatsappUrl,
    },
    {
      icon: <Linkedin size={18} />,
      label: "LinkedIn",
      value: "abdul-qayyum-waseem-khan",
      href: profileData.linkedinUrl,
    },
    {
      icon: <Github size={18} />,
      label: "GitHub",
      value: "abdulqayyumwaseemkhan",
      href: profileData.githubUrl,
    },
  ];

  return (
    <section id="contact" className="py-16 lg:py-20 border-t border-slate-200/70 dark:border-slate-800/70">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        {/* Left: Direct Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="lg:col-span-5 space-y-6"
        >
          <div className="space-y-3">
            <span className="section-eyebrow">Get In Touch</span>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white">
              Let’s work together.
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              Available for full-stack web development, React Native mobile apps, and technical instruction.
            </p>
          </div>

          <div className="space-y-3">
            {contactItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="surface-card rounded-2xl p-4 flex items-center gap-4 hover:border-tealbrand-500/50 dark:hover:border-tealbrand-400/40 group"
              >
                <div className="p-2.5 rounded-xl bg-tealbrand-50 dark:bg-tealbrand-950/70 text-tealbrand-700 dark:text-tealbrand-400 shrink-0">
                  {item.icon}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-mono uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    {item.label}
                  </p>
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 truncate group-hover:text-tealbrand-700 dark:group-hover:text-tealbrand-400 transition-colors">
                    {item.value}
                  </p>
                </div>
              </a>
            ))}

            <div className="surface-card rounded-2xl p-4 flex items-center gap-4">
              <div className="p-2.5 rounded-xl bg-tealbrand-50 dark:bg-tealbrand-950/70 text-tealbrand-700 dark:text-tealbrand-400 shrink-0">
                <MapPin size={18} />
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  Location
                </p>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  {profileData.location}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right: Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, delay: 0.08 }}
          className="lg:col-span-7"
        >
          <form
            onSubmit={handleSubmit}
            className="surface-card rounded-3xl p-6 sm:p-8 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Ali Raza"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0D1319] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-tealbrand-600 dark:focus:border-tealbrand-400 text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0D1319] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-tealbrand-600 dark:focus:border-tealbrand-400 text-sm"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-subject"
                className="block text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                value={formData.subject}
                onChange={handleChange}
                placeholder="Web or Mobile App Project"
                className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0D1319] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-tealbrand-600 dark:focus:border-tealbrand-400 text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-message"
                className="block text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project or inquiry..."
                className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0D1319] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-tealbrand-600 dark:focus:border-tealbrand-400 text-sm resize-y"
              />
            </div>

            {status === "success" && (
              <div
                role="status"
                className="flex items-center gap-2.5 p-3.5 rounded-xl bg-tealbrand-50 dark:bg-tealbrand-950/70 border border-tealbrand-200 dark:border-tealbrand-800 text-tealbrand-800 dark:text-tealbrand-300 text-sm font-medium"
              >
                <CheckCircle2 size={18} className="shrink-0" />
                <span>Message sent! Thank you for reaching out — I will reply soon.</span>
              </div>
            )}

            {status === "error" && (
              <div
                role="alert"
                className="flex items-center gap-2.5 p-3.5 rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 text-red-700 dark:text-red-300 text-sm font-medium"
              >
                <AlertCircle size={18} className="shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={status === "submitting"}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-tealbrand-700 hover:bg-tealbrand-800 dark:bg-tealbrand-500 dark:hover:bg-tealbrand-400 disabled:opacity-60 text-white dark:text-slate-950 font-semibold text-sm transition-colors"
            >
              <Send size={16} />
              <span>{status === "submitting" ? "Sending..." : "Send Message"}</span>
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
