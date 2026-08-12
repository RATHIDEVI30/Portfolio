import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, Send, CheckCircle, Loader } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

const contactInfo = [
  {
    icon: <Mail className="w-6 h-6 text-violet-500" />,
    label: "Email",
    value: "rathidevikandasamy2006@gmail.com",
    href: "mailto:rathidevikandasamy2006@gmail.com"
  },
  {
    icon: <Phone className="w-6 h-6 text-teal-400" />,
    label: "Phone",
    value: "+91 9344667918",
    href: "tel:+919344667918"
  },
  {
    icon: <LinkedinIcon className="w-6 h-6 text-blue-500" />,
    label: "LinkedIn",
    value: "rathidevi-k",
    href: "https://www.linkedin.com/in/rathidevi-k"
  },
  {
    icon: <GithubIcon className="w-6 h-6 text-slate-700 dark:text-white" />,
    label: "GitHub",
    value: "RATHIDEVI30",
    href: "https://github.com/RATHIDEVI30"
  }
];

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'success'
  const [errors, setErrors] = useState({});

  const validate = () => {
    let tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = "Name is required";
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Email is invalid";
    }
    if (!formData.message.trim()) tempErrors.message = "Message is required";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear validation error when typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('sending');
    // Web3Forms direct email submission
    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || "YOUR_ACCESS_KEY"; 
    
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `New Portfolio Message from ${formData.name}`
        })
      });

      const result = await response.json();
      if (result.success) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setStatus('idle'), 4000);
      } else {
        throw new Error(result.message || "Failed to submit form");
      }
    } catch (err) {
      console.error("Web3Forms submission failed. Falling back to mailto...", err);
      // Fallback: trigger user's native email client with pre-filled details
      const mailtoLink = `mailto:rathidevikandasamy2006@gmail.com?subject=Portfolio Message from ${encodeURIComponent(formData.name)}&body=Sender Name: ${encodeURIComponent(formData.name)}%0D%0AEmail: ${encodeURIComponent(formData.email)}%0D%0A%0D%0AMessage:%0D%0A${encodeURIComponent(formData.message)}`;
      window.location.href = mailtoLink;
      
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  return (
    <section id="contact" className="py-20 relative overflow-hidden bg-slate-100/30 dark:bg-transparent">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-violet-500 to-teal-400 bg-clip-text text-transparent inline-block"
          >
            Let's Connect
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-1 w-20 bg-teal-400 mx-auto mt-2 origin-center rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto items-stretch">
          
          {/* Quick Contact Details Cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4"
          >
            {contactInfo.map((info, idx) => (
              <a
                href={info.href}
                key={idx}
                target={info.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="glass p-5 rounded-2xl border border-slate-200/50 dark:border-white/5 flex items-center gap-4 hover:shadow-md hover:border-teal-400/20 dark:hover:border-violet-500/20 transition-all duration-300 transform hover:-translate-y-1"
              >
                <span className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center shrink-0">
                  {info.icon}
                </span>
                
                <div className="overflow-hidden">
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 block uppercase tracking-wider">
                    {info.label}
                  </span>
                  <span className="text-sm font-bold text-slate-700 dark:text-slate-200 block truncate">
                    {info.value}
                  </span>
                </div>
              </a>
            ))}
          </motion.div>

          {/* Contact Form Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 flex"
          >
            <div className="glass w-full p-6 sm:p-8 rounded-3xl border border-slate-200/50 dark:border-white/5 shadow-md shadow-slate-100/50 dark:shadow-none flex flex-col justify-between">
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Name field */}
                <div className="relative">
                  <label htmlFor="name" className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider block mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border bg-white dark:bg-slate-800/80 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 outline-none transition-all duration-300 ${
                      errors.name 
                        ? 'border-red-500 bg-red-500/5 focus:border-red-500' 
                        : 'border-slate-200 dark:border-slate-600 focus:border-violet-500 dark:focus:border-violet-400 focus:ring-1 focus:ring-violet-500 dark:focus:ring-violet-400'
                    }`}
                    placeholder="Enter your name"
                  />
                  {errors.name && (
                    <span className="text-xs text-red-500 mt-1 block">{errors.name}</span>
                  )}
                </div>

                {/* Email field */}
                <div className="relative">
                  <label htmlFor="email" className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider block mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border bg-white dark:bg-slate-800/80 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 outline-none transition-all duration-300 ${
                      errors.email 
                        ? 'border-red-500 bg-red-500/5 focus:border-red-500' 
                        : 'border-slate-200 dark:border-slate-600 focus:border-violet-500 dark:focus:border-violet-400 focus:ring-1 focus:ring-violet-500 dark:focus:ring-violet-400'
                    }`}
                    placeholder="Enter your email"
                  />
                  {errors.email && (
                    <span className="text-xs text-red-500 mt-1 block">{errors.email}</span>
                  )}
                </div>

                {/* Message field */}
                <div className="relative">
                  <label htmlFor="message" className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider block mb-2">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border bg-white dark:bg-slate-800/80 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 outline-none transition-all duration-300 resize-none ${
                      errors.message 
                        ? 'border-red-500 bg-red-500/5 focus:border-red-500' 
                        : 'border-slate-200 dark:border-slate-600 focus:border-violet-500 dark:focus:border-violet-400 focus:ring-1 focus:ring-violet-500 dark:focus:ring-violet-400'
                    }`}
                    placeholder="Describe your message or opportunity..."
                  />
                  {errors.message && (
                    <span className="text-xs text-red-500 mt-1 block">{errors.message}</span>
                  )}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={status !== 'idle'}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-violet-600 to-teal-500 hover:from-violet-500 hover:to-teal-400 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-violet-500/10 hover:shadow-violet-500/20"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {status === 'idle' && (
                      <motion.span
                        key="idle"
                        className="flex items-center gap-2"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <Send className="w-4 h-4" />
                        Send Message
                      </motion.span>
                    )}
                    {status === 'sending' && (
                      <motion.span
                        key="sending"
                        className="flex items-center gap-2"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <Loader className="w-4 h-4 animate-spin" />
                        Sending...
                      </motion.span>
                    )}
                    {status === 'success' && (
                      <motion.span
                        key="success"
                        className="flex items-center gap-2 text-emerald-300"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                      >
                        <CheckCircle className="w-4 h-4" />
                        Message Sent Successfully!
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>

              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
