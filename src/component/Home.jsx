import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import '../App.css';
import Typewriter from './Typewriter';
import Magnetic from './Magnetic';

const Home = () => {
  // Variants for terminal lines typing effect
  const codeSnippet = [
    { label: "const", text: " developer ", color: "text-blue-400" },
    { label: "=", text: " {", color: "text-white" },
    { label: "  name:", text: ' "Arun",', color: "text-yellow" },
    { label: "  role:", text: ' "Web Developer",', color: "text-yellow" },
    { label: "  major:", text: ' "Electronics & ECE",', color: "text-yellow" },
    { label: "  skills:", text: " ['React', 'Node.js', 'JS'],", color: "text-yellow" },
    { label: "  status:", text: ' "Open for Projects"', color: "text-yellow" },
    { label: "};", text: "", color: "text-white" }
  ];

  return (
    <div className="relative w-full min-h-screen flex items-center justify-center px-6 md:px-12 py-20 overflow-hidden">
      
      {/* Background Glowing Orb */}
      <div className="absolute top-1/3 right-1/4 w-[350px] h-[350px] md:w-[600px] md:h-[600px] bg-yellow/5 rounded-full blur-[100px] pointer-events-none z-0 animate-pulse" />

      <div className="z-10 max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mt-8">
        
        {/* Left Column: Hero Text */}
        <div className="lg:col-span-7 flex flex-col gap-6 text-left items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="px-3.5 py-1.5 bg-yellow/10 border border-yellow/20 rounded-full text-yellow text-xs font-bold uppercase tracking-[0.2em]"
          >
            Welcome to my portfolio
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight leading-none text-white"
          >
            Hi, I'm <span className="text-yellow">Arun</span>
          </motion.h1>

          <motion.h3
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-xl sm:text-2xl md:text-3xl font-light tracking-wide text-gray-300 min-h-[40px]"
          >
            I specialize in{' '}
            <span className="text-yellow font-semibold">
              <Typewriter 
                words={["Web Development", "React Interfaces", "ECE Engineering", "Creative Coding"]} 
                typingSpeed={80} 
                deletingSpeed={40} 
                pauseDuration={1500} 
              />
            </span>
          </motion.h3>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-lg font-light"
          >
            I build responsive, high-performance web applications and love exploring how hardware interfaces with software to solve real-world problems.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-wrap gap-4 mt-2"
          >
            <Magnetic range={25}>
              <Link to="/projects">
                <button className="transition-all duration-300 px-6 py-3 bg-yellow text-black font-extrabold text-sm rounded-full shadow-lg shadow-yellow/10 hover:shadow-yellow/25 hover:scale-105 active:scale-95 cursor-pointer">
                  View My Work
                </button>
              </Link>
            </Magnetic>
            <Magnetic range={25}>
              <Link to="/contact">
                <button className="transition-all duration-300 px-6 py-3 border border-white/10 hover:border-yellow bg-transparent text-white hover:text-yellow text-sm font-semibold rounded-full hover:scale-105 active:scale-95 cursor-pointer">
                  Contact Me
                </button>
              </Link>
            </Magnetic>
          </motion.div>
        </div>

        {/* Right Column: Animated Mock Terminal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="lg:col-span-5 w-full flex justify-center lg:justify-end"
        >
          <div className="glass-panel border border-white/10 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden font-mono text-left">
            {/* Terminal Title Bar */}
            <div className="bg-white/5 px-4 py-3 flex items-center justify-between border-b border-white/5">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-[#e03c31]/70" />
                <span className="w-3 h-3 rounded-full bg-yellow/70" />
                <span className="w-3 h-3 rounded-full bg-green-500/70" />
              </div>
              <span className="text-xs text-gray-500 select-none">profile.js</span>
              <span className="w-8" />
            </div>

            {/* Terminal Body */}
            <div className="p-6 flex flex-col gap-2.5 text-xs sm:text-sm leading-relaxed bg-[#050505]/65">
              {codeSnippet.map((line, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + idx * 0.1, duration: 0.4 }}
                  className="flex flex-wrap"
                >
                  <span className="text-gray-600 select-none w-6 shrink-0">{idx + 1}</span>
                  <span className="text-purple-400 font-bold">{line.label}</span>
                  <span className={line.color}>{line.text}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  )
}

export default Home;
