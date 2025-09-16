import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Progress } from './ui/progress';
import { ArrowLeft, Users } from 'lucide-react';
import { PersonalInfoStep } from './profile-steps/PersonalInfoStep';
import { ProfessionalStep } from './profile-steps/ProfessionalStep';
import { AIInterviewStep } from './profile-steps/AIInterviewStep';
import { ConsentStep } from './profile-steps/ConsentStep';
import { AIConnectionAdvisor } from './AIConnectionAdvisor';
import { useProfile } from './ProfileContext';

interface ProfileBuilderProps {
  onComplete: () => void;
  onBack: () => void;
}

export function ProfileBuilder({ onComplete, onBack }: ProfileBuilderProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [showConnectionAdvisor, setShowConnectionAdvisor] = useState(false);
  const { profileData, updateProfileData } = useProfile();

  const steps = [
    { id: 'personal', name: 'Personal Info', completed: false },
    { id: 'professional', name: 'Professional', completed: false },
    { id: 'ai-interview', name: 'AI Interview', completed: false },
    { id: 'consent', name: 'Consent', completed: false }
  ];

  const canProceedToNext = () => {
    switch (currentStep) {
      case 0:
        return profileData.personalInfo.fullName && profileData.personalInfo.email;
      case 1:
        return profileData.professional.expertise && profileData.professional.goals;
      case 2:
        return true; // AI interview is optional
      case 3:
        return profileData.consent.termsAccepted;
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Profile completed, show AI Connection Advisor
      setShowConnectionAdvisor(true);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    } else {
      onBack();
    }
  };

  const handleConnectionAdvisorComplete = () => {
    onComplete();
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <PersonalInfoStep
            data={profileData.personalInfo}
            onChange={(data) => updateProfileData('personalInfo', data)}
          />
        );
      case 1:
        return (
          <ProfessionalStep
            data={profileData.professional}
            onChange={(data) => updateProfileData('professional', data)}
          />
        );
      case 2:
        return (
          <AIInterviewStep
            data={profileData.aiInterview}
            onChange={(data) => updateProfileData('aiInterview', data)}
          />
        );
      case 3:
        return (
          <ConsentStep
            data={profileData.consent}
            onChange={(data) => updateProfileData('consent', data)}
          />
        );
      default:
        return null;
    }
  };

  // Show AI Connection Advisor after profile completion
  if (showConnectionAdvisor) {
    return <AIConnectionAdvisor onComplete={handleConnectionAdvisorComplete} />;
  }

  return (
    <div className="min-h-full bg-white py-12 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl relative z-10">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            {steps.map((step, index) => (
              <div
                key={step.id}
                className={`flex items-center ${index < steps.length - 1 ? 'flex-1' : ''}`}
              >
                <div className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                    index === currentStep 
                      ? 'bg-black text-white' 
                      : index < currentStep
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-200 text-gray-600'
                  }`}>
                    {index < currentStep ? '✓' : index + 1}
                  </div>
                  <span className={`ml-3 text-sm ${
                    index === currentStep ? 'text-black font-medium' : 'text-gray-600'
                  }`}>
                    {step.name}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div className={`h-px flex-1 mx-6 ${
                    index < currentStep ? 'bg-green-600' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <Progress value={((currentStep + 1) / steps.length) * 100} className="h-2" />
        </div>

        {/* Step Content */}
        <Card className="p-8 mb-8 border-gray-200 bg-white/90 backdrop-blur-sm shadow-sm">
          {renderStep()}
        </Card>

        {/* Navigation */}
        <div className="flex justify-between">
          <Button variant="outline" onClick={handlePrevious} className="border-gray-300 text-black hover:bg-gray-50">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>
          <Button 
            onClick={handleNext} 
            disabled={!canProceedToNext()}
            className="bg-black hover:bg-gray-800 text-white"
          >
            {currentStep === steps.length - 1 ? 'Complete Profile' : 'Next'}
          </Button>
        </div>

        {/* Validation Message */}
        {!canProceedToNext() && (
          <p className="text-center text-gray-600 text-sm mt-6">
            Please fill in all required fields to continue.
          </p>
        )}
      </div>
    </div>
  );
}