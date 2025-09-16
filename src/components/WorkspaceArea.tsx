import React from 'react';
import { StickyNote } from './StickyNote';

export function WorkspaceArea() {
  return (
    <div className="flex-1 p-8 bg-white">
      {/* Main question header */}
      <div className="text-center mb-8">
        <div className="bg-green-200 p-4 rounded-lg inline-block">
          <h1>How can we support the growth of nutrition gardens in India?</h1>
        </div>
      </div>

      {/* Sticky notes workspace */}
      <div className="relative w-full h-96 mx-auto">
        {/* Purple cluster - top left */}
        <div className="absolute top-0 left-20 grid grid-cols-4 gap-1">
          {Array.from({ length: 16 }, (_, i) => (
            <StickyNote key={`purple-tl-${i}`} color="purple" />
          ))}
        </div>

        {/* Pink clusters - top center area */}
        <div className="absolute top-0 left-80 grid grid-cols-2 gap-1">
          {Array.from({ length: 6 }, (_, i) => (
            <StickyNote key={`pink-tc1-${i}`} color="pink" />
          ))}
        </div>

        <div className="absolute top-20 left-80 grid grid-cols-2 gap-1">
          {Array.from({ length: 4 }, (_, i) => (
            <StickyNote key={`pink-tc2-${i}`} color="pink" />
          ))}
        </div>

        {/* Green clusters - scattered */}
        <div className="absolute top-0 left-96 grid grid-cols-3 gap-1">
          {Array.from({ length: 3 }, (_, i) => (
            <StickyNote key={`green-t-${i}`} color="green" />
          ))}
        </div>

        <div className="absolute top-20 left-96 grid grid-cols-2 gap-1">
          {Array.from({ length: 4 }, (_, i) => (
            <StickyNote key={`green-tc-${i}`} color="green" />
          ))}
        </div>

        {/* Yellow section - center area */}
        <div className="absolute top-24 left-20 grid grid-cols-4 gap-1">
          {Array.from({ length: 16 }, (_, i) => (
            <StickyNote key={`yellow-l-${i}`} color="yellow" />
          ))}
        </div>

        <div className="absolute top-24 left-80 grid grid-cols-2 gap-1">
          {Array.from({ length: 8 }, (_, i) => (
            <StickyNote key={`yellow-c-${i}`} color="yellow" />
          ))}
        </div>

        <div className="absolute top-24 left-96 grid grid-cols-4 gap-1">
          {Array.from({ length: 16 }, (_, i) => (
            <StickyNote key={`yellow-r-${i}`} color="yellow" />
          ))}
        </div>

        {/* Bottom clusters */}
        <div className="absolute top-48 left-20 grid grid-cols-3 gap-1">
          {Array.from({ length: 12 }, (_, i) => (
            <StickyNote key={`purple-bl-${i}`} color="purple" />
          ))}
        </div>

        <div className="absolute top-48 left-64 grid grid-cols-2 gap-1">
          {Array.from({ length: 6 }, (_, i) => (
            <StickyNote key={`pink-bc-${i}`} color="pink" />
          ))}
        </div>

        <div className="absolute top-48 left-80 grid grid-cols-2 gap-1">
          {Array.from({ length: 8 }, (_, i) => (
            <StickyNote key={`green-bl-${i}`} color="green" />
          ))}
        </div>

        <div className="absolute top-48 left-96 grid grid-cols-2 gap-1">
          {Array.from({ length: 8 }, (_, i) => (
            <StickyNote key={`green-br-${i}`} color="green" />
          ))}
        </div>
      </div>
    </div>
  );
}