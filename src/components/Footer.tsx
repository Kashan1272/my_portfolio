import React from "react";
import {
  Heart,
  Linkedin,
  Github,
  MessageCircle,
  ArrowUp,
  Globe,
} from "lucide-react";
import { personalData } from "../data/portfolioData";
import {
  FaFacebook,
  FaInstagram,
  FaTiktok,
  FaDiscord,
  FaWhatsapp,
  FaLinkedin,
} from "react-icons/fa6";
import { AnimatedSection } from "./AnimatedSection";

export const Footer: React.FC = () => {
  const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Education", href: "#education" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Certifications", href: "#certifications" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <footer className="bg-slate-900 dark:bg-zinc-950 border-t border-slate-800 dark:border-zinc-900 pt-16 pb-12 text-zinc-400 text-sm transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-slate-800 dark:border-zinc-900">
          {/* Brand Col */}
          <AnimatedSection
            animation="fade-up"
            className="md:col-span-5 space-y-4"
          >
            <h3 className="text-xl font-bold text-white tracking-tight">
              {personalData.name}
            </h3>
            <p className="text-zinc-400 text-sm leading-relaxed max-w-sm">
              AI/ML Engineer specializing in Computer Vision, Deep Learning
              models, Django REST backends, and task-driven automation agents.
            </p>

            {/* All Social Media Links */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <a
                href={personalData.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-zinc-800/80 dark:bg-zinc-900/80 border border-zinc-700 dark:border-zinc-800 text-zinc-300 dark:text-zinc-400 hover:text-teal-400 hover:border-teal-500/50 transition-all shadow-sm"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <FaLinkedin className="w-4 h-4" />
              </a>

              <a
                href={personalData.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-zinc-800/80 dark:bg-zinc-900/80 border border-zinc-700 dark:border-zinc-800 text-zinc-300 dark:text-zinc-400 hover:text-teal-400 hover:border-teal-500/50 transition-all shadow-sm"
                aria-label="GitHub"
                title="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>

              <a
                href={`${personalData.socials.whatsapp}?text=${encodeURIComponent("Hi Kashan, I visited your portfolio and would like to connect with you regarding a project.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-zinc-800/80 dark:bg-zinc-900/80 border border-zinc-700 dark:border-zinc-800 text-zinc-300 dark:text-zinc-400 hover:text-teal-400 hover:border-teal-500/50 transition-all shadow-sm"
                aria-label="WhatsApp"
                title="WhatsApp"
              >
                <FaWhatsapp className="w-4 h-4" />
              </a>

              <a
                href={personalData.socials.discord}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-zinc-800/80 dark:bg-zinc-900/80 border border-zinc-700 dark:border-zinc-800 text-zinc-300 dark:text-zinc-400 hover:text-teal-400 hover:border-teal-500/50 transition-all shadow-sm"
                aria-label="Discord"
                title="Discord"
              >
                <FaDiscord className="w-4 h-4" />
              </a>

              <a
                href={personalData.socials.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-zinc-800/80 dark:bg-zinc-900/80 border border-zinc-700 dark:border-zinc-800 text-zinc-300 dark:text-zinc-400 hover:text-teal-400 hover:border-teal-500/50 transition-all text-xs font-bold font-mono shadow-sm"
                aria-label="TikTok"
                title="TikTok"
              >
                <FaTiktok className="w-4 h-4" />
              </a>

              <a
                href={personalData.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-zinc-800/80 dark:bg-zinc-900/80 border border-zinc-700 dark:border-zinc-800 text-zinc-300 dark:text-zinc-400 hover:text-teal-400 hover:border-teal-500/50 transition-all text-xs font-bold font-mono shadow-sm"
                aria-label="Instagram"
                title="Instagram"
              >
                <FaInstagram className="w-4 h-4" />
              </a>

              <a
                href={personalData.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-zinc-800/80 dark:bg-zinc-900/80 border border-zinc-700 dark:border-zinc-800 text-zinc-300 dark:text-zinc-400 hover:text-teal-400 hover:border-teal-500/50 transition-all text-xs font-bold font-mono shadow-sm"
                aria-label="Facebook"
                title="Facebook"
              >
                <FaFacebook className="w-4 h-4" />
              </a>
            </div>
          </AnimatedSection>

          {/* Quick Links */}
          <AnimatedSection
            delay={0.1}
            animation="fade-up"
            className="md:col-span-4 space-y-3"
          >
            <h4 className="text-xs font-mono text-teal-400 uppercase tracking-widest">
              QUICK NAVIGATION
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {quickLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="hover:text-teal-300 transition-colors py-1"
                >
                  &rarr; {link.label}
                </a>
              ))}
            </div>
          </AnimatedSection>

          {/* Direct Contact Info */}
          <AnimatedSection
            delay={0.2}
            animation="fade-up"
            className="md:col-span-3 space-y-3"
          >
            <h4 className="text-xs font-mono text-teal-400 uppercase tracking-widest">
              CONTACT INFO
            </h4>
            <div className="space-y-2 text-xs font-mono text-zinc-400">
              <p>{personalData.phone}</p>
              <p className="break-all">{personalData.email}</p>
              <p>{personalData.location}</p>
            </div>
          </AnimatedSection>
        </div>

        {/* Bottom Credits */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
          <div className="flex items-center gap-1.5">
            <span>
              &copy; {new Date().getFullYear()} {personalData.name}. Built with
            </span>
            <Heart className="w-3.5 h-3.5 text-teal-500 fill-teal-500/30 animate-pulse" />
            <span>using React &amp; Tailwind CSS.</span>
          </div>

          <a
            href="#home"
            className="inline-flex items-center gap-1 text-zinc-400 hover:text-teal-400 transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
};
