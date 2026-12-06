import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

const Magnetic = ({ children, range = 35, className = "inline-block" }) => {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    
    // Calculate distance from mouse to center
    const distanceX = clientX - centerX;
    const distanceY = clientY - centerY;

    // Calculate magnetic pull offset
    const pullX = (distanceX / (width / 2)) * range;
    const pullY = (distanceY / (height / 2)) * range;

    setPosition({ x: pullX, y: pullY });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const springConfig = { type: "spring", stiffness: 150, damping: 15, mass: 0.1 };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={springConfig}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default Magnetic;
