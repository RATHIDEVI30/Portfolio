import React from 'react';
import { ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="py-8 relative border-t border-slate-200/50 dark:border-slate-900 bg-slate-100/10 dark:bg-darkBg">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Author / copyright */}
        <p className="text-sm text-slate-500 dark:text-slate-500 text-center sm:text-left">
          &copy; {new Date().getFullYear()} • Designed & Built by{' '}
          <span className="font-semibold text-slate-700 dark:text-slate-300">
            Rathidevi K
          </span>
        </p>

        {/* Social and back-to-top */}
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-4">
            <a
              href="https://github.com/RATHIDEVI30"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 dark:text-slate-500 hover:text-teal-400 dark:hover:text-teal-400 transition-colors"
              aria-label="GitHub"
            >
              <GithubIcon className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/rathidevi-k"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 dark:text-slate-500 hover:text-teal-400 dark:hover:text-teal-400 transition-colors"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="w-5 h-5" />
            </a>
          </div>

          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-full bg-slate-200 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-teal-400 dark:hover:text-teal-400 hover:border-teal-400/30 transition-all duration-300 shadow-sm"
            aria-label="Back to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
