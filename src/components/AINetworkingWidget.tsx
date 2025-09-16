import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar } from './ui/avatar';
import { 
  Bot, 
  MessageCircle, 
  Send, 
  X, 
  Minimize2, 
  Maximize2,
  Users,
  Star,
  Building,
  MapPin,
  Sparkles
} from 'lucide-react';

interface Connection {
  id: string;
  name: string;
  title: string;
  company: string;
  expertise: string[];
  matchReason: string;
  imageUrl: string;
  rating: number;
}

interface AINetworkingWidgetProps {
  isOpen: boolean;
  onToggle: () => void;
}

export function AINetworkingWidget({ isOpen, onToggle }: AINetworkingWidgetProps) {
  const [messages, setMessages] = useState([
    {
      type: 'bot' as const,
      content: "Hi! I'm your AI networking assistant. I can help you find the perfect connections based on your interests and goals. What kind of collaboration are you looking for today?",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isMinimized, setIsMinimized] = useState(false);
  const [suggestedConnections, setSuggestedConnections] = useState<Connection[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const mockConnections: Connection[] = [
    {
      id: '1',
      name: 'Dr. Sarah Chen',
      title: 'Head of AI Research',
      company: 'HealthTech Innovations',
      expertise: ['Healthcare AI', 'Machine Learning', 'Product Strategy'],
      matchReason: 'Perfect match for your healthcare tech interests',
      imageUrl: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      rating: 4.9
    },
    {
      id: '2',
      name: 'Marcus Rodriguez',
      title: 'Senior Product Manager',
      company: 'MedConnect',
      expertise: ['Product Management', 'Healthcare Technology'],
      matchReason: 'Shares your product management goals',
      imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      rating: 4.8
    }
  ];

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const newMessages = [
      ...messages,
      { type: 'user' as const, content: inputValue, timestamp: new Date() }
    ];

    // Simulate AI analysis and response
    setTimeout(() => {
      newMessages.push({
        type: 'bot' as const,
        content: "Great! Let me analyze your request and find the best matches from our community. Based on what you're looking for, I've identified some excellent connections:",
        timestamp: new Date()
      });
      
      setMessages(newMessages);
      setSuggestedConnections(mockConnections);
      setShowSuggestions(true);
    }, 1000);

    setMessages(newMessages);
    setInputValue('');
  };

  const handleConnect = (connection: Connection) => {
    // Simulate connection request
    const newMessages = [
      ...messages,
      {
        type: 'bot' as const,
        content: `Perfect! I've sent a connection request to ${connection.name} on your behalf. They'll receive a personalized message highlighting your shared interests in ${connection.expertise[0]}. You should hear back within 24 hours!`,
        timestamp: new Date()
      }
    ];
    setMessages(newMessages);
    setShowSuggestions(false);
  };

  if (!isOpen) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={onToggle}
          className="w-14 h-14 rounded-full bg-red-600 hover:bg-red-700 text-white shadow-lg"
        >
          <Bot className="w-6 h-6" />
        </Button>
        <div className="absolute -top-2 -left-2 w-4 h-4 bg-green-500 rounded-full border-2 border-white animate-pulse" />
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Card className={`w-96 bg-white border-gray-200 shadow-xl transition-all duration-300 ${
        isMinimized ? 'h-16' : 'h-[500px]'
      }`}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
              <Bot className="w-4 h-4 text-red-600" />
            </div>
            <div>
              <h3 className="font-medium text-black">AI Networking Assistant</h3>
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-green-500 rounded-full" />
                <span className="text-xs text-gray-600">Active</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMinimized(!isMinimized)}
              className="w-6 h-6 p-0"
            >
              {isMinimized ? <Maximize2 className="w-3 h-3" /> : <Minimize2 className="w-3 h-3" />}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={onToggle}
              className="w-6 h-6 p-0"
            >
              <X className="w-3 h-3" />
            </Button>
          </div>
        </div>

        {!isMinimized && (
          <>
            {/* Chat Messages */}
            <div className="flex-1 p-4 overflow-y-auto max-h-80">
              <div className="space-y-4">
                {messages.map((message, index) => (
                  <div key={index}>
                    {message.type === 'bot' && (
                      <div className="flex items-start space-x-3">
                        <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <Bot className="w-4 h-4 text-red-600" />
                        </div>
                        <div className="flex-1">
                          <div className="bg-gray-50 p-3 rounded-lg">
                            <p className="text-sm text-black">{message.content}</p>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {message.type === 'user' && (
                      <div className="flex items-start space-x-3 flex-row-reverse space-x-reverse">
                        <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-white text-xs">U</span>
                        </div>
                        <div className="flex-1">
                          <div className="bg-black text-white p-3 rounded-lg max-w-xs ml-auto">
                            <p className="text-sm">{message.content}</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Connection Suggestions */}
              {showSuggestions && (
                <div className="mt-4 space-y-3">
                  <div className="flex items-center space-x-2">
                    <Sparkles className="w-4 h-4 text-yellow-500" />
                    <span className="text-sm font-medium text-black">Smart Matches</span>
                  </div>
                  {suggestedConnections.map((connection) => (
                    <Card key={connection.id} className="p-3 border-gray-200">
                      <div className="flex items-start space-x-3">
                        <img
                          src={connection.imageUrl}
                          alt={connection.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-medium text-black truncate">{connection.name}</h4>
                          <p className="text-xs text-gray-600 truncate">{connection.title}</p>
                          <div className="flex items-center space-x-2 mt-1">
                            <Building className="w-3 h-3 text-gray-400" />
                            <span className="text-xs text-gray-500 truncate">{connection.company}</span>
                          </div>
                          
                          <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center space-x-1">
                              <Star className="w-3 h-3 text-yellow-500 fill-current" />
                              <span className="text-xs text-gray-600">{connection.rating}</span>
                            </div>
                            <Button
                              onClick={() => handleConnect(connection)}
                              size="sm"
                              className="bg-red-600 hover:bg-red-700 text-white text-xs h-6 px-2"
                            >
                              Connect
                            </Button>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-gray-200">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Describe what you're looking for..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 text-sm"
                />
                <Button 
                  onClick={handleSendMessage} 
                  disabled={!inputValue.trim()}
                  size="sm"
                  className="bg-red-600 hover:bg-red-700 text-white"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
              
              {/* Quick Actions */}
              <div className="flex flex-wrap gap-2 mt-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setInputValue("Looking for a co-founder with technical skills")}
                  className="text-xs h-7 px-2"
                >
                  Find Co-founder
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setInputValue("Need mentorship for product strategy")}
                  className="text-xs h-7 px-2"
                >
                  Get Mentorship
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setInputValue("Connect with investors")}
                  className="text-xs h-7 px-2"
                >
                  Find Investors
                </Button>
              </div>
            </div>
          </>
        )}
      </Card>
    </div>
  );
}