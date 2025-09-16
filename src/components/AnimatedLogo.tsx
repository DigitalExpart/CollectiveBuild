import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

interface LogoParticle {
  id: number;
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  color: string;
  size: number;
  delay: number;
}

const colors = {
  primary: '#dc2626',   // Red
  secondary: '#2563eb', // Blue
  tertiary: '#059669'   // Green
};

// Define the logo pattern - abstract collective intelligence symbol
const logoPattern = [
  // Center cluster (collective core)
  { x: 0.5, y: 0.5, color: 'primary' },
  { x: 0.48, y: 0.48, color: 'primary' },
  { x: 0.52, y: 0.52, color: 'primary' },
  { x: 0.48, y: 0.52, color: 'secondary' },
  { x: 0.52, y: 0.48, color: 'secondary' },
  
  // Outer ring (community)
  { x: 0.3, y: 0.5, color: 'tertiary' },
  { x: 0.7, y: 0.5, color: 'tertiary' },
  { x: 0.5, y: 0.3, color: 'tertiary' },
  { x: 0.5, y: 0.7, color: 'tertiary' },
  
  // Diagonal connections (intelligence flow)
  { x: 0.35, y: 0.35, color: 'secondary' },
  { x: 0.65, y: 0.65, color: 'secondary' },
  { x: 0.65, y: 0.35, color: 'secondary' },
  { x: 0.35, y: 0.65, color: 'secondary' },
  
  // Extended network nodes
  { x: 0.2, y: 0.3, color: 'tertiary' },
  { x: 0.8, y: 0.3, color: 'tertiary' },
  { x: 0.2, y: 0.7, color: 'tertiary' },
  { x: 0.8, y: 0.7, color: 'tertiary' },
  
  // Additional connectors
  { x: 0.4, y: 0.2, color: 'secondary' },
  { x: 0.6, y: 0.2, color: 'secondary' },
  { x: 0.4, y: 0.8, color: 'secondary' },
  { x: 0.6, y: 0.8, color: 'secondary' },
];

interface AnimatedLogoProps {
  size?: number;
  className?: string;
}

export function AnimatedLogo({ size = 40, className = '' }: AnimatedLogoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const particleContainerRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<LogoParticle[]>([]);
  const animationRef = useRef<number>();
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize particles
  useEffect(() => {
    if (!isInitialized && particleContainerRef.current) {
      const particles: LogoParticle[] = [];
      
      logoPattern.forEach((point, index) => {
        const element = document.createElement('div');
        element.className = 'absolute rounded-full transition-all duration-300 ease-out';
        element.style.width = '3px';
        element.style.height = '3px';
        element.style.backgroundColor = colors[point.color as keyof typeof colors];
        element.style.opacity = '0.8';
        element.style.zIndex = '20';
        particleContainerRef.current!.appendChild(element);
        
        // Start particles scattered, then animate to positions
        const startX = Math.random() * size;
        const startY = Math.random() * size;
        
        const particle: LogoParticle = {
          id: index,
          x: startX,
          y: startY,
          targetX: point.x * size,
          targetY: point.y * size,
          color: colors[point.color as keyof typeof colors],
          size: 3,
          delay: index * 50
        };
        
        particles.push(particle);
        
        // Set initial position
        element.style.left = `${startX}px`;
        element.style.top = `${startY}px`;
      });
      
      particlesRef.current = particles;
      setIsInitialized(true);
    }
  }, [isInitialized, size]);

  // Animation loop
  useEffect(() => {
    if (!isInitialized) return;
    
    const animate = () => {
      const particles = particlesRef.current;
      
      particles.forEach((particle, index) => {
        const element = particleContainerRef.current?.children[index] as HTMLDivElement;
        if (!element) return;
        
        // Smooth movement toward target
        const dx = particle.targetX - particle.x;
        const dy = particle.targetY - particle.y;
        
        particle.x += dx * 0.08;
        particle.y += dy * 0.08;
        
        // Add subtle floating animation
        const time = Date.now() * 0.001;
        const floatX = Math.sin(time + particle.id * 0.5) * 1;
        const floatY = Math.cos(time + particle.id * 0.3) * 1;
        
        element.style.left = `${particle.x + floatX}px`;
        element.style.top = `${particle.y + floatY}px`;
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

  return (
    <div 
      ref={containerRef}
      className={`relative ${className}`}
      style={{ width: size, height: size }}
    >
      <div ref={particleContainerRef} className="absolute inset-0" />
    </div>
  );
}