import React from 'react';
import { Button } from './ui/button';
import { SimpleLogo } from './SimpleLogo';

interface HeaderProps {
  currentView: string;
  onNavigate: (view: string) => void;
}

export function Header({ currentView, onNavigate }: HeaderProps) {
  const isActive = (view: string) => currentView === view;
  
  const getPageTitle = () => {
    switch (currentView) {
      case 'community':
        return 'Community';
      case 'workspace':
        return 'Workspace';
      case 'path-picker':
        return 'Choose Your Path';
      case 'profile-builder':
        return 'Join Collective';
      default:
        return '';
    }
  };
  
  return (
    <header className="border-b border-gray-200 bg-white sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-12 flex items-center justify-between max-w-7xl">
        <div className="flex items-center space-x-8">
          <button 
            onClick={() => onNavigate('landing')}
            className="hover:opacity-70 transition-opacity flex items-center space-x-3"
          >
            <SimpleLogo size={24} />
            <span className="text-lg font-medium text-black">Collective Build Platform</span>
          </button>
          
          {/* Page Title and Breadcrumb */}
          {getPageTitle() && (
            <div className="hidden md:flex items-center space-x-3 text-gray-400">
              <span className="text-sm">/</span>
              <span className="text-sm font-medium text-black">{getPageTitle()}</span>
            </div>
          )}
        </div>
        
        <nav className="hidden md:flex items-center space-x-6">
          <button 
            onClick={() => onNavigate('community')}
            className={`relative hover:text-black transition-colors text-sm ${
              isActive('community') 
                ? 'text-black font-medium' 
                : 'text-gray-600'
            }`}
          >
            Community
            {isActive('community') && (
              <div className="absolute -bottom-4 left-0 right-0 h-px bg-black" />
            )}
          </button>
          
          <button 
            onClick={() => onNavigate('workspace')}
            className={`relative hover:text-black transition-colors text-sm ${
              isActive('workspace') || isActive('path-picker')
                ? 'text-black font-medium' 
                : 'text-gray-600'
            }`}
          >
            Workspace
            {(isActive('workspace') || isActive('path-picker')) && (
              <div className="absolute -bottom-4 left-0 right-0 h-px bg-black" />
            )}
          </button>
          
          <a href="#about" className="text-gray-600 hover:text-black transition-colors text-sm">
            About
          </a>
          <a href="#pricing" className="text-gray-600 hover:text-black transition-colors text-sm">
            Pricing
          </a>
          <a href="#docs" className="text-gray-600 hover:text-black transition-colors text-sm">
            Docs
          </a>
          <Button 
            variant="outline" 
            size="sm" 
            className="border-gray-300 text-black hover:bg-gray-50"
          >
            Sign In
          </Button>
        </nav>
      </div>
    </header>
  );
}