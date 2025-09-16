import React from 'react';

interface Node {
  id: string;
  x: number;
  y: number;
  size: number;
  color: string;
}

export function NetworkVisualization() {
  const nodes: Node[] = [
    { id: '1', x: 150, y: 100, size: 40, color: '#3B82F6' },
    { id: '2', x: 250, y: 80, size: 60, color: '#2563EB' },
    { id: '3', x: 200, y: 160, size: 30, color: '#60A5FA' },
    { id: '4', x: 120, y: 180, size: 45, color: '#3B82F6' },
    { id: '5', x: 300, y: 140, size: 35, color: '#60A5FA' },
    { id: '6', x: 180, y: 220, size: 50, color: '#2563EB' },
    { id: '7', x: 320, y: 200, size: 25, color: '#93C5FD' },
    { id: '8', x: 80, y: 140, size: 35, color: '#3B82F6' },
  ];

  return (
    <div className="relative w-full h-64 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg overflow-hidden">
      <svg className="w-full h-full">
        {/* Connection lines */}
        <g className="opacity-30">
          <line x1="150" y1="100" x2="250" y2="80" stroke="#3B82F6" strokeWidth="1" />
          <line x1="250" y1="80" x2="200" y2="160" stroke="#3B82F6" strokeWidth="1" />
          <line x1="200" y1="160" x2="120" y2="180" stroke="#3B82F6" strokeWidth="1" />
          <line x1="120" y1="180" x2="150" y2="100" stroke="#3B82F6" strokeWidth="1" />
          <line x1="250" y1="80" x2="300" y2="140" stroke="#3B82F6" strokeWidth="1" />
          <line x1="300" y1="140" x2="180" y2="220" stroke="#3B82F6" strokeWidth="1" />
          <line x1="180" y1="220" x2="320" y2="200" stroke="#3B82F6" strokeWidth="1" />
          <line x1="80" y1="140" x2="150" y2="100" stroke="#3B82F6" strokeWidth="1" />
        </g>
        
        {/* Nodes */}
        {nodes.map((node) => (
          <circle
            key={node.id}
            cx={node.x}
            cy={node.y}
            r={node.size / 2}
            fill={node.color}
            className="hover:opacity-80 cursor-pointer transition-opacity"
          />
        ))}
      </svg>
      
      <div className="absolute bottom-4 left-4 text-sm text-gray-600">
        <p>Network Analysis: 8 connected insights</p>
      </div>
    </div>
  );
}