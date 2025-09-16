import React from 'react';

interface ParticleSystemProps {
  density?: 'light' | 'medium' | 'heavy';
  colors?: string[];
  className?: string;
}

export function EnhancedParticleSystem({ 
  density = 'medium', 
  colors = ['#dc2626', '#2563eb', '#059669'],
  className = ''
}: ParticleSystemProps) {
  const getDotCount = () => {
    switch (density) {
      case 'light': return 30;
      case 'medium': return 50;
      case 'heavy': return 80;
      default: return 50;
    }
  };

  const dotCount = getDotCount();

  // CSS keyframes as inline styles
  const floatSlowKeyframes = `
    @keyframes floatSlow {
      0%, 100% { transform: translateY(0px) translateX(0px) rotate(0deg); }
      25% { transform: translateY(-8px) translateX(4px) rotate(1deg); }
      50% { transform: translateY(-3px) translateX(-2px) rotate(-0.5deg); }
      75% { transform: translateY(-12px) translateX(6px) rotate(0.8deg); }
    }
  `;

  const twinkleKeyframes = `
    @keyframes twinkle {
      0%, 100% { opacity: 0.05; transform: scale(1); }
      50% { opacity: 0.3; transform: scale(1.2); }
    }
  `;

  return (
    <div className={`fixed inset-0 pointer-events-none overflow-hidden z-0 ${className}`}>
      {/* Inject keyframes */}
      <style dangerouslySetInnerHTML={{ __html: floatSlowKeyframes + twinkleKeyframes }} />
      
      {/* Main dots with pulse animation */}
      {Array.from({ length: dotCount }, (_, i) => {
        const size = Math.random() * 6 + 4; // 4-10px dots
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const color = colors[i % colors.length];
        const animationDuration = Math.random() * 4 + 8; // 8-12s
        const animationDelay = Math.random() * 4; // 0-4s delay
        const opacity = Math.random() * 0.3 + 0.2; // 0.2-0.5 opacity
        
        return (
          <div
            key={i}
            className="absolute rounded-full animate-pulse"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              left: `${x}%`,
              top: `${y}%`,
              backgroundColor: color,
              opacity: opacity,
              animationDuration: `${animationDuration}s`,
              animationDelay: `${animationDelay}s`,
            }}
          />
        );
      })}
      
      {/* Smaller floating dots */}
      {Array.from({ length: Math.floor(dotCount * 0.4) }, (_, i) => {
        const size = Math.random() * 4 + 2; // 2-6px smaller dots
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const color = colors[i % colors.length];
        const opacity = Math.random() * 0.2 + 0.1; // 0.1-0.3 opacity
        const animationDuration = Math.random() * 6 + 15; // 15-21s
        const animationDelay = Math.random() * 5; // 0-5s delay
        
        return (
          <div
            key={`float-${i}`}
            className="absolute rounded-full"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              left: `${x}%`,
              top: `${y}%`,
              backgroundColor: color,
              opacity: opacity,
              animation: `floatSlow ${animationDuration}s ease-in-out infinite`,
              animationDelay: `${animationDelay}s`,
            }}
          />
        );
      })}

      {/* Tiny accent dots */}
      {Array.from({ length: Math.floor(dotCount * 0.6) }, (_, i) => {
        const size = Math.random() * 2 + 1; // 1-3px tiny dots
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const color = colors[i % colors.length];
        const opacity = Math.random() * 0.15 + 0.05; // 0.05-0.2 opacity
        const animationDuration = Math.random() * 3 + 4; // 4-7s
        const animationDelay = Math.random() * 6; // 0-6s delay
        
        return (
          <div
            key={`tiny-${i}`}
            className="absolute rounded-full"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              left: `${x}%`,
              top: `${y}%`,
              backgroundColor: color,
              opacity: opacity,
              animation: `twinkle ${animationDuration}s ease-in-out infinite`,
              animationDelay: `${animationDelay}s`,
            }}
          />
        );
      })}
    </div>
  );
}