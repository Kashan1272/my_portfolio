import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, MessageCircle, Check } from 'lucide-react';
import { personalData } from '../data/portfolioData';
import { FaLinkedin} from "react-icons/fa6";
import { AnimatedSection } from './AnimatedSection';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const whatsappMessage = `*New Portfolio Contact*\n\n*Name:* ${formData.name}\n*Email:* ${formData.email}\n*Phone:* ${formData.phone}\n*Message:* ${formData.message}`;
    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappURL = `https://wa.me/${personalData.whatsappNumber}?text=${encodedMessage}`;

    window.open(whatsappURL, '_blank');
    setSubmitted(true);
    setFormData({ name: '', email: '', phone: '', message: '' });

    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-24 relative bg-slate-100/70 dark:bg-zinc-950/60 border-t border-slate-200 dark:border-zinc-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Header */}
        <AnimatedSection animation="fade-up">
          <div className="section-head flex flex-col items-center text-center space-y-2 mb-16">
            <span className="text-xs font-mono text-teal-500 uppercase tracking-widest">// GET IN TOUCH</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-3">
              <MessageSquare className="w-7 h-7 text-teal-500" />
              <span>Get in <span className="text-teal-500">Touch</span></span>
            </h2>
            <div className="section-rule" aria-hidden="true" />
            <p className="text-slate-600 dark:text-zinc-500 text-sm max-w-xl">
              Have an exciting AI/ML project or job opportunity? Let's build something intelligent together.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
          
          {/* Direct Contact Info Sidebar */}
          <AnimatedSection delay={0.1} animation="fade-right" className="lg:col-span-5 space-y-6">
            <div className="glass-card rounded-2xl p-8 border border-slate-300 dark:border-zinc-800/80 space-y-6 shadow-sm">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight pb-4 border-b border-slate-200 dark:border-zinc-800">
                Contact Information
              </h3>

              <div className="space-y-5">
                
                <a  href={`tel:${personalData.phone.replace(/\s+/g, '')}`}
                  className="flex items-start gap-4 p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-zinc-900/80 transition-colors group"
                >
                  <div className="p-3 rounded-lg bg-slate-100 dark:bg-zinc-900 border border-slate-300 dark:border-zinc-800 text-teal-500 group-hover:bg-teal-500 group-hover:text-black transition-all">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-slate-500 dark:text-zinc-500 block">PHONE / WHATSAPP</span>
                    <span className="text-sm font-semibold text-slate-800 dark:text-zinc-200 group-hover:text-teal-500 transition-colors">
                      {personalData.phone}
                    </span>
                  </div>
                </a>

                
                 <a href={`mailto:${personalData.email}`}
                  className="flex items-start gap-4 p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-zinc-900/80 transition-colors group"
                >
                  <div className="p-3 rounded-lg bg-slate-100 dark:bg-zinc-900 border border-slate-300 dark:border-zinc-800 text-teal-500 group-hover:bg-teal-500 group-hover:text-black transition-all">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-slate-500 dark:text-zinc-500 block">EMAIL ADDRESS</span>
                    <span className="text-sm font-semibold text-slate-800 dark:text-zinc-200 group-hover:text-teal-500 transition-colors break-all">
                      {personalData.email}
                    </span>
                  </div>
                </a>

                <div className="flex items-start gap-4 p-3 rounded-xl">
                  <div className="p-3 rounded-lg bg-slate-100 dark:bg-zinc-900 border border-slate-300 dark:border-zinc-800 text-teal-500">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-slate-500 dark:text-zinc-500 block">LOCATION</span>
                    <span className="text-sm font-semibold text-slate-800 dark:text-zinc-200 ">
                      {personalData.location}
                    </span>
                  </div>
                </div>
              </div>

              {/* Direct LinkedIn Action Badge */}
              <div className="pt-4 border-t border-slate-200 dark:border-zinc-800">
                <a 
                  href={personalData.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl bg-teal-500 text-black font-bold text-sm hover:bg-teal-400 transition-all shadow-md shadow-teal-500/10"
                >
                  <FaLinkedin className="w-4 h-4" />
                  <span>Connect on LinkedIn</span>
                </a>
              </div>

            </div>
          </AnimatedSection>

          {/* Contact Form */}
          <AnimatedSection delay={0.2} animation="fade-left" className="lg:col-span-7">
            <div className="glass-card rounded-2xl p-8 border border-slate-300 dark:border-zinc-800/80 shadow-sm">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight mb-6">
                Send a Message
              </h3>

              {submitted && (
                <div className="mb-6 p-4 rounded-xl bg-teal-50 dark:bg-teal-950/80 border border-teal-300 dark:border-teal-800 text-teal-800 dark:text-teal-200 text-sm flex items-center gap-3">
                  <Check className="w-5 h-5 text-teal-500 shrink-0" />
                  <span>Opening WhatsApp with your formatted message! Thank you for reaching out.</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-slate-600 dark:text-zinc-400 mb-1.5">YOUR NAME</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="John Doe"
                      className="w-full bg-slate-100 dark:bg-zinc-900 border border-slate-300 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-600 dark:text-zinc-400 mb-1.5">YOUR EMAIL</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="john@example.com"
                      className="w-full bg-slate-100 dark:bg-zinc-900 border border-slate-300 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-600 dark:text-zinc-400 mb-1.5">PHONE NUMBER (OPTIONAL)</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+1 234 567 890"
                    className="w-full bg-slate-100 dark:bg-zinc-900 border border-slate-300 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-600 dark:text-zinc-400 mb-1.5">YOUR MESSAGE</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Hello Kashan, I would like to discuss..."
                    className="w-full bg-slate-100 dark:bg-zinc-900 border border-slate-300 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-slate-900 text-white dark:bg-zinc-100 dark:text-black font-semibold text-sm hover:bg-teal-500 hover:text-black transition-all shadow-md cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message via WhatsApp</span>
                </button>
              </form>
            </div>
          </AnimatedSection>

        </div>

      </div>
    </section>
  );
};