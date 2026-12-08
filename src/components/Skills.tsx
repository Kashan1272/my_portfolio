import React from 'react';
import {
  Server, Brain, BarChart3, Eye, Bot,
  Layers, Plug, Code2, Network, Bug,
  GitFork, Activity, CheckCircle2, Cpu, Boxes, Flame, LineChart,
  Binary, Table, AreaChart, Camera, Crosshair, Image, MessageSquareText,
  Wand2, BookOpen, Wrench, Mail, MessageCircle, Laptop,
  Globe, LayoutDashboard, Rocket
} from 'lucide-react';
import { skillGroups } from '../data/portfolioData';
import { AnimatedSection } from './AnimatedSection';

// Helper icon mapper
const getIcon = (iconName: string, className: string = 'w-4 h-4') => {
  const props = { className };
  switch (iconName) {
    case 'Server': return <Server {...props} />;
    case 'Brain': return <Brain {...props} />;
    case 'BarChart3': return <BarChart3 {...props} />;
    case 'Eye': return <Eye {...props} />;
    case 'Bot': return <Bot {...props} />;
    case 'Layers': return <Layers {...props} />;
    case 'Plug': return <Plug {...props} />;
    case 'Code2': return <Code2 {...props} />;
    case 'Network': return <Network {...props} />;
    case 'Bug': return <Bug {...props} />;
    case 'GitFork': return <GitFork {...props} />;
    case 'Activity': return <Activity {...props} />;
    case 'CheckCircle2': return <CheckCircle2 {...props} />;
    case 'Cpu': return <Cpu {...props} />;
    case 'Boxes': return <Boxes {...props} />;
    case 'Flame': return <Flame {...props} />;
    case 'LineChart': return <LineChart {...props} />;
    case 'Binary': return <Binary {...props} />;
    case 'Table': return <Table {...props} />;
    case 'AreaChart': return <AreaChart {...props} />;
    case 'Camera': return <Camera {...props} />;
    case 'Crosshair': return <Crosshair {...props} />;
    case 'Image': return <Image {...props} />;
    case 'MessageSquareText': return <MessageSquareText {...props} />;
    case 'Wand2': return <Wand2 {...props} />;
    case 'BookOpen': return <BookOpen {...props} />;
    case 'Wrench': return <Wrench {...props} />;
    case 'Mail': return <Mail {...props} />;
    case 'MessageCircle': return <MessageCircle {...props} />;
    case 'Globe': return <Globe {...props} />;
    case 'LayoutDashboard': return <LayoutDashboard {...props} />;
    case 'Rocket': return <Rocket {...props} />;
    default: return <Cpu {...props} />;
  }
};

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 relative bg-slate-50 dark:bg-zinc-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <AnimatedSection animation="fade-up">
          <div className="section-head flex flex-col items-center text-center space-y-2 mb-16">
            <span className="text-xs font-mono text-teal-500 uppercase tracking-widest">// TECH STACK</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-3">
              <Laptop className="w-7 h-7 text-teal-500" />
              <span>Skills & <span className="text-teal-500">Abilities</span></span>
            </h2>
            <div className="section-rule" aria-hidden="true" />
            <p className="text-slate-600 dark:text-zinc-500 text-sm max-w-xl">
              Core Technical domains spanning Machine Learning, Computer Vision, Backend Systems & Automation.
            </p>
          </div>
        </AnimatedSection>

        {/* Skill Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group, index) => (
            <AnimatedSection
              key={group.category}
              animation="zoom-in"
              delay={(index % 3) * 0.1}
              amount={0.15}
            >
              <div className="glass-card rounded-2xl p-6 flex flex-col justify-between border border-slate-300 dark:border-zinc-800/80 hover:border-teal-500/50 transition-all group shadow-sm h-full">
                {/* Category Header */}
                <div>
                  <div className="flex items-center gap-3 pb-4 mb-5 border-b border-slate-200 dark:border-zinc-800/80">
                    <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-zinc-900 border border-slate-300 dark:border-zinc-800 text-teal-500 group-hover:scale-110 transition-all">
                      {getIcon(group.icon, 'w-5 h-5')}
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
                      {group.category}
                    </h3>
                  </div>

                  {/* Skill Pills */}
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-slate-100 dark:bg-zinc-900/90 border border-slate-300 dark:border-zinc-800 text-xs font-mono text-slate-700 dark:text-zinc-300 hover:text-teal-500 hover:border-teal-500/50 transition-all"
                      >
                        <span className="text-teal-500">{getIcon(skill.icon, 'w-3.5 h-3.5')}</span>
                        <span>{skill.name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Subtle Indicator */}
                <div className="mt-6 pt-3 border-t border-slate-200 dark:border-zinc-900/80 flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-zinc-500">
                  <span>{group.skills.length} MODULES</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-500/60" />
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

      </div>
    </section>
  );
};