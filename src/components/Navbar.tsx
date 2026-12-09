import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight, MessageCircle, Sun, Moon } from "lucide-react";
import { personalData } from "../data/portfolioData";
import { useTheme } from "../context/ThemeContext";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      // Scroll Spy logic
      const sections = navItems.map((item) => item.href.substring(1));
      const scrollPos = window.scrollY + 180;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const whatsappHref = `${personalData.socials.whatsapp}?text=${encodeURIComponent("Hi Kashan, I visited your portfolio and would like to connect with you regarding a project.")}`;

  return (
    <motion.header
      initial={{ opacity: 0, y: -25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 transition-all duration-300 ${
        isScrolled ? "py-3" : "py-5"
      }`}
    >
      <div
        className={`max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 flex items-center justify-between rounded-2xl transition-all duration-300 ${
          isScrolled
            ? "glass-panel py-2.5"
            : "border border-transparent py-1"
        }`}
      >
        {/* Logo */}
        <a
          href="#home"
          className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap font-sans text-xl font-bold tracking-tight text-slate-900 dark:text-white transition-opacity hover:opacity-90"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-teal-500 group-hover:scale-125 transition-transform" />
          <span className="tracking-tight">{personalData.shortName}</span>
          <span className="text-xs font-mono text-slate-500 dark:text-zinc-500 font-normal hidden sm:inline-block lg:hidden xl:inline-block">
            / AI-ML
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-3 xl:gap-4">
          <ul className="flex items-center gap-0.5">
            {navItems.map((item) => {
              const id = item.href.substring(1);
              const isActive = activeSection === id;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`block text-[13px] xl:text-sm font-medium transition-colors px-2.5 xl:px-3 py-1.5 rounded-lg ${
                      isActive
                        ? "text-teal-700 dark:text-teal-300 bg-teal-500/10 ring-1 ring-inset ring-teal-500/30"
                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/60 dark:text-zinc-400 dark:hover:text-zinc-100 dark:hover:bg-zinc-800/60"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Theme Switcher Button */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full bg-slate-200 dark:bg-zinc-900 border border-slate-300 dark:border-zinc-800 text-slate-700 dark:text-amber-400 hover:scale-105 transition-all shadow-sm cursor-pointer"
            aria-label="Toggle Theme Mode"
            title={`Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`}
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 dark:bg-zinc-900 border border-slate-800 dark:border-zinc-800 text-xs font-mono font-medium text-white dark:text-zinc-200 hover:text-teal-300 transition-all"
          >
            <MessageCircle className="w-3.5 h-3.5 text-teal-400" />
            <span>Chat</span>
            <ArrowUpRight className="w-3 h-3 text-zinc-400" />
          </a>
        </nav>

        {/* Mobile controls (Theme Toggle + Hamburger) */}
        <div className="flex items-center gap-3 lg:hidden">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-slate-200 dark:bg-zinc-900 border border-slate-300 dark:border-zinc-800 text-slate-700 dark:text-amber-400"
            aria-label="Toggle Theme"
          >
            {theme === "dark" ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-slate-200 dark:bg-zinc-900 border border-slate-300 dark:border-zinc-800 text-slate-800 dark:text-zinc-300"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="lg:hidden fixed inset-x-3 top-[76px] rounded-2xl border bg-slate-50/95 dark:bg-zinc-950/95 backdrop-blur-xl border-b border-slate-200 dark:border-zinc-800 px-6 py-6 shadow-2xl"
          >
            <ul className="flex flex-col gap-2">
              {navItems.map((item) => {
                const id = item.href.substring(1);
                const isActive = activeSection === id;
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`block py-2.5 px-4 rounded-lg text-base font-medium transition-colors ${
                        isActive
                          ? "bg-slate-200 dark:bg-zinc-900 text-teal-600 dark:text-teal-400 font-semibold border border-teal-500/20"
                          : "text-slate-700 dark:text-zinc-300 hover:bg-slate-200/60 dark:hover:bg-zinc-900/60"
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 pt-6 border-t border-slate-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
              <span className="min-w-0 break-all text-xs font-mono text-slate-500 dark:text-zinc-500">
                {personalData.email}
              </span>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-500 text-black font-medium text-xs hover:bg-teal-400 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
