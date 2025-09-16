import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  type: 'red' | 'blue' | 'green';
  element?: HTMLDivElement;
}

const colors = {
  red: '#dc2626',    // Red
  blue: '#2563eb',   // Blue  
  green: '#059669'   // Green
};

export function BuildAnythingAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);
  const particleContainerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number>();
  const particlesRef = useRef<Particle[]>([]);
  const dimensionsRef = useRef({ width: 0, height: 0 });
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize dimensions
  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        dimensionsRef.current = { width: rect.width, height: rect.height };
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  // Initialize particles
  useEffect(() => {
    if (dimensionsRef.current.width > 0 && !isInitialized && particleContainerRef.current) {
      const particles: Particle[] = [];
      const { width, height } = dimensionsRef.current;
      
      for (let i = 0; i < 45; i++) {
        const types: Array<'red' | 'blue' | 'green'> = ['red', 'blue', 'green'];
        const type = types[i % 3];
        const color = colors[type];
        
        // Create DOM element
        const element = document.createElement('div');
        element.className = 'absolute rounded-full pointer-events-none transition-all duration-300 ease-out';
        element.style.width = '10px';
        element.style.height = '10px';
        element.style.backgroundColor = color;
        element.style.opacity = '0.9';
        element.style.boxShadow = `0 0 15px ${color}60, 0 0 5px ${color}80`;
        element.style.zIndex = '15';
        element.style.border = `1px solid ${color}`;
        particleContainerRef.current.appendChild(element);
        
        const particle: Particle = {
          id: i,
          type,
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 3,
          vy: (Math.random() - 0.5) * 3,
          size: Math.random() * 2 + 6,
          color,
          element
        };
        
        particles.push(particle);
      }
      
      particlesRef.current = particles;
      setIsInitialized(true);
    }
  }, [isInitialized]);

  // Animation loop
  useEffect(() => {
    if (!isInitialized) return;
    
    const animate = () => {
      const particles = particlesRef.current;
      const { width, height } = dimensionsRef.current;
      
      particles.forEach(particle => {
        if (!particle.element) return;
        
        // Update position
        particle.x += particle.vx;
        particle.y += particle.vy;
        
        // Bounce off edges
        if (particle.x <= 4 || particle.x >= width - 4) {
          particle.vx *= -1;
          particle.x = Math.max(4, Math.min(width - 4, particle.x));
        }
        if (particle.y <= 4 || particle.y >= height - 4) {
          particle.vy *= -1;
          particle.y = Math.max(4, Math.min(height - 4, particle.y));
        }
        
        // Add subtle floating animation
        const time = Date.now() * 0.001;
        const floatX = Math.sin(time + particle.id * 0.5) * 1;
        const floatY = Math.cos(time + particle.id * 0.3) * 1;
        
        // Update DOM element
        particle.element.style.left = `${particle.x + floatX}px`;
        particle.element.style.top = `${particle.y + floatY}px`;
      });
      
      animationRef.current = requestAnimationFrame(animate);
    };
    
    animationRef.current = requestAnimationFrame(animate);
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isInitialized]);

  // Cleanup
  useEffect(() => {
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      if (particleContainerRef.current) {
        particleContainerRef.current.innerHTML = '';
      }
    };
  }, []);

  const generateSpiralPath = () => {
    const { width, height } = dimensionsRef.current;
    const centerX = width / 2;
    const centerY = height - 150;
    const radius = 80;
    const turns = 1.5;
    const points: string[] = [];
    
    for (let i = 0; i <= 100; i++) {
      const angle = (i / 100) * turns * 2 * Math.PI;
      const r = radius * (1 - i / 100 * 0.7);
      const x = centerX + r * Math.cos(angle);
      const y = centerY + r * Math.sin(angle);
      points.push(i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`);
    }
    
    return points.join(' ');
  };

  return (
    <div 
      ref={containerRef}
      className="absolute inset-0 overflow-hidden"
    >
      {/* Particle container */}
      <div ref={particleContainerRef} className="absolute inset-0" />

      {/* Elegant spiral for visual interest */}
      <svg className="absolute inset-0 pointer-events-none" width="100%" height="100%">
        <motion.path
          d={generateSpiralPath()}
          fill="none"
          stroke="#000000"
          strokeWidth="1"
          opacity="0.08"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ 
            duration: 12, 
            repeat: Infinity, 
            ease: "linear",
            repeatType: "loop"
          }}
        />
      </svg>
      
      {/* Concept label with RGB indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm border border-gray-200 rounded-lg px-5 py-3 shadow-sm"
      >
        <div className="flex items-center space-x-3">
          <div className="flex space-x-1">
            <div className="w-2 h-2 rounded-full bg-red-600" />
            <div className="w-2 h-2 rounded-full bg-blue-600" />
            <div className="w-2 h-2 rounded-full bg-green-600" />
          </div>
          <span className="text-gray-900 text-sm font-medium">
            Collective Intelligence
          </span>
        </div>
      </motion.div>
      
      {/* Interaction hint */}
      <div className="absolute bottom-6 right-6 text-gray-400 text-xs">
        RGB Collective Particles
      </div>
    </div>
  );
}