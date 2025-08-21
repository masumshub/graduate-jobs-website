import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Plus, X } from 'lucide-react';

interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

interface MultiExperienceProps {
  experience: Experience[];
  onChange: (experience: Experience[]) => void;
}

const MultiExperience: React.FC<MultiExperienceProps> = ({ experience, onChange }) => {
  const addExperience = () => {
    const newExperience: Experience = {
      id: Date.now().toString(),
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      current: false,
      description: ''
    };
    onChange([...experience, newExperience]);
  };

  const removeExperience = (id: string) => {
    onChange(experience.filter(exp => exp.id !== id));
  };

  const updateExperience = (id: string, field: keyof Experience, value: string | boolean) => {
    onChange(experience.map(exp => 
      exp.id === id ? { ...exp, [field]: value } : exp
    ));
  };

  return (
    <div className="space-y-6">
      {experience.map((exp, index) => (
        <div key={exp.id} className="border rounded-lg p-4 relative">
          {experience.length > 1 && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => removeExperience(exp.id)}
              className="absolute top-2 right-2 text-red-500 hover:text-red-700"
            >
              <X className="w-4 h-4" />
            </Button>
          )}
          
          <h4 className="font-medium mb-4">Experience {index + 1}</h4>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label>Company *</Label>
              <Input
                value={exp.company}
                onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                placeholder="e.g., Google Inc."
                className="mt-1"
              />
            </div>
            <div>
              <Label>Position *</Label>
              <Input
                value={exp.position}
                onChange={(e) => updateExperience(exp.id, 'position', e.target.value)}
                placeholder="e.g., Software Engineer Intern"
                className="mt-1"
              />
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4 mt-4">
            <div>
              <Label>Start Date</Label>
              <Input
                type="month"
                value={exp.startDate}
                onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)}
                className="mt-1"
              />
            </div>
            <div>
              <Label>End Date</Label>
              <Input
                type="month"
                value={exp.endDate}
                onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)}
                disabled={exp.current}
                className="mt-1"
              />
              <label className="flex items-center mt-2">
                <input
                  type="checkbox"
                  checked={exp.current}
                  onChange={(e) => updateExperience(exp.id, 'current', e.target.checked)}
                  className="mr-2"
                />
                <span className="text-sm">Currently working here</span>
              </label>
            </div>
          </div>
          
          <div className="mt-4">
            <Label>Description</Label>
            <Textarea
              value={exp.description}
              onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
              placeholder="Describe your responsibilities and achievements..."
              className="mt-1 min-h-[100px]"
            />
          </div>
        </div>
      ))}
      
      <Button
        type="button"
        variant="outline"
        onClick={addExperience}
        className="w-full flex items-center gap-2"
      >
        <Plus className="w-4 h-4" />
        Add Another Experience
      </Button>
    </div>
  );
};

export default MultiExperience;