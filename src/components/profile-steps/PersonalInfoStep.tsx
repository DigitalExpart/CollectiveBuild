import React from 'react';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { User, Mail, Linkedin, Calendar } from 'lucide-react';

interface PersonalInfoData {
  fullName: string;
  email: string;
  linkedinUrl: string;
  calendarUrl: string;
}

interface PersonalInfoStepProps {
  data: PersonalInfoData;
  onChange: (data: Partial<PersonalInfoData>) => void;
}

export function PersonalInfoStep({ data, onChange }: PersonalInfoStepProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center mb-6">
        <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center mr-3 border border-gray-200">
          <User className="w-4 h-4 text-black" />
        </div>
        <div>
          <h2 className="font-medium text-black">Personal Information</h2>
          <p className="text-sm text-gray-600">Let's start with your basic information</p>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <Label htmlFor="fullName" className="text-sm font-medium text-black">
            Full Name *
          </Label>
          <Input
            id="fullName"
            type="text"
            placeholder="Enter your full name"
            value={data.fullName}
            onChange={(e) => onChange({ fullName: e.target.value })}
            className="mt-1 border-gray-300"
          />
        </div>

        <div>
          <Label htmlFor="email" className="text-sm font-medium text-black">
            Email Address *
          </Label>
          <div className="relative mt-1">
            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              id="email"
              type="email"
              placeholder="your.email@example.com"
              value={data.email}
              onChange={(e) => onChange({ email: e.target.value })}
              className="pl-10 border-gray-300"
            />
          </div>
        </div>

        <div>
          <Label htmlFor="linkedin" className="text-sm font-medium text-black">
            LinkedIn Profile URL
          </Label>
          <div className="relative mt-1">
            <Linkedin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              id="linkedin"
              type="url"
              placeholder="https://linkedin.com/in/yourprofile"
              value={data.linkedinUrl}
              onChange={(e) => onChange({ linkedinUrl: e.target.value })}
              className="pl-10 border-gray-300"
            />
          </div>
        </div>

        <div>
          <Label htmlFor="calendar" className="text-sm font-medium text-black">
            Calendar Booking Link
          </Label>
          <div className="relative mt-1">
            <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              id="calendar"
              type="url"
              placeholder="https://calendly.com/yourlink"
              value={data.calendarUrl}
              onChange={(e) => onChange({ calendarUrl: e.target.value })}
              className="pl-10 border-gray-300"
            />
          </div>
        </div>
      </div>
    </div>
  );
}