import React, { useState } from 'react';
import { Users, MessageCircle, X } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

interface CommunityMember {
  id: string;
  name: string;
  avatar: string;
  phase: string;
  status: 'online' | 'building';
  lastSeen: string;
}

interface CommunityHelpWidgetProps {
  currentPhase: string;
}

export function CommunityHelpWidget({ currentPhase }: CommunityHelpWidgetProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedMember, setSelectedMember] = useState<CommunityMember | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Mock data for community members in the same phase
  const communityMembers: CommunityMember[] = [
    {
      id: '1',
      name: 'Sarah Chen',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612e0c2?w=150&h=150&fit=crop&crop=face',
      phase: currentPhase,
      status: 'building',
      lastSeen: 'Active now'
    },
    {
      id: '2',
      name: 'Marcus Rodriguez',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      phase: currentPhase,
      status: 'online',
      lastSeen: '2 min ago'
    },
    {
      id: '3',
      name: 'Priya Patel',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      phase: currentPhase,
      status: 'building',
      lastSeen: 'Active now'
    }
  ];

  const handleMemberClick = (member: CommunityMember) => {
    setSelectedMember(member);
  };

  const handleSendMessage = () => {
    // Mock message sending
    alert(`Message sent to ${selectedMember?.name}! They'll be notified.`);
    setSelectedMember(null);
  };

  if (selectedMember) {
    return (
      <div className="relative">
        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 bg-white rounded-lg shadow-lg border border-gray-200 w-80 p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <Avatar className="w-8 h-8">
                <AvatarImage src={selectedMember.avatar} />
                <AvatarFallback>{selectedMember.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium text-sm">{selectedMember.name}</p>
                <p className="text-xs text-gray-500">In {selectedMember.phase} phase</p>
              </div>
            </div>
            <button
              onClick={() => setSelectedMember(null)}
              className="p-1 hover:bg-gray-100 rounded"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          
          <div className="space-y-3">
            <textarea
              placeholder={`Ask ${selectedMember.name.split(' ')[0]} a question about the ${currentPhase} phase...`}
              className="w-full p-3 border border-gray-200 rounded-lg resize-none h-20 text-sm"
            />
            <div className="flex space-x-2">
              <button
                onClick={handleSendMessage}
                className="flex-1 bg-green-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-green-700 transition-colors"
              >
                Send Message
              </button>
              <button
                onClick={() => setSelectedMember(null)}
                className="px-4 py-2 border border-gray-200 rounded-lg text-sm hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      {isExpanded ? (
        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 bg-white rounded-lg shadow-lg border border-gray-200 w-72 p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center">
                <Users className="w-3 h-3 text-white" />
              </div>
              <h3 className="font-medium text-sm">Community Help</h3>
            </div>
            <button
              onClick={() => setIsExpanded(false)}
              className="p-1 hover:bg-gray-100 rounded"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          
          <p className="text-xs text-gray-600 mb-4">
            Connect with {communityMembers.length} people building in the {currentPhase} phase
          </p>
          
          <div className="space-y-3">
            {communityMembers.map((member) => (
              <div
                key={member.id}
                onClick={() => handleMemberClick(member)}
                className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors"
              >
                <div className="relative">
                  <Avatar className="w-8 h-8">
                    <AvatarImage src={member.avatar} />
                    <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${
                    member.status === 'building' ? 'bg-green-500' : 'bg-blue-500'
                  }`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{member.name}</p>
                  <p className="text-xs text-gray-500">{member.lastSeen}</p>
                </div>
                <MessageCircle className="w-4 h-4 text-gray-400" />
              </div>
            ))}
          </div>
        </div>
      ) : null}
      
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`bg-green-600 hover:bg-green-700 text-white rounded-full flex items-center justify-center shadow-lg transition-all duration-300 ${
          isHovered ? 'w-14 h-14' : 'w-10 h-10'
        }`}
      >
        <Users className={`transition-all duration-300 ${isHovered ? 'w-6 h-6' : 'w-4 h-4'}`} />
      </button>
    </div>
  );
}