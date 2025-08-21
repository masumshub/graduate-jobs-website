import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ArrowLeft, User, Mail, Phone, MapPin, Star, Download } from 'lucide-react';

interface Candidate {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  title: string;
  experience: string;
  skills: string[];
  matchPercentage: number;
  appliedDate: string;
  status: 'new' | 'reviewed' | 'shortlisted' | 'rejected';
}

interface JobCandidatesProps {
  jobTitle: string;
  onBack: () => void;
}

const JobCandidates: React.FC<JobCandidatesProps> = ({ jobTitle, onBack }) => {
  const mockCandidates: Candidate[] = [
    {
      id: '1',
      name: 'Sarah Johnson',
      email: 'sarah.j@email.com',
      phone: '+1 (555) 987-6543',
      location: 'San Francisco, CA',
      title: 'Senior Software Engineer',
      experience: '5+ years',
      skills: ['React', 'TypeScript', 'Node.js', 'AWS'],
      matchPercentage: 95,
      appliedDate: '2024-01-20',
      status: 'new'
    },
    {
      id: '2',
      name: 'Michael Chen',
      email: 'michael.chen@email.com',
      phone: '+1 (555) 456-7890',
      location: 'Remote',
      title: 'Full Stack Developer',
      experience: '4+ years',
      skills: ['JavaScript', 'Python', 'Docker', 'MongoDB'],
      matchPercentage: 88,
      appliedDate: '2024-01-19',
      status: 'reviewed'
    },
    {
      id: '3',
      name: 'Emily Rodriguez',
      email: 'emily.r@email.com',
      phone: '+1 (555) 234-5678',
      location: 'New York, NY',
      title: 'Software Engineer',
      experience: '3+ years',
      skills: ['React', 'Java', 'Spring Boot', 'PostgreSQL'],
      matchPercentage: 82,
      appliedDate: '2024-01-18',
      status: 'shortlisted'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new': return 'bg-blue-100 text-blue-800';
      case 'reviewed': return 'bg-yellow-100 text-yellow-800';
      case 'shortlisted': return 'bg-green-100 text-green-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getMatchColor = (percentage: number) => {
    if (percentage >= 90) return 'text-green-600';
    if (percentage >= 75) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" onClick={onBack}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Jobs
        </Button>
        <h1 className="text-2xl font-bold">Candidates for {jobTitle}</h1>
      </div>

      <div className="grid gap-6">
        {mockCandidates.map((candidate) => (
          <Card key={candidate.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex justify-between items-start">
                <div className="flex gap-4 flex-1">
                  <Avatar className="w-16 h-16">
                    <AvatarImage src="" />
                    <AvatarFallback className="text-lg">
                      {candidate.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-semibold">{candidate.name}</h3>
                      <div className="flex items-center gap-2">
                        <Star className={`w-5 h-5 ${getMatchColor(candidate.matchPercentage)}`} />
                        <span className={`font-semibold ${getMatchColor(candidate.matchPercentage)}`}>
                          {candidate.matchPercentage}% match
                        </span>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 font-medium">{candidate.title}</p>
                    
                    <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <Mail className="w-4 h-4" />
                        {candidate.email}
                      </span>
                      <span className="flex items-center gap-1">
                        <Phone className="w-4 h-4" />
                        {candidate.phone}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {candidate.location}
                      </span>
                    </div>
                    
                    <div className="flex flex-wrap gap-2">
                      {candidate.skills.map((skill) => (
                        <Badge key={skill} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col items-end gap-3">
                  <Badge className={getStatusColor(candidate.status)}>
                    {candidate.status}
                  </Badge>
                  
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
                      <Download className="w-4 h-4 mr-1" />
                      Resume
                    </Button>
                    <Button size="sm">
                      Contact
                    </Button>
                  </div>
                  
                  <span className="text-xs text-gray-500">
                    Applied: {candidate.appliedDate}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default JobCandidates;