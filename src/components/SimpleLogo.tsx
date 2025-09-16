import React from 'react';

interface SimpleLogoProps {
  size?: number;
  className?: string;
}

export function SimpleLogo({ size = 32, className = "" }: SimpleLogoProps) {
  const dotSize = size * 0.15; // Dots are 15% of the total size
  const circleRadius = size / 2;
  const dotRadius = dotSize / 2;
  
  // Position dots in a triangle formation
  const center = circleRadius;
  const dotDistance = size * 0.2; // Distance from center
  
  return (
    <div 
      className={`rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 24 24">
        {/* Red dot - top */}
        <circle
          cx="12"
          cy="8"
          r="3"
          fill="#dc2626"
        />
        {/* Blue dot - bottom left */}  
        <circle
          cx="8"
          cy="16"
          r="3"
          fill="#2563eb"
        />
        {/* Green dot - bottom right */}
        <circle
          cx="16" 
          cy="16"
          r="3"
          fill="#059669"
        />
      </svg>
    </div>
  );
}