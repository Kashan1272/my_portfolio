import React, { useState, useRef } from "react";
import {
  Code,
  Eye,
  Brain,
  Bot,
  Server,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Filter,
  Globe,
  Github,
} from "lucide-react";
import { projectsData } from "../data/portfolioData";
import { AnimatedSection } from "./AnimatedSection";

export const Projects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const sliderRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const categories = [
    { id: "all", label: "All Projects", icon: Filter },
    { id: "automation", label: "AI Automation", icon: Bot },
    { id: "backend", label: "Backend Development", icon: Server },
    { id: "cv", label: "Computer Vision", icon: Eye },
    { id: "ml", label: "Machine Learning", icon: Brain },
  ].filter(
    // hide filters that have no projects behind them
    (cat) => cat.id === "all" || projectsData.some((p) => p.category === cat.id),
  );

  const filteredProjects =
    selectedCategory === "all"
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  const checkScroll = () => {
    if (sliderRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = sliderRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scroll = (direction: "left" | "right") => {
    if (sliderRef.current) {
      const scrollAmount = sliderRef.current.clientWidth * 0.85;
      sliderRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
      setTimeout(checkScroll, 350);
    }
  };

  const getCategoryBadge = (category: string) => {
    switch (category) {
      case "cv":
        return "Computer Vision";
      case "ml":
        return "Machine Learning";
      case "automation":
        return "AI Automation";
      case "backend":
        return "Backend Dev";
      default:
        return "Project";
    }
  };

  return (
    <section
      id="projects"
      className="py-24 relative bg-slate-100/70 dark:bg-zinc-950/60 border-t border-b border-slate-200 dark:border-zinc-900 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <AnimatedSection animation="fade-up">
          <div className="section-head flex flex-col items-center text-center space-y-2 mb-12">
            <span className="text-xs font-mono text-teal-500 uppercase tracking-widest">
              // PORTFOLIO WORK
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-3">
              <Code className="w-7 h-7 text-teal-500" />
              <span>
                Featured <span className="text-teal-500">Projects Slider</span>
              </span>
            </h2>
            <div className="section-rule" aria-hidden="true" />
            <p className="text-slate-600 dark:text-zinc-500 text-sm max-w-xl">
              Slide through real-world AI chatbots, healthcare real-time
              portals, computer vision systems, and automation tools.
            </p>
          </div>
        </AnimatedSection>

        {/* Category Filter Pills */}
        <AnimatedSection delay={0.1} animation="fade-up">
          <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    if (sliderRef.current) {
                      sliderRef.current.scrollTo({
                        left: 0,
                        behavior: "smooth",
                      });
                    }
                    setTimeout(checkScroll, 100);
                  }}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono cursor-pointer transition-all ${
                    isSelected
                      ? "bg-teal-500 text-black font-bold shadow-md shadow-teal-500/20"
                      : "bg-white dark:bg-zinc-900 text-slate-700 dark:text-zinc-400 border border-slate-300 dark:border-zinc-800 hover:text-teal-500 hover:border-teal-500/50"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </AnimatedSection>

        {/* Slider Controls Bar */}
        <div className="flex items-center justify-between mb-4 px-2">
          <span className="text-xs font-mono text-slate-500 dark:text-zinc-500">
            SHOWING {filteredProjects.length} PROJECT
            {filteredProjects.length > 1 ? "S" : ""} (SWIPE OR USE ARROWS)
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              className={`p-2.5 rounded-full border transition-all cursor-pointer ${
                canScrollLeft
                  ? "bg-teal-500 text-black border-teal-400 hover:scale-105 shadow-md"
                  : "bg-slate-200 dark:bg-zinc-900/50 text-slate-400 dark:text-zinc-600 border-transparent cursor-not-allowed opacity-50"
              }`}
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              className={`p-2.5 rounded-full border transition-all cursor-pointer ${
                canScrollRight
                  ? "bg-teal-500 text-black border-teal-400 hover:scale-105 shadow-md"
                  : "bg-slate-200 dark:bg-zinc-900/50 text-slate-400 dark:text-zinc-600 border-transparent cursor-not-allowed opacity-50"
              }`}
              aria-label="Scroll right"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Interactive Left-to-Right Horizontal Carousel Container */}
        <div
          ref={sliderRef}
          onScroll={checkScroll}
          className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory py-4 px-1 no-scrollbar"
        >
          {filteredProjects.map((project, index) => {
            const isLiveApp =
              (project.demoUrl.includes("vercel.app") ||
                project.demoUrl.includes("trycloudflare.com")) &&
              project.id !== "interview-agent";

            return (
              <AnimatedSection
                key={project.id}
                animation="zoom-in"
                delay={index * 0.1}
                amount={0.15}
                className="snap-start shrink-0 w-[300px] sm:w-[350px] md:w-[380px]"
              >
                <div className="glass-card rounded-2xl border border-slate-300 dark:border-zinc-800/90 hover:border-teal-500/60 flex flex-col justify-between overflow-hidden transition-all duration-300 group shadow-md h-full">
                  <div>
                    {/* Thumbnail Banner */}
                    <div
                      className={`relative w-full aspect-[16/10] bg-gradient-to-br ${project.imagePlaceholderColor} p-5 flex flex-col justify-between overflow-hidden border-b border-slate-200 dark:border-zinc-800/80`}
                    >
                      {/* Top Tag & Status */}
                      <div className="flex items-center justify-between z-10">
                        <span className="px-2.5 py-1 rounded-md bg-black/70 backdrop-blur-md border border-white/10 text-[10px] font-mono text-teal-400 font-semibold uppercase tracking-wider">
                          {getCategoryBadge(project.category)}
                        </span>
                        {isLiveApp ? (
                          <span className="px-2 py-0.5 rounded bg-emerald-500 text-black font-bold text-[9px] font-mono animate-pulse">
                            LIVE LINK
                          </span>
                        ) : (
                          <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
                        )}
                      </div>

                      {/* Middle Visual Code snippet */}
                      <div className="my-auto z-10 py-1">
                        <div className="font-mono text-xs text-white line-clamp-1 bg-black/60 backdrop-blur-sm p-2 rounded border border-white/10">
                          <span className="text-teal-400">def</span>{" "}
                          <span className="text-emerald-300">
                            {project.id.replace(/-/g, "_")}
                          </span>
                          ():
                        </div>
                      </div>

                      {/* Bottom Info line */}
                      <div className="flex items-center justify-between z-10 text-[10px] font-mono text-zinc-300">
                        <span>
                          {isLiveApp ? "ACTIVE DEPLOYMENT" : "DEMO READY"}
                        </span>
                        <span className="flex items-center gap-1 text-teal-300">
                          <Sparkles className="w-3 h-3" />
                          AI / ML
                        </span>
                      </div>

                      {/* Pattern Overlay */}
                      <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] opacity-15 group-hover:opacity-25 transition-opacity pointer-events-none" />
                    </div>

                    {/* Card Content */}
                    <div className="p-5">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight mb-2 group-hover:text-teal-500 transition-colors line-clamp-2">
                        {project.title}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed mb-4 line-clamp-3">
                        {project.description}
                      </p>

                      {/* Tech Tags */}
                      <div className="flex flex-wrap gap-1.5 mb-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded bg-slate-100 dark:bg-zinc-900 border border-slate-300 dark:border-zinc-800 text-[10px] font-mono text-slate-700 dark:text-zinc-400"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Action Links */}
                  <div className="p-5 pt-0 border-t border-slate-200 dark:border-zinc-900/80 flex gap-2">
                    {project.id !== "interview-agent" && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-semibold transition-all shadow-sm bg-slate-900 text-white dark:bg-zinc-900 border border-slate-800 dark:border-zinc-800 dark:text-teal-400 hover:bg-teal-500 hover:text-black dark:hover:bg-teal-500 dark:hover:text-black"
                      >
                        <Globe className="w-3.5 h-3.5" />
                        <span>{isLiveApp ? "Live Demo" : "Watch Demo"}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-semibold transition-all shadow-sm bg-slate-900 text-white dark:bg-zinc-900 border border-slate-800 dark:border-zinc-800 dark:text-teal-400 hover:bg-teal-500 hover:text-black dark:hover:bg-teal-500 dark:hover:text-black"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
};
