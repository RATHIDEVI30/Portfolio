import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, ArrowRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

const roles = [
  "CSE Student",
  "Full-Stack Developer",
  "UI/UX Explorer"
];

const getArticle = (phrase) => (/^[aeiouAEIOU]/.test(phrase.trim()) ? 'an' : 'a');

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const currentRole = roles[roleIndex];

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  const handleScrollTo = (id) => {
    const target = document.querySelector(id);
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-28 pb-16 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center w-full">
        
        <motion.div 
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 flex flex-col justify-center text-left space-y-6 order-2 lg:order-1"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-violet-500/30 dark:border-violet-400/25 bg-violet-500/10 dark:bg-violet-500/15 text-violet-600 dark:text-violet-300 text-xs font-medium uppercase tracking-wider font-mono w-fit">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
            Open to Opportunities
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-slate-800 dark:text-white leading-tight">
            Hi, I'm <span className="text-gradient">Rathidevi K</span>
          </h1>

          <p className="text-xl sm:text-2xl md:text-3xl leading-snug text-slate-600 dark:text-slate-300 font-normal">
            I am {getArticle(currentRole)}{' '}
            <span
              key={currentRole}
              className="font-semibold text-violet-600 dark:text-teal-400 role-fade-in"
            >
              {currentRole}
            </span>
          </p>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
            B.E. Computer Science student focused on building clean, user-centered web applications.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 text-sm text-slate-600 dark:text-slate-400 pt-1 font-mono">
            <a href="mailto:rathidevikandasamy2006@gmail.com" className="flex items-center gap-2.5 hover:text-teal-400 transition-colors">
              <Mail className="w-4 h-4 text-violet-400 shrink-0" />
              rathidevikandasamy2006@gmail.com
            </a>
            <a href="tel:+919344667918" className="flex items-center gap-2.5 hover:text-teal-400 transition-colors">
              <Phone className="w-4 h-4 text-teal-400 shrink-0" />
              +91 9344667918
            </a>
          </div>

          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={() => handleScrollTo('#projects')}
              className="group flex items-center gap-2 bg-gradient-to-r from-violet-600 to-teal-500 hover:from-violet-500 hover:to-teal-400 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300 shadow-md shadow-violet-500/15"
            >
              View Projects
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => handleScrollTo('#contact')}
              className="flex items-center justify-center font-semibold px-6 py-3 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-teal-500 hover:text-teal-400 transition-all duration-300"
            >
              Contact Me
            </button>
          </div>

          <div className="flex items-center space-x-3 pt-4">
            <a
              href="https://github.com/RATHIDEVI30"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-teal-400 hover:text-teal-400 text-slate-500 dark:text-slate-400 transition-all duration-300"
              aria-label="GitHub"
            >
              <GithubIcon className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/rathidevi-k"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-teal-400 hover:text-teal-400 text-slate-500 dark:text-slate-400 transition-all duration-300"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="w-5 h-5" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="lg:col-span-5 flex justify-center items-center order-1 lg:order-2"
        >
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border border-violet-500/20 dark:border-violet-500/25" />
            <div className="absolute inset-4 rounded-full border border-teal-400/20 dark:border-teal-400/25" />
            <div className="absolute inset-8 rounded-full bg-gradient-to-tr from-violet-500/5 to-teal-400/5 blur-2xl" />

            <div className="absolute inset-8 rounded-full overflow-hidden border-2 border-slate-200 dark:border-slate-700 shadow-xl dark:shadow-violet-500/5">
              <img
                src="/profile.jpg"
                alt="Rathidevi K Profile"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                onError={(e) => {
                  e.target.src = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=688&auto=format&fit=crop";
                }}
              />
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
