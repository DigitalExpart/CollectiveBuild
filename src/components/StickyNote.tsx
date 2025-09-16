import React from 'react';

interface StickyNoteProps {
  content: string;
  color: string;
  type: 'question' | 'answer' | 'insight';
  isNew?: boolean;
}

export function StickyNote({ content, color, type, isNew = false }: StickyNoteProps) {
  const getColorClasses = (color: string) => {
    switch (color) {
      case 'blue':
        return 'bg-blue-200 border-blue-300 text-blue-900';
      case 'green':
        return 'bg-green-200 border-green-300 text-green-900';
      case 'yellow':
        return 'bg-yellow-200 border-yellow-300 text-yellow-900';
      case 'pink':
        return 'bg-pink-200 border-pink-300 text-pink-900';
      case 'purple':
        return 'bg-purple-200 border-purple-300 text-purple-900';
      case 'orange':
        return 'bg-orange-200 border-orange-300 text-orange-900';
      case 'red':
        return 'bg-red-200 border-red-300 text-red-900';
      default:
        return 'bg-gray-200 border-gray-300 text-gray-900';
    }
  };

  const getTypeIcon = () => {
    switch (type) {
      case 'question':
        return '❓';
      case 'answer':
        return '💡';
      case 'insight':
        return '🎯';
      default:
        return '';
    }
  };

  const baseClasses = `
    relative w-64 min-h-32 p-4 rounded-lg border-2 shadow-lg
    transition-all duration-300 cursor-pointer hover:shadow-xl hover:scale-105
  `;

  const newClasses = isNew ? 'animate-pulse ring-4 ring-blue-400 ring-opacity-50' : '';
  const colorClasses = getColorClasses(color);

  return (
    <div className={`${baseClasses} ${colorClasses} ${newClasses}`}>
      {/* Tape effect */}
      <div className="absolute -top-2 left-4 w-8 h-4 bg-gray-200 opacity-80 rounded-sm transform -rotate-12"></div>
      
      {/* Type indicator */}
      <div className="absolute top-2 right-2 text-lg">
        {getTypeIcon()}
      </div>

      {/* Content */}
      <div className="pt-2">
        <p className="text-sm leading-relaxed break-words">
          {content}
        </p>
      </div>

      {/* New indicator */}
      {isNew && (
        <div className="absolute -bottom-1 -right-1">
          <div className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full animate-bounce">
            New!
          </div>
        </div>
      )}

      {/* Shadow effect */}
      <div className="absolute inset-0 bg-black opacity-10 blur-sm transform translate-x-1 translate-y-1 -z-10 rounded-lg"></div>
    </div>
  );
}