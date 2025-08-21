import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import VideoUpload from './VideoUpload';
import MultiEducation from './MultiEducation';
import MultiExperience from './MultiExperience';
import { User, GraduationCap, Briefcase, Video, Sparkles } from 'lucide-react';
const CandidateProfile: React.FC = () => {
  const [profile, setProfile] = useState({
    name: '',
    email: '',
    bio: '',
    skills: ''
  });
  const [education, setEducation] = useState([{
    id: '1',
    university: '',
    degree: '',
    year: '',
    gpa: ''
  }]);
  const [experience, setExperience] = useState([{
    id: '1',
    company: '',
    position: '',
    startDate: '',
    endDate: '',
    current: false,
    description: ''
  }]);
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [activeSection, setActiveSection] = useState('basic');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Profile saved:', { profile, education, experience, video: videoFile });
    alert('Profile saved successfully!');
  };

  const sections = [
    { id: 'basic', label: 'Basic Info', icon: User },
    { id: 'education', label: 'Education', icon: GraduationCap },
    { id: 'experience', label: 'Experience', icon: Briefcase },
    { id: 'video', label: 'Video Intro', icon: Video },
    { id: 'ai-match', label: 'AI Job Match', icon: Sparkles }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Build Your Profile</h1>
        <p className="text-gray-600">Stand out to employers with a complete profile</p>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Navigation Sidebar */}
        <div className="lg:col-span-1">
          <Card className="sticky top-6">
            <CardContent className="p-4">
              <nav className="space-y-2">
                {sections.map((section) => {
                  const Icon = section.icon;
                  return (
                    <button
                      key={section.id}
                      onClick={() => setActiveSection(section.id)}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${
                        activeSection === section.id
                          ? 'bg-blue-50 text-blue-700 border border-blue-200'
                          : 'hover:bg-gray-50 text-gray-700'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="text-sm font-medium">{section.label}</span>
                    </button>
                  );
                })}
              </nav>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          <form onSubmit={handleSubmit} className="space-y-6">
            {activeSection === 'basic' && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="w-5 h-5" />
                    Basic Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        value={profile.name}
                        onChange={(e) => setProfile({...profile, name: e.target.value})}
                        required
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={profile.email}
                        onChange={(e) => setProfile({...profile, email: e.target.value})}
                        required
                        className="mt-1"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="bio">About Me</Label>
                    <Textarea
                      id="bio"
                      placeholder="Tell employers about yourself, your interests, and career goals..."
                      value={profile.bio}
                      onChange={(e) => setProfile({...profile, bio: e.target.value})}
                      className="mt-1 min-h-[120px]"
                    />
                  </div>
                </CardContent>
              </Card>
            )}

            {activeSection === 'education' && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <GraduationCap className="w-5 h-5" />
                    Education
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <MultiEducation education={education} onChange={setEducation} />
                </CardContent>
              </Card>
            )}

            {activeSection === 'experience' && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Briefcase className="w-5 h-5" />
                    Experience & Skills
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <Label htmlFor="skills">Skills</Label>
                    <Textarea
                      id="skills"
                      placeholder="List your technical skills, programming languages, tools, etc."
                      value={profile.skills}
                      onChange={(e) => setProfile({...profile, skills: e.target.value})}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <h4 className="font-medium mb-4">Work Experience</h4>
                    <MultiExperience experience={experience} onChange={setExperience} />
                  </div>
                </CardContent>
              </Card>
            )}
            {activeSection === 'video' && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Video className="w-5 h-5" />
                    Video Introduction
                  </CardTitle>
                  <p className="text-sm text-gray-600">
                    Stand out with a personal video introduction. Share your personality and passion!
                  </p>
                </CardHeader>
                <CardContent>
                  <VideoUpload onVideoUpload={setVideoFile} currentVideo={videoFile} />
                </CardContent>
              </Card>
            )}

            {activeSection === 'ai-match' && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5" />
                    AI Job Matching
                  </CardTitle>
                  <p className="text-sm text-gray-600">
                    Get personalized job recommendations based on your profile
                  </p>
                </CardHeader>
                <CardContent className="text-center py-8">
                  <Sparkles className="w-16 h-16 text-blue-500 mx-auto mb-4" />
                  <h3 className="text-lg font-medium mb-2">AI Job Matching Coming Soon!</h3>
                  <p className="text-gray-600 mb-4">
                    Complete your profile to get AI-powered job recommendations
                  </p>
                  <Button 
                    onClick={() => window.open('/ai-job-match', '_blank')}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    View Job Matches
                  </Button>
                </CardContent>
              </Card>
            )}

            <div className="flex justify-between pt-6">
              <div className="flex gap-2">
                {sections.map((section, index) => (
                  <div
                    key={section.id}
                    className={`w-2 h-2 rounded-full ${
                      sections.findIndex(s => s.id === activeSection) >= index
                        ? 'bg-blue-600'
                        : 'bg-gray-200'
                    }`}
                  />
                ))}
              </div>
              <div className="flex gap-3">
                {activeSection !== 'basic' && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      const currentIndex = sections.findIndex(s => s.id === activeSection);
                      setActiveSection(sections[currentIndex - 1].id);
                    }}
                  >
                    Previous
                  </Button>
                )}
                {activeSection !== 'ai-match' ? (
                  <Button
                    type="button"
                    onClick={() => {
                      const currentIndex = sections.findIndex(s => s.id === activeSection);
                      setActiveSection(sections[currentIndex + 1].id);
                    }}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    Next
                  </Button>
                ) : (
                  <Button type="submit" className="bg-green-600 hover:bg-green-700">
                    Save Profile
                  </Button>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CandidateProfile;