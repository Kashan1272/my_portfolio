import React, { useState, useEffect, useRef } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import {
  ArrowDown,
  Linkedin,
  Github,
  MessageCircle,
  FileText,
  Globe,
  Terminal,
  Braces,
  Database,
  Brain,
  Bot,
  Eye,
  Server,
  Cpu,
  GitBranch,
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
import { TechBackground } from "./TechBackground";

export const Hero: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter effect for roles
  useEffect(() => {
    const currentRole = personalData.roles[roleIndex];
    const typingSpeed = isDeleting ? 40 : 80;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentRole.substring(0, displayText.length + 1));
        if (displayText.length === currentRole.length) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setDisplayText(currentRole.substring(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % personalData.roles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  // Icons that circle the hero emblem
  const outerOrbit = [Brain, Terminal, Bot, Database, Eye, Braces, Server, GitBranch, Cpu];

  // --- Mouse-tilt effect setup for profile card ---
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Direct transform — no spring, so tilt follows the mouse instantly
  const rotateX = useTransform(mouseY, [-0.5, 0.5], [14, -14]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-14, 14]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(px);
    mouseY.set(py);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-14 flex items-center justify-center overflow-hidden mono-grid-bg transition-colors duration-300"
    >
      {/* Tech Particle Network Background */}
      <TechBackground />

      {/* Background ambient lighting */}
      <div className="hero-aurora" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Text Content */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-4 text-left">
            {/* Status Kicker */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-md bg-white dark:bg-zinc-900/80 border border-teal-500/40 text-xs font-mono text-slate-700 dark:text-zinc-300 shadow-sm"
            >
              <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
              <span>// AVAILABLE FOR OPPORTUNITIES</span>
            </motion.div>

            {/* Main Heading */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease: "easeOut" }}
              className="space-y-2"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.08]">
                Hi There, I'm <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-teal-500 to-emerald-600 dark:from-white dark:via-teal-300 dark:to-teal-500">
                  {personalData.name}
                </span>
              </h1>

              {/* Typewriter role line */}
              <div className="pt-2 flex items-center gap-2 font-mono text-lg sm:text-xl text-slate-600 dark:text-zinc-400 min-h-[2.5rem]">
                <span className="text-teal-500 font-semibold">&gt;</span>
                <span className="text-slate-900 dark:text-zinc-200 font-semibold">
                  {displayText}
                </span>
                <span className="w-2 h-5 bg-teal-500 animate-pulse" />
              </div>
            </motion.div>

            {/* CTA Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.55, ease: "easeOut" }}
              className="pt-2 flex flex-wrap items-center gap-4"
            >
              <a
                href="#about"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-teal-500 text-black font-semibold text-sm shadow-lg shadow-teal-500/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-teal-400 hover:shadow-xl hover:shadow-teal-500/40"
              >
                <span>About Me</span>
                <ArrowDown className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
            </motion.div>

            {/* Social Icons Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7, ease: "easeOut" }}
              className="pt-3 flex flex-col sm:flex-row items-start sm:items-center gap-3"
            >
              <span className="text-xs font-mono text-slate-500 dark:text-zinc-500 uppercase tracking-widest shrink-0">
                Connect:
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={personalData.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg bg-white dark:bg-zinc-900/80 border border-slate-300 dark:border-zinc-800 text-slate-700 dark:text-zinc-400 hover:text-teal-500 hover:border-teal-500/60 hover:-translate-y-0.5 transition-all shadow-sm"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <FaLinkedin className="w-4 h-4" />
                </a>

                <a
                  href={personalData.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg bg-white dark:bg-zinc-900/80 border border-slate-300 dark:border-zinc-800 text-slate-700 dark:text-zinc-400 hover:text-teal-500 hover:border-teal-500/60 hover:-translate-y-0.5 transition-all shadow-sm"
                  aria-label="GitHub"
                  title="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>

                <a
                  href={`${personalData.socials.whatsapp}?text=${encodeURIComponent("Hi Kashan, I visited your portfolio and would like to connect with you regarding a project.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg bg-white dark:bg-zinc-900/80 border border-slate-300 dark:border-zinc-800 text-slate-700 dark:text-zinc-400 hover:text-teal-500 hover:border-teal-500/60 hover:-translate-y-0.5 transition-all shadow-sm"
                  aria-label="WhatsApp"
                  title="WhatsApp"
                >
                  <FaWhatsapp className="w-4 h-4" />
                </a>

                <a
                  href={personalData.socials.discord}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg bg-white dark:bg-zinc-900/80 border border-slate-300 dark:border-zinc-800 text-slate-700 dark:text-zinc-400 hover:text-teal-500 hover:border-teal-500/60 hover:-translate-y-0.5 transition-all shadow-sm"
                  aria-label="Discord"
                  title="Discord"
                >
                  <FaDiscord className="w-4 h-4" />
                </a>

                <a
                  href={personalData.socials.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg bg-white dark:bg-zinc-900/80 border border-slate-300 dark:border-zinc-800 text-slate-700 dark:text-zinc-400 hover:text-teal-500 hover:border-teal-500/60 hover:-translate-y-0.5 transition-all text-xs font-bold font-mono shadow-sm"
                  aria-label="TikTok"
                  title="TikTok"
                >
                  <FaTiktok className="w-4 h-4" />
                </a>

                <a
                  href={personalData.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg bg-white dark:bg-zinc-900/80 border border-slate-300 dark:border-zinc-800 text-slate-700 dark:text-zinc-400 hover:text-teal-500 hover:border-teal-500/60 hover:-translate-y-0.5 transition-all text-xs font-bold font-mono shadow-sm"
                  aria-label="Instagram"
                  title="Instagram"
                >
                  <FaInstagram className="w-4 h-4" />
                </a>

                <a
                  href={personalData.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg bg-white dark:bg-zinc-900/80 border border-slate-300 dark:border-zinc-800 text-slate-700 dark:text-zinc-400 hover:text-teal-500 hover:border-teal-500/60 hover:-translate-y-0.5 transition-all text-xs font-bold font-mono shadow-sm"
                  aria-label="Facebook"
                  title="Facebook"
                >
                  <FaFacebook className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Profile Image with Mouse Tilt Effect */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            {/* Plain div (not motion) carries the perspective + mouse handlers,
                so framer-motion never touches the "perspective" CSS property */}
            <div
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="relative group hud-frame"
              style={{ perspective: "1200px" }}
            >
              {/* Circular code emblem with orbiting icons, tilts toward the mouse */}
              <motion.div
                aria-hidden="true"
                style={{
                  rotateX,
                  rotateY,
                  transformStyle: "flat",
                }}
                className="orbit-stage w-[270px] sm:w-[360px] lg:w-[340px] xl:w-[380px]"
              >
                <div className="orbit-glow" />

                <div className="orbit orbit-outer">
                  {outerOrbit.map((Icon, i) => (
                    <div
                      key={i}
                      className="orbit-slot"
                      style={{ "--a": `${(360 / outerOrbit.length) * i}deg` } as React.CSSProperties}
                    >
                      <div className="orbit-chip">
                        <div className="orbit-chip-inner">
                          <Icon className="w-5 h-5" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="orbit-core" />

                {/* 3D laptop: an upright screen hinged to a keyboard deck */}
                <div className="lap-scene">
                  <div className="lap-shadow" />
                  <div className="lap">
                    <div className="lap-screen">
                      <svg viewBox="0 0 174 108" fill="none" className="lap-display">
                        <rect width="174" height="108" fill="#0b1120" />
                    {/* Window bar */}
                    <rect width="174" height="14" rx="5" fill="#172033" />
                    <circle cx="9" cy="7" r="2.4" fill="#ff5f57" />
                    <circle cx="17" cy="7" r="2.4" fill="#febc2e" />
                    <circle cx="25" cy="7" r="2.4" fill="#28c840" />
                    <rect x="62" y="4" width="50" height="6" rx="3" fill="#24324d" />

                    {/* Code pane */}
                    <rect className="code-bar" style={{ animationDelay: "0s" }} x="14" y="30" width="26" height="4" rx="2" fill="#c084fc" />
                    <rect className="code-bar" style={{ animationDelay: "0.1s" }} x="44" y="30" width="34" height="4" rx="2" fill="#67e8f9" />
                    <rect className="code-bar" style={{ animationDelay: "0.3s" }} x="22" y="40" width="20" height="4" rx="2" fill="#93c5fd" />
                    <rect className="code-bar" style={{ animationDelay: "0.4s" }} x="46" y="40" width="40" height="4" rx="2" fill="#86efac" />
                    <rect className="code-bar" style={{ animationDelay: "0.6s" }} x="22" y="50" width="26" height="4" rx="2" fill="#93c5fd" />
                    <rect className="code-bar" style={{ animationDelay: "0.7s" }} x="52" y="50" width="24" height="4" rx="2" fill="#86efac" />
                    <rect className="code-bar" style={{ animationDelay: "0.9s" }} x="22" y="60" width="16" height="4" rx="2" fill="#93c5fd" />
                    <rect className="code-bar" style={{ animationDelay: "1.0s" }} x="42" y="60" width="46" height="4" rx="2" fill="#fcd34d" />
                    <rect className="code-bar" style={{ animationDelay: "1.2s" }} x="14" y="70" width="30" height="4" rx="2" fill="#c084fc" />
                    <rect className="code-bar" style={{ animationDelay: "1.4s" }} x="22" y="80" width="38" height="4" rx="2" fill="#67e8f9" />
                    <rect className="code-bar" style={{ animationDelay: "1.5s" }} x="64" y="80" width="18" height="4" rx="2" fill="#86efac" />
                    <rect className="code-bar" style={{ animationDelay: "1.7s" }} x="22" y="90" width="22" height="4" rx="2" fill="#93c5fd" />

                    {/* Web app preview pane */}
                    <rect x="98" y="20" width="70" height="82" rx="4" fill="#f8fafc" />
                    <rect x="98" y="20" width="70" height="11" rx="4" fill="var(--accent)" />
                    <rect x="103" y="24" width="16" height="3" rx="1.5" fill="#ffffff" />
                    <rect x="148" y="24" width="14" height="3" rx="1.5" fill="#ffffff" opacity="0.7" />
                    <rect x="103" y="37" width="34" height="4" rx="2" fill="#0f172a" />
                    <rect x="103" y="45" width="52" height="3" rx="1.5" fill="#94a3b8" />
                    <rect x="103" y="51" width="40" height="3" rx="1.5" fill="#cbd5e1" />
                    <rect x="103" y="60" width="28" height="18" rx="3" fill="#e2e8f0" />
                    <rect x="135" y="60" width="28" height="18" rx="3" fill="#e2e8f0" />
                    <rect x="107" y="72" width="14" height="3" rx="1.5" fill="var(--accent)" />
                    <rect x="139" y="72" width="14" height="3" rx="1.5" fill="var(--accent)" />
                    <rect x="103" y="85" width="24" height="9" rx="4.5" fill="var(--accent)" />
                      </svg>
                      <div className="lap-glare" />
                    </div>
                    <div className="lap-base">
                      <div className="lap-keys" />
                      <div className="lap-trackpad" />
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Clean Subtitle Badge */}
              <div className="mt-5 text-center relative">
                <span className="inline-block px-3 py-1.5 rounded-full border border-teal-500/40 bg-white/80 dark:bg-zinc-900/80 backdrop-blur text-[11px] font-mono text-slate-700 dark:text-zinc-200 tracking-wider uppercase">
                  AI / ML ENGINEER & DEVELOPER
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
