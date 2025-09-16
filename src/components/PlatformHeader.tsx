import React from 'react';
import { Search, User, Bell } from 'lucide-react';

export function PlatformHeader() {
  return (
    <header className="bg-white/10 backdrop-blur-sm border-b border-white/20 p-4">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center space-x-8">
          <h1 className="text-white text-xl font-medium">Insights Platform</h1>
          <nav className="hidden md:flex space-x-6">
            <a href="#" className="text-white/80 hover:text-white">Explorer</a>
            <a href="#" className="text-white/80 hover:text-white">Engine</a>
            <a href="#" className="text-white/80 hover:text-white">Ranking</a>
            <a href="#" className="text-white/80 hover:text-white">Library</a>
          </nav>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/60 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Search insights..."
              className="bg-white/10 border border-white/20 rounded-lg pl-10 pr-4 py-2 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
          <button className="text-white/80 hover:text-white">
            <Bell className="w-5 h-5" />
          </button>
          <button className="text-white/80 hover:text-white">
            <User className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
}