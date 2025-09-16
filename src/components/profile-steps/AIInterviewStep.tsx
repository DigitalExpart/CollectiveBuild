import React, { useState, useRef, useEffect } from 'react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Progress } from '../ui/progress';
import { Badge } from '../ui/badge';
import { Upload, Bot, User, CheckCircle, Mic, MicOff, Volume2, AlertCircle, Info } from 'lucide-react';

interface AIInterviewData {
  cvUploaded: boolean;
  interviewCompleted: boolean;
}

interface AIInterviewStepProps {
  data: AIInterviewData;
  onChange: (data: Partial<AIInterviewData>) => void;
}

interface Message {
  type: 'bot' | 'user';
  content: string;
  timestamp: Date;
  audioUrl?: string;
  isVoiceMessage?: boolean;
}

export function AIInterviewStep({ data, onChange }: AIInterviewStepProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      type: 'bot',
      content: "Hi! I'm Alex, your AI profile assistant. Let's create an amazing innovation profile together! Can you start by telling me about your current role and what you're passionate about?",
      timestamp: new Date()
    }
  ]);
  const [conversationProgress, setConversationProgress] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [isAIMuted, setIsAIMuted] = useState(false);
  const [microphoneError, setMicrophoneError] = useState<string | null>(null);
  const [microphoneSupported, setMicrophoneSupported] = useState(true);
  const [hasTestedMicrophone, setHasTestedMicrophone] = useState(false);
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordingTimerRef = useRef<NodeJS.Timeout | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  // Check microphone support on component mount
  useEffect(() => {
    checkMicrophoneSupport();
  }, []);

  const checkMicrophoneSupport = () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setMicrophoneSupported(false);
      setMicrophoneError('Your browser does not support microphone access. Please use a modern browser or type your responses instead.');
    }
  };

  const testMicrophoneAccess = async () => {
    if (!microphoneSupported) return;
    
    try {
      setMicrophoneError(null);
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      // Test successful - stop the stream immediately
      stream.getTracks().forEach(track => track.stop());
      setHasTestedMicrophone(true);
      setMicrophoneError(null);
      
    } catch (error: any) {
      setHasTestedMicrophone(true);
      
      if (error.name === 'NotAllowedError') {
        setMicrophoneError('Microphone access was denied. Please allow microphone access in your browser settings and refresh the page, or use the text input option below.');
      } else if (error.name === 'NotFoundError') {
        setMicrophoneError('No microphone found. Please connect a microphone or use the text input option below.');
      } else if (error.name === 'NotReadableError') {
        setMicrophoneError('Microphone is being used by another application. Please close other applications using the microphone or use the text input option below.');
      } else {
        setMicrophoneError('Unable to access microphone. Please check your browser settings or use the text input option below.');
      }
    }
  };

  const handleFileUpload = () => {
    // Simulate file upload
    onChange({ cvUploaded: true });
  };

  const startRecording = async () => {
    if (!microphoneSupported) {
      setMicrophoneError('Microphone not supported. Please use the text input below.');
      return;
    }

    try {
      setMicrophoneError(null);
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        const audioUrl = URL.createObjectURL(audioBlob);
        
        // Simulate transcription
        const mockTranscriptions = [
          "I'm currently working as a product manager at a tech startup, and I'm really passionate about using technology to solve healthcare problems.",
          "I'm most excited about the intersection of AI and healthcare. I think there's huge potential to make medical care more accessible and personalized.",
          "I want to build solutions that can help doctors make better decisions and help patients get the care they need more efficiently.",
          "I'd love to connect with other innovators in the healthcare space and potentially collaborate on new projects.",
          "I think my background in both technology and healthcare gives me a unique perspective on what's possible."
        ];
        
        const transcription = mockTranscriptions[Math.min(conversationProgress, mockTranscriptions.length - 1)];
        
        handleSendMessage(transcription, audioUrl, true);
        
        // Stop all tracks
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordingTime(0);
      
      // Start timer
      recordingTimerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);

    } catch (error: any) {
      console.error('Error accessing microphone:', error);
      
      if (error.name === 'NotAllowedError') {
        setMicrophoneError('Microphone access was denied. Please allow microphone access and try again, or use the text input below.');
      } else if (error.name === 'NotFoundError') {
        setMicrophoneError('No microphone found. Please connect a microphone or use the text input below.');
      } else if (error.name === 'NotReadableError') {
        setMicrophoneError('Microphone is being used by another application. Please close other apps using the microphone or use the text input below.');
      } else {
        setMicrophoneError('Unable to access microphone. Please check your browser settings or use the text input below.');
      }
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      
      if (recordingTimerRef.current) {
        clearInterval(recordingTimerRef.current);
        recordingTimerRef.current = null;
      }
    }
  };

  const handleSendMessage = (content: string, audioUrl?: string, isVoice?: boolean) => {
    if (!content.trim()) return;

    const newMessages = [
      ...messages,
      { 
        type: 'user' as const, 
        content, 
        timestamp: new Date(),
        audioUrl,
        isVoiceMessage: isVoice
      }
    ];

    // Simulate AI response
    setTimeout(() => {
      const responses = [
        "That's fascinating! Tell me more about what drives your passion in this field.",
        "Excellent! What specific challenges are you hoping to solve or opportunities you want to explore?",
        "Great insights! How do you see yourself contributing to innovation in your industry?",
        "Perfect! Your profile is looking comprehensive. Is there anything else you'd like to add about your innovation goals?",
        "Wonderful! Your profile is now complete and ready to connect with the right people in your network."
      ];
      
      const responseIndex = Math.min(conversationProgress, responses.length - 1);
      newMessages.push({
        type: 'bot' as const,
        content: responses[responseIndex],
        timestamp: new Date()
      });
      
      setMessages(newMessages);
      setConversationProgress(prev => Math.min(prev + 1, 5));
      
      if (conversationProgress >= 4) {
        onChange({ interviewCompleted: true });
      }
    }, 1000);

    setMessages(newMessages);
    setConversationProgress(prev => prev + 1);
  };

  const simulateResponse = () => {
    const mockResponses = [
      "I'm a software engineer with 5 years of experience, passionate about building user-centric products that solve real problems.",
      "I'm particularly interested in sustainable technology and how we can use innovation to address climate change challenges.",
      "I want to transition into product management and eventually start my own company focused on environmental solutions.",
      "I'm looking to connect with other entrepreneurs and investors who share my vision for sustainable innovation.",
      "I believe my technical background combined with my passion for sustainability makes me well-positioned to create meaningful change."
    ];
    
    const response = mockResponses[Math.min(conversationProgress, mockResponses.length - 1)];
    handleSendMessage(response);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center mb-6">
        <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center mr-3 border border-orange-200">
          <Bot className="w-4 h-4 text-orange-600" />
        </div>
        <div>
          <h2 className="font-medium text-black">AI-Powered Profile Interview</h2>
          <p className="text-sm text-gray-600">
            Have a natural conversation to create a richer, more detailed profile
          </p>
        </div>
      </div>

      {/* CV Upload Section */}
      <div>
        <h3 className="font-medium mb-3 text-black">CV/Resume Upload (Optional)</h3>
        <Card className="border-2 border-dashed border-gray-300 p-6 text-center">
          <Upload className="w-8 h-8 text-gray-400 mx-auto mb-3" />
          <p className="text-sm text-gray-600 mb-3">
            Upload your CV or resume (PDF, DOCX)
          </p>
          <Button variant="outline" onClick={handleFileUpload} className="border-gray-300 text-black hover:bg-gray-50">
            Choose File
          </Button>
          <p className="text-xs text-gray-500 mt-2">
            {data.cvUploaded ? '✓ File uploaded successfully' : 'No file chosen'}
          </p>
        </Card>
      </div>

      {/* Conversation Progress */}
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-black">Conversation Progress</span>
          <span className="text-sm text-gray-600">{conversationProgress}/5 questions</span>
        </div>
        <Progress value={(conversationProgress / 5) * 100} className="h-2" />
      </div>

      {/* Microphone Permission Notice */}
      {!hasTestedMicrophone && microphoneSupported && (
        <Card className="p-4 bg-blue-50 border-blue-200">
          <div className="flex items-start space-x-3">
            <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h4 className="font-medium text-blue-900 mb-2">Voice Recording Available</h4>
              <p className="text-sm text-blue-800 mb-3">
                You can respond using voice notes! Click the button below to test your microphone access, or scroll down to use text input.
              </p>
              <Button 
                onClick={testMicrophoneAccess}
                size="sm"
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Mic className="w-4 h-4 mr-2" />
                Test Microphone
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Microphone Error Display */}
      {microphoneError && (
        <Card className="p-4 bg-red-50 border-red-200">
          <div className="flex items-start space-x-3">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h4 className="font-medium text-red-900 mb-2">Voice Recording Unavailable</h4>
              <p className="text-sm text-red-800 mb-3">{microphoneError}</p>
              <div className="flex items-center space-x-3">
                <Button 
                  onClick={testMicrophoneAccess}
                  size="sm"
                  variant="outline"
                  className="border-red-300 text-red-700 hover:bg-red-100"
                >
                  <Mic className="w-4 h-4 mr-2" />
                  Try Again
                </Button>
                <span className="text-sm text-red-700">or use text input below</span>
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* AI Interview Chat */}
      <Card className="p-0 border-gray-200 overflow-hidden">
        {/* Chat Messages Area */}
        <div className="p-6 bg-gray-50 min-h-[300px]">
          <div className="space-y-4">
            {messages.map((message, index) => (
              <div key={index}>
                {message.type === 'bot' && (
                  <div className="flex items-start space-x-3">
                    <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0 border-2 border-orange-200">
                      <Bot className="w-5 h-5 text-orange-600" />
                    </div>
                    <div className="flex-1">
                      <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                        <p className="text-sm text-black leading-relaxed">{message.content}</p>
                      </div>
                      <div className="flex items-center mt-2 text-xs text-gray-500">
                        <span>{formatTime(message.timestamp)}</span>
                      </div>
                    </div>
                  </div>
                )}
                
                {message.type === 'user' && (
                  <div className="flex items-start space-x-3 flex-row-reverse space-x-reverse">
                    <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center flex-shrink-0">
                      <User className="w-4 h-4 text-white" />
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

        {/* Controls Area */}
        {!data.interviewCompleted && (
          <div className="p-6 bg-white border-t border-gray-200 space-y-4">
            {/* Voice Recording Section */}
            {hasTestedMicrophone && !microphoneError && (
              <div>
                <h4 className="text-sm font-medium text-black mb-3">Voice Response</h4>
                <div className="flex items-center justify-center space-x-4">
                  <Button
                    onMouseDown={startRecording}
                    onMouseUp={stopRecording}
                    onMouseLeave={stopRecording}
                    disabled={!!microphoneError}
                    className={`px-6 py-3 text-white font-medium rounded-lg flex items-center space-x-2 ${
                      isRecording ? 'bg-red-600 hover:bg-red-700' : 'bg-black hover:bg-gray-800'
                    }`}
                  >
                    <Mic className="w-4 h-4" />
                    <span>{isRecording ? `Recording... (${recordingTime}s)` : 'Hold to Speak'}</span>
                  </Button>
                  
                  <Button
                    onClick={() => setIsAIMuted(!isAIMuted)}
                    variant="outline"
                    className="px-6 py-3 border-gray-300 text-black hover:bg-gray-50 flex items-center space-x-2"
                  >
                    {isAIMuted ? <MicOff className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    <span>{isAIMuted ? 'Unmute AI' : 'Mute AI'}</span>
                  </Button>
                </div>
              </div>
            )}
            
            {/* Text Input Section */}
            <div>
              <h4 className="text-sm font-medium text-black mb-3">Text Response</h4>
              <div className="flex space-x-3">
                <input
                  type="text"
                  placeholder="Type your response here..."
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      const target = e.target as HTMLInputElement;
                      if (target.value.trim()) {
                        handleSendMessage(target.value);
                        target.value = '';
                      }
                    }
                  }}
                />
                <Button 
                  onClick={(e) => {
                    const input = e.currentTarget.parentElement?.querySelector('input') as HTMLInputElement;
                    if (input?.value.trim()) {
                      handleSendMessage(input.value);
                      input.value = '';
                    }
                  }}
                  className="bg-orange-600 hover:bg-orange-700 text-white px-6"
                >
                  Send
                </Button>
              </div>
            </div>
            
            <div className="text-center">
              <button
                onClick={simulateResponse}
                className="text-sm text-gray-600 hover:text-black cursor-pointer"
              >
                💡 Need inspiration? Click here to simulate a sample response
              </button>
            </div>
          </div>
        )}

        {data.interviewCompleted && (
          <div className="p-6 bg-green-50 border-t border-green-200">
            <div className="flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
              <span className="text-sm text-green-700 font-medium">
                Profile interview completed successfully!
              </span>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}