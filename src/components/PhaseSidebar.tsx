import React from 'react';

const phases = [
  { name: 'Phases', isHeader: true },
  { name: 'Ideation' },
  { name: 'Problem' },
  { name: 'Solution' },
  { name: 'Solution Archetype' },
  { name: 'Problem to feature to outcome' },
  { name: 'Concept prototyping and testing' },
  { name: 'Desirability and emotional resilience' },
  { name: 'Differentiation and strategic fit' },
  { name: 'Prototype' },
  { name: 'Business' },
  { name: 'Funding' }
];

export function PhaseSidebar() {
  return (
    <div className="w-48 bg-gray-50 border-r p-4 space-y-1">
      {phases.map((phase, index) => (
        <div
          key={index}
          className={`p-2 rounded text-sm cursor-pointer ${
            phase.isHeader 
              ? 'bg-red-500 text-white' 
              : 'bg-orange-200 hover:bg-orange-300'
          }`}
        >
          {phase.name}
        </div>
      ))}
    </div>
  );
}