import React from 'react';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Briefcase } from 'lucide-react';

interface ProfessionalData {
  expertise: string;
  goals: string;
  lookingFor: string;
}

interface ProfessionalStepProps {
  data: ProfessionalData;
  onChange: (data: Partial<ProfessionalData>) => void;
}

export function ProfessionalStep({ data, onChange }: ProfessionalStepProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center mb-6">
        <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center mr-3 border border-gray-200">
          <Briefcase className="w-4 h-4 text-black" />
        </div>
        <div>
          <h2 className="font-medium text-black">Professional Background</h2>
          <p className="text-sm text-gray-600">Tell us about your expertise and professional goals</p>
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <Label htmlFor="expertise" className="text-sm font-medium text-black">
            Areas of Expertise *
          </Label>
          <Textarea
            id="expertise"
            placeholder="Describe your main areas of expertise, skills, and professional background..."
            value={data.expertise}
            onChange={(e) => onChange({ expertise: e.target.value })}
            className="mt-1 min-h-[120px] resize-none border-gray-300"
          />
        </div>

        <div>
          <Label htmlFor="goals" className="text-sm font-medium text-black">
            Professional Goals *
          </Label>
          <Textarea
            id="goals"
            placeholder="What are your current professional goals and aspirations?"
            value={data.goals}
            onChange={(e) => onChange({ goals: e.target.value })}
            className="mt-1 min-h-[120px] resize-none border-gray-300"
          />
        </div>

        <div>
          <Label htmlFor="lookingFor" className="text-sm font-medium text-black">
            What You're Looking For
          </Label>
          <Textarea
            id="lookingFor"
            placeholder="What kind of opportunities, connections, or collaborations are you seeking?"
            value={data.lookingFor}
            onChange={(e) => onChange({ lookingFor: e.target.value })}
            className="mt-1 min-h-[120px] resize-none border-gray-300"
          />
        </div>
      </div>
    </div>
  );
}