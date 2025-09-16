import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { ArrowRight, CheckCircle, Circle, User, Bot, FileText, Target, Lightbulb, ChevronDown, ChevronRight, Search, MessageCircle, Code, Figma, Laptop, Building, Globe, Euro, Download, Wrench } from 'lucide-react';
import { Canvas } from './Canvas';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { CommunityHelpWidget } from './CommunityHelpWidget';
import { AIHelpWidget } from './AIHelpWidget';

interface WorkspaceProps {
  pathType: 'work-problem' | 'skills-passion' | 'existing-idea';
}

interface SubPhase {
  id: string;
  name: string;
  status: 'completed' | 'active' | 'upcoming';
}

interface Phase {
  id: string;
  name: string;
  status: 'completed' | 'active' | 'upcoming';
  agent: string;
  subPhases: SubPhase[];
}

interface CanvasNote {
  id: string;
  content: string;
  type: 'question' | 'answer' | 'insight';
  x: number;
  y: number;
  color: string;
  questionIndex?: number;
}

interface Expert {
  id: number;
  name: string;
  expertise: string;
  relevance: string;
  image: string;
}

export function Workspace({ pathType }: WorkspaceProps) {
  const [currentPhase, setCurrentPhase] = useState(0); // Start with Ideation phase
  const [expandedPhases, setExpandedPhases] = useState<string[]>(['ideation']);
  const [currentSubPhase, setCurrentSubPhase] = useState<string>('ideation-sub');
  const [selectedFundingProgram, setSelectedFundingProgram] = useState<string | null>(null);
  const [selectedPrototypePlatform, setSelectedPrototypePlatform] = useState<string | null>(null);
  const [replitPromptIndex, setReplitPromptIndex] = useState(0);
  const [responseCounter, setResponseCounter] = useState(0);
  const [projectDomain, setProjectDomain] = useState<string>(''); // Track the domain based on user responses
  const [messages, setMessages] = useState([
    {
      type: 'system' as const,
      content: 'Welcome! I\'m your Idea Agent. Let\'s explore and develop your innovative solution concept through key questions.',
      timestamp: new Date()
    }
  ]);

  // Initialize phases with ideation active
  const [phases, setPhases] = useState<Phase[]>([
    { 
      id: 'ideation', 
      name: 'Ideation', 
      status: 'active', 
      agent: 'Idea Agent',
      subPhases: [
        { id: 'ideation-sub', name: 'Ideation', status: 'active' },
        { id: 'emotion', name: 'Emotion', status: 'upcoming' },
        { id: 'refinement', name: 'Refinement', status: 'upcoming' },
        { id: 'conversation', name: 'Conversation', status: 'upcoming' }
      ]
    },
    { 
      id: 'problem-finding', 
      name: 'Problem Finding', 
      status: 'upcoming', 
      agent: 'Validation Agent',
      subPhases: [
        { id: 'problem-identification', name: '1. Problem Identification', status: 'upcoming' },
        { id: 'user-insight', name: '2. User Insight & Empathy', status: 'upcoming' },
        { id: 'assumption-testing', name: '3. Assumption Testing', status: 'upcoming' },
        { id: 'community-validation', name: '4. Community Validation', status: 'upcoming' },
        { id: 'journey-mapping', name: '5. Journey & Experience Mapping', status: 'upcoming' },
        { id: 'market-analysis', name: '6. Market & Competitive Analysis', status: 'upcoming' },
        { id: 'ethics-inclusion', name: '7. Ethics & Inclusion (Advanced)', status: 'upcoming' },
        { id: 'v1-business-model', name: 'V1 Business model', status: 'upcoming' },
        { id: 'conversation-pf', name: 'Conversation', status: 'upcoming' }
      ]
    },
    { 
      id: 'solution', 
      name: 'Solution', 
      status: 'upcoming', 
      agent: 'Research Agent',
      subPhases: [
        { id: 'solution-archetype', name: 'Solution Archetype', status: 'upcoming' },
        { id: 'problem-to-feature', name: 'Problem to feature to outcome', status: 'upcoming' },
        { id: 'concept-prototype', name: 'Concept prototyping and testing', status: 'upcoming' },
        { id: 'desirability-emotional', name: 'Desirability and emotional resonance', status: 'upcoming' },
        { id: 'differentiation-strategic', name: 'Differentiation and strategic fit', status: 'upcoming' }
      ]
    },
    { 
      id: 'prototype', 
      name: 'Prototype', 
      status: 'upcoming', 
      agent: 'Prototype Agent',
      subPhases: [
        { id: 'capability-assessment', name: 'Capability Assessment', status: 'upcoming' },
        { id: 'use-case-agent', name: 'Use Case Specific Agent', status: 'upcoming' },
        { id: 'building-testing', name: 'Building and Testing', status: 'upcoming' },
        { id: 'evaluation', name: 'Evaluation', status: 'upcoming' }
      ]
    },
    { 
      id: 'business', 
      name: 'Business', 
      status: 'upcoming', 
      agent: 'Business Agent',
      subPhases: [
        { id: 'business-model', name: 'Business Model', status: 'upcoming' },
        { id: 'final-bm', name: 'Final BM', status: 'upcoming' },
        { id: 'pitch-document', name: 'Pitch Document', status: 'upcoming' }
      ]
    },
    { 
      id: 'funding', 
      name: 'Funding', 
      status: 'upcoming', 
      agent: 'Funding Agent',
      subPhases: [
        { id: 'find-funder', name: 'Find Funder', status: 'upcoming' },
        { id: 'application-process', name: 'Application Process', status: 'upcoming' },
        { id: 'community-reach-out', name: 'Community Reach Out', status: 'upcoming' }
      ]
    }
  ]);

  // Professional grid positioning system
  const createGridPosition = (index: number, notesPerRow: number = 5, startX: number = 120, startY: number = 120, spacing: number = 200) => {
    const row = Math.floor(index / notesPerRow);
    const col = index % notesPerRow;
    return {
      x: startX + (col * spacing),
      y: startY + (row * spacing)
    };
  };

  // Organized phase-specific post-it note collections (excluding ideation)
  const phaseNotes = {
    'problem-finding': [
      // Market Analysis Row (Purple/Blue)
      { content: 'Market Size: €2.3B growing at 7.2% annually', color: '#E1D4F9', category: 'market' },
      { content: 'Target Demographics: 25-45 professionals', color: '#E1D4F9', category: 'market' },
      { content: 'Geographic Focus: European markets', color: '#E1D4F9', category: 'market' },
      { content: 'Growth Rate: 15% YoY in digital adoption', color: '#E1D4F9', category: 'market' },
      { content: 'Market Trends: Mobile-first solutions', color: '#E1D4F9', category: 'market' },
      
      // User Research Row (Green)
      { content: '78% of users struggle with current solutions', color: '#C8E6C9', category: 'users' },
      { content: 'Users spend 2.5 hours/week on this problem', color: '#C8E6C9', category: 'users' },
      { content: 'Primary pain: Information scattered', color: '#C8E6C9', category: 'users' },
      { content: '65% willing to pay €5-15/month', color: '#C8E6C9', category: 'users' },
      { content: 'User Journey: 7 steps, 3 friction points', color: '#C8E6C9', category: 'users' },
      
      // Competition Row (Orange)
      { content: 'Competitor A: 2M users, limited features', color: '#FFE0B2', category: 'competition' },
      { content: 'Competitor B: Enterprise focus, complex UX', color: '#FFE0B2', category: 'competition' },
      { content: 'Gap: No solution combines simplicity + power', color: '#FFE0B2', category: 'competition' },
      { content: 'Opportunity: Mobile-first approach missing', color: '#FFE0B2', category: 'competition' },
      { content: 'Competitive Advantage: AI-powered features', color: '#FFE0B2', category: 'competition' },
      
      // Validation Row (Blue)
      { content: 'Validation: 200+ user interviews completed', color: '#BBDEFB', category: 'validation' },
      { content: 'Survey Results: 89% interest in solution', color: '#BBDEFB', category: 'validation' },
      { content: 'Beta Signups: 500+ pre-registrations', color: '#BBDEFB', category: 'validation' },
      { content: 'Expert Feedback: Positive market assessment', color: '#BBDEFB', category: 'validation' },
      { content: 'Regulatory: Compliance requirements identified', color: '#BBDEFB', category: 'validation' }
    ],
    
    solution: [
      // Core Technology Row (Blue)
      { content: 'AI-powered recommendation engine', color: '#BBDEFB', category: 'tech' },
      { content: 'Real-time data processing', color: '#BBDEFB', category: 'tech' },
      { content: 'Machine learning optimization', color: '#BBDEFB', category: 'tech' },
      { content: 'Cloud-native architecture', color: '#BBDEFB', category: 'tech' },
      { content: 'API-first design approach', color: '#BBDEFB', category: 'tech' },
      
      // User Experience Row (Green)
      { content: 'Intuitive mobile-first interface', color: '#C8E6C9', category: 'ux' },
      { content: 'Progressive web app capabilities', color: '#C8E6C9', category: 'ux' },
      { content: 'Voice interface integration', color: '#C8E6C9', category: 'ux' },
      { content: 'Offline functionality support', color: '#C8E6C9', category: 'ux' },
      { content: 'Accessibility WCAG 2.1 compliant', color: '#C8E6C9', category: 'ux' },
      
      // Features Row (Yellow)
      { content: 'Personalized dashboard layouts', color: '#FFF9C4', category: 'features' },
      { content: 'Smart notifications system', color: '#FFF9C4', category: 'features' },
      { content: 'Community knowledge sharing', color: '#FFF9C4', category: 'features' },
      { content: 'Advanced analytics insights', color: '#FFF9C4', category: 'features' },
      { content: 'Multi-language support (15+)', color: '#FFF9C4', category: 'features' },
      
      // Integration Row (Purple)
      { content: 'Third-party API integrations', color: '#E1D4F9', category: 'integration' },
      { content: 'Enterprise system compatibility', color: '#E1D4F9', category: 'integration' },
      { content: 'Social media platform sync', color: '#E1D4F9', category: 'integration' },
      { content: 'Payment gateway integration', color: '#E1D4F9', category: 'integration' },
      { content: 'CRM system connectivity', color: '#E1D4F9', category: 'integration' }
    ],
    
    prototype: [
      // Architecture Row (Blue)
      { content: 'React + TypeScript frontend', color: '#BBDEFB', category: 'architecture' },
      { content: 'Node.js + Express backend', color: '#BBDEFB', category: 'architecture' },
      { content: 'PostgreSQL database', color: '#BBDEFB', category: 'architecture' },
      { content: 'Redis caching layer', color: '#BBDEFB', category: 'architecture' },
      { content: 'AWS cloud infrastructure', color: '#BBDEFB', category: 'architecture' },
      
      // AI/ML Row (Purple)
      { content: 'TensorFlow.js integration', color: '#E1D4F9', category: 'ai' },
      { content: 'OpenAI GPT API', color: '#E1D4F9', category: 'ai' },
      { content: 'Computer vision capabilities', color: '#E1D4F9', category: 'ai' },
      { content: 'Natural language processing', color: '#E1D4F9', category: 'ai' },
      { content: 'Recommendation algorithms', color: '#E1D4F9', category: 'ai' },
      
      // Security Row (Red)
      { content: 'End-to-end encryption', color: '#FFCDD2', category: 'security' },
      { content: 'OAuth 2.0 authentication', color: '#FFCDD2', category: 'security' },
      { content: 'GDPR compliance framework', color: '#FFCDD2', category: 'security' },
      { content: 'API rate limiting', color: '#FFCDD2', category: 'security' },
      { content: 'Data anonymization', color: '#FFCDD2', category: 'security' },
      
      // Testing Row (Yellow)
      { content: 'Unit testing with Jest', color: '#FFF9C4', category: 'testing' },
      { content: 'E2E testing with Playwright', color: '#FFF9C4', category: 'testing' },
      { content: 'Load testing strategy', color: '#FFF9C4', category: 'testing' },
      { content: 'A/B testing framework', color: '#FFF9C4', category: 'testing' },
      { content: 'User acceptance testing', color: '#FFF9C4', category: 'testing' },
      
      // Deployment Row (Green)
      { content: 'Docker containerization', color: '#C8E6C9', category: 'deployment' },
      { content: 'CI/CD with GitHub Actions', color: '#C8E6C9', category: 'deployment' },
      { content: 'Blue-green deployment', color: '#C8E6C9', category: 'deployment' },
      { content: 'Monitoring and alerting', color: '#C8E6C9', category: 'deployment' },
      { content: 'Performance optimization', color: '#C8E6C9', category: 'deployment' }
    ],
    
    business: [
      // Revenue Model Row (Green)
      { content: 'Freemium: Basic free, Pro €9.99/month', color: '#C8E6C9', category: 'revenue' },
      { content: 'Enterprise tier: €99/month per team', color: '#C8E6C9', category: 'revenue' },
      { content: 'API usage: €0.01 per request', color: '#C8E6C9', category: 'revenue' },
      { content: 'Revenue target: €500K ARR Year 1', color: '#C8E6C9', category: 'revenue' },
      { content: 'Subscription retention: 85% target', color: '#C8E6C9', category: 'revenue' },
      
      // Customer Acquisition Row (Blue)
      { content: 'Customer acquisition cost: €25', color: '#BBDEFB', category: 'acquisition' },
      { content: 'Lifetime value target: €300', color: '#BBDEFB', category: 'acquisition' },
      { content: 'Churn rate goal: <5% monthly', color: '#BBDEFB', category: 'acquisition' },
      { content: 'Referral program: 20% commission', color: '#BBDEFB', category: 'acquisition' },
      { content: 'Content marketing strategy', color: '#BBDEFB', category: 'acquisition' },
      
      // Market Strategy Row (Purple)
      { content: 'Market penetration: 0.1% Year 1', color: '#E1D4F9', category: 'strategy' },
      { content: 'Partnership with industry leaders', color: '#E1D4F9', category: 'strategy' },
      { content: 'Distribution via app stores', color: '#E1D4F9', category: 'strategy' },
      { content: 'International expansion plan', color: '#E1D4F9', category: 'strategy' },
      { content: 'Community building initiatives', color: '#E1D4F9', category: 'strategy' },
      
      // Operations Row (Orange)
      { content: 'Legal structure: Delaware C-Corp', color: '#FFE0B2', category: 'operations' },
      { content: 'IP strategy and trademark filing', color: '#FFE0B2', category: 'operations' },
      { content: 'Team scaling plan', color: '#FFE0B2', category: 'operations' },
      { content: 'Operational efficiency metrics', color: '#FFE0B2', category: 'operations' },
      { content: 'Quality assurance processes', color: '#FFE0B2', category: 'operations' }
    ],
    
    funding: [
      // Funding Stages Row (Green)
      { content: 'Pre-seed target: €250K for MVP', color: '#C8E6C9', category: 'stages' },
      { content: 'Seed round: €1M for expansion', color: '#C8E6C9', category: 'stages' },
      { content: 'Series A: €5M for scaling', color: '#C8E6C9', category: 'stages' },
      { content: 'Revenue milestone triggers', color: '#C8E6C9', category: 'stages' },
      { content: 'Exit strategy: 5-7 years', color: '#C8E6C9', category: 'stages' },
      
      // Grant Opportunities Row (Blue)
      { content: 'EIC Accelerator: €500K-2.5M', color: '#BBDEFB', category: 'grants' },
      { content: 'EIT Climate-KIC: €50K-300K', color: '#BBDEFB', category: 'grants' },
      { content: 'Horizon Europe: €100K-3M', color: '#BBDEFB', category: 'grants' },
      { content: 'National innovation grants', color: '#BBDEFB', category: 'grants' },
      { content: 'EU Digital Programme funding', color: '#BBDEFB', category: 'grants' },
      
      // Investor Types Row (Purple)
      { content: 'Angel investors: Tech veterans', color: '#E1D4F9', category: 'investors' },
      { content: 'VC firms: Climate and tech focused', color: '#E1D4F9', category: 'investors' },
      { content: 'Corporate VCs: Strategic partners', color: '#E1D4F9', category: 'investors' },
      { content: 'Impact investors: ESG focus', color: '#E1D4F9', category: 'investors' },
      { content: 'Government innovation funds', color: '#E1D4F9', category: 'investors' },
      
      // Application Materials Row (Yellow)
      { content: 'Pitch deck: 10 slides maximum', color: '#FFF9C4', category: 'materials' },
      { content: 'Financial projections: 5-year model', color: '#FFF9C4', category: 'materials' },
      { content: 'Market analysis: TAM/SAM/SOM', color: '#FFF9C4', category: 'materials' },
      { content: 'Competitive analysis report', color: '#FFF9C4', category: 'materials' },
      { content: 'Due diligence documentation', color: '#FFF9C4', category: 'materials' }
    ]
  };

  // Ideation-specific data
  const ideationData = {
    questions: [
      'What problem or opportunity are you most passionate about addressing?',
      'Who do you think is most affected by this challenge?',
      'What would an ideal solution look like to you?',
      'How do you envision technology helping solve this problem?'
    ]
  };

  // Prototype-specific data
  const prototypeData = {
    questions: [
      'What specific outcome do you want your prototype to achieve?',
      'What\'s your primary goal: User education, Action guidance, or Both?',
      'Which geographic regions should your prototype support initially?'
    ],
    platforms: [
      {
        id: 'replit',
        name: 'Replit',
        description: 'Full-stack web application with AI integration',
        icon: Code,
        pros: ['Real AI integration', 'Database support', 'Instant deployment', 'Team collaboration'],
        cons: ['Requires coding knowledge', 'Resource limitations'],
        timeEstimate: '2-3 hours',
        complexity: 'Advanced'
      },
      {
        id: 'figma',
        name: 'Figma Prototype',
        description: 'Interactive mockup with simulated AI responses',
        icon: Figma,
        pros: ['Quick to build', 'Great for user testing', 'No coding required', 'Easy iteration'],
        cons: ['No real AI', 'Limited functionality'],
        timeEstimate: '30-60 minutes',
        complexity: 'Beginner'
      },
      {
        id: 'custom',
        name: 'Custom Development',
        description: 'Choose your own development platform and stack',
        icon: Laptop,
        pros: ['Full control', 'Any tech stack', 'Professional grade', 'Scalable'],
        cons: ['Time intensive', 'Requires expertise'],
        timeEstimate: '4-8 hours',
        complexity: 'Expert'
      }
    ],
    replitPrompts: [
      {
        title: 'Project Setup & Structure',
        content: `Create your solution as a React App in Replit:

**Project Setup:**
- Start new Replit project with React template
- Install key dependencies for your specific solution

**File Structure:**
src/
  components/
    - MainInterface.jsx (primary user interface)
    - DataProcessor.jsx (core logic and processing)
    - UserGuidance.jsx (user guidance and instructions)
    - ImpactTracker.jsx (progress and impact metrics)
  utils/
    - processLogic.js (core processing logic)
    - dataManagement.js (data handling and storage)
  App.jsx (main application routing)

**Key Dependencies:**
- Choose appropriate libraries based on your solution needs
- Consider API integrations for enhanced functionality
- Add location/region-specific packages if needed

**Basic Flow:** Input → Processing → Guidance → Impact Tracking`
      },
      {
        title: 'Core Functionality Integration',
        content: `Build the main processing system for your solution:

**Primary System Setup:**
- Configure main processing logic
- Set up data handling pipeline
- Implement core identification/analysis features
- Handle different input types and formats

**Processing Capabilities:**
- Define what your system can identify/analyze
- Set up confidence scoring for results
- Handle edge cases and error scenarios
- Create fallback options for unclear inputs

**Output Structure:**
{
  results: [
    { type: 'primary_result', confidence: 0.95 },
    { type: 'secondary_option', confidence: 0.87 }
  ],
  category: 'solution_category',
  actionRequired: true,
  recommendations: ['step 1', 'step 2', 'step 3']
}

**Error Handling:**
- Low confidence scores → alternative suggestions
- Unrecognizable inputs → general guidance
- Network issues → offline functionality`
      },
      {
        title: 'User Guidance System',
        content: `Create comprehensive guidance framework:

**Primary Guidance Component:**
- Clear step-by-step instructions
- Alternative approaches and options
- Best practice recommendations
- Common pitfall warnings

**Enhanced User Experience:**
- Location-specific information
- Personalized recommendations
- Progress tracking and checkpoints
- Resource and tool suggestions

**Advanced Features:**
- Auto-detect user context
- Region/country-specific guidelines
- Multi-language support for broader reach
- Integration with external resources

**User Interface:**
- Intuitive step-by-step flow
- Visual guides and illustrations
- Save progress for future reference
- Export results and recommendations`
      },
      {
        title: 'Impact Tracking & Deployment',
        content: `Add impact measurement and deployment features:

**Impact Metrics Dashboard:**
- Track solution effectiveness
- Monitor user success rates
- Measure problem resolution
- Calculate improvement metrics
- Community-wide impact aggregation

**Engagement Features:**
- Achievement system for user milestones
- Progress reports with visual insights
- Social sharing of success stories
- Community leaderboards and recognition
- Streak tracking for consistent usage

**User Experience Enhancements:**
- Save user history and preferences
- Smart notifications and reminders
- Offline mode for basic functionality
- Mobile-responsive design

**Deployment & Testing:**
- Test with diverse scenarios and edge cases
- Deploy to Replit hosting with custom domain
- Set up analytics for user behavior insights
- Configure monitoring and performance tracking
- Launch beta version with user feedback system

**Final Touches:**
- Comprehensive user onboarding
- Help documentation and FAQ
- Privacy policy and data handling
- Support contact and feedback system`
      }
    ]
  };

  // Funding-specific data
  const fundingData = {
    questions: [
      'What type of funding are you most interested in: Government grants, Private investors, or EU programs?',
      'What stage is your solution: Early concept, Working prototype, or Market-ready product?', 
      'What\'s your primary geographic focus: European market, Global expansion, or Specific country/region?'
    ],
    fundingPrograms: [
      {
        id: 'eic-accelerator',
        name: 'EIC Accelerator',
        organization: 'European Innovation Council',
        type: 'Grant + Equity',
        amount: '€500K - €2.5M + up to €15M equity',
        description: 'For breakthrough innovations with commercial potential and societal impact',
        icon: Euro,
        focus: 'Deep tech, sustainability, digital transformation',
        stage: 'Scale-up ready startups',
        timeline: '6-month evaluation process',
        successRate: '3-5%'
      },
      {
        id: 'eit-climate',
        name: 'EIT Climate-KIC',
        organization: 'European Institute of Innovation & Technology',
        type: 'Grant',
        amount: '€50K - €300K',
        description: 'Climate innovation accelerator and funding program',
        icon: Globe,
        focus: 'Climate solutions, circular economy, sustainable cities',
        stage: 'Early to growth stage',
        timeline: '3-4 month application process',
        successRate: '15-20%'
      },
      {
        id: 'horizon-europe',
        name: 'Horizon Europe',
        organization: 'European Commission',
        type: 'Grant',
        amount: '€100K - €3M',
        description: 'EU research and innovation programme',
        icon: Building,
        focus: 'Green Deal, digital transformation, health',
        stage: 'Research to market',
        timeline: '8-12 month evaluation',
        successRate: '12-15%'
      }
    ]
  };

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [responses, setResponses] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [communitySearchValue, setCommunitySearchValue] = useState('');
  const [canvasNotes, setCanvasNotes] = useState<CanvasNote[]>([]);
  const [hmwStatement, setHmwStatement] = useState('How might we create an innovative solution to address real-world challenges?');

  // Function to get organized phase-specific notes
  const getOrganizedPhaseNotes = (phaseId: string): CanvasNote[] => {
    if (phaseId === 'ideation') {
      return []; // Always start empty for ideation
    }
    
    const notes = phaseNotes[phaseId as keyof typeof phaseNotes] || [];
    return notes.map((note, index) => {
      const position = createGridPosition(index, 5, 120, 120, 200);
      return {
        id: `${phaseId}-note-${index}`,
        content: note.content,
        type: 'insight' as const,
        x: position.x,
        y: position.y,
        color: note.color
      };
    });
  };

  // Initialize ideation phase with EMPTY canvas
  useEffect(() => {
    // Start with completely empty canvas for ideation
    setCanvasNotes([]);
    
    // Start with ideation questions
    setMessages(prev => [...prev, {
      type: 'system',
      content: ideationData.questions[0],
      timestamp: new Date()
    }]);
  }, []);

  // Analyze user responses to determine project domain
  const analyzeProjectDomain = (responses: string[]) => {
    const allText = responses.join(' ').toLowerCase();
    
    if (allText.includes('waste') || allText.includes('disposal') || allText.includes('recycling') || 
        allText.includes('environment') || allText.includes('sustainability') || allText.includes('trash')) {
      return 'environmental';
    } else if (allText.includes('health') || allText.includes('medical') || allText.includes('patient') || 
               allText.includes('wellness') || allText.includes('care')) {
      return 'healthcare';
    } else if (allText.includes('education') || allText.includes('learning') || allText.includes('student') || 
               allText.includes('teach') || allText.includes('school')) {
      return 'education';
    } else if (allText.includes('business') || allText.includes('startup') || allText.includes('entrepreneur') || 
               allText.includes('venture') || allText.includes('company')) {
      return 'business';
    } else if (allText.includes('technology') || allText.includes('ai') || allText.includes('software') || 
               allText.includes('app') || allText.includes('digital')) {
      return 'technology';
    } else if (allText.includes('social') || allText.includes('community') || allText.includes('people') || 
               allText.includes('society') || allText.includes('culture')) {
      return 'social';
    }
    return 'general';
  };

  // Generate dynamic experts based on project domain and phase
  const getCurrentExperts = (): Expert[] => {
    const domain = projectDomain || analyzeProjectDomain(responses);
    
    if (currentPhase === 0) { // Ideation phase
      if (domain === 'environmental') {
        return [
          {
            id: 1,
            name: 'Dr. Maya Patel',
            expertise: 'Environmental Psychology',
            relevance: 'Expert in user behavior around sustainable practices and environmental decision-making',
            image: 'https://images.unsplash.com/photo-1745434159123-af6142c7862f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdCUyMHdvbWFuJTIwc21pbGluZ3xlbnwxfHx8fDE3NTUyNzA1NzF8MA&ixlib=rb-4.1.0&q=80&w=1080'
          },
          {
            id: 2,
            name: 'James Chen',
            expertise: 'Circular Economy Design',
            relevance: 'Specialist in waste reduction systems and sustainable innovation strategies',
            image: 'https://images.unsplash.com/photo-1723537742563-15c3d351dbf2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdCUyMG1hbiUyMGJ1c2luZXNzfGVufDF8fHx8MTc1NTI3MDU3NHww&ixlib=rb-4.1.0&q=80&w=1080'
          },
          {
            id: 3,
            name: 'Sarah Williams',
            expertise: 'Environmental Innovation',
            relevance: 'Innovation consultant specializing in environmental technology and user adoption',
            image: 'https://images.unsplash.com/photo-1738750908048-14200459c3c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdCUyMHlvdW5nJTIwZW50cmVwcmVuZXVyfGVufDF8fHx8MTc1NTI3MDU3N3ww&ixlib=rb-4.1.0&q=80&w=1080'
          }
        ];
      } else if (domain === 'healthcare') {
        return [
          {
            id: 1,
            name: 'Dr. Michael Torres',
            expertise: 'Digital Health Innovation',
            relevance: 'Expert in healthcare technology and patient-centered design thinking',
            image: 'https://images.unsplash.com/photo-1723537742563-15c3d351dbf2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdCUyMG1hbiUyMGJ1c2luZXNzfGVufDF8fHx8MTc1NTI3MDU3NHww&ixlib=rb-4.1.0&q=80&w=1080'
          },
          {
            id: 2,
            name: 'Dr. Lisa Anderson',
            expertise: 'Health Systems Design',
            relevance: 'Specialist in designing accessible healthcare solutions and user experience',
            image: 'https://images.unsplash.com/photo-1745434159123-af6142c7862f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdCUyMHdvbWFuJTIwc21pbGluZ3xlbnwxfHx8fDE3NTUyNzA1NzF8MA&ixlib=rb-4.1.0&q=80&w=1080'
          },
          {
            id: 3,
            name: 'Roberto Silva',
            expertise: 'Medical Technology',
            relevance: 'Innovation consultant for healthcare technology startups and medical devices',
            image: 'https://images.unsplash.com/photo-1738750908048-14200459c3c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdCUyMHlvdW5nJTIwZW50cmVwcmVuZXVyfGVufDF8fHx8MTc1NTI3MDU3N3ww&ixlib=rb-4.1.0&q=80&w=1080'
          }
        ];
      } else if (domain === 'education') {
        return [
          {
            id: 1,
            name: 'Prof. Jennifer Kim',
            expertise: 'Educational Psychology',
            relevance: 'Expert in learning behavior and educational innovation design',
            image: 'https://images.unsplash.com/photo-1745434159123-af6142c7862f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdCUyMHdvbWFuJTIwc21pbGluZ3xlbnwxfHx8fDE3NTUyNzA1NzF8MA&ixlib=rb-4.1.0&q=80&w=1080'
          },
          {
            id: 2,
            name: 'Marcus Johnson',
            expertise: 'EdTech Innovation',
            relevance: 'Specialist in educational technology and learning system design',
            image: 'https://images.unsplash.com/photo-1723537742563-15c3d351dbf2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdCUyMG1hbiUyMGJ1c2luZXNzfGVufDF8fHx8MTc1NTI3MDU3NHww&ixlib=rb-4.1.0&q=80&w=1080'
          },
          {
            id: 3,
            name: 'Anna Rodriguez',
            expertise: 'Learning Experience Design',
            relevance: 'Expert in creating engaging and effective learning experiences',
            image: 'https://images.unsplash.com/photo-1738750908048-14200459c3c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdCUyMHlvdW5nJTIwZW50cmVwcmVuZXVyfGVufDF8fHx8MTc1NTI3MDU3N3ww&ixlib=rb-4.1.0&q=80&w=1080'
          }
        ];
      } else {
        return [
          {
            id: 1,
            name: 'Alex Rivera',
            expertise: 'Innovation Strategy',
            relevance: 'Expert in creative problem-solving and innovation methodology',
            image: 'https://images.unsplash.com/photo-1723537742563-15c3d351dbf2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdCUyMG1hbiUyMGJ1c2luZXNzfGVufDF8fHx8MTc1NTI3MDU3NHww&ixlib=rb-4.1.0&q=80&w=1080'
          },
          {
            id: 2,
            name: 'Maya Thompson',
            expertise: 'Design Thinking',
            relevance: 'Specialist in user-centered design and creative ideation processes',
            image: 'https://images.unsplash.com/photo-1745434159123-af6142c7862f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdCUyMHdvbWFuJTIwc21pbGluZ3xlbnwxfHx8fDE3NTUyNzA1NzF8MA&ixlib=rb-4.1.0&q=80&w=1080'
          },
          {
            id: 3,
            name: 'David Park',
            expertise: 'Product Innovation',
            relevance: 'Innovation consultant helping transform ideas into viable solutions',
            image: 'https://images.unsplash.com/photo-1738750908048-14200459c3c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdCUyMHlvdW5nJTIwZW50cmVwcmVuZXVyfGVufDF8fHx8MTc1NTI3MDU3N3ww&ixlib=rb-4.1.0&q=80&w=1080'
          }
        ];
      }
    } else if (currentPhase === 3) { // Prototype phase
      if (domain === 'environmental') {
        return [
          {
            id: 1,
            name: 'Alex Rodriguez',
            expertise: 'Environmental AI Development',
            relevance: 'Expert in AI applications for environmental solutions and sustainability',
            image: 'https://images.unsplash.com/photo-1723537742563-15c3d351dbf2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdCUyMG1hbiUyMGJ1c2luZXNzfGVufDF8fHx8MTc1NTI3MDU3NHww&ixlib=rb-4.1.0&q=80&w=1080'
          },
          {
            id: 2,
            name: 'Nina Schmidt',
            expertise: 'Sustainable UX Design',
            relevance: 'Designer focused on environmental app user experiences and green tech',
            image: 'https://images.unsplash.com/photo-1745434159123-af6142c7862f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdCUyMHdvbWFuJTIwc21pbGluZ3xlbnwxfHx8fDE3NTUyNzA1NzF8MA&ixlib=rb-4.1.0&q=80&w=1080'
          },
          {
            id: 3,
            name: 'Tom Zhang',
            expertise: 'GreenTech Prototyping',
            relevance: 'Specialist in rapid environmental technology prototyping and testing',
            image: 'https://images.unsplash.com/photo-1738750908048-14200459c3c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdCUyMHlvdW5nJTIwZW50cmVwcmVuZXVyfGVufDF8fHx8MTc1NTI3MDU3N3ww&ixlib=rb-4.1.0&q=80&w=1080'
          }
        ];
      } else {
        return [
          {
            id: 1,
            name: 'Sofia Petrov',
            expertise: 'Full-Stack Development',
            relevance: 'Expert in rapid prototyping and technical implementation',
            image: 'https://images.unsplash.com/photo-1745434159123-af6142c7862f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdCUyMHdvbWFuJTIwc21pbGluZ3xlbnwxfHx8fDE3NTUyNzA1NzF8MA&ixlib=rb-4.1.0&q=80&w=1080'
          },
          {
            id: 2,
            name: 'Marcus Chen',
            expertise: 'Product Engineering',
            relevance: 'Specialist in MVP development and user testing methodologies',
            image: 'https://images.unsplash.com/photo-1723537742563-15c3d351dbf2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdCUyMG1hbiUyMGJ1c2luZXNzfGVufDF8fHx8MTc1NTI3MDU3NHww&ixlib=rb-4.1.0&q=80&w=1080'
          },
          {
            id: 3,
            name: 'Elena Kowalski',
            expertise: 'Technical Product Design',
            relevance: 'Expert in turning concepts into functional prototypes',
            image: 'https://images.unsplash.com/photo-1738750908048-14200459c3c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdCUyMHlvdW5nJTIwZW50cmVwcmVuZXVyfGVufDF8fHx8MTc1NTI3MDU3N3ww&ixlib=rb-4.1.0&q=80&w=1080'
          }
        ];
      }
    } else if (currentPhase === 5) { // Funding phase
      if (domain === 'environmental') {
        return [
          {
            id: 1,
            name: 'Dr. Emma Lindström',
            expertise: 'EU Climate Funding',
            relevance: 'Former EIC evaluator specializing in environmental technology funding',
            image: 'https://images.unsplash.com/photo-1745434159123-af6142c7862f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdCUyMHdvbWFuJTIwc21pbGluZ3xlbnwxfHx8fDE3NTUyNzA1NzF8MA&ixlib=rb-4.1.0&q=80&w=1080'
          },
          {
            id: 2,
            name: 'Carlos Mendoza',
            expertise: 'GreenTech Investment',
            relevance: 'EIT Climate-KIC mentor for environmental and circular economy startups',
            image: 'https://images.unsplash.com/photo-1723537742563-15c3d351dbf2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdCUyMG1hbiUyMGJ1c2luZXNzfGVufDF8fHx8MTc1NTI3MDU3NHww&ixlib=rb-4.1.0&q=80&w=1080'
          },
          {
            id: 3,
            name: 'Priya Sharma',
            expertise: 'Sustainability Grants',
            relevance: 'Consultant helping environmental startups secure EU and impact funding',
            image: 'https://images.unsplash.com/photo-1738750908048-14200459c3c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdCUyMHlvdW5nJTIwZW50cmVwcmVuZXVyfGVufDF8fHx8MTc1NTI3MDU3N3ww&ixlib=rb-4.1.0&q=80&w=1080'
          }
        ];
      } else {
        return [
          {
            id: 1,
            name: 'Victoria Chang',
            expertise: 'Early-Stage Funding',
            relevance: 'Expert in seed funding and early-stage investment strategies',
            image: 'https://images.unsplash.com/photo-1745434159123-af6142c7862f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9gZXNzaW9uYWwlMjBoZWFkc2hvdCUyMHdvbWFuJTIwc21pbGluZ3xlbnwxfHx8fDE3NTUyNzA1NzF8MA&ixlib=rb-4.1.0&q=80&w=1080'
          },
          {
            id: 2,
            name: 'Ahmed Hassan',
            expertise: 'Grant Writing',
            relevance: 'Specialist in grant applications and funding proposal development',
            image: 'https://images.unsplash.com/photo-1723537742563-15c3d351dbf2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdCUyMG1hbiUyMGJ1c2luZXNzfGVufDF8fHx8MTc1NTI3MDU3NHww&ixlib=rb-4.1.0&q=80&w=1080'
          },
          {
            id: 3,
            name: 'Isabella Santos',
            expertise: 'Impact Investment',
            relevance: 'Advisor for startups seeking impact investment and social funding',
            image: 'https://images.unsplash.com/photo-1738750908048-14200459c3c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdCUyMHlvdW5nJTIwZW50cmVwcmVuZXVyfGVufDF8fHx8MTc1NTI3MDU3N3ww&ixlib=rb-4.1.0&q=80&w=1080'
          }
        ];
      }
    }

    // Default experts
    return [
      {
        id: 1,
        name: 'Jordan Mitchell',
        expertise: 'Innovation Consulting',
        relevance: 'Expert in turning ideas into viable solutions across industries',
        image: 'https://images.unsplash.com/photo-1723537742563-15c3d351dbf2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdCUyMG1hbiUyMGJ1c2luZXNzfGVufDF8fHx8MTc1NTI3MDU3NHww&ixlib=rb-4.1.0&q=80&w=1080'
      },
      {
        id: 2,
        name: 'Samantha Lee',
        expertise: 'Strategic Planning',
        relevance: 'Specialist in strategic development and solution implementation',
        image: 'https://images.unsplash.com/photo-1745434159123-af6142c7862f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdCUyMHdvbWFuJTIwc21pbGluZ3xlbnwxfHx8fDE3NTUyNzA1NzF8MA&ixlib=rb-4.1.0&q=80&w=1080'
      },
      {
        id: 3,
        name: 'Oliver Brown',
        expertise: 'Problem Solving',
        relevance: 'Innovation expert helping teams tackle complex challenges',
        image: 'https://images.unsplash.com/photo-1738750908048-14200459c3c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdCUyMHlvdW5nJTIwZW50cmVwcmVuZXVyfGVufDF8fHx8MTc1NTI3MDU3N3ww&ixlib=rb-4.1.0&q=80&w=1080'
      }
    ];
  };

  const getCurrentQuestions = () => {
    if (currentSubPhase === 'ideation-sub') {
      return ideationData.questions;
    } else if (currentSubPhase === 'use-case-agent') {
      return prototypeData.questions;
    } else if (currentSubPhase === 'find-funder') {
      return fundingData.questions;
    }
    return [];
  };

  const handleSubmitResponse = () => {
    if (!inputValue.trim()) return;
    
    const newResponses = [...responses, inputValue];
    setResponses(newResponses);
    
    const newMessages = [
      ...messages,
      { type: 'user' as const, content: inputValue, timestamp: new Date() }
    ];

    // Generate unique ID with timestamp and counter
    const timestamp = Date.now();
    const uniqueId = `${phases[currentPhase]?.id}-${currentSubPhase}-response-${responseCounter}-${timestamp}`;
    setResponseCounter(prev => prev + 1);

    // Add user response as a sticky note in ideation phase
    if (currentSubPhase === 'ideation-sub') {
      // Position user responses in a clean pattern
      const responsePosition = createGridPosition(newResponses.length - 1, 3, 150, 500, 250);
      
      const newNote: CanvasNote = {
        id: uniqueId,
        content: inputValue,
        type: 'answer',
        x: responsePosition.x,
        y: responsePosition.y,
        color: '#C8E6C9' // Light green for user responses
      };
      setCanvasNotes(prev => [...prev, newNote]);
      
      // Add follow-up question as sticky note if it's not the last question
      if (currentQuestion + 1 < ideationData.questions.length) {
        const questionPosition = createGridPosition(currentQuestion + 1, 3, 150, 250, 250);
        const questionNote: CanvasNote = {
          id: `question-${currentQuestion + 1}-${timestamp}`,
          content: ideationData.questions[currentQuestion + 1],
          type: 'question',
          x: questionPosition.x,
          y: questionPosition.y,
          color: '#FFF9C4' // Light yellow for questions
        };
        setCanvasNotes(prev => [...prev, questionNote]);
      }
    } else {
      // For other phases, add notes at the end of existing organized notes
      const existingNotes = getOrganizedPhaseNotes(phases[currentPhase].id);
      const responsePosition = createGridPosition(existingNotes.length, 5, 120, 120 + Math.ceil(existingNotes.length / 5) * 200, 200);
      
      const newNote: CanvasNote = {
        id: uniqueId,
        content: inputValue,
        type: 'answer',
        x: responsePosition.x,
        y: responsePosition.y,
        color: '#C8E6C9'
      };
      setCanvasNotes(prev => [...prev, newNote]);
    }

    // Update project domain based on responses
    const detectedDomain = analyzeProjectDomain(newResponses);
    if (detectedDomain !== 'general') {
      setProjectDomain(detectedDomain);
    }

    if (currentSubPhase === 'ideation-sub') {
      const nextQuestionIndex = currentQuestion + 1;
      
      if (nextQuestionIndex < ideationData.questions.length) {
        // Continue with next ideation question
        newMessages.push({
          type: 'system',
          content: ideationData.questions[nextQuestionIndex],
          timestamp: new Date()
        });
        setCurrentQuestion(nextQuestionIndex);
      } else {
        // Complete ideation phase
        newMessages.push({
          type: 'agent',
          content: 'Excellent insights! Your ideation foundation is strong. Ready to move to Problem Finding to validate your ideas, or jump to Prototype to start building?',
          timestamp: new Date()
        });
        
        // Mark ideation as completed
        setPhases(prev => prev.map(phase => 
          phase.id === 'ideation' 
            ? {
                ...phase,
                status: 'completed',
                subPhases: phase.subPhases.map(sub => 
                  sub.id === 'ideation-sub' ? { ...sub, status: 'completed' } : sub
                )
              }
            : phase
        ));
      }
    } else if (currentSubPhase === 'use-case-agent') {
      const nextQuestionIndex = currentQuestion + 1;
      
      if (nextQuestionIndex < prototypeData.questions.length) {
        // Continue with next prototype question
        newMessages.push({
          type: 'system',
          content: prototypeData.questions[nextQuestionIndex],
          timestamp: new Date()
        });
        setCurrentQuestion(nextQuestionIndex);
      } else {
        // Show platform options
        newMessages.push({
          type: 'system',
          content: 'Perfect! Based on your needs, here are the best development platforms for your prototype:',
          timestamp: new Date()
        });
        setCurrentSubPhase('platform-selection');
      }
    } else if (currentSubPhase === 'find-funder') {
      const nextQuestionIndex = currentQuestion + 1;
      
      if (nextQuestionIndex < fundingData.questions.length) {
        // Continue with next funding question
        newMessages.push({
          type: 'system',
          content: fundingData.questions[nextQuestionIndex],
          timestamp: new Date()
        });
        setCurrentQuestion(nextQuestionIndex);
      } else {
        // Show funding program options
        newMessages.push({
          type: 'system',
          content: 'Perfect! Based on your responses, here are the most suitable funding programs for your solution:',
          timestamp: new Date()
        });
        setCurrentSubPhase('program-selection');
      }
    }

    setMessages(newMessages);
    setInputValue('');
  };

  const handlePlatformSelection = (platformId: string) => {
    setSelectedPrototypePlatform(platformId);
    
    const platform = prototypeData.platforms.find(p => p.id === platformId);
    
    // Update prototype subphases
    setPhases(prev => prev.map(phase => 
      phase.id === 'prototype' 
        ? {
            ...phase,
            subPhases: phase.subPhases.map(sub => 
              sub.id === 'use-case-agent' 
                ? { ...sub, status: 'completed' }
                : sub.id === 'building-testing'
                ? { ...sub, status: 'active' }
                : sub
            )
          }
        : phase
    ));
    
    if (platformId === 'replit') {
      setCurrentSubPhase('replit-agent');
      setHmwStatement('How might we build your prototype step-by-step in Replit?');
      setReplitPromptIndex(0);
      
      const newMessages = [
        ...messages,
        { type: 'user', content: `I choose ${platform?.name}`, timestamp: new Date() },
        {
          type: 'agent',
          content: '🎯 Excellent choice! Replit Agent is here! I\'ll guide you step-by-step to build your prototype with the right integrations and functionality.',
          timestamp: new Date()
        }
      ];
      
      setMessages(newMessages);
    } else {
      setCurrentSubPhase('building-testing');
      setHmwStatement(`How might we build your prototype with ${platform?.name}?`);
      
      const newMessages = [
        ...messages,
        { type: 'user', content: `I choose ${platform?.name}`, timestamp: new Date() },
        {
          type: 'agent',
          content: `Great choice! ${platform?.name} will work perfectly for your prototype. You now have a clear development path!`,
          timestamp: new Date()
        }
      ];
      
      setMessages(newMessages);
    }
  };

  const handleNextReplitPrompt = () => {
    const nextIndex = replitPromptIndex + 1;
    if (nextIndex < prototypeData.replitPrompts.length) {
      setReplitPromptIndex(nextIndex);
    } else {
      // Complete prototype phase and move to business
      setPhases(prev => prev.map(phase => 
        phase.id === 'prototype' 
          ? {
              ...phase,
              status: 'completed',
              subPhases: phase.subPhases.map(sub => ({ ...sub, status: 'completed' }))
            }
          : phase.id === 'business'
          ? { ...phase, status: 'active' }
          : phase
      ));
      
      setCurrentPhase(4); // Business phase
      setExpandedPhases(['business']);
      setHmwStatement('How might we create a sustainable business model for your solution?');
      
      const newMessages = [
        ...messages,
        {
          type: 'agent',
          content: '🎉 Excellent! Your prototype setup is complete. You now have a comprehensive development roadmap. Ready to move to the Business phase?',
          timestamp: new Date()
        }
      ];
      setMessages(newMessages);
    }
  };

  const handleProgramSelection = (programId: string) => {
    setSelectedFundingProgram(programId);
    
    const program = fundingData.fundingPrograms.find(p => p.id === programId);
    
    // Update phase to application-process
    setPhases(prev => prev.map(phase => 
      phase.id === 'funding' 
        ? {
            ...phase,
            subPhases: phase.subPhases.map(sub => 
              sub.id === 'find-funder' 
                ? { ...sub, status: 'completed' }
                : sub.id === 'application-process'
                ? { ...sub, status: 'active' }
                : sub
            )
          }
        : phase
    ));
    
    setCurrentSubPhase('application-process');
    setHmwStatement(`How might we prepare a winning ${program?.name} application?`);
    
    const newMessages = [
      ...messages,
      { type: 'user', content: `I choose ${program?.name}`, timestamp: new Date() },
      {
        type: 'agent',
        content: `Excellent choice! ${program?.name} is perfect for your solution. Let me show you exactly what you'll need for the application.`,
        timestamp: new Date()
      }
    ];
    
    setMessages(newMessages);
  };

  const exportToPDF = async () => {
    const jsPDF = (await import('jspdf')).default;
    
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.width;
    const margin = 20;
    let yPosition = margin;

    const addText = (text: string, fontSize = 12, isBold = false) => {
      if (yPosition > 270) {
        doc.addPage();
        yPosition = margin;
      }
      
      doc.setFontSize(fontSize);
      if (isBold) {
        doc.setFont(undefined, 'bold');
      } else {
        doc.setFont(undefined, 'normal');
      }
      
      const lines = doc.splitTextToSize(text, pageWidth - 2 * margin);
      doc.text(lines, margin, yPosition);
      yPosition += lines.length * (fontSize * 0.4) + 5;
    };

    // Title
    addText('Innovation Solution: User-Driven Problem Solving', 20, true);
    addText(`${selectedFundingProgram === 'eit-climate' ? 'EIT Climate-KIC' : selectedFundingProgram === 'eic-accelerator' ? 'EIC Accelerator' : 'EU Funding'} Application`, 16, true);
    yPosition += 10;

    // Executive Summary
    addText('EXECUTIVE SUMMARY', 16, true);
    addText('Our innovative solution addresses real-world challenges through user-centered design and technology integration, with proven validation and clear market potential.');
    yPosition += 5;

    // Problem Statement
    addText('VALIDATED PROBLEM', 16, true);
    addText('Based on extensive ideation and user research, we have identified significant challenges that our solution addresses effectively.');
    yPosition += 5;

    // Solution
    addText('INNOVATIVE SOLUTION', 16, true);
    addText('Our solution leverages modern technology and user-centric design to provide practical, scalable resolution to identified problems.');
    yPosition += 5;

    // User responses if available
    if (responses.length > 0) {
      addText('PROJECT INSIGHTS', 16, true);
      responses.forEach((response, index) => {
        addText(`${index + 1}. ${response.substring(0, 120)}${response.length > 120 ? '...' : ''}`);
      });
    }

    // Footer
    doc.setFontSize(10);
    doc.text('Generated by Collective Build Platform', margin, 285);

    doc.save('Innovation-Solution-Application.pdf');
  };

  const handleConvertProjectData = () => {
    // Move to community reach out phase
    setPhases(prev => prev.map(phase => 
      phase.id === 'funding' 
        ? {
            ...phase,
            subPhases: phase.subPhases.map(sub => 
              sub.id === 'application-process' 
                ? { ...sub, status: 'completed' }
                : sub.id === 'community-reach-out'
                ? { ...sub, status: 'active' }
                : sub
            )
          }
        : phase
    ));
    
    setCurrentSubPhase('community-reach-out');
    setHmwStatement('How might we leverage community support for your funding application?');
    
    const newMessages = [
      ...messages,
      {
        type: 'agent',
        content: '🎯 Perfect! I\'ll help you convert all your project insights into the required application format. Your application will include validated problem statements, prototype evidence, market research, and business model - all structured for maximum impact.',
        timestamp: new Date()
      },
      {
        type: 'system',
        content: 'Ready to reach out to the community for letters of support and additional expertise?',
        timestamp: new Date()
      }
    ];
    
    setMessages(newMessages);
  };

  const togglePhaseExpansion = (phaseId: string) => {
    setExpandedPhases(prev => 
      prev.includes(phaseId) 
        ? prev.filter(id => id !== phaseId)
        : [...prev, phaseId]
    );
  };

  const handlePhaseClick = (phaseIndex: number, phaseId: string) => {
    setCurrentPhase(phaseIndex);
    setExpandedPhases([phaseId]);
    setCurrentQuestion(0);
    setResponses([]);
    setResponseCounter(0);
    
    // Update phases status
    setPhases(prev => prev.map((phase, index) => ({
      ...phase,
      status: index === phaseIndex ? 'active' : index < phaseIndex ? 'completed' : 'upcoming'
    })));

    // Load phase-specific notes (empty for ideation, organized for others)
    const phaseNotes = getOrganizedPhaseNotes(phaseId);
    setCanvasNotes(phaseNotes);

    // Reset sub-phase based on phase and update HMW statement
    if (phaseId === 'ideation') {
      setCurrentSubPhase('ideation-sub');
      setHmwStatement('How might we create an innovative solution to address real-world challenges?');
      setMessages([
        {
          type: 'system',
          content: 'Welcome! I\'m your Idea Agent. Let\'s explore and develop your innovative solution concept through key questions.',
          timestamp: new Date()
        },
        {
          type: 'system',
          content: ideationData.questions[0],
          timestamp: new Date()
        }
      ]);
    } else if (phaseId === 'problem-finding') {
      setCurrentSubPhase('problem-identification');
      setHmwStatement('How might we validate and understand the market opportunity for our solution?');
      setMessages([
        {
          type: 'system',
          content: 'Welcome to Problem Finding! I\'m your Validation Agent. I\'ve analyzed the market comprehensively.',
          timestamp: new Date()
        },
        {
          type: 'agent',
          content: 'I\'ve completed extensive market research and user validation. The canvas shows 20 key insights organized by category: market analysis (purple), user research (green), competition (orange), and validation evidence (blue).',
          timestamp: new Date()
        }
      ]);
    } else if (phaseId === 'solution') {
      setCurrentSubPhase('solution-archetype');
      setHmwStatement('How might we design the optimal solution architecture for our validated problem?');
      setMessages([
        {
          type: 'system',
          content: 'Welcome to Solution Design! I\'m your Research Agent. Let\'s define your solution architecture.',
          timestamp: new Date()
        },
        {
          type: 'agent',
          content: 'Based on your problem validation, I\'ve outlined 20 solution components organized by category: core technology (blue), user experience (green), key features (yellow), and integrations (purple).',
          timestamp: new Date()
        }
      ]);
    } else if (phaseId === 'prototype') {
      setCurrentSubPhase('use-case-agent');
      setHmwStatement('How might we build an effective prototype for your solution?');
      setMessages([
        {
          type: 'system',
          content: 'Welcome to the Prototype phase! I\'m your Prototype Agent. Let\'s understand your specific prototyping needs.',
          timestamp: new Date()
        },
        {
          type: 'agent',
          content: 'I\'ve prepared a comprehensive prototyping strategy with 25 technical considerations organized by category: architecture (blue), AI/ML (purple), security (red), testing (yellow), and deployment (green).',
          timestamp: new Date()
        },
        {
          type: 'system',
          content: prototypeData.questions[0],
          timestamp: new Date()
        }
      ]);
    } else if (phaseId === 'business') {
      setCurrentSubPhase('business-model');
      setHmwStatement('How might we create a sustainable and scalable business model?');
      setMessages([
        {
          type: 'system',
          content: 'Welcome to Business Development! I\'m your Business Agent. Let\'s build your business model.',
          timestamp: new Date()
        },
        {
          type: 'agent',
          content: 'I\'ve developed a comprehensive business strategy with 20 considerations organized by category: revenue models (green), customer acquisition (blue), market strategy (purple), and operations (orange).',
          timestamp: new Date()
        }
      ]);
    } else if (phaseId === 'funding') {
      setCurrentSubPhase('find-funder');
      setCurrentPhase(5);
      setHmwStatement('How might we secure funding for your innovative solution?');
      setMessages([
        {
          type: 'system',
          content: 'Welcome to the Funding phase! I\'m your Funding Agent. Let\'s find the perfect funding opportunity for your solution.',
          timestamp: new Date()
        },
        {
          type: 'agent',
          content: 'I\'ve researched 20 funding considerations organized by category: funding stages (green), grant opportunities (blue), investor types (purple), and application materials (yellow).',
          timestamp: new Date()
        },
        {
          type: 'system',
          content: fundingData.questions[0],
          timestamp: new Date()
        }
      ]);
    }
  };

  const artifacts = [
    { name: 'Phase Analysis', status: 'ready', type: 'document' },
    { name: 'Project Strategy', status: 'ready', type: 'document' },
    { name: 'Research Insights', status: 'ready', type: 'document' },
    { name: 'Implementation Plan', status: responses.length > 0 ? 'ready' : 'pending', type: 'document' }
  ];

  return (
    <div className="h-[calc(100vh-3rem)] bg-gray-100 p-6 flex justify-center items-center">
      <div className="w-full max-w-[90%] h-full bg-white rounded-lg shadow-lg flex overflow-hidden relative">
        {/* Left Progress Rail */}
        <div className="w-1/5 border-r border-gray-200 bg-gray-50 flex flex-col">
          <div className="p-4 border-b border-gray-200">
            <h2 className="text-sm font-medium mb-2 text-black">Project Progress</h2>
            <Progress value={(currentPhase + 1) * (100/6)} className="mb-2 h-2" />
            <p className="text-sm text-gray-600">Phase {currentPhase + 1} of 6</p>
            <p className="text-sm text-gray-500 mt-1 italic">
              Innovation Solution Development
            </p>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-2">
            {phases.map((phase, index) => {
              const isActive = index === currentPhase;
              const isCompleted = index < currentPhase || phase.status === 'completed';
              const isExpanded = expandedPhases.includes(phase.id);
              const canExpand = phase.subPhases.length > 0;
              
              return (
                <div key={phase.id} className="space-y-1">
                  <div
                    className={`w-full text-left p-3 rounded-lg transition-colors border text-sm cursor-pointer ${
                      isActive 
                        ? 'bg-black text-white border-black' 
                        : isCompleted 
                        ? 'bg-green-50 text-green-700 border-green-200'
                        : 'bg-white border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div 
                        className="flex items-center flex-1"
                        onClick={() => handlePhaseClick(index, phase.id)}
                      >
                        {isCompleted ? (
                          <CheckCircle className="w-4 h-4 mr-2" />
                        ) : (
                          <Circle className="w-4 h-4 mr-2" />
                        )}
                        <span className="font-medium">{phase.name}</span>
                      </div>
                      {canExpand && (
                        <div
                          onClick={(e) => {
                            e.stopPropagation();
                            togglePhaseExpansion(phase.id);
                          }}
                          className="ml-2 p-1 hover:bg-black/10 rounded cursor-pointer"
                        >
                          {isExpanded ? (
                            <ChevronDown className="w-3 h-3" />
                          ) : (
                            <ChevronRight className="w-3 h-3" />
                          )}
                        </div>
                      )}
                    </div>
                    <div 
                      onClick={() => handlePhaseClick(index, phase.id)}
                      className="cursor-pointer"
                    >
                      <p className={`text-xs mt-1 ${isActive ? 'opacity-90' : 'opacity-70'}`}>
                        {phase.agent}
                      </p>
                    </div>
                  </div>

                  {/* Sub-phases */}
                  {isExpanded && isActive && phase.subPhases.length > 0 && (
                    <div className="ml-6 space-y-1">
                      {phase.subPhases.map((subPhase) => (
                        <button
                          key={subPhase.id}
                          className={`w-full text-left p-2 rounded text-xs transition-colors ${
                            subPhase.status === 'active'
                              ? 'bg-gray-800 text-white'
                              : subPhase.status === 'completed'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                          }`}
                        >
                          <div className="flex items-center">
                            {subPhase.status === 'completed' ? (
                              <CheckCircle className="w-3 h-3 mr-2" />
                            ) : (
                              <Circle className="w-3 h-3 mr-2" />
                            )}
                            <span>{subPhase.name}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Center Canvas Area */}
        <div className="flex-1 flex flex-col min-w-0 relative">
          {/* HMW Header */}
          <div className="border-b border-gray-200 p-4 bg-gray-800">
            <h1 className="text-xl font-medium text-white text-center">
              {hmwStatement}
            </h1>
          </div>

          {/* Canvas */}
          <div className="flex-1">
            <Canvas notes={canvasNotes} />
          </div>

          {/* Interaction Area */}
          <div className="border-t border-gray-200 bg-gray-100 p-3">
            <div className="max-w-4xl mx-auto">
              
              {/* Ideation Questions */}
              {currentSubPhase === 'ideation-sub' && currentQuestion < ideationData.questions.length && (
                <div className="mb-4">
                  <div className="text-center mb-4">
                    <div className="mb-2">
                      <span className="text-xs px-2 py-1 bg-yellow-100 rounded-full text-yellow-600 uppercase tracking-wider">
                        Ideation
                      </span>
                    </div>
                    <h3 className="text-lg font-medium text-black mb-2">
                      {ideationData.questions[currentQuestion]}
                    </h3>
                    <p className="text-sm text-gray-600 italic">Share your insights and vision for solving problems</p>
                  </div>
                  
                  <div className="flex items-center justify-center space-x-3 mb-4">
                    <input
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSubmitResponse()}
                      placeholder="E.g., I want to help people understand recycling laws in Berlin..."
                      className="flex-1 max-w-md px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black text-sm"
                    />
                    <Button 
                      onClick={handleSubmitResponse} 
                      disabled={!inputValue.trim()} 
                      className="bg-black hover:bg-gray-800 text-white px-6 py-3"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </div>
                  
                  {/* Example suggestions for ideation */}
                  <div className="text-center">
                    <p className="text-xs text-gray-500 mb-2">Need inspiration? Try these example areas:</p>
                    <div className="flex flex-wrap justify-center gap-2">
                      <button 
                        onClick={() => setInputValue('People struggle with understanding complex recycling and waste disposal rules in their local area')}
                        className="text-xs bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-full transition-colors"
                      >
                        Environmental guidance
                      </button>
                      <button 
                        onClick={() => setInputValue('Students have difficulty accessing personalized learning resources that match their pace and style')}
                        className="text-xs bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-full transition-colors"
                      >
                        Educational support
                      </button>
                      <button 
                        onClick={() => setInputValue('Small business owners need better tools to manage daily operations and growth strategies')}
                        className="text-xs bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-full transition-colors"
                      >
                        Business tools
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Prototype Questions */}
              {currentSubPhase === 'use-case-agent' && currentQuestion < prototypeData.questions.length && (
                <div className="mb-4">
                  <div className="text-center mb-4">
                    <div className="mb-2">
                      <span className="text-xs px-2 py-1 bg-blue-100 rounded-full text-blue-600 uppercase tracking-wider">
                        Use Case Agent
                      </span>
                    </div>
                    <h3 className="text-lg font-medium text-black mb-2">
                      {prototypeData.questions[currentQuestion]}
                    </h3>
                    <p className="text-sm text-gray-600 italic">Help me understand your prototype requirements</p>
                  </div>
                  
                  <div className="flex items-center justify-center space-x-3 mb-4">
                    <input
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSubmitResponse()}
                      placeholder="Describe your prototype vision..."
                      className="flex-1 max-w-md px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black text-sm"
                    />
                    <Button 
                      onClick={handleSubmitResponse} 
                      disabled={!inputValue.trim()} 
                      className="bg-black hover:bg-gray-800 text-white px-6 py-3"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Platform Selection */}
              {currentSubPhase === 'platform-selection' && (
                <div className="mb-4">
                  <div className="text-center mb-6">
                    <h3 className="text-lg font-medium text-black mb-2">
                      Choose Your Prototype Platform
                    </h3>
                    <p className="text-sm text-gray-600">Select the best development approach for your prototype</p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {prototypeData.platforms.map((platform) => (
                      <Card 
                        key={platform.id} 
                        className={`p-4 cursor-pointer transition-all hover:shadow-lg border-2 ${
                          selectedPrototypePlatform === platform.id ? 'border-black' : 'border-gray-200'
                        }`}
                        onClick={() => handlePlatformSelection(platform.id)}
                      >
                        <div className="text-center">
                          <platform.icon className="w-8 h-8 mx-auto mb-3 text-gray-700" />
                          <h4 className="font-medium text-black mb-2">{platform.name}</h4>
                          <p className="text-sm text-gray-600 mb-3">{platform.description}</p>
                          
                          <div className="space-y-2 mb-3">
                            <div className="text-xs">
                              <div className="text-green-600 space-y-1">
                                {platform.pros.map((pro, index) => (
                                  <div key={index}>✓ {pro}</div>
                                ))}
                              </div>
                              <div className="text-red-600 space-y-1 mt-2">
                                {platform.cons.map((con, index) => (
                                  <div key={index}>• {con}</div>
                                ))}
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex justify-between items-center">
                            <Badge variant="secondary" className="text-xs">
                              {platform.timeEstimate}
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                              {platform.complexity}
                            </Badge>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {/* Replit Agent Prompts */}
              {currentSubPhase === 'replit-agent' && (
                <div className="mb-4">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                    <div className="flex items-center mb-3">
                      <Wrench className="w-5 h-5 mr-2 text-blue-600" />
                      <h3 className="font-medium text-blue-800">Replit Agent</h3>
                      <Badge className="ml-2 bg-blue-600">Step {replitPromptIndex + 1} of {prototypeData.replitPrompts.length}</Badge>
                    </div>
                    
                    <h4 className="font-medium text-black mb-3">{prototypeData.replitPrompts[replitPromptIndex].title}</h4>
                    
                    <div className="bg-white border rounded-lg p-3 mb-4">
                      <pre className="text-sm text-gray-700 whitespace-pre-wrap">
                        {prototypeData.replitPrompts[replitPromptIndex].content}
                      </pre>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <p className="text-sm text-blue-600">
                        Copy this step to your Replit project and implement the features
                      </p>
                      <Button 
                        onClick={handleNextReplitPrompt}
                        className="bg-blue-600 hover:bg-blue-700 text-white"
                      >
                        {replitPromptIndex < prototypeData.replitPrompts.length - 1 ? 'Next Step' : 'Complete Prototype'}
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {/* Funding Questions */}
              {currentSubPhase === 'find-funder' && currentQuestion < fundingData.questions.length && (
                <div className="mb-4">
                  <div className="text-center mb-4">
                    <div className="mb-2">
                      <span className="text-xs px-2 py-1 bg-green-100 rounded-full text-green-600 uppercase tracking-wider">
                        Find Funder
                      </span>
                    </div>
                    <h3 className="text-lg font-medium text-black mb-2">
                      {fundingData.questions[currentQuestion]}
                    </h3>
                    <p className="text-sm text-gray-600 italic">Help me understand your funding preferences</p>
                  </div>
                  
                  <div className="flex items-center justify-center space-x-3 mb-4">
                    <input
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSubmitResponse()}
                      placeholder="Describe your funding preferences..."
                      className="flex-1 max-w-md px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black text-sm"
                    />
                    <Button 
                      onClick={handleSubmitResponse} 
                      disabled={!inputValue.trim()} 
                      className="bg-black hover:bg-gray-800 text-white px-6 py-3"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Program Selection */}
              {currentSubPhase === 'program-selection' && (
                <div className="mb-4">
                  <div className="text-center mb-6">
                    <h3 className="text-lg font-medium text-black mb-2">
                      Recommended Funding Programs
                    </h3>
                    <p className="text-sm text-gray-600">Based on your solution and stage</p>
                  </div>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                    {fundingData.fundingPrograms.map((program) => (
                      <Card 
                        key={program.id} 
                        className={`p-4 cursor-pointer transition-all hover:shadow-lg border-2 ${
                          selectedFundingProgram === program.id ? 'border-black' : 'border-gray-200'
                        }`}
                        onClick={() => handleProgramSelection(program.id)}
                      >
                        <div className="text-center">
                          <program.icon className="w-8 h-8 mx-auto mb-3 text-blue-600" />
                          <h4 className="font-medium text-black mb-2">{program.name}</h4>
                          <p className="text-xs text-gray-500 mb-2">{program.organization}</p>
                          <Badge variant="secondary" className="mb-3">{program.type}</Badge>
                          <p className="text-sm text-green-600 font-medium mb-2">{program.amount}</p>
                          <p className="text-sm text-gray-600 mb-3">{program.description}</p>
                          <div className="space-y-1 text-xs text-gray-500">
                            <p><strong>Focus:</strong> {program.focus}</p>
                            <p><strong>Stage:</strong> {program.stage}</p>
                            <p><strong>Success Rate:</strong> {program.successRate}</p>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {/* Application Requirements */}
              {currentSubPhase === 'application-process' && selectedFundingProgram && (
                <div className="mb-4">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                    <div className="flex items-center mb-3">
                      <FileText className="w-5 h-5 mr-2 text-blue-600" />
                      <h3 className="font-medium text-blue-800">
                        {fundingData.fundingPrograms.find(p => p.id === selectedFundingProgram)?.name} Application Requirements
                      </h3>
                    </div>
                    
                    <div className="bg-white border rounded-lg p-4 mb-4">
                      <h4 className="font-medium text-black mb-3">Required Documents:</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                        <div className="flex items-center">
                          <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                          <span>Business Plan & Executive Summary</span>
                        </div>
                        <div className="flex items-center">
                          <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                          <span>Technical Feasibility Report</span>
                        </div>
                        <div className="flex items-center">
                          <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                          <span>Market Analysis & User Validation</span>
                        </div>
                        <div className="flex items-center">
                          <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                          <span>Financial Projections (3 years)</span>
                        </div>
                        <div className="flex items-center">
                          <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                          <span>Team CVs & Organizational Structure</span>
                        </div>
                        <div className="flex items-center">
                          <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                          <span>Impact Assessment & Metrics</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-center">
                      <p className="text-sm text-blue-700 mb-4">
                        <strong>Great news!</strong> You have all the data needed from your ideation and development journey.
                      </p>
                      <div className="flex justify-center space-x-3">
                        <Button 
                          onClick={handleConvertProjectData}
                          className="bg-blue-600 hover:bg-blue-700 text-white"
                        >
                          Convert Project Data
                        </Button>
                        <Button 
                          onClick={exportToPDF}
                          variant="outline"
                          className="border-blue-600 text-blue-600 hover:bg-blue-50"
                        >
                          <Download className="w-4 h-4 mr-2" />
                          Export PDF
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>

          {/* Floating Help Widgets */}
          <div className="absolute top-1/2 right-6 transform -translate-y-1/2 z-50 flex flex-col space-y-4">
            <AIHelpWidget 
              currentQuestion={currentSubPhase === 'ideation-sub' ? ideationData.questions[currentQuestion] : 'Need guidance?'} 
              currentPhase={phases[currentPhase]?.name || 'Current Phase'} 
            />
            <CommunityHelpWidget currentPhase={phases[currentPhase]?.name || 'Current Phase'} />
          </div>
        </div>

        {/* Right Context Panel */}
        <div className="w-1/5 border-l border-gray-200 bg-gray-50 flex flex-col">
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {/* Search in Community */}
            <Card className="p-3 border-gray-200">
              <h3 className="text-sm font-medium mb-3 flex items-center text-black underline">
                <Search className="w-4 h-4 mr-2" />
                Search in the community
              </h3>
              <div className="relative">
                <input
                  type="text"
                  value={communitySearchValue}
                  onChange={(e) => setCommunitySearchValue(e.target.value)}
                  placeholder="Search experts..."
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                />
                <Search className="absolute right-3 top-2.5 w-4 h-4 text-gray-400" />
              </div>
            </Card>

            {/* AI Suggested Experts */}
            <Card className="p-3 border-gray-200">
              <div className="bg-green-100 border border-green-200 rounded-lg p-3 mb-3 text-center">
                <Bot className="w-6 h-6 mx-auto mb-2 text-green-700" />
                <h3 className="text-sm font-medium text-green-800">Community experts for your topic</h3>
                <p className="text-xs text-green-700 mt-1">AI-suggested based on your current focus and phase</p>
              </div>
              
              <div className="space-y-3">
                {getCurrentExperts().map((expert) => (
                  <div key={expert.id} className="border rounded-lg p-3 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start space-x-3">
                      <ImageWithFallback
                        src={expert.image}
                        alt={expert.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm text-black">{expert.name}</h4>
                        <p className="text-xs text-gray-600 mb-1">{expert.expertise}</p>
                        <p className="text-xs text-gray-500">{expert.relevance}</p>
                        <button className="mt-2 text-xs bg-black text-white px-2 py-1 rounded hover:bg-gray-800 transition-colors">
                          Connect
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Project Status */}
            <Card className="p-3 border-gray-200">
              <h3 className="text-sm font-medium mb-3 text-black">Project Status</h3>
              <div className="space-y-2">
                {artifacts.map((artifact, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <div className="flex items-center">
                      <FileText className="w-4 h-4 mr-2 text-gray-600" />
                      <span className="text-xs">{artifact.name}</span>
                    </div>
                    <Badge 
                      variant={artifact.status === 'ready' ? 'default' : 'secondary'}
                      className="text-xs"
                    >
                      {artifact.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}