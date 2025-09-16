import React from 'react';
import { InsightCard } from './InsightCard';
import { NetworkVisualization } from './NetworkVisualization';
import { ImageGallery } from './ImageGallery';
import { BarChart3, Brain, Search, BookOpen, Lightbulb, Users } from 'lucide-react';

export function Dashboard() {
  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      {/* Welcome Section */}
      <div className="mb-8">
        <h2 className="text-white text-2xl font-medium mb-2">Welcome back, Julia</h2>
        <p className="text-white/70">Continue exploring insights and generating new ideas</p>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Insights Engine */}
        <InsightCard 
          title="Insights Engine" 
          type="engine"
          description="Generate and explore insights using AI-powered analysis"
        >
          <div className="flex items-center space-x-4 py-4">
            <Brain className="w-8 h-8 text-blue-600" />
            <div>
              <p className="text-sm font-medium text-gray-900">Active Sessions</p>
              <p className="text-xs text-gray-600">3 running analyses</p>
            </div>
          </div>
        </InsightCard>

        {/* Insights Explorer */}
        <InsightCard 
          title="Insights Explorer" 
          type="explorer"
          description="Navigate and discover connections between insights"
        >
          <div className="flex items-center space-x-4 py-4">
            <Search className="w-8 h-8 text-purple-600" />
            <div>
              <p className="text-sm font-medium text-gray-900">Recent Searches</p>
              <p className="text-xs text-gray-600">12 insights explored</p>
            </div>
          </div>
        </InsightCard>

        {/* Network Visualization Card */}
        <InsightCard 
          title="Insight Generation Engine" 
          type="generation"
          className="lg:row-span-2"
        >
          <NetworkVisualization />
        </InsightCard>

        {/* Insights Ranking */}
        <InsightCard 
          title="Insights Ranking" 
          type="ranking"
          description="Prioritize and rank insights by relevance and impact"
        >
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Top Insight</span>
              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">94% relevance</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Second</span>
              <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">87% relevance</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Third</span>
              <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded">82% relevance</span>
            </div>
          </div>
        </InsightCard>

        {/* Insights Library */}
        <InsightCard 
          title="Insights Library" 
          type="library"
          description="Browse and organize your insight collection"
        >
          <ImageGallery />
        </InsightCard>

        {/* Ideation Engine */}
        <InsightCard 
          title="Ideation Engine" 
          type="engine"
          description="Transform insights into actionable ideas"
          className="lg:col-span-2"
        >
          <div className="grid grid-cols-2 gap-4 mt-4">
            <div className="text-center">
              <Lightbulb className="w-6 h-6 text-yellow-500 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-900">156</p>
              <p className="text-xs text-gray-600">Ideas Generated</p>
            </div>
            <div className="text-center">
              <Users className="w-6 h-6 text-blue-500 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-900">23</p>
              <p className="text-xs text-gray-600">Collaborators</p>
            </div>
          </div>
        </InsightCard>

        {/* Quick Actions */}
        <InsightCard 
          title="Quick Actions" 
          type="engine"
          description="Frequently used tools and shortcuts"
        >
          <div className="grid grid-cols-2 gap-3">
            <button className="bg-blue-50 hover:bg-blue-100 p-3 rounded-lg text-center transition-colors">
              <BarChart3 className="w-5 h-5 text-blue-600 mx-auto mb-1" />
              <span className="text-xs text-blue-700">Analytics</span>
            </button>
            <button className="bg-purple-50 hover:bg-purple-100 p-3 rounded-lg text-center transition-colors">
              <BookOpen className="w-5 h-5 text-purple-600 mx-auto mb-1" />
              <span className="text-xs text-purple-700">Reports</span>
            </button>
          </div>
        </InsightCard>

      </div>
    </div>
  );
}