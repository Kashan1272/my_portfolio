import React from 'react';
import { User, Users, Cake, MapPinned, VenetianMask, BookOpenCheck, Heart, Flag, MapPin, Mail, Phone, FileText, ChevronRight } from 'lucide-react';
import { personalData } from '../data/portfolioData';
import { ProfileImage } from './ProfileImage';
import { AnimatedSection } from './AnimatedSection';

export const About: React.FC = () => {
  const personalDetails = [
    { label: "FATHER'S NAME", value: personalData.fatherName, icon: Users },
    { label: "DATE OF BIRTH", value: personalData.dateOfBirth, icon: Cake },
    { label: "DOMICILE", value: personalData.domicile, icon: MapPinned },
    { label: "GENDER", value: personalData.gender, icon: VenetianMask },
    { label: "RELIGION", value: personalData.religion, icon: BookOpenCheck },
    { label: "MARITAL STATUS", value: personalData.maritalStatus, icon: Heart },
    { label: "NATIONALITY", value: personalData.nationality, icon: Flag },
    { label: "LOCATION", value: personalData.location, icon: MapPin },
    { label: "EMAIL", value: personalData.email, icon: Mail },
    { label: "PHONE", value: personalData.phone, icon: Phone },
  ];

  return (
    <section id="about" className="py-24 relative bg-slate-100/70 dark:bg-zinc-950/60 border-t border-b border-slate-200 dark:border-zinc-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">

        {/* Section Header */}
        <AnimatedSection animation="fade-up">
          <div className="flex flex-col items-center text-center space-y-2 mb-16">
            <span className="text-xs font-mono text-teal-500 uppercase tracking-widest">// ABOUT ME</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-3">
              <User className="w-7 h-7 text-teal-500" />
              <span>About <span className="text-teal-500">Me</span></span>
            </h2>
            <p className="text-slate-600 dark:text-zinc-500 text-sm max-w-xl">
              Passionate AI Engineer merging machine intelligence with practical backend engineering.
            </p>
          </div>
        </AnimatedSection>

        {/* Content Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Profile Picture Frame with Hover Zoom & Border Glow */}
          <AnimatedSection delay={0.1} animation="fade-right" className="lg:col-span-5 flex justify-center">
            <div className="relative max-w-sm w-full group">
              <div className="absolute -inset-1 bg-gradient-to-r from-teal-500 to-emerald-400 rounded-2xl blur-md opacity-20 group-hover:opacity-50 transition-opacity duration-500" />
              <div className="relative rounded-2xl p-1 bg-white dark:bg-zinc-900 border border-slate-300 dark:border-zinc-800 shadow-xl overflow-hidden transition-all duration-500 group-hover:scale-[1.02]">
                <ProfileImage
                  src="/images/profile.png"
                  alt={personalData.name}
                  className="w-full aspect-square rounded-xl object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
          </AnimatedSection>

          {/* Text & Key Details */}
          <AnimatedSection delay={0.2} animation="fade-left" className="lg:col-span-7 space-y-6 text-left">
            <div>
              <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-teal-100 text-teal-800 border-teal-300 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800/50 border">
                {personalData.title}
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-3">
                I'm {personalData.name}
              </h3>
            </div>

            <p className="text-slate-700 dark:text-zinc-300 leading-relaxed text-base sm:text-lg font-normal text-justify">
              {personalData.bio}
            </p>

            {/* Personal Details List */}
            <div className="pt-4 border-t border-slate-300 dark:border-zinc-800/80">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                {personalDetails.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="flex items-center gap-3 py-1">
                      <Icon className="w-4 h-4 text-teal-500 shrink-0" />
                      <span className="text-xs font-mono text-slate-500 dark:text-zinc-500 shrink-0">
                        {item.label}:
                      </span>
                      <span className="text-sm font-semibold text-slate-800 dark:text-zinc-200 truncate">
                        {item.value}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Resume CTA */}
            <div className="pt-2">

              <a href={personalData.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-teal-500 text-black font-semibold text-sm hover:bg-teal-400 transition-all shadow-md shadow-teal-500/10"
              >
                <FileText className="w-4 h-4" />
                <span>View Full Resume</span>
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>

          </AnimatedSection>
        </div>

      </div>
    </section>
  );
};