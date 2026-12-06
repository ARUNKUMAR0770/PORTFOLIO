import React from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, GraduationCap, Calendar, MapPin } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import Magnetic from './Magnetic';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6 } }
  };

  const educationHistory = [
    {
      type: "Higher Education",
      institution: "Vaigai College of Engineering, Madurai",
      period: "2025 - 2029",
      details: "B.E. in Electronics and Communication Engineering",
      extra: "CGPA: 8.9 • 100% Merit Tuition Fee Scholarship",
      isCurrent: true,
    },
    {
      type: "High Schooling",
      institution: "Setupathi Higher Secondary School, Madurai",
      period: "2023 - 2025",
      details: "Higher Secondary Education",
      extra: "Board Exam Score: 91.3%",
      isCurrent: false,
    },
    {
      type: "Secondary Schooling",
      institution: "Government Boys Higher Secondary School, Othakadai, Madurai",
      period: "2018 - 2023",
      details: "Secondary School Education",
      extra: "Completed with strong academic foundation",
      isCurrent: false,
    },
  ];

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-5xl mt-[100px] mx-auto px-6 py-8 flex flex-col md:flex-row gap-12 items-start"
    >
      {/* Profile Column */}
      <motion.div variants={itemVariants} className="w-full md:w-[40%] flex flex-col gap-6 md:sticky md:top-[100px]">
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
          About <span className="text-yellow">Me</span>
        </h2>
        
        <ScrollReveal delay={0.1}>
          <div className="glass-panel rounded-2xl p-6 relative overflow-hidden group border border-white/5">
            <div className="absolute top-0 left-0 w-1.5 h-full bg-yellow" />
            <p className="text-base text-gray-300 leading-relaxed font-light">
              I'm <span className="text-yellow font-semibold">Arun</span>, an Electronics and Communication Engineering undergraduate and a passionate web developer. 
              I love problem-solving and translating complex engineering concepts into simple, elegant digital applications.
            </p>
            <p className="text-base text-gray-300 leading-relaxed font-light mt-4">
              I strive to build highly interactive, user-focused web layouts and am constantly exploring the intersections of hardware systems and software technologies.
            </p>
          </div>
        </ScrollReveal>

        {/* Social Badges */}
        <div className="flex gap-4 items-center pl-1">
          <Magnetic range={20}>
            <a 
              href="https://www.linkedin.com/in/arun0707/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-center bg-white/5 hover:bg-yellow text-white hover:text-black p-3.5 rounded-full transition-all duration-300 border border-white/5 hover:scale-110 active:scale-95 inline-block"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </Magnetic>
          <Magnetic range={20}>
            <a 
              href="https://github.com/ARUNKUMAR0770" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-center bg-white/5 hover:bg-yellow text-white hover:text-black p-3.5 rounded-full transition-all duration-300 border border-white/5 hover:scale-110 active:scale-95 inline-block"
              aria-label="GitHub Profile"
            >
              <Github className="w-5 h-5" />
            </a>
          </Magnetic>
          <Magnetic range={20}>
            <a 
              href="mailto:arunotk@gmail.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-center bg-white/5 hover:bg-yellow text-white hover:text-black p-3.5 rounded-full transition-all duration-300 border border-white/5 hover:scale-110 active:scale-95 inline-block"
              aria-label="Send Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </Magnetic>
        </div>
      </motion.div>

      {/* Education Timeline Column */}
      <motion.div variants={itemVariants} className="w-full md:w-[60%] flex flex-col gap-6">
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight flex items-center gap-3">
          <GraduationCap className="text-yellow w-7 h-7 md:w-8 md:h-8" />
          Education
        </h2>

        {/* Vertical visual timeline */}
        <div className="relative border-l-2 border-white/10 pl-6 ml-3 md:ml-4 flex flex-col gap-8 mt-2">
          {educationHistory.map((edu, index) => (
            <ScrollReveal key={index} delay={index * 0.1} yOffset={25}>
              <div className="relative group">
                {/* Timeline marker node */}
                <span className={`absolute -left-[31px] md:-left-[33px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 transition-colors duration-300 ${
                  edu.isCurrent 
                    ? "bg-yellow border-yellow ring-4 ring-yellow/20" 
                    : "bg-black border-white/20 group-hover:border-yellow"
                }`} />

                <div className="glass-panel glass-panel-hover p-6 rounded-2xl border border-white/5 flex flex-col gap-2">
                  <span className="text-xs text-yellow font-extrabold uppercase tracking-widest font-outfit">
                    {edu.type}
                  </span>
                  
                  <h3 className="text-lg md:text-xl font-bold text-white group-hover:text-yellow transition-colors duration-200">
                    {edu.institution}
                  </h3>
                  
                  <div className="flex flex-wrap gap-4 text-xs text-gray-400 mt-1">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {edu.period}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      Madurai, TN, India
                    </span>
                  </div>
                  
                  <p className="text-sm text-gray-300 mt-2 font-light">
                    {edu.details}
                  </p>
                  
                  {edu.extra && (
                    <span className="text-xs text-yellow/80 bg-yellow/5 self-start px-2.5 py-1 rounded-full border border-yellow/10 mt-1">
                      {edu.extra}
                    </span>
                  )}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default About;
