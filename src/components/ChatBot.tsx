import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';

export function ChatBot() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="fixed bottom-4 right-4">
      {isOpen ? (
        <div className="bg-orange-100 border rounded-lg p-3 shadow-lg max-w-xs relative">
          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-1 right-1 text-gray-500"
          >
            <X size={16} />
          </button>
          <div className="flex items-start space-x-2">
            <div className="bg-orange-500 rounded-full p-1 flex-shrink-0">
              <MessageCircle className="w-3 h-3 text-white" />
            </div>
            <p className="text-sm">did you not understand the question? Let me help you?</p>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-orange-500 hover:bg-orange-600 text-white rounded-full p-3 shadow-lg"
        >
          <MessageCircle className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}