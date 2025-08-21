import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, X } from 'lucide-react';

interface Education {
  id: string;
  university: string;
  degree: string;
  year: string;
  gpa?: string;
}

interface MultiEducationProps {
  education: Education[];
  onChange: (education: Education[]) => void;
}

const MultiEducation: React.FC<MultiEducationProps> = ({ education, onChange }) => {
  const addEducation = () => {
    const newEducation: Education = {
      id: Date.now().toString(),
      university: '',
      degree: '',
      year: '',
      gpa: ''
    };
    onChange([...education, newEducation]);
  };

  const removeEducation = (id: string) => {
    onChange(education.filter(edu => edu.id !== id));
  };

  const updateEducation = (id: string, field: keyof Education, value: string) => {
    onChange(education.map(edu => 
      edu.id === id ? { ...edu, [field]: value } : edu
    ));
  };

  return (
    <div className="space-y-6">
      {education.map((edu, index) => (
        <div key={edu.id} className="border rounded-lg p-4 relative">
          {education.length > 1 && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => removeEducation(edu.id)}
              className="absolute top-2 right-2 text-red-500 hover:text-red-700"
            >
              <X className="w-4 h-4" />
            </Button>
          )}
          
          <h4 className="font-medium mb-4">Education {index + 1}</h4>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label>University/Institution *</Label>
              <Input
                value={edu.university}
                onChange={(e) => updateEducation(edu.id, 'university', e.target.value)}
                placeholder="e.g., Harvard University"
                className="mt-1"
              />
            </div>
            <div>
              <Label>Degree *</Label>
              <Input
                value={edu.degree}
                onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                placeholder="e.g., Bachelor of Computer Science"
                className="mt-1"
              />
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4 mt-4">
            <div>
              <Label>Year/Status</Label>
              <Select onValueChange={(value) => updateEducation(edu.id, 'year', value)}>
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select year/status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1st Year</SelectItem>
                  <SelectItem value="2">2nd Year</SelectItem>
                  <SelectItem value="3">3rd Year</SelectItem>
                  <SelectItem value="4">4th Year</SelectItem>
                  <SelectItem value="graduate">Graduate</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>GPA (Optional)</Label>
              <Input
                value={edu.gpa || ''}
                onChange={(e) => updateEducation(edu.id, 'gpa', e.target.value)}
                placeholder="e.g., 3.8/4.0"
                className="mt-1"
              />
            </div>
          </div>
        </div>
      ))}
      
      <Button
        type="button"
        variant="outline"
        onClick={addEducation}
        className="w-full flex items-center gap-2"
      >
        <Plus className="w-4 h-4" />
        Add Another Education
      </Button>
    </div>
  );
};

export default MultiEducation;