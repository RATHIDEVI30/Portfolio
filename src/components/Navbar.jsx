import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Download } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Contact', href: '#contact' }
];

const Navbar = ({ theme }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Background styling changes on scroll
      setScrolled(window.scrollY > 20);

      // Section highlighters
      const sections = navLinks.map(link => document.querySelector(link.href));
      const scrollPosition = window.scrollY + 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && scrollPosition >= section.offsetTop) {
          setActiveSection(navLinks[i].href.slice(1));
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: 'smooth'
      });
    }
    setIsOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      scrolled 
        ? 'py-4 glass shadow-lg backdrop-blur-md border-b border-slate-200/50 dark:border-slate-800/60' 
        : 'py-6 bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a 
          href="#home" 
          onClick={(e) => handleClick(e, '#home')}
          className="text-xl md:text-2xl font-bold tracking-wider font-sans relative group overflow-hidden"
        >
          <span className="bg-gradient-to-r from-violet-500 to-teal-400 bg-clip-text text-transparent">
            Rathidevi K
          </span>
          <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-teal-400 transition-all duration-300 group-hover:w-full" />
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center space-x-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleClick(e, link.href)}
              className={`text-sm font-medium transition-colors duration-300 hover:text-teal-400 ${
                activeSection === link.href.slice(1)
                  ? 'text-teal-500 dark:text-teal-400 font-semibold'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {link.name}
            </a>
          ))}

          {/* Social Icons */}
          <div className="flex items-center space-x-3 border-l border-slate-200 dark:border-slate-700 pl-6">
            <a
              href="https://github.com/RATHIDEVI30"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-600 dark:text-slate-300 hover:text-teal-400 transition-colors"
              aria-label="GitHub"
            >
              <GithubIcon className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/rathidevi-k"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-600 dark:text-slate-300 hover:text-teal-400 transition-colors"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="w-5 h-5" />
            </a>
          </div>

          {/* Resume Download Button */}
          <a
            href="/resume.pdf"
            download="Rathidevi_K_Resume.pdf"
            className="flex items-center gap-2 bg-gradient-to-r from-violet-600 to-teal-500 hover:from-violet-500 hover:to-teal-400 text-white text-sm font-medium px-4 py-2 rounded-full transition-all duration-300 transform hover:scale-105 shadow-md shadow-violet-500/10"
          >
            <Download className="w-4 h-4" />
            Resume
          </a>
        </div>

        {/* Mobile Navbar controls (Toggle & Menu button) */}
        <div className="lg:hidden flex items-center space-x-4">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-slate-700 dark:text-slate-300 hover:text-teal-400 transition-colors p-2"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      {isOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[72px] p-6 glass border-b border-slate-200 dark:border-slate-800 flex flex-col space-y-4 animate-fade-in shadow-xl backdrop-blur-lg">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleClick(e, link.href)}
              className={`text-base font-medium py-2 border-b border-slate-100 dark:border-slate-800/50 hover:text-teal-400 transition-colors ${
                activeSection === link.href.slice(1)
                  ? 'text-teal-500 dark:text-teal-400 font-semibold'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {link.name}
            </a>
          ))}

          <div className="flex justify-between items-center pt-4">
            <div className="flex items-center space-x-4">
              <a
                href="https://github.com/RATHIDEVI30"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-600 dark:text-slate-300 hover:text-teal-400 transition-colors"
              >
                <GithubIcon className="w-6 h-6" />
              </a>
              <a
                href="https://www.linkedin.com/in/rathidevi-k"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-600 dark:text-slate-300 hover:text-teal-400 transition-colors"
              >
                <LinkedinIcon className="w-6 h-6" />
              </a>
            </div>

            <a
              href="/resume.pdf"
              download="Rathidevi_K_Resume.pdf"
              className="flex items-center gap-2 bg-gradient-to-r from-violet-600 to-teal-500 hover:from-violet-500 hover:to-teal-400 text-white text-sm font-medium px-5 py-2.5 rounded-full transition-all duration-300"
            >
              <Download className="w-4 h-4" />
              Resume
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
