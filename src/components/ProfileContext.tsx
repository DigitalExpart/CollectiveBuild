import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface ProfileData {
  personalInfo: {
    fullName: string;
    email: string;
    linkedinUrl: string;
    calendarUrl: string;
  };
  professional: {
    expertise: string;
    goals: string;
    lookingFor: string;
  };
  aiInterview: {
    cvUploaded: boolean;
    interviewCompleted: boolean;
  };
  consent: {
    termsAccepted: boolean;
    dataProcessing: boolean;
  };
}

interface ProfileContextType {
  profileData: ProfileData;
  setProfileData: React.Dispatch<React.SetStateAction<ProfileData>>;
  updateProfileData: (key: keyof ProfileData, data: any) => void;
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export function useProfile() {
  const context = useContext(ProfileContext);
  if (context === undefined) {
    throw new Error('useProfile must be used within a ProfileProvider');
  }
  return context;
}

interface ProfileProviderProps {
  children: ReactNode;
}

export function ProfileProvider({ children }: ProfileProviderProps) {
  const [profileData, setProfileData] = useState<ProfileData>({
    personalInfo: {
      fullName: '',
      email: '',
      linkedinUrl: '',
      calendarUrl: ''
    },
    professional: {
      expertise: '',
      goals: '',
      lookingFor: ''
    },
    aiInterview: {
      cvUploaded: false,
      interviewCompleted: false
    },
    consent: {
      termsAccepted: false,
      dataProcessing: false
    }
  });

  const updateProfileData = (key: keyof ProfileData, data: any) => {
    setProfileData(prev => ({
      ...prev,
      [key]: { ...prev[key], ...data }
    }));
  };

  return (
    <ProfileContext.Provider value={{
      profileData,
      setProfileData,
      updateProfileData
    }}>
      {children}
    </ProfileContext.Provider>
  );
}