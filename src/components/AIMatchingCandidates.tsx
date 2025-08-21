import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { useAppContext } from '@/contexts/AppContext';
import { ArrowLeft, MapPin, GraduationCap, Star, Send, Eye, Calendar, Clock } from 'lucide-react';

interface Candidate {
  id: string;
  name: string;
  title: string;
  university: string;
  location: string;
  matchScore: number;
  skills: string[];
  avatar: string;
  experience: string;
  availability: string;
}

const AIMatchingCandidates: React.FC = () => {
  const { setCurrentView } = useAppContext();
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);
  const [inviteMessage, setInviteMessage] = useState('');

  const candidates: Candidate[] = [
    {
      id: '1',
      name: 'Sarah Anderson',
      title: 'Computer Science Student',
      university: 'University of Sydney',
      location: 'Sydney, NSW',
      matchScore: 95,
      skills: ['React', 'TypeScript', 'Node.js', 'Python'],
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b6c2?w=150',
      experience: '2 years of internship experience',
      availability: 'Available immediately'
    },
    {
      id: '2',
      name: 'Michael Chen',
      title: 'Software Engineering Student',
      university: 'UNSW Sydney',
      location: 'Sydney, NSW',
      matchScore: 92,
      skills: ['Java', 'Spring Boot', 'AWS', 'Docker'],
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      experience: '1.5 years of project experience',
      availability: 'Available from March 2024'
    },
    {
      id: '3',
      name: 'Emily Rodriguez',
      title: 'Data Science Student',
      university: 'University of Melbourne',
      location: 'Melbourne, VIC',
      matchScore: 88,
      skills: ['Python', 'Machine Learning', 'SQL', 'Tableau'],
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
      experience: 'Research assistant experience',
      availability: 'Available part-time'
    }
  ];

  const handleInvite = (candidate: Candidate) => {
    setSelectedCandidate(candidate);
    setInviteMessage(`Hi ${candidate.name},\n\nWe were impressed by your profile and would love to invite you for an interview for our Software Developer Intern position.\n\nBest regards,\nHiring Team`);
  };

  const sendInvite = () => {
    // Here you would typically send the invite via API
    console.log('Sending invite to:', selectedCandidate?.name);
    console.log('Message:', inviteMessage);
    setSelectedCandidate(null);
    setInviteMessage('');
    // Show success message
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <Button variant="ghost" onClick={() => setCurrentView('employer')} className="mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Employer Portal
            </Button>
            <h1 className="text-3xl font-bold text-gray-900">AI Matched Candidates</h1>
            <p className="text-gray-600">Top candidates matched for your Software Developer Intern position</p>
          </div>
        </div>

        <div className="grid gap-6">
          {candidates.map((candidate) => (
            <Card key={candidate.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row gap-6">
                  <div className="flex items-start gap-4">
                    <Avatar className="w-16 h-16">
                      <AvatarImage src={candidate.avatar} />
                      <AvatarFallback>{candidate.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-xl font-semibold text-gray-900">{candidate.name}</h3>
                          <p className="text-gray-600">{candidate.title}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-yellow-500" />
                            <span className="font-semibold text-green-600">{candidate.matchScore}% Match</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-3">
                        <div className="flex items-center gap-1">
                          <GraduationCap className="w-4 h-4" />
                          <span>{candidate.university}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          <span>{candidate.location}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{candidate.availability}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {candidate.skills.map((skill, index) => (
                          <Badge key={index} variant="secondary" className="bg-blue-100 text-blue-800">
                            {skill}
                          </Badge>
                        ))}
                      </div>

                      <p className="text-gray-700 mb-4">{candidate.experience}</p>

                      <div className="flex gap-3">
                        <Button 
                          onClick={() => setCurrentView('sample-profile')}
                          variant="outline"
                          className="flex items-center gap-2"
                        >
                          <Eye className="w-4 h-4" />
                          View Profile
                        </Button>
                        
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button 
                              onClick={() => handleInvite(candidate)}
                              className="bg-green-500 hover:bg-green-600 flex items-center gap-2"
                            >
                              <Calendar className="w-4 h-4" />
                              Invite for Interview
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="sm:max-w-md">
                            <DialogHeader>
                              <DialogTitle>Invite {candidate.name} for Interview</DialogTitle>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div>
                                <label className="text-sm font-medium text-gray-700 mb-2 block">
                                  Interview Invitation Message
                                </label>
                                <Textarea
                                  value={inviteMessage}
                                  onChange={(e) => setInviteMessage(e.target.value)}
                                  placeholder="Write your invitation message..."
                                  rows={6}
                                />
                              </div>
                              <div className="flex gap-3">
                                <Button onClick={sendInvite} className="flex-1">
                                  <Send className="w-4 h-4 mr-2" />
                                  Send Invitation
                                </Button>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AIMatchingCandidates;