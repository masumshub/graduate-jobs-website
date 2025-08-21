import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, Upload, CheckCircle, Building, MapPin, DollarSign } from 'lucide-react';

interface JobApplicationProps {
  job: {
    id: number;
    title: string;
    company: string;
    location: string;
    salary: string;
    matchScore: number;
  };
  onBack: () => void;
}

const JobApplication: React.FC<JobApplicationProps> = ({ job, onBack }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [applicationData, setApplicationData] = useState({
    coverLetter: '',
    availability: '',
    agreedToTerms: false,
    videoIntroduction: null as File | null
  });

  const steps = [
    { number: 1, title: 'Review Job', completed: true },
    { number: 2, title: 'Application', completed: false },
    { number: 3, title: 'Submit', completed: false }
  ];

  const handleSubmit = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    } else {
      // Submit application
      alert('Application submitted successfully! You will hear back within 2-3 business days.');
      onBack();
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="bg-blue-50 rounded-lg p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-2xl">
                  🏢
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{job.title}</h3>
                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                    <div className="flex items-center gap-1">
                      <Building className="w-4 h-4" />
                      {job.company}
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {job.location}
                    </div>
                    <div className="flex items-center gap-1">
                      <DollarSign className="w-4 h-4" />
                      {job.salary}
                    </div>
                  </div>
                  <Badge className="bg-green-100 text-green-800">
                    {job.matchScore}% Match
                  </Badge>
                </div>
              </div>
            </div>
            
            <div className="bg-green-50 rounded-lg p-6">
              <h4 className="font-semibold text-green-800 mb-3">Why You're a Great Fit:</h4>
              <ul className="space-y-2 text-sm text-green-700">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  Your skills match 95% of job requirements
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  You have relevant project experience
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  Your university is a preferred partner
                </li>
              </ul>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Cover Letter (Optional)
              </label>
              <Textarea
                placeholder="Tell the employer why you're interested in this role and what makes you a great fit..."
                value={applicationData.coverLetter}
                onChange={(e) => setApplicationData(prev => ({ ...prev, coverLetter: e.target.value }))}
                rows={6}
                className="resize-none"
              />
              <p className="text-xs text-gray-500 mt-1">
                Tip: Applications with cover letters get 3x more responses
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Video Introduction (Optional)
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600 mb-2">
                  Upload a 60-second video introduction
                </p>
                <Button variant="outline" size="sm">
                  Choose File
                </Button>
                <p className="text-xs text-gray-500 mt-2">
                  Video applications get 5x more attention from employers
                </p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                When can you start?
              </label>
              <Textarea
                placeholder="e.g., Immediately, After graduation in June 2024, etc."
                value={applicationData.availability}
                onChange={(e) => setApplicationData(prev => ({ ...prev, availability: e.target.value }))}
                rows={2}
              />
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="bg-blue-50 rounded-lg p-6 text-center">
              <CheckCircle className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Ready to Submit Your Application
              </h3>
              <p className="text-gray-600">
                Your application will be sent directly to the hiring team at {job.company}
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-medium text-gray-900 mb-3">Application Summary:</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Position:</span>
                  <span className="font-medium">{job.title}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Company:</span>
                  <span className="font-medium">{job.company}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Cover Letter:</span>
                  <span className="font-medium">
                    {applicationData.coverLetter ? 'Included' : 'Not included'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Video Introduction:</span>
                  <span className="font-medium">
                    {applicationData.videoIntroduction ? 'Included' : 'Not included'}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="terms"
                checked={applicationData.agreedToTerms}
                onCheckedChange={(checked) => 
                  setApplicationData(prev => ({ ...prev, agreedToTerms: checked as boolean }))
                }
              />
              <label htmlFor="terms" className="text-sm text-gray-700">
                I agree to the terms and conditions and privacy policy
              </label>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <Button variant="ghost" onClick={onBack} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Jobs
        </Button>
        
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Apply for Position</h1>
        <p className="text-gray-600">Complete your application in 3 simple steps</p>
      </div>

      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          {steps.map((step, index) => (
            <div key={step.number} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                currentStep >= step.number 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-200 text-gray-600'
              }`}>
                {step.completed ? <CheckCircle className="w-4 h-4" /> : step.number}
              </div>
              <span className={`ml-2 text-sm ${
                currentStep >= step.number ? 'text-blue-600 font-medium' : 'text-gray-500'
              }`}>
                {step.title}
              </span>
              {index < steps.length - 1 && (
                <div className={`w-12 h-0.5 mx-4 ${
                  currentStep > step.number ? 'bg-blue-600' : 'bg-gray-200'
                }`} />
              )}
            </div>
          ))}
        </div>
        <Progress value={(currentStep / 3) * 100} className="h-2" />
      </div>

      {/* Step Content */}
      <Card className="mb-8">
        <CardContent className="p-6">
          {renderStepContent()}
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex justify-between">
        <Button 
          variant="outline" 
          onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
          disabled={currentStep === 1}
        >
          Previous
        </Button>
        <Button 
          onClick={handleSubmit}
          disabled={currentStep === 3 && !applicationData.agreedToTerms}
          className="bg-blue-600 hover:bg-blue-700"
        >
          {currentStep === 3 ? 'Submit Application' : 'Continue'}
        </Button>
      </div>
    </div>
  );
};

export default JobApplication;