import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MapPin, Clock, Building, DollarSign, Search, Filter, Heart, ExternalLink } from 'lucide-react';

const JobFeed: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');

  const jobs = [
    {
      id: 1,
      title: 'Software Engineering Intern',
      company: 'Atlassian',
      location: 'Sydney, NSW',
      type: 'Internship',
      salary: '$25-30/hour',
      matchScore: 95,
      description: 'Join our engineering team to build world-class collaboration tools used by millions.',
      skills: ['React', 'TypeScript', 'Node.js'],
      posted: '2 days ago',
      logo: '🏢'
    },
    {
      id: 2,
      title: 'Graduate Data Analyst',
      company: 'Commonwealth Bank',
      location: 'Melbourne, VIC',
      type: 'Graduate',
      salary: '$75,000 - $85,000',
      matchScore: 88,
      description: 'Analyze financial data to drive strategic business decisions in our digital transformation.',
      skills: ['Python', 'SQL', 'Tableau'],
      posted: '1 week ago',
      logo: '🏦'
    },
    {
      id: 3,
      title: 'UX Design Intern',
      company: 'Canva',
      location: 'Sydney, NSW',
      type: 'Internship',
      salary: '$28-35/hour',
      matchScore: 82,
      description: 'Design intuitive experiences that empower creativity for millions of users worldwide.',
      skills: ['Figma', 'User Research', 'Prototyping'],
      posted: '3 days ago',
      logo: '🎨'
    },
    {
      id: 4,
      title: 'Marketing Graduate Program',
      company: 'Woolworths Group',
      location: 'Brisbane, QLD',
      type: 'Graduate',
      salary: '$70,000 - $80,000',
      matchScore: 76,
      description: 'Lead marketing campaigns for Australia\'s largest retailer across multiple brands.',
      skills: ['Digital Marketing', 'Analytics', 'Brand Management'],
      posted: '5 days ago',
      logo: '🛒'
    }
  ];

  const getMatchColor = (score: number) => {
    if (score >= 90) return 'bg-green-100 text-green-800';
    if (score >= 80) return 'bg-blue-100 text-blue-800';
    if (score >= 70) return 'bg-yellow-100 text-yellow-800';
    return 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Your Job Matches</h1>
        <p className="text-gray-600">AI-curated opportunities based on your profile</p>
      </div>

      {/* Search and Filters */}
      <Card className="mb-8">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search jobs, companies, or skills..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={locationFilter} onValueChange={setLocationFilter}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-locations">All Locations</SelectItem>
                <SelectItem value="sydney">Sydney</SelectItem>
                <SelectItem value="melbourne">Melbourne</SelectItem>
                <SelectItem value="brisbane">Brisbane</SelectItem>
                <SelectItem value="perth">Perth</SelectItem>
              </SelectContent>
            </Select>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Job Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-types">All Types</SelectItem>
                <SelectItem value="internship">Internship</SelectItem>
                <SelectItem value="graduate">Graduate Program</SelectItem>
                <SelectItem value="entry-level">Entry Level</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="icon">
              <Filter className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Job Cards */}
      <div className="space-y-6">
        {jobs.map((job) => (
          <Card key={job.id} className="hover:shadow-lg transition-shadow border-0 shadow-sm">
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                {/* Job Info */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-2xl">
                        {job.logo}
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-1">{job.title}</h3>
                        <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                          <div className="flex items-center gap-1">
                            <Building className="w-4 h-4" />
                            {job.company}
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {job.location}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {job.posted}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 mb-3">
                          <Badge variant="secondary">{job.type}</Badge>
                          <Badge variant="outline" className="flex items-center gap-1">
                            <DollarSign className="w-3 h-3" />
                            {job.salary}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    
                    {/* Match Score */}
                    <div className="flex flex-col items-end gap-2">
                      <Badge className={`${getMatchColor(job.matchScore)} font-semibold`}>
                        {job.matchScore}% Match
                      </Badge>
                      <Button variant="ghost" size="sm">
                        <Heart className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <p className="text-gray-700 mb-4 line-clamp-2">{job.description}</p>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {job.skills.map((skill, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <Button 
                      className="bg-blue-600 hover:bg-blue-700"
                      onClick={() => {
                        // This would normally set a state to show the JobApplication component
                        console.log('Apply to job:', job.id);
                        alert('Application process started! (This would open the application flow)');
                      }}
                    >
                      Apply Now
                    </Button>
                    <Button variant="outline">
                      Learn More
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center mt-12">
        <Button variant="outline" size="lg">
          Load More Opportunities
        </Button>
      </div>
    </div>
  );
};

export default JobFeed;