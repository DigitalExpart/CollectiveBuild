import React from 'react';
import { Checkbox } from '../ui/checkbox';
import { Label } from '../ui/label';
import { Shield, FileText } from 'lucide-react';

interface ConsentData {
  termsAccepted: boolean;
  dataProcessing: boolean;
}

interface ConsentStepProps {
  data: ConsentData;
  onChange: (data: Partial<ConsentData>) => void;
}

export function ConsentStep({ data, onChange }: ConsentStepProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center mb-6">
        <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center mr-3 border border-gray-200">
          <Shield className="w-4 h-4 text-black" />
        </div>
        <div>
          <h2 className="font-medium text-black">Privacy & Consent</h2>
          <p className="text-sm text-gray-600">
            Review and accept our terms to complete your profile
          </p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Terms of Service */}
        <div className="flex items-start space-x-3">
          <Checkbox
            id="terms"
            checked={data.termsAccepted}
            onCheckedChange={(checked) => onChange({ termsAccepted: checked as boolean })}
            className="mt-1"
          />
          <div className="space-y-1">
            <Label htmlFor="terms" className="text-sm font-medium cursor-pointer text-black">
              I accept the Terms of Service and Privacy Policy *
            </Label>
            <p className="text-xs text-gray-600">
              By checking this box, you agree to our{' '}
              <a href="#" className="text-black hover:underline">Terms of Service</a>
              {' '}and{' '}
              <a href="#" className="text-black hover:underline">Privacy Policy</a>.
            </p>
          </div>
        </div>

        {/* Data Processing Consent */}
        <div className="flex items-start space-x-3">
          <Checkbox
            id="data-processing"
            checked={data.dataProcessing}
            onCheckedChange={(checked) => onChange({ dataProcessing: checked as boolean })}
            className="mt-1"
          />
          <div className="space-y-1">
            <Label htmlFor="data-processing" className="text-sm font-medium cursor-pointer text-black">
              I consent to data processing for profile enhancement
            </Label>
            <p className="text-xs text-gray-600">
              Allow us to process your profile data to improve recommendations and network connections.
              You can withdraw this consent at any time in your settings.
            </p>
          </div>
        </div>

        {/* GDPR Notice */}
        <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
          <div className="flex items-start space-x-3">
            <FileText className="w-5 h-5 text-blue-600 mt-0.5" />
            <div>
              <h4 className="text-sm font-medium text-blue-900 mb-2">GDPR Compliance</h4>
              <p className="text-xs text-blue-800 mb-3">
                As an EU-first platform, we ensure full GDPR compliance:
              </p>
              <ul className="text-xs text-blue-800 space-y-1">
                <li>• Your data is stored in EU servers only</li>
                <li>• We never use your data for AI training without explicit consent</li>
                <li>• You can export or delete your data at any time</li>
                <li>• All processing is transparent and documented</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Marketing Communications */}
        <div className="bg-gray-50 border border-gray-200 p-4 rounded-lg">
          <h4 className="text-sm font-medium mb-3 text-black">Communication Preferences</h4>
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <Checkbox id="newsletter" className="mt-1" />
              <Label htmlFor="newsletter" className="text-sm cursor-pointer text-black">
                Send me product updates and innovation insights (optional)
              </Label>
            </div>
            <div className="flex items-start space-x-3">
              <Checkbox id="network-updates" className="mt-1" />
              <Label htmlFor="network-updates" className="text-sm cursor-pointer text-black">
                Notify me about relevant network connections (optional)
              </Label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}