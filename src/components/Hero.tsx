import React, { useState, useEffect, useRef } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import {
  ArrowDown,
  Linkedin,
  Github,
  MessageCircle,
  FileText,
  Globe,
} from "lucide-react";
import { personalData } from "../data/portfolioData";
import { ProfileImage } from "./ProfileImage";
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
      className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden mono-grid-bg transition-colors duration-300"
    >
      {/* Tech Particle Network Background */}
      <TechBackground />

      {/* Background ambient lighting */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-teal-400/10 dark:bg-teal-950/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-slate-200/50 dark:bg-zinc-900/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Text Content */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6 text-left">
            {/* Status Kicker */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white dark:bg-zinc-900/80 border border-slate-300 dark:border-zinc-800 text-xs font-mono text-slate-700 dark:text-zinc-300 shadow-sm"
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
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
                Hi There, I'm <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-teal-500 to-emerald-600 dark:from-zinc-100 dark:via-teal-200 dark:to-teal-400">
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
              className="pt-4 flex flex-wrap items-center gap-4"
            >
              <a
                href="#about"
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-slate-900 text-white dark:bg-zinc-100 dark:text-zinc-950 font-semibold text-sm shadow-md transition-all duration-300 hover:scale-105 hover:bg-teal-500 hover:text-black hover:shadow-xl hover:shadow-teal-500/40"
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
              className="pt-6 flex flex-col sm:flex-row items-start sm:items-center gap-3"
            >
              <span className="text-xs font-mono text-slate-500 dark:text-zinc-500 uppercase tracking-widest shrink-0">
                Connect:
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={personalData.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-white dark:bg-zinc-900 border border-slate-300 dark:border-zinc-800 text-slate-700 dark:text-zinc-400 hover:text-teal-500 hover:border-teal-500/50 transition-all shadow-sm"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <FaLinkedin className="w-4 h-4" />
                </a>

                <a
                  href={personalData.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-white dark:bg-zinc-900 border border-slate-300 dark:border-zinc-800 text-slate-700 dark:text-zinc-400 hover:text-teal-500 hover:border-teal-500/50 transition-all shadow-sm"
                  aria-label="GitHub"
                  title="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>

                <a
                  href={`${personalData.socials.whatsapp}?text=${encodeURIComponent("Hi Kashan, I visited your portfolio and would like to connect with you regarding a project.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-white dark:bg-zinc-900 border border-slate-300 dark:border-zinc-800 text-slate-700 dark:text-zinc-400 hover:text-teal-500 hover:border-teal-500/50 transition-all shadow-sm"
                  aria-label="WhatsApp"
                  title="WhatsApp"
                >
                  <FaWhatsapp className="w-4 h-4" />
                </a>

                <a
                  href={personalData.socials.discord}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-white dark:bg-zinc-900 border border-slate-300 dark:border-zinc-800 text-slate-700 dark:text-zinc-400 hover:text-teal-500 hover:border-teal-500/50 transition-all shadow-sm"
                  aria-label="Discord"
                  title="Discord"
                >
                  <FaDiscord className="w-4 h-4" />
                </a>

                <a
                  href={personalData.socials.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-white dark:bg-zinc-900 border border-slate-300 dark:border-zinc-800 text-slate-700 dark:text-zinc-400 hover:text-teal-500 hover:border-teal-500/50 transition-all text-xs font-bold font-mono shadow-sm"
                  aria-label="TikTok"
                  title="TikTok"
                >
                  <FaTiktok className="w-4 h-4" />
                </a>

                <a
                  href={personalData.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-white dark:bg-zinc-900 border border-slate-300 dark:border-zinc-800 text-slate-700 dark:text-zinc-400 hover:text-teal-500 hover:border-teal-500/50 transition-all text-xs font-bold font-mono shadow-sm"
                  aria-label="Instagram"
                  title="Instagram"
                >
                  <FaInstagram className="w-4 h-4" />
                </a>

                <a
                  href={personalData.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-white dark:bg-zinc-900 border border-slate-300 dark:border-zinc-800 text-slate-700 dark:text-zinc-400 hover:text-teal-500 hover:border-teal-500/50 transition-all text-xs font-bold font-mono shadow-sm"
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
              className="relative group cursor-pointer"
              style={{ perspective: "1200px" }}
            >
              {/* Card Container — tilts toward the mouse, no box/border/background */}
              <motion.div
                style={{
                  rotateX,
                  rotateY,
                  transformStyle: "preserve-3d",
                }}
                className="w-[240px] sm:w-[420px] h-[240px] sm:h-[320px] relative"
              >
                {/* Profile Picture with hover zoom */}
                <div className="w-full h-full">
                  <ProfileImage
                    src="/images/profile-hero.png"
                    alt={personalData.name}
                    isHero={true}
                    transparent={true}
                    objectFit="contain"
                    className="w-full h-full transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </motion.div>

              {/* Clean Subtitle Badge */}
              <div className="mt-4 text-center">
                <span className="text-xs font-mono text-slate-500 dark:text-zinc-500 tracking-wider uppercase">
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
