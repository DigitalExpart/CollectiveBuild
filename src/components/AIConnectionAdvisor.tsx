import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar } from './ui/avatar';
import { Bot, Send, MapPin, Building, Users, Star, MessageCircle } from 'lucide-react';
import { useProfile } from './ProfileContext';

interface Connection {
  id: string;
  name: string;
  title: string;
  company: string;
  location: string;
  expertise: string[];
  matchReason: string;
  imageUrl: string;
  rating: number;
  connections: number;
}

interface AIConnectionAdvisorProps {
  onComplete: () => void;
}

export function AIConnectionAdvisor({ onComplete }: AIConnectionAdvisorProps) {
  const { profileData } = useProfile();
  const [messages, setMessages] = useState<any[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [conversationStep, setConversationStep] = useState(0);
  const [suggestedConnections, setSuggestedConnections] = useState<Connection[]>([]);
  const [showConnections, setShowConnections] = useState(false);

  // Generate dynamic connections based on user profile
  const generateConnections = (): Connection[] => {
    const expertiseKeywords = profileData.professional.expertise.toLowerCase();
    const goalsKeywords = profileData.professional.goals.toLowerCase();
    
    // Determine the field based on expertise and goals
    let field = 'Technology';
    let connections: Connection[] = [];

    if (expertiseKeywords.includes('ai') || expertiseKeywords.includes('artificial intelligence') || 
        expertiseKeywords.includes('machine learning') || goalsKeywords.includes('ai')) {
      field = 'AI & Technology';
      connections = [
        {
          id: '1',
          name: 'Dr. Sarah Chen',
          title: 'Head of AI Research',
          company: 'TechForward Labs',
          location: 'San Francisco, CA',
          expertise: ['Artificial Intelligence', 'Machine Learning', 'Product Strategy'],
          matchReason: `Perfect match for your AI expertise and ${profileData.professional.goals.slice(0, 50)}...`,
          imageUrl: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
          rating: 4.9,
          connections: 2847
        },
        {
          id: '2',
          name: 'Marcus Rodriguez',
          title: 'AI Product Manager',
          company: 'Innovation Labs',
          location: 'New York, NY',
          expertise: ['AI Strategy', 'Product Development', 'Team Leadership'],
          matchReason: `Shares your focus on AI strategy and practical implementation`,
          imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
          rating: 4.8,
          connections: 1923
        },
        {
          id: '3',
          name: 'Elena Kowalski',
          title: 'AI Education Specialist',
          company: 'Learning Futures',
          location: 'Boston, MA',
          expertise: ['AI Education', 'Curriculum Design', 'Technology Training'],
          matchReason: `Expert in AI education with experience in learning system design`,
          imageUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
          rating: 4.9,
          connections: 3156
        }
      ];
    } else if (expertiseKeywords.includes('education') || expertiseKeywords.includes('learning') ||
               goalsKeywords.includes('education') || goalsKeywords.includes('teaching')) {
      field = 'Education & Learning';
      connections = [
        {
          id: '1',
          name: 'Prof. Michael Zhang',
          title: 'Director of Educational Innovation',
          company: 'Future Learning Institute',
          location: 'Stanford, CA',
          expertise: ['Educational Technology', 'Learning Systems', 'Innovation Strategy'],
          matchReason: `Aligns with your education expertise and innovation goals`,
          imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
          rating: 4.9,
          connections: 2847
        },
        {
          id: '2',
          name: 'Dr. Lisa Thompson',
          title: 'Learning Experience Designer',
          company: 'EduTech Solutions',
          location: 'Austin, TX',
          expertise: ['UX Design', 'Educational Psychology', 'Digital Learning'],
          matchReason: `Expert in learning experience design and educational systems`,
          imageUrl: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
          rating: 4.8,
          connections: 1923
        },
        {
          id: '3',
          name: 'James Wilson',
          title: 'Corporate Training Director',
          company: 'SkillBridge Corp',
          location: 'Chicago, IL',
          expertise: ['Corporate Training', 'Skill Development', 'Learning Analytics'],
          matchReason: `Specializes in practical learning systems for professional development`,
          imageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
          rating: 4.9,
          connections: 3156
        }
      ];
    } else if (expertiseKeywords.includes('business') || expertiseKeywords.includes('strategy') ||
               expertiseKeywords.includes('venture') || goalsKeywords.includes('venture')) {
      field = 'Business & Strategy';
      connections = [
        {
          id: '1',
          name: 'Sarah Mitchell',
          title: 'Venture Development Lead',
          company: 'Growth Ventures',
          location: 'London, UK',
          expertise: ['Venture Development', 'Business Strategy', 'Innovation'],
          matchReason: `Perfect match for your venture development platform goals`,
          imageUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
          rating: 4.9,
          connections: 2847
        },
        {
          id: '2',
          name: 'David Kumar',
          title: 'Strategic Innovation Manager',
          company: 'Future Build',
          location: 'Singapore',
          expertise: ['Innovation Strategy', 'Product Development', 'Market Research'],
          matchReason: `Expert in helping teams build products for problems they want to solve`,
          imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
          rating: 4.8,
          connections: 1923
        },
        {
          id: '3',
          name: 'Maria Santos',
          title: 'Business Development Strategist',
          company: 'Collective Ventures',
          location: 'São Paulo, Brazil',
          expertise: ['Business Development', 'Strategic Planning', 'Team Building'],
          matchReason: `Specializes in collective intelligence and venture development`,
          imageUrl: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
          rating: 4.9,
          connections: 3156
        }
      ];
    } else {
      // Default connections for general professional development
      connections = [
        {
          id: '1',
          name: 'Alex Johnson',
          title: 'Innovation Consultant',
          company: 'BuildForward',
          location: 'Berlin, Germany',
          expertise: ['Innovation Strategy', 'Product Development', 'Team Leadership'],
          matchReason: `Great match for your professional goals and expertise`,
          imageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
          rating: 4.9,
          connections: 2847
        },
        {
          id: '2',
          name: 'Priya Patel',
          title: 'Strategic Designer',
          company: 'Future Solutions',
          location: 'Mumbai, India',
          expertise: ['Strategic Design', 'Innovation', 'User Experience'],
          matchReason: `Expert in building solutions that address real problems`,
          imageUrl: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
          rating: 4.8,
          connections: 1923
        },
        {
          id: '3',
          name: 'Chris Anderson',
          title: 'Product Strategy Lead',
          company: 'Innovation Hub',
          location: 'Toronto, Canada',
          expertise: ['Product Strategy', 'Market Research', 'Business Development'],
          matchReason: `Shares your focus on practical solution development`,
          imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
          rating: 4.9,
          connections: 3156
        }
      ];
    }

    return connections;
  };

  // Initialize messages based on profile data
  useEffect(() => {
    const firstName = profileData.personalInfo.fullName.split(' ')[0] || 'there';
    const initialMessage = {
      type: 'bot' as const,
      content: `Hi ${firstName}! 🎉 Your professional profile is now active in the AI Network Orchestrator! I'm your AI networking assistant, and I can see you're ${profileData.professional.expertise}. To help you find the most relevant connections, what's your biggest professional challenge or goal right now?`,
      timestamp: new Date()
    };
    setMessages([initialMessage]);
  }, [profileData]);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const newMessages = [
      ...messages,
      { type: 'user' as const, content: inputValue, timestamp: new Date() }
    ];

    // Simulate AI analysis and response
    setTimeout(() => {
      if (conversationStep === 0) {
        const expertise = profileData.professional.expertise;
        const goals = profileData.professional.goals;
        
        newMessages.push({
          type: 'bot' as const,
          content: `Excellent! Based on your background in ${expertise} and your goals around ${goals}, I've identified some incredible matches in our network. Let me analyze the best connections for you...`,
          timestamp: new Date()
        });
        
        setTimeout(() => {
          newMessages.push({
            type: 'bot' as const,
            content: `Perfect! I've found 3 outstanding professionals who align perfectly with your expertise and goals. These connections have been carefully selected based on your profile and can help you advance your vision. Would you like me to introduce you?`,
            timestamp: new Date()
          });
          
          setMessages(newMessages);
          setSuggestedConnections(generateConnections());
          setShowConnections(true);
        }, 2000);
      }
      
      setMessages(newMessages);
      setConversationStep(prev => prev + 1);
    }, 1000);

    setInputValue('');
  };

  const handleConnect = (connection: Connection) => {
    // Simulate connection request
    console.log('Connecting with:', connection.name);
    
    const newMessages = [
      ...messages,
      {
        type: 'bot' as const,
        content: `Great! I've sent a connection request to ${connection.name}. They'll receive a personalized introduction highlighting your shared interests in ${connection.expertise[0]}. You should hear back within 24-48 hours!`,
        timestamp: new Date()
      }
    ];
    setMessages(newMessages);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  return (
    <div className="min-h-screen bg-white py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        {/* Header */}
        <div className="flex items-center mb-8">
          <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center mr-3 border border-red-200">
            <Bot className="w-4 h-4 text-red-600" />
          </div>
          <div>
            <h1 className="text-xl font-medium text-black">AI Connection Advisor</h1>
            <p className="text-sm text-gray-600">
              Personalized professional network recommendations for {profileData.personalInfo.fullName}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Chat Interface */}
          <div className="lg:col-span-2">
            <Card className="p-0 border-gray-200 overflow-hidden">
              {/* Chat Messages */}
              <div className="p-6 bg-gray-50 min-h-[400px]">
                <div className="space-y-4">
                  {messages.map((message, index) => (
                    <div key={index}>
                      {message.type === 'bot' && (
                        <div className="flex items-start space-x-3">
                          <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 border-2 border-red-200">
                            <Bot className="w-5 h-5 text-red-600" />
                          </div>
                          <div className="flex-1">
                            <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                              <p className="text-sm text-black leading-relaxed">{message.content}</p>
                            </div>
                          </div>
                        </div>
                      )}
                      
                      {message.type === 'user' && (
                        <div className="flex items-start space-x-3 flex-row-reverse space-x-reverse">
                          <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-sm font-medium">
                              {profileData.personalInfo.fullName.charAt(0).toUpperCase()}
                            </span>
                          </div>
                          <div className="flex-1">
                            <div className="bg-black text-white p-3 rounded-lg max-w-sm ml-auto">
                              <p className="text-sm">{message.content}</p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Input Area */}
              <div className="p-6 bg-white border-t border-gray-200">
                <div className="flex space-x-3">
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Type your response..."
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 text-sm"
                  />
                  <Button 
                    onClick={handleSendMessage} 
                    disabled={!inputValue.trim()}
                    className="bg-red-600 hover:bg-red-700 text-white px-6"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          {/* Suggested Connections */}
          <div className="lg:col-span-1">
            <div className="sticky top-6">
              <h3 className="font-medium text-black mb-4">Recommended Connections</h3>
              
              {!showConnections ? (
                <Card className="p-6 text-center border-gray-200">
                  <Bot className="w-8 h-8 text-gray-400 mx-auto mb-3" />
                  <p className="text-sm text-gray-600">
                    Share your goals to receive personalized connection recommendations
                  </p>
                </Card>
              ) : (
                <div className="space-y-4">
                  {suggestedConnections.map((connection) => (
                    <Card key={connection.id} className="p-4 border-gray-200 hover:shadow-md transition-shadow">
                      <div className="flex items-start space-x-3">
                        <img
                          src={connection.imageUrl}
                          alt={connection.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-black text-sm truncate">{connection.name}</h4>
                          <p className="text-xs text-gray-600 truncate">{connection.title}</p>
                          <p className="text-xs text-gray-500 truncate">{connection.company}</p>
                          
                          <div className="flex items-center space-x-2 mt-2">
                            <div className="flex items-center">
                              <Star className="w-3 h-3 text-yellow-500 fill-current" />
                              <span className="text-xs text-gray-600 ml-1">{connection.rating}</span>
                            </div>
                            <div className="flex items-center">
                              <Users className="w-3 h-3 text-gray-400" />
                              <span className="text-xs text-gray-600 ml-1">{connection.connections.toLocaleString()}</span>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-1 mt-2">
                            {connection.expertise.slice(0, 2).map((skill) => (
                              <Badge key={skill} variant="secondary" className="text-xs px-2 py-0.5">
                                {skill}
                              </Badge>
                            ))}
                          </div>

                          <Button
                            onClick={() => handleConnect(connection)}
                            size="sm"
                            className="w-full mt-3 bg-black hover:bg-gray-800 text-white text-xs"
                          >
                            <MessageCircle className="w-3 h-3 mr-1" />
                            Connect
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))}

                  <Button
                    onClick={onComplete}
                    className="w-full bg-red-600 hover:bg-red-700 text-white"
                  >
                    Start Building
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}