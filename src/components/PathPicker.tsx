import React from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { ArrowRight, Briefcase, Heart, Lightbulb, Target } from 'lucide-react';
import { SimpleLogo } from './SimpleLogo';

interface PathPickerProps {
  onSelectPath: (path: 'work-problem' | 'skills-passion' | 'existing-idea') => void;
}

export function PathPicker({ onSelectPath }: PathPickerProps) {
  const paths = [
    {
      id: 'work-problem' as const,
      title: 'Work Problem',
      description: 'I have a problem from my work that I want to solve',
      icon: Briefcase,
      details: 'Start with a real problem you face at work and explore solutions that could become products.',
      color: 'bg-blue-50 border-blue-200',
      iconColor: 'text-blue-600'
    },
    {
      id: 'skills-passion' as const,
      title: 'Skills + Passion',
      description: 'I want to combine my skills with something I\'m passionate about',
      icon: Heart,
      details: 'Discover how to turn your unique skill set and interests into innovative product opportunities.',
      color: 'bg-red-50 border-red-200',
      iconColor: 'text-red-600'
    },
    {
      id: 'existing-idea' as const,
      title: 'Existing Idea',
      description: 'I already have a product idea I want to develop',
      icon: Lightbulb,
      details: 'Take your existing idea through structured validation and development phases.',
      color: 'bg-green-50 border-green-200',
      iconColor: 'text-green-600'
    }
  ];

  return (
    <div className="min-h-full bg-white py-16 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-8">
            <SimpleLogo size={64} />
          </div>
          
          <h1 className="text-4xl lg:text-5xl font-medium mb-6 text-black">
            Choose Your Path
          </h1>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Every great product starts with a different journey. Choose the path that best describes your starting point.
          </p>
          
          <p className="text-lg text-gray-500 mt-4 italic">
            Augmented collective intelligence platform for product creation
          </p>
        </div>

        {/* Path Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {paths.map((path) => {
            const IconComponent = path.icon;
            return (
              <Card 
                key={path.id} 
                className={`p-8 hover:shadow-lg transition-all duration-300 cursor-pointer group border-gray-200 ${path.color}`}
                onClick={() => onSelectPath(path.id)}
              >
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 bg-white border border-gray-200">
                    <IconComponent className={`w-8 h-8 ${path.iconColor}`} />
                  </div>
                  
                  <h3 className="text-2xl font-medium mb-4 text-black group-hover:text-gray-700 transition-colors">
                    {path.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {path.description}
                  </p>
                  
                  <p className="text-sm text-gray-500 mb-8 leading-relaxed">
                    {path.details}
                  </p>
                  
                  <Button 
                    variant="outline" 
                    className="w-full border-gray-300 text-black hover:bg-black hover:text-white transition-all"
                  >
                    Start Journey
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Bottom Info */}
        <div className="text-center">
          <p className="text-gray-600">
            Don't worry, you can always switch paths later as your product evolves.
          </p>
        </div>
      </div>
    </div>
  );
}