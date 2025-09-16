import React, { useState } from 'react';
import { Bot, MessageSquare, X, Lightbulb, HelpCircle } from 'lucide-react';

interface AIHelpWidgetProps {
  currentQuestion: string;
  currentPhase: string;
}

export function AIHelpWidget({ currentQuestion, currentPhase }: AIHelpWidgetProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [conversation, setConversation] = useState<Array<{type: 'user' | 'ai', message: string}>>([]);
  const [userInput, setUserInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // AI responses for helping understand questions
  const getAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('what') || lowerMessage.includes('mean') || lowerMessage.includes('understand')) {
      return `Great question! Let me break down what this question is asking:\n\n"${currentQuestion}"\n\nThis question is designed to help you think about the core aspects of your idea. For example:\n• What specific problem are you trying to solve?\n• Who would benefit from your solution?\n• What makes your approach unique?\n\nTry starting with one specific aspect that resonates with you. What comes to mind first?`;
    }
    
    if (lowerMessage.includes('example') || lowerMessage.includes('sample')) {
      return `Here are some examples of how others have approached this question:\n\n🚀 **Tech Startup**: "People waste 2 hours daily searching for parking in urban areas. I want to create a real-time parking app that connects drivers with available spots."\n\n🌱 **Social Impact**: "Small farmers in my region struggle to sell directly to consumers. I'm exploring a platform that connects local farmers with neighborhood buyers."\n\n🎨 **Creative Solution**: "Remote workers feel isolated and unmotivated. I'm thinking about virtual co-working spaces with gamification elements."\n\nWhat problem area interests you most?`;
    }
    
    if (lowerMessage.includes('stuck') || lowerMessage.includes('help') || lowerMessage.includes('difficult')) {
      return `Feeling stuck is completely normal! Let's approach this differently:\n\n🤔 **Instead of thinking big, think small**: What's one tiny frustration you experienced today?\n\n💭 **Look around you**: What's something that could work better in your daily life?\n\n🗣️ **Think about conversations**: What do people complain about most?\n\nRemember, the best ideas often come from personal experiences. What's something you've thought "there should be a better way to do this"?`;
    }
    
    return `I understand you're working through this question. Let me ask you some guiding questions to help:\n\n• What initially drew you to this ${currentPhase} phase?\n• If you had to explain your idea to a friend in one sentence, what would you say?\n• What's the main problem you're passionate about solving?\n\nTake your time - there's no rush. What feels most important to you right now?`;
  };

  const handleSendMessage = async () => {
    if (!userInput.trim()) return;
    
    const userMessage = userInput.trim();
    setConversation(prev => [...prev, { type: 'user', message: userMessage }]);
    setUserInput('');
    setIsTyping(true);
    
    // Simulate AI thinking time
    setTimeout(() => {
      const aiResponse = getAIResponse(userMessage);
      setConversation(prev => [...prev, { type: 'ai', message: aiResponse }]);
      setIsTyping(false);
    }, 1500);
  };

  const handleQuickStart = () => {
    setConversation([{
      type: 'ai',
      message: `Hi! I'm here to help you understand this question better:\n\n"${currentQuestion}"\n\nThis is about exploring the fundamentals of your idea. Think of me as your thinking partner - I'll ask questions to help you discover insights, not give you answers.\n\nWhat part of this question feels unclear or challenging to you?`
    }]);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="relative">
      {isExpanded ? (
        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 bg-white rounded-lg shadow-lg border border-gray-200 w-80 h-96 flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 bg-red-600 rounded-full flex items-center justify-center">
                <Bot className="w-3 h-3 text-white" />
              </div>
              <h3 className="font-medium text-sm">AI Question Helper</h3>
            </div>
            <button
              onClick={() => setIsExpanded(false)}
              className="p-1 hover:bg-gray-100 rounded"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          
          {/* Chat Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3">
            {conversation.length === 0 ? (
              <div className="text-center space-y-3">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto">
                  <Lightbulb className="w-6 h-6 text-red-600" />
                </div>
                <p className="text-sm text-gray-600">
                  Ask me anything about the current question or click below to get started!
                </p>
                <button
                  onClick={handleQuickStart}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-red-700 transition-colors"
                >
                  Help me understand this question
                </button>
              </div>
            ) : (
              <>
                {conversation.map((msg, index) => (
                  <div key={index} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] p-3 rounded-lg text-sm ${
                      msg.type === 'user' 
                        ? 'bg-red-600 text-white' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      <p className="whitespace-pre-line">{msg.message}</p>
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-gray-100 p-3 rounded-lg text-sm">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" />
                        <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                        <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
          
          {/* Input Area */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex space-x-2">
              <input
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me about this question..."
                className="flex-1 p-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
              />
              <button
                onClick={handleSendMessage}
                disabled={!userInput.trim() || isTyping}
                className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <MessageSquare className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      ) : null}
      
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`bg-red-600 hover:bg-red-700 text-white rounded-full flex items-center justify-center shadow-lg transition-all duration-300 relative ${
          isHovered ? 'w-14 h-14' : 'w-10 h-10'
        }`}
      >
        <Bot className={`transition-all duration-300 ${isHovered ? 'w-6 h-6' : 'w-4 h-4'}`} />
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-800 rounded-full flex items-center justify-center">
          <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
        </div>
      </button>
    </div>
  );
}