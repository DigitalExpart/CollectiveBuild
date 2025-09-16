import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Avatar } from './ui/avatar';
import { 
  Users, 
  MessageCircle, 
  Search, 
  Filter, 
  Brain, 
  Lightbulb, 
  Star,
  ChevronDown,
  Plus
} from 'lucide-react';
import { AINetworkingWidget } from './AINetworkingWidget';

interface Expert {
  id: string;
  name: string;
  expertise: string[];
  phase: string;
  rating: number;
  completedProjects: number;
  profileImage: string;
  bio: string;
  activeConversations: number;
  isOnline: boolean;
}

export function Community() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPhase, setSelectedPhase] = useState('all');
  const [selectedExpertise, setSelectedExpertise] = useState('all');
  const [isNetworkingWidgetOpen, setIsNetworkingWidgetOpen] = useState(false);

  // Generate 250 diverse community members
  const generateExperts = (): Expert[] => {
    const firstNames = [
      'Sarah', 'Marcus', 'Emma', 'David', 'Lisa', 'Alex', 'Maria', 'James', 'Anna', 'Michael',
      'Elena', 'Carlos', 'Sophie', 'Ryan', 'Nina', 'Kevin', 'Rachel', 'Diego', 'Amy', 'Lucas',
      'Priya', 'Hassan', 'Julia', 'Omar', 'Grace', 'Dmitri', 'Zara', 'Felix', 'Camila', 'Noah',
      'Leila', 'Kai', 'Sophia', 'André', 'Mira', 'Leo', 'Fatima', 'Gabriel', 'Yuki', 'Raj',
      'Nadia', 'Oscar', 'Vera', 'Mateo', 'Zoe', 'Pavel', 'Asha', 'Milan', 'Stella', 'Finn'
    ];

    const lastNames = [
      'Chen', 'Rodriguez', 'Thompson', 'Kim', 'Anderson', 'Garcia', 'Wilson', 'Martinez', 'Johnson', 'Brown',
      'Davis', 'Miller', 'Moore', 'Taylor', 'Jackson', 'White', 'Harris', 'Clark', 'Lewis', 'Walker',
      'Hall', 'Allen', 'Young', 'King', 'Wright', 'Lopez', 'Hill', 'Scott', 'Green', 'Adams',
      'Baker', 'Nelson', 'Carter', 'Mitchell', 'Perez', 'Roberts', 'Turner', 'Phillips', 'Campbell', 'Parker',
      'Evans', 'Edwards', 'Collins', 'Stewart', 'Sanchez', 'Morris', 'Rogers', 'Reed', 'Cook', 'Bailey'
    ];

    const expertiseOptions = [
      'Product Strategy', 'UX Design', 'Technical Architecture', 'AI/ML', 'Fundraising', 'Data Science',
      'Marketing', 'Business Development', 'Legal', 'Operations', 'HR', 'Finance', 'Sales',
      'Customer Success', 'Growth Hacking', 'Content Strategy', 'Brand Design', 'Mobile Development',
      'Web Development', 'DevOps', 'Cybersecurity', 'Blockchain', 'IoT', 'AR/VR', 'Cloud Computing',
      'Market Research', 'Competitive Analysis', 'User Research', 'Prototyping', 'Quality Assurance',
      'Project Management', 'Agile', 'Lean Startup', 'Digital Marketing', 'SEO/SEM', 'Social Media',
      'Sustainability', 'Healthcare Innovation', 'FinTech', 'EdTech', 'Gaming', 'E-commerce'
    ];

    const phases = ['Discovery', 'Validation', 'Prototyping', 'Funding'];

    const bios = [
      'Former Google PM, specialized in B2B SaaS validation',
      'CTO at 3 successful startups, AI infrastructure expert',
      'VC partner, helped raise €50M+ for early stage startups',
      'Growth expert, scaled 5 products from 0 to 1M users',
      'Design lead at Spotify, expert in user-centered design',
      'Serial entrepreneur with 2 successful exits',
      'Data scientist turned founder, ML/AI specialist',
      'Marketing strategist, built brands from zero to millions',
      'Legal expert specializing in startup law and IP',
      'Operations guru, optimized processes for unicorn startups',
      'FinTech innovator, payments and financial inclusion expert',
      'Healthcare entrepreneur, digital health pioneer',
      'Sustainability consultant, green tech advocate',
      'EdTech founder, transforming education through technology',
      'Gaming industry veteran, mobile game monetization expert',
      'E-commerce specialist, marketplace and retail innovation',
      'Cybersecurity expert, protecting startups from threats',
      'Blockchain developer, DeFi and Web3 pioneer',
      'Mobile app developer, iOS and Android expert',
      'Cloud architect, scalable infrastructure specialist'
    ];

    const experts: Expert[] = [];

    for (let i = 0; i < 250; i++) {
      const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
      const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
      const name = `${firstName} ${lastName}`;

      // Select 2-4 random expertise areas
      const numExpertise = Math.floor(Math.random() * 3) + 2;
      const expertise = [];
      const shuffledExpertise = [...expertiseOptions].sort(() => Math.random() - 0.5);
      for (let j = 0; j < numExpertise; j++) {
        expertise.push(shuffledExpertise[j]);
      }

      experts.push({
        id: (i + 1).toString(),
        name,
        expertise,
        phase: phases[Math.floor(Math.random() * phases.length)],
        rating: Math.round((Math.random() * 1.5 + 3.5) * 10) / 10, // 3.5 to 5.0
        completedProjects: Math.floor(Math.random() * 50) + 5,
        profileImage: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 100000000)}?w=400&h=400&fit=crop&crop=face`,
        bio: bios[Math.floor(Math.random() * bios.length)],
        activeConversations: Math.floor(Math.random() * 15),
        isOnline: Math.random() > 0.3 // 70% online
      });
    }

    return experts;
  };

  const experts = generateExperts();
  const phases = ['Discovery', 'Validation', 'Prototyping', 'Funding'];
  const expertiseAreas = ['Product Strategy', 'UX Design', 'Technical Architecture', 'AI/ML', 'Fundraising', 'Data Science', 'Marketing', 'Business Development'];

  const filteredExperts = experts.filter(expert => {
    const matchesSearch = expert.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      expert.expertise.some(exp => exp.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesPhase = selectedPhase === 'all' || expert.phase === selectedPhase;
    const matchesExpertise = selectedExpertise === 'all' || 
      expert.expertise.some(exp => exp === selectedExpertise);
    
    return matchesSearch && matchesPhase && matchesExpertise;
  });

  return (
    <div className="min-h-screen bg-white relative">
      {/* Community Header */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-6xl relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-8">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-full flex items-center justify-center bg-red-50 border border-red-200">
              <Users className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <h1 className="text-3xl font-medium text-black">Community</h1>
              <p className="text-gray-600">
                Connect with {experts.length} innovation experts
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <Button variant="outline" className="border-gray-300 text-black hover:bg-gray-50">
              <Plus className="w-4 h-4 mr-2" />
              Become Expert
            </Button>
            <Button className="bg-black hover:bg-gray-800 text-white">
              <MessageCircle className="w-4 h-4 mr-2" />
              Start Conversation
            </Button>
          </div>
        </div>

        {/* AI Community Lead */}
        <Card className="p-6 mb-8 bg-gradient-to-r from-blue-50 to-green-50 border-gray-200">
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-3">
                <h3 className="text-lg font-medium">Community Lead AI</h3>
                <Badge variant="secondary" className="text-xs">
                  Active
                </Badge>
              </div>
              <p className="text-gray-600 mb-4 leading-relaxed">
                I analyze conversations and expertise to suggest the most relevant connections for your product journey. 
                Currently tracking domain expertise across {experts.length} community members and matching based on your validation phase.
              </p>
              <div className="flex items-center space-x-3">
                <Button variant="outline" size="sm" className="border-gray-300 text-black hover:bg-gray-50">
                  <Lightbulb className="w-4 h-4 mr-2" />
                  Get Smart Matches
                </Button>
                <Button 
                  onClick={() => setIsNetworkingWidgetOpen(true)}
                  size="sm" 
                  className="bg-red-600 hover:bg-red-700 text-white"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Chat with AI Assistant
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search experts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 border-gray-300"
            />
          </div>
          
          <select
            value={selectedPhase}
            onChange={(e) => setSelectedPhase(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md bg-white text-black"
          >
            <option value="all">All Phases</option>
            {phases.map(phase => (
              <option key={phase} value={phase}>{phase}</option>
            ))}
          </select>
          
          <select
            value={selectedExpertise}
            onChange={(e) => setSelectedExpertise(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md bg-white text-black"
          >
            <option value="all">All Expertise</option>
            {expertiseAreas.map(area => (
              <option key={area} value={area}>{area}</option>
            ))}
          </select>
        </div>

        {/* Results Summary */}
        <div className="mb-6">
          <p className="text-sm text-gray-600">
            Showing {filteredExperts.length} of {experts.length} experts
            {searchQuery && ` matching "${searchQuery}"`}
            {selectedPhase !== 'all' && ` in ${selectedPhase} phase`}
            {selectedExpertise !== 'all' && ` with ${selectedExpertise} expertise`}
          </p>
        </div>

        {/* Expert Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredExperts.slice(0, 24).map((expert) => (
            <Card key={expert.id} className="p-6 hover:shadow-lg transition-all duration-200 border-gray-200">
              <div className="flex items-start space-x-4 mb-4">
                <div className="relative">
                  <Avatar className="w-12 h-12">
                    <img 
                      src={`https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 100000000)}?w=150&h=150&fit=crop&crop=face`} 
                      alt={expert.name} 
                      className="object-cover" 
                    />
                  </Avatar>
                  {expert.isOnline && (
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-medium text-black truncate">{expert.name}</h3>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <div className="flex items-center">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" />
                      <span>{expert.rating}</span>
                    </div>
                    <span>•</span>
                    <span>{expert.completedProjects} projects</span>
                  </div>
                </div>
              </div>

              <p className="text-gray-600 mb-4 leading-relaxed line-clamp-2">
                {expert.bio}
              </p>

              <div className="mb-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-gray-600">Current Phase:</span>
                  <Badge variant="outline" className="text-sm">
                    {expert.phase}
                  </Badge>
                </div>
                <div className="flex flex-wrap gap-2">
                  {expert.expertise.slice(0, 2).map((skill, index) => (
                    <Badge key={index} variant="secondary" className="text-sm">
                      {skill}
                    </Badge>
                  ))}
                  {expert.expertise.length > 2 && (
                    <Badge variant="secondary" className="text-sm">
                      +{expert.expertise.length - 2}
                    </Badge>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-600">
                  {expert.activeConversations} active conversations
                </div>
                <Button size="sm" variant="outline" className="border-gray-300 text-black hover:bg-gray-50">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Connect
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Load More */}
        {filteredExperts.length > 24 && (
          <div className="text-center mt-8">
            <Button variant="outline" className="border-gray-300 text-black hover:bg-gray-50">
              Load More Experts ({filteredExperts.length - 24} remaining)
            </Button>
          </div>
        )}

        {filteredExperts.length === 0 && (
          <div className="text-center py-16">
            <Users className="w-16 h-16 text-gray-400 mx-auto mb-6" />
            <p className="text-lg text-gray-600 mb-4">
              No experts found matching your criteria.
            </p>
            <Button 
              variant="outline" 
              className="border-gray-300 text-black hover:bg-gray-50"
              onClick={() => {
                setSearchQuery('');
                setSelectedPhase('all');
                setSelectedExpertise('all');
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>

      {/* AI Networking Widget */}
      <AINetworkingWidget 
        isOpen={isNetworkingWidgetOpen}
        onToggle={() => setIsNetworkingWidgetOpen(!isNetworkingWidgetOpen)}
      />
    </div>
  );
}