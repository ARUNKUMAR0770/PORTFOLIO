import React, { useState } from "react";
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Linkedin, Mail, Phone, MapPin, CheckCircle, ExternalLink } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import Magnetic from './Magnetic';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  
  const [status, setStatus] = useState({ type: null, message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Mock send delay before opening email client
    setTimeout(() => {
      const { name, email, message } = formData;
      const recipient = "arunotk@gmail.com";
      const subject = `Portfolio Contact from ${name}`;
      const body = encodeURIComponent(`From: ${name} <${email}>\n\nMessage:\n${message}`);

      // Trigger redirect to Gmail web composer
      window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${recipient}&su=${subject}&body=${body}`, '_blank');
      
      setStatus({
        type: 'success',
        message: 'Redirecting you to Gmail to send message...'
      });
      setIsSubmitting(false);
      setFormData({ name: "", email: "", message: "" });

      // Clear toast after 5 seconds
      setTimeout(() => {
        setStatus({ type: null, message: "" });
      }, 5000);
    }, 800);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-5xl mt-[100px] mx-auto px-6 py-8 flex flex-col md:flex-row gap-10 justify-center items-stretch"
    >
      
      {/* Toast Alert */}
      <AnimatePresence>
        {status.type && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 px-5 py-3 rounded-full bg-yellow text-black font-bold shadow-xl text-sm"
          >
            <CheckCircle className="w-4 h-4 shrink-0" />
            <span>{status.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Form Card */}
      <div className="w-full md:w-1/2 flex">
        <ScrollReveal className="w-full" delay={0.1}>
          <form
            onSubmit={handleSubmit}
            className="glass-panel rounded-2xl p-6 md:p-8 flex flex-col gap-5 w-full h-full border border-white/5"
          >
            <div className="flex flex-col gap-1">
              <h2 className="text-3xl font-extrabold tracking-tight">
                Message <span className="text-yellow">Me</span>
              </h2>
              <p className="text-xs text-gray-400 font-light">Feel free to reach out for collaboration or inquiries.</p>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <label htmlFor="name" className="text-xs text-gray-300 font-semibold tracking-wide">Name</label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-yellow focus:ring-2 focus:ring-yellow/20 outline-none transition-all duration-200 text-sm"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="email" className="text-xs text-gray-300 font-semibold tracking-wide">Email</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="your.email@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-yellow focus:ring-2 focus:ring-yellow/20 outline-none transition-all duration-200 text-sm"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="message" className="text-xs text-gray-300 font-semibold tracking-wide">Message</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-yellow focus:ring-2 focus:ring-yellow/20 outline-none h-32 resize-none transition-all duration-200 text-sm"
                ></textarea>
              </div>
            </div>

            <Magnetic range={15} className="w-full">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-8 py-3 bg-yellow hover:bg-yellow-400 text-black font-extrabold text-sm rounded-xl transition-all duration-300 shadow-md shadow-yellow/10 hover:shadow-yellow/20 hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-1.5"
              >
                {isSubmitting ? 'Processing...' : 'Send Message'}
              </button>
            </Magnetic>
          </form>
        </ScrollReveal>
      </div>

      {/* Info Card */}
      <div className="w-full md:w-1/2 flex">
        <ScrollReveal className="w-full" delay={0.25}>
          <div className="glass-panel rounded-2xl p-6 md:p-8 flex flex-col gap-8 w-full h-full border border-white/5 justify-between">
            <div className="flex flex-col gap-6">
              <div>
                <h2 className="text-3xl font-extrabold tracking-tight">
                  Contact <span className="text-yellow">Details</span>
                </h2>
                <p className="text-xs text-gray-400 font-light mt-1">Direct contact pathways for swift communication.</p>
              </div>
              
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4 group">
                  <span className="p-3 bg-white/5 rounded-xl border border-white/5 text-yellow group-hover:bg-yellow group-hover:text-black transition-colors duration-300">
                    <Mail className="w-5 h-5" />
                  </span>
                  <div className="flex flex-col">
                    <span className="text-xs text-gray-400">Email Address</span>
                    <a href="mailto:arunotk@gmail.com" className="text-sm font-semibold hover:text-yellow transition-colors">arunotk@gmail.com</a>
                  </div>
                </div>

                <div className="flex items-center gap-4 group">
                  <span className="p-3 bg-white/5 rounded-xl border border-white/5 text-yellow group-hover:bg-yellow group-hover:text-black transition-colors duration-300">
                    <Phone className="w-5 h-5" />
                  </span>
                  <div className="flex flex-col">
                    <span className="text-xs text-gray-400">Phone Number</span>
                    <a href="tel:+918300872072" className="text-sm font-semibold hover:text-yellow transition-colors">+91 83008 72072</a>
                  </div>
                </div>

                <div className="flex items-center gap-4 group">
                  <span className="p-3 bg-white/5 rounded-xl border border-white/5 text-yellow group-hover:bg-yellow group-hover:text-black transition-colors duration-300">
                    <MapPin className="w-5 h-5" />
                  </span>
                  <div className="flex flex-col">
                    <span className="text-xs text-gray-400">Location</span>
                    <span className="text-sm font-semibold text-white">Madurai, Tamil Nadu, India</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 pt-6 border-t border-white/5">
              <span className="text-xs text-gray-400 font-semibold tracking-wider uppercase font-outfit">Professional Networks</span>
              <div className="flex gap-4">
                <Magnetic range={15}>
                  <a 
                    href="https://www.linkedin.com/in/arun0707/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs font-bold text-gray-300 hover:text-yellow transition-colors inline-block"
                  >
                    <Linkedin className="w-4 h-4" />
                    LinkedIn
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </Magnetic>
                <Magnetic range={15}>
                  <a 
                    href="https://github.com/ARUNKUMAR0770" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs font-bold text-gray-300 hover:text-yellow transition-colors inline-block"
                  >
                    <Github className="w-4 h-4" />
                    GitHub
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </Magnetic>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>

    </motion.div>
  );
};

export default Contact;
