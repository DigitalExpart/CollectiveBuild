import React from 'react';
import { Button } from './ui/button';
import { ArrowRight, CheckCircle, Users, Zap, Shield, Network, Brain, Bot } from 'lucide-react';
import { BuildAnythingAnimation } from './BuildAnythingAnimation';

interface LandingProps {
  onStartFree?: () => void;
  onNavigateToWorkspace?: () => void;
}

export function Landing({ onStartFree, onNavigateToWorkspace }: LandingProps) {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between max-w-6xl">
          <div className="flex items-center">
            <span className="text-xl font-medium text-black">Collective Build Platform</span>
          </div>
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#about" className="text-gray-600 hover:text-black text-sm">About</a>
            <a href="#pricing" className="text-gray-600 hover:text-black text-sm">Pricing</a>
            <a href="#docs" className="text-gray-600 hover:text-black text-sm">Docs</a>
            <Button variant="outline" size="sm" className="border-gray-300 text-black hover:bg-gray-50">
              Sign In
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[calc(100vh-4rem)] bg-white overflow-hidden">
        <div className="absolute inset-0 z-10">
          <BuildAnythingAnimation />
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl relative z-20 h-full flex items-center justify-center">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-medium text-black mb-8">
              Collective Build Platform
            </h1>
            
            <p className="text-lg text-gray-700 mb-12 max-w-2xl mx-auto leading-relaxed">
              Augmented collective intelligence platform for product creation
            </p>
            
            <div className="mb-16 space-y-4">
              <div>
                <Button 
                  size="lg" 
                  className="text-base px-8 py-3 bg-black hover:bg-gray-800 text-white" 
                  onClick={onStartFree}
                >
                  Join Community & Start Building
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
              <div>
                <Button 
                  variant="outline"
                  size="lg" 
                  className="text-base px-8 py-3 border-gray-300 text-black hover:bg-gray-50" 
                  onClick={onNavigateToWorkspace}
                >
                  Quick Start Building
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="text-gray-500 italic">
              Intelligence in sequence, products in motion
            </div>
          </div>
        </div>
      </section>

      {/* Intelligence Types */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-medium mb-6 text-black">
              Tomorrow's problems need tomorrow's intelligence
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 border border-gray-300 rounded-full flex items-center justify-center mx-auto mb-6 bg-white">
                <Brain className="w-8 h-8 text-red-600" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-medium mb-3">Human</h3>
              <p className="text-gray-600">Cognitive Intelligence</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 border border-gray-300 rounded-full flex items-center justify-center mx-auto mb-6 bg-white">
                <Bot className="w-8 h-8 text-blue-600" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-medium mb-3">AI Agents</h3>
              <p className="text-gray-600">Cognitive Labor</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 border border-gray-300 rounded-full flex items-center justify-center mx-auto mb-6 bg-white">
                <Network className="w-8 h-8 text-green-600" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-medium mb-3">Communities</h3>
              <p className="text-gray-600">Collective Intelligence</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <h2 className="text-3xl font-medium text-center mb-16">How it works</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-6 h-6 text-black" />
              </div>
              <h3 className="text-lg font-medium mb-4">Join Community</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Build your professional network profile and connect with innovation experts
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Zap className="w-6 h-6 text-black" />
              </div>
              <h3 className="text-lg font-medium mb-4">Discover</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                AI agents interview you to surface and validate your best ideas
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-6 h-6 text-black" />
              </div>
              <h3 className="text-lg font-medium mb-4">Validate</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Run experiments and gather expert feedback to pressure-test assumptions
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <ArrowRight className="w-6 h-6 text-black" />
              </div>
              <h3 className="text-lg font-medium mb-4">Ship</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Generate prototypes and pitch decks with community validation
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Community Benefits */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <h2 className="text-3xl font-medium text-center mb-16">Join the Collective Intelligence Community</h2>
          <div className="grid md:grid-cols-3 gap-12 max-w-4xl mx-auto">
            <div className="text-center">
              <h3 className="text-xl font-medium mb-4">Expert Network</h3>
              <p className="text-gray-600 leading-relaxed">
                Connect with innovation professionals, entrepreneurs, and industry experts who can provide guidance and feedback.
              </p>
            </div>
            <div className="text-center">
              <h3 className="text-xl font-medium mb-4">AI-Powered Matching</h3>
              <p className="text-gray-600 leading-relaxed">
                Our AI agents analyze your profile to suggest the most relevant connections and collaboration opportunities.
              </p>
            </div>
            <div className="text-center">
              <h3 className="text-xl font-medium mb-4">Collective Building</h3>
              <p className="text-gray-600 leading-relaxed">
                Leverage collective intelligence to validate ideas, build prototypes, and create products that solve real problems.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <h2 className="text-3xl font-medium text-center mb-16">Simple, transparent pricing</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Individual Plan */}
            <div className="border border-gray-200 rounded-lg p-8 bg-white">
              <div className="mb-8">
                <h3 className="text-2xl font-medium mb-3">Individual Builder</h3>
                <div className="text-3xl font-medium mb-2">
                  €20<span className="text-lg text-gray-600">/month</span>
                </div>
                <p className="text-gray-600">Perfect for indie builders and innovators</p>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-black rounded-full mr-3 flex-shrink-0"></div>
                  <span>Professional network profile</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-black rounded-full mr-3 flex-shrink-0"></div>
                  <span>1 active project</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-black rounded-full mr-3 flex-shrink-0"></div>
                  <span>All AI agents & cognitive labor</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-black rounded-full mr-3 flex-shrink-0"></div>
                  <span>Community validation</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-black rounded-full mr-3 flex-shrink-0"></div>
                  <span>Export artifacts (PDF, Notion)</span>
                </li>
              </ul>
              <Button className="w-full border border-gray-300 text-black bg-white hover:bg-gray-50" onClick={onStartFree}>
                Start Building
              </Button>
            </div>

            {/* Team Plan */}
            <div className="border border-gray-200 rounded-lg p-8 bg-black text-white">
              <div className="mb-8">
                <h3 className="text-2xl font-medium mb-3">Collective Team</h3>
                <div className="text-3xl font-medium mb-2">
                  €1,000<span className="text-lg opacity-80">/month</span>
                </div>
                <p className="opacity-80">For organizations and collectives</p>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-white rounded-full mr-3 flex-shrink-0"></div>
                  <span>Unlimited team members</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-white rounded-full mr-3 flex-shrink-0"></div>
                  <span>Unlimited projects</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-white rounded-full mr-3 flex-shrink-0"></div>
                  <span>Private data indexing</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-white rounded-full mr-3 flex-shrink-0"></div>
                  <span>Advanced AI agents</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-white rounded-full mr-3 flex-shrink-0"></div>
                  <span>Dedicated expert network</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-white rounded-full mr-3 flex-shrink-0"></div>
                  <span>Priority cognitive labor</span>
                </li>
              </ul>
              <Button className="w-full bg-white text-black hover:bg-gray-100">
                Contact Sales
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 border-t border-gray-200 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-8">
              <Shield className="w-6 h-6 text-black mr-3" />
              <span className="text-xl font-medium">EU-first privacy & collective security</span>
            </div>
            <p className="text-gray-600 mb-12 leading-relaxed">
              GDPR compliant with data residency in EU. Your collective intelligence is never used for training 
              without explicit consent. Trusted by universities, accelerators, and innovation communities across Europe.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 opacity-60">
              <div className="bg-white h-14 rounded border border-gray-200 flex items-center justify-center">
                <span className="text-sm">University</span>
              </div>
              <div className="bg-white h-14 rounded border border-gray-200 flex items-center justify-center">
                <span className="text-sm">Accelerator</span>
              </div>
              <div className="bg-white h-14 rounded border border-gray-200 flex items-center justify-center">
                <span className="text-sm">Innovation Lab</span>
              </div>
              <div className="bg-white h-14 rounded border border-gray-200 flex items-center justify-center">
                <span className="text-sm">Collective</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}