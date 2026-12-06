import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Cpu, Layout } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const Skills = () => {
  const frontendSkills = [
    { name: "HTML", level: 95 },
    { name: "CSS", level: 90 },
    { name: "JavaScript", level: 90 },
    { name: "React", level: 88 },
    { name: "Tailwind CSS", level: 88 },
  ];

  const backendSkills = [
    { name: "Node.js", level: 80 },
    { name: "Express", level: 78 },
    { name: "RESTful APIs", level: 85 },
    { name: "MongoDB", level: 75 },
  ];

  const tools = ["Git", "GitHub", "VS Code", "Vite", "NPM", "Vercel", "Render", "Postman"];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-6xl mt-[100px] mx-auto px-6 py-8 flex flex-col gap-10"
    >
      <ScrollReveal yOffset={15}>
        <div className="text-center md:text-left">
          <h2 className="text-4xl font-extrabold tracking-tight">
            Skills & <span className="text-yellow">Technologies</span>
          </h2>
          <p className="text-gray-400 mt-2 font-light">My technical toolbox and proficiency levels.</p>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Frontend Section */}
        <ScrollReveal delay={0.1}>
          <div className="glass-panel rounded-2xl p-6 border border-white/5 flex flex-col gap-6 h-full">
            <h3 className="text-xl font-bold flex items-center gap-2.5 border-b border-white/5 pb-4">
              <Layout className="text-yellow w-5 h-5" />
              Frontend Development
            </h3>
            <div className="flex flex-col gap-4">
              {frontendSkills.map((skill) => (
                <div key={skill.name} className="flex flex-col gap-1.5">
                  <div className="flex justify-between text-sm font-medium">
                    <span className="text-gray-200">{skill.name}</span>
                    <span className="text-yellow">{skill.level}%</span>
                  </div>
                  <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
                      className="h-full bg-yellow rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Backend Section */}
        <ScrollReveal delay={0.2}>
          <div className="glass-panel rounded-2xl p-6 border border-white/5 flex flex-col gap-6 h-full">
            <h3 className="text-xl font-bold flex items-center gap-2.5 border-b border-white/5 pb-4">
              <Cpu className="text-yellow w-5 h-5" />
              Backend & Databases
            </h3>
            <div className="flex flex-col gap-4">
              {backendSkills.map((skill) => (
                <div key={skill.name} className="flex flex-col gap-1.5">
                  <div className="flex justify-between text-sm font-medium">
                    <span className="text-gray-200">{skill.name}</span>
                    <span className="text-yellow">{skill.level}%</span>
                  </div>
                  <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
                      className="h-full bg-yellow rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

      </div>

      {/* Tools & Utilities Section */}
      <ScrollReveal delay={0.3}>
        <div className="glass-panel rounded-2xl p-6 border border-white/5 flex flex-col gap-6">
          <h3 className="text-xl font-bold flex items-center gap-2.5 border-b border-white/5 pb-4">
            <Terminal className="text-yellow w-5 h-5" />
            Tools & Workflows
          </h3>
          <div className="flex flex-wrap gap-3">
            {tools.map((tool) => (
              <motion.span
                key={tool}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 bg-white/5 hover:bg-yellow hover:text-black rounded-xl border border-white/5 text-gray-300 text-sm font-semibold transition-colors duration-200 cursor-pointer"
              >
                {tool}
              </motion.span>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </motion.div>
  );
};

export default Skills;