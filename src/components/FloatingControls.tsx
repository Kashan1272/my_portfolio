import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp, MessageCircle, Sun, Moon } from "lucide-react";
import { personalData } from "../data/portfolioData";
import { useTheme } from "../context/ThemeContext";
import {
  FaFacebook,
  FaInstagram,
  FaTiktok,
  FaDiscord,
  FaWhatsapp,
  FaLinkedin,
  FaSquareWhatsapp,
} from "react-icons/fa6";

export const FloatingControls: React.FC = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Floating WhatsApp Button */}
      <motion.a
        href={`${personalData.socials.whatsapp}?text=${encodeURIComponent("Hi Kashan, I visited your portfolio and would like to connect with you regarding a project.")}`}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0.5, x: -20 }}
        animate={{
          opacity: 1,
          scale: [1, 1.08, 1],
          x: 0,
          boxShadow: [
            "0 0 0 0 rgba(16, 185, 129, 0.5)",
            "0 0 0 12px rgba(16, 185, 129, 0)",
            "0 0 0 0 rgba(16, 185, 129, 0)",
          ],
        }}
        transition={{
          opacity: { duration: 0.5, delay: 0.8, ease: "easeOut" },
          x: { duration: 0.5, delay: 0.8, ease: "easeOut" },
          scale: {
            duration: 2,
            delay: 1.3,
            repeat: Infinity,
            ease: "easeInOut",
          },
          boxShadow: {
            duration: 2,
            delay: 1.3,
            repeat: Infinity,
            ease: "easeInOut",
          },
        }}
        whileHover={{
          scale: 1.15,
          rotate: [0, -10, 10, -10, 0],
          transition: {
            rotate: { duration: 0.5, ease: "easeInOut" },
            scale: { duration: 0.2 },
          },
        }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 left-6 z-40 p-3.5 rounded-full bg-emerald-500 text-black shadow-xl shadow-emerald-500/20 group"
        aria-label="Chat on WhatsApp"
      >
        <FaWhatsapp className="w-6 h-6" />
        <span className="absolute left-14 top-1/2 -translate-y-1/2 bg-slate-900 dark:bg-zinc-900 border border-slate-800 dark:border-zinc-800 text-white text-xs font-mono py-1 px-3 rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity whitespace-nowrap shadow-lg">
          Chat on WhatsApp
        </span>
      </motion.a>

      {/* Floating Controls Right Stack */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-center gap-3">
        {/* Quick Floating Theme Toggle */}

        {/* Floating Scroll to Top Button */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              onClick={scrollToTop}
              initial={{ opacity: 0, scale: 0.5, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.5, y: 10 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 rounded-full bg-slate-900 dark:bg-zinc-900 border border-slate-800 dark:border-zinc-800 text-white dark:text-zinc-300 hover:text-teal-400 shadow-xl cursor-pointer"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-5 h-5" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};
