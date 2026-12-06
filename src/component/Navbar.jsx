import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Magnetic from './Magnetic';

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Projects', path: '/projects' },
    { name: 'Skills', path: '/skills' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <nav 
        className={`fixed left-1/2 -translate-x-1/2 w-[92%] max-w-5xl z-40 rounded-full transition-all duration-500 shadow-xl ${
          isScrolled 
            ? 'top-2 py-2.5 bg-black/75 backdrop-blur-xl border border-white/10' 
            : 'top-5 py-4 bg-transparent border border-white/0 shadow-none'
        }`}
      >
        <div className="flex justify-between items-center px-6 md:px-8">
          <Magnetic range={15}>
            <Link to="/" className="text-yellow text-xl md:text-2xl font-black tracking-tighter hover:scale-105 transition-transform duration-200 inline-block">
              Arun<span className="text-white">.</span>
            </Link>
          </Magnetic>
          
          {/* Desktop Nav Links */}
          <div className="hidden sm:flex gap-6 items-center">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Magnetic key={link.path} range={18}>
                  <Link
                    to={link.path}
                    className={`text-sm font-semibold tracking-wide relative py-1 px-1.5 transition-colors duration-300 inline-block ${
                      isActive ? 'text-yellow' : 'text-gray-300 hover:text-white'
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-yellow"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                </Magnetic>
              );
            })}
          </div>

          {/* Mobile hamburger menu toggle */}
          <Magnetic range={15}>
            <button
              className="sm:hidden text-white hover:text-yellow transition-colors cursor-pointer inline-block"
              onClick={() => setShowMenu(true)}
              aria-label="Toggle Menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </Magnetic>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {showMenu && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/95 z-50 flex flex-col justify-center items-center gap-8"
          >
            <button
              className="absolute top-6 right-6 text-white hover:text-yellow transition-colors cursor-pointer"
              onClick={() => setShowMenu(false)}
              aria-label="Close Menu"
            >
              <X className="w-8 h-8" />
            </button>

            {navLinks.map((link, idx) => {
              const isActive = location.pathname === link.path;
              return (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <Link
                    to={link.path}
                    onClick={() => setShowMenu(false)}
                    className={`text-2xl font-bold tracking-wider hover:text-yellow transition-colors ${
                      isActive ? 'text-yellow' : 'text-white'
                    }`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar;
