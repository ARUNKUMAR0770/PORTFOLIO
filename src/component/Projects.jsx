import React, { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Github, Smartphone } from 'lucide-react'
import ScrollReveal from './ScrollReveal'
import mathquiz from '../assets/mathquiz-img.jpg'
import qrcode from '../assets/qr-code.jpg'
import passgen from '../assets/passgen.png'
import todo from '../assets/todo.jpg'
import note from '../assets/noteapp.jpeg'
import fortify from '../assets/fortify.jpg'
import shiro from '../assets/shiro.jpg'
import thirukkural from '../assets/thirukkural.jpg'

const ProjectCard = ({ project }) => {
  const cardRef = useRef(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Calculate coordinates relative to center of the card
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    
    const maxTilt = 8; // Degrees
    const rX = -(mouseY / (height / 2)) * maxTilt;
    const rY = (mouseX / (width / 2)) * maxTilt;
    
    setRotateX(rX);
    setRotateY(rY);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transformStyle: "preserve-3d" }}
      animate={{ rotateX, rotateY }}
      transition={{ type: "spring", stiffness: 350, damping: 25 }}
      className="glass-panel glass-panel-hover rounded-2xl overflow-hidden border border-white/5 flex flex-col h-full group select-none"
    >
      {/* Image Wrapper */}
      <div 
        className="relative aspect-video w-full overflow-hidden bg-black/40 border-b border-white/5"
        style={{ transform: "translateZ(20px)" }}
      >
        <img 
          src={project.image} 
          alt={project.title} 
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500" 
        />
      </div>

      {/* Content Container */}
      <div 
        className="p-6 flex flex-col flex-grow gap-4"
        style={{ transform: "translateZ(30px)" }}
      >
        <div className="flex flex-col gap-1">
          <h3 className="text-xl font-bold text-white group-hover:text-yellow transition-colors duration-200">
            {project.title}
          </h3>
          {project.period && (
            <span className="text-[11px] font-medium text-yellow/80 tracking-wide">
              {project.period}
            </span>
          )}
          <p className="text-sm text-gray-400 leading-relaxed font-light mt-1">
            {project.description}
          </p>
        </div>

        {/* Badges */}
        <div className="flex flex-wrap gap-1.5 mt-auto">
          {project.tags.map((tag) => (
            <span key={tag} className="text-[10px] uppercase font-bold tracking-wider text-yellow bg-yellow/5 border border-yellow/10 px-2 py-0.5 rounded-full">
              {tag}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 pt-2 border-t border-white/5 mt-2">
          <a 
            href={project.demoLink} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-4 py-2 bg-yellow hover:bg-yellow-400 text-black text-xs font-bold rounded-xl transition-all duration-300 shadow-md shadow-yellow/10"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Live Preview
          </a>
          {project.androidLink && (
            <a 
              href={project.androidLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-2 bg-white/5 hover:bg-white/10 text-white text-xs font-semibold rounded-xl border border-white/5 transition-all duration-300"
            >
              <Smartphone className="w-3.5 h-3.5" />
              Android App
            </a>
          )}
          {project.githubLink && (
            <a 
              href={project.githubLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-2 bg-white/5 hover:bg-white/10 text-white text-xs font-semibold rounded-xl border border-white/5 transition-all duration-300"
            >
              <Github className="w-3.5 h-3.5" />
              Code
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const ProjectGrid = ({ projects }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {projects.map((project, idx) => (
      <ScrollReveal key={project.title} delay={idx * 0.08} yOffset={25} className="h-full">
        <ProjectCard project={project} />
      </ScrollReveal>
    ))}
  </div>
);

const Projects = () => {
  const featuredProjects = [
    {
      title: "Fortify",
      description: "High-fidelity music streaming and playlist platform across web and Android featuring fast audio search, custom playlists, offline listening, and responsive playback.",
      image: fortify,
      tags: ["React", "Tailwind CSS", "Node.js", "RESTful APIs", "Android"],
      demoLink: "https://fortify-client.vercel.app/",
      androidLink: "https://fortifydownload.vercel.app/",
    },
    {
      title: "Shiro - Anime Streaming Platform",
      period: "Jul 2026 - Sep 2026",
      description: "Designed and deployed a full-featured anime streaming web platform with modern UI components. Utilized Node.js and RESTful APIs for seamless data retrieval and responsive video delivery.",
      image: shiro,
      tags: ["React", "Node.js", "RESTful APIs", "Tailwind CSS"],
      demoLink: "https://shiro-4oy4.onrender.com/",
    },
    {
      title: "Thirukkural App",
      period: "Jul 2026 - Sep 2026",
      description: "Created a web app displaying 1,330 Thirukkural couplets with meanings and search capabilities. Optimized UI performance for fast navigation across chapters and sections.",
      image: thirukkural,
      tags: ["React", "JavaScript", "Tailwind CSS", "RESTful APIs"],
      demoLink: "https://thirukural-yy1l.onrender.com/",
    }
  ];

  const learningProjects = [
    {
      title: "Note-app",
      description: "A full-stack notes taking platform featuring rich formatting, category organization, and backend database persistence.",
      image: note,
      tags: ["React", "Node.js", "Express", "MongoDB"],
      demoLink: "https://note-app-frontend-smnd.onrender.com",
      githubLink: "https://github.com/ARUNKUMAR0770/note-app-frontend",
    },
    {
      title: "Math Quiz",
      description: "An interactive educational web game designed to test speed math skills with real-time scoring and difficulty progression.",
      image: mathquiz,
      tags: ["HTML", "CSS", "JavaScript"],
      demoLink: "https://arunkumar0770.github.io/MATHROCK/",
      githubLink: "https://github.com/ARUNKUMAR0770/MATHROCK",
    },
    {
      title: "QR Code Generator",
      description: "A utility tool that generates downloadable high-definition QR codes from custom text input or web addresses.",
      image: qrcode,
      tags: ["HTML", "CSS", "JavaScript"],
      demoLink: "https://arunkumar0770.github.io/QR_CODE/",
      githubLink: "https://github.com/ARUNKUMAR0770/QR_CODE",
    },
    {
      title: "PassGenerator",
      description: "A secure password generation dashboard allowing customization of length, symbols, numbers, and case rules.",
      image: passgen,
      tags: ["HTML", "CSS", "JavaScript"],
      demoLink: "https://arunkumar0770.github.io/PASS_GEN/",
      githubLink: "https://github.com/ARUNKUMAR0770/PASS_GEN",
    },
    {
      title: "Todo App",
      description: "A minimalist todo application utilizing modern state hooks and local storage synchronization for persistence.",
      image: todo,
      tags: ["React", "Tailwind CSS"],
      demoLink: "https://arunkumar0770.github.io/TODO/",
      githubLink: "https://github.com/ARUNKUMAR0770/TODO",
    }
  ];

  return (
    <div className="max-w-6xl mt-[100px] mx-auto px-6 py-8 flex flex-col gap-16">
      {/* Featured Projects */}
      <section className="flex flex-col gap-8">
        <ScrollReveal yOffset={15}>
          <div className="text-center md:text-left">
            <h2 className="text-4xl font-extrabold tracking-tight">
              Featured <span className="text-yellow">Projects</span>
            </h2>
            <p className="text-gray-400 mt-2 font-light">Full-stack and production web applications built and deployed.</p>
          </div>
        </ScrollReveal>

        <ProjectGrid projects={featuredProjects} />
      </section>

      {/* Learning Projects */}
      <section className="flex flex-col gap-8">
        <ScrollReveal yOffset={15}>
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-extrabold tracking-tight">
              Learning <span className="text-yellow">Projects</span>
            </h2>
            <p className="text-gray-400 mt-2 font-light">Foundational web apps and experiments built while mastering core technologies.</p>
          </div>
        </ScrollReveal>

        <ProjectGrid projects={learningProjects} />
      </section>
    </div>
  )
}

export default Projects;
