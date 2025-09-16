import React from 'react';

export function ExpertiseSidebar() {
  return (
    <div className="w-64 bg-gray-50 border-l p-4 space-y-3">
      <div className="bg-gray-200 p-3 rounded text-sm">
        Search by live communities
      </div>
      
      <div className="bg-yellow-200 p-3 rounded text-sm">
        Community members with experience in your topic
      </div>
      
      <div className="space-y-2">
        <div className="bg-white border p-2 rounded text-xs">
          Expert 1: Abhishek Food security
        </div>
        <div className="bg-white border p-2 rounded text-xs">
          Expert 2: Jakub Developmental scale of nutrition
        </div>
        <div className="bg-white border p-2 rounded text-xs">
          Expert 3: Anil Agronis workforce for SDG projects
        </div>
      </div>
    </div>
  );
}