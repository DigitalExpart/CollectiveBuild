import React from 'react';

export function QuestionSection() {
  return (
    <div className="bg-gray-100 border-t p-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="mb-4">What core outcomes does the user want?</h2>
        
        <div className="mb-6">
          <span className="italic text-gray-600">answer</span>
        </div>

        <div className="flex justify-center space-x-2">
          {[1, 2, 3, 4, 5, 6].map((num) => (
            <button
              key={num}
              className={`w-8 h-8 rounded-full border ${
                num === 3 
                  ? 'bg-purple-500 text-white border-purple-500' 
                  : 'bg-white border-gray-300 hover:border-gray-400'
              }`}
            >
              {num}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}