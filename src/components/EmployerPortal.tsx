import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import RichTextEditor from './RichTextEditor';
const EmployerPortal: React.FC = () => {
  const [jobPost, setJobPost] = useState({
    title: '',
    company: '',
    location: '',
    type: '',
    description: '',
    requirements: '',
    salary: '',
    contactName: '',
    contactEmail: '',
    officeNumber: '',
    mobileNumber: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Job posted:', jobPost);
    alert('Job posted successfully!');
    setJobPost({
      title: '',
      company: '',
      location: '',
      type: '',
      description: '',
      requirements: '',
      salary: '',
      contactName: '',
      contactEmail: '',
      officeNumber: '',
      mobileNumber: ''
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Card>
        <CardHeader>
          <CardTitle>Post a New Job</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="title">Job Title *</Label>
                <Input
                  id="title"
                  value={jobPost.title}
                  onChange={(e) => setJobPost({...jobPost, title: e.target.value})}
                  required
                />
              </div>
              <div>
                <Label htmlFor="company">Company *</Label>
                <Input
                  id="company"
                  value={jobPost.company}
                  onChange={(e) => setJobPost({...jobPost, company: e.target.value})}
                  required
                />
              </div>
            </div>

            <div>
              <Label>Job Description *</Label>
              <RichTextEditor
                value={jobPost.description}
                onChange={(value) => setJobPost({...jobPost, description: value})}
                placeholder="Describe the role and responsibilities..."
              />
            </div>

            <div>
              <Label>Requirements</Label>
              <RichTextEditor
                value={jobPost.requirements}
                onChange={(value) => setJobPost({...jobPost, requirements: value})}
                placeholder="List required skills and qualifications..."
              />
            </div>
            <div className="space-y-4">
              <Label>Contact Information *</Label>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="contactName">Contact Name *</Label>
                  <Input
                    id="contactName"
                    value={jobPost.contactName}
                    onChange={(e) => setJobPost({...jobPost, contactName: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="contactEmail">Contact Email *</Label>
                  <Input
                    id="contactEmail"
                    type="email"
                    value={jobPost.contactEmail}
                    onChange={(e) => setJobPost({...jobPost, contactEmail: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="officeNumber">Office Number</Label>
                  <Input
                    id="officeNumber"
                    value={jobPost.officeNumber}
                    onChange={(e) => setJobPost({...jobPost, officeNumber: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="mobileNumber">Mobile Number</Label>
                  <Input
                    id="mobileNumber"
                    value={jobPost.mobileNumber}
                    onChange={(e) => setJobPost({...jobPost, mobileNumber: e.target.value})}
                  />
                </div>
              </div>
            </div>

            <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
              Post Job
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default EmployerPortal;
