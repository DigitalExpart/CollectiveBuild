import React, { useEffect, useRef, useState } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseVx: number;
  baseVy: number;
  targetX: number;
  targetY: number;
  size: number;
  color: string;
  type: 'primary' | 'secondary' | 'tertiary';
  element?: HTMLDivElement;
  isGathering: boolean;
}

const colors = {
  primary: '#dc2626',   // Red
  secondary: '#2563eb', // Blue
  tertiary: '#059669'   // Green
};

export function GlobalParticleSystem() {
  const containerRef = useRef<HTMLDivElement>(null);
  const particleContainerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number>();
  const gatherIntervalRef = useRef<NodeJS.Timeout>();
  const particlesRef = useRef<Particle[]>([]);
  const dimensionsRef = useRef({ width: 0, height: 0 });
  const [isInitialized, setIsInitialized] = useState(false);
  const [isGathering, setIsGathering] = useState(false);

  // Initialize dimensions
  useEffect(() => {
    const updateDimensions = () => {
      dimensionsRef.current = {
        width: window.innerWidth,
        height: window.innerHeight
      };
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
      
      for (let i = 0; i < 60; i++) {
        const types: Array<'primary' | 'secondary' | 'tertiary'> = ['primary', 'secondary', 'tertiary'];
        const type = types[i % 3];
        const color = colors[type];
        
        // Create DOM element with larger size
        const element = document.createElement('div');
        element.className = 'absolute rounded-full pointer-events-none transition-all duration-1000 ease-in-out';
        element.style.width = '12px';  // Doubled size
        element.style.height = '12px'; // Doubled size
        element.style.backgroundColor = color;
        element.style.opacity = '0.8';
        element.style.zIndex = '5';
        element.style.boxShadow = `0 0 10px ${color}40`;
        particleContainerRef.current.appendChild(element);
        
        const baseVx = (Math.random() - 0.5) * 1.2;
        const baseVy = (Math.random() - 0.5) * 1.2;
        
        const particle: Particle = {
          id: i,
          type,
          x: Math.random() * width,
          y: Math.random() * height,
          vx: baseVx,
          vy: baseVy,
          baseVx,
          baseVy,
          targetX: width / 2,
          targetY: height / 2,
          size: Math.random() * 3 + 8,
          color,
          element,
          isGathering: false
        };
        
        particles.push(particle);
      }
      
      particlesRef.current = particles;
      setIsInitialized(true);
    }
  }, [isInitialized]);

  // Gathering cycle every 10 seconds
  useEffect(() => {
    if (!isInitialized) return;

    const startGatherCycle = () => {
      setIsGathering(true);
      const { width, height } = dimensionsRef.current;

      // Set gathering targets for all particles
      particlesRef.current.forEach(particle => {
        particle.isGathering = true;
        particle.targetX = width / 2 + (Math.random() - 0.5) * 150;
        particle.targetY = height / 2 + (Math.random() - 0.5) * 150;
      });

      // After 3 seconds, release them back to normal movement
      setTimeout(() => {
        setIsGathering(false);
        particlesRef.current.forEach(particle => {
          particle.isGathering = false;
          particle.vx = particle.baseVx;
          particle.vy = particle.baseVy;
        });
      }, 3000);
    };

    // Start immediately, then every 10 seconds
    startGatherCycle();
    gatherIntervalRef.current = setInterval(startGatherCycle, 10000);

    return () => {
      if (gatherIntervalRef.current) {
        clearInterval(gatherIntervalRef.current);
      }
    };
  }, [isInitialized]);

  // Animation loop
  useEffect(() => {
    if (!isInitialized) return;
    
    const animate = () => {
      const particles = particlesRef.current;
      const { width, height } = dimensionsRef.current;
      
      particles.forEach(particle => {
        if (!particle.element) return;
        
        if (particle.isGathering) {
          // Move towards center target
          const dx = particle.targetX - particle.x;
          const dy = particle.targetY - particle.y;
          
          particle.vx = dx * 0.05;
          particle.vy = dy * 0.05;
          
          // Update visual style during gathering
          particle.element.style.opacity = '1';
          particle.element.style.transform = 'scale(1.2)';
          particle.element.style.boxShadow = `0 0 20px ${particle.color}80`;
        } else {
          // Normal movement
          particle.element.style.opacity = '0.8';
          particle.element.style.transform = 'scale(1)';
          particle.element.style.boxShadow = `0 0 10px ${particle.color}40`;
        }
        
        // Update position
        particle.x += particle.vx;
        particle.y += particle.vy;
        
        // Bounce off edges (only during normal movement)
        if (!particle.isGathering) {
          if (particle.x <= 6 || particle.x >= width - 6) {
            particle.vx *= -1;
            particle.baseVx *= -1;
            particle.x = Math.max(6, Math.min(width - 6, particle.x));
          }
          if (particle.y <= 6 || particle.y >= height - 6) {
            particle.vy *= -1;
            particle.baseVy *= -1;
            particle.y = Math.max(6, Math.min(height - 6, particle.y));
          }
        }
        
        // Update DOM element
        particle.element.style.left = `${particle.x - 6}px`;
        particle.element.style.top = `${particle.y - 6}px`;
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

  useEffect(() => {
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      if (gatherIntervalRef.current) {
        clearInterval(gatherIntervalRef.current);
      }
      if (particleContainerRef.current) {
        particleContainerRef.current.innerHTML = '';
      }
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ zIndex: 0 }}
    >
      <div ref={particleContainerRef} className="absolute inset-0" />
    </div>
  );
}