import React from 'react';
import { ArrowRight, MoreHorizontal } from 'lucide-react';

interface InsightCardProps {
  title: string;
  description?: string;
  type: 'engine' | 'explorer' | 'ranking' | 'library' | 'generation';
  children?: React.ReactNode;
  className?: string;
}

export function InsightCard({ title, description, type, children, className = '' }: InsightCardProps) {
  const typeColors = {
    engine: 'bg-blue-500',
    explorer: 'bg-purple-500', 
    ranking: 'bg-green-500',
    library: 'bg-orange-500',
    generation: 'bg-pink-500'
  };

  return (
    <div className={`bg-white/95 backdrop-blur-sm rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-white/20 ${className}`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`w-2 h-2 rounded-full ${typeColors[type]}`}></div>
          <h3 className="text-gray-900 font-medium">{title}</h3>
        </div>
        <button className="text-gray-400 hover:text-gray-600">
          <MoreHorizontal className="w-4 h-4" />
        </button>
      </div>
      
      {description && (
        <p className="text-gray-600 text-sm mb-4">{description}</p>
      )}
      
      {children}
      
      <div className="mt-4 pt-4 border-t border-gray-100">
        <button className="flex items-center text-blue-600 hover:text-blue-700 text-sm font-medium">
          Open Tool
          <ArrowRight className="w-4 h-4 ml-1" />
        </button>
      </div>
    </div>
  );
}