import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { MapPin, Clock, Building, Sparkles } from 'lucide-react';
import { supabase } from '@/lib/supabase';

interface JobMatch {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  matchPercentage: number;
  description: string;
  requirements: string;
  postedDate: string;
}

const AIJobMatch: React.FC = () => {
  const [matches, setMatches] = useState<JobMatch[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchJobMatches();
  }, []);

  const fetchJobMatches = async () => {
    try {
      // Mock AI matching logic - in real app, this would call an AI service
      const mockMatches: JobMatch[] = [
        {
          id: '1',
          title: 'Frontend Developer Intern',
          company: 'Tech Corp',
          location: 'San Francisco, CA',
          type: 'Internship',
          matchPercentage: 95,
          description: 'Build modern web applications using React and TypeScript',
          requirements: 'React, JavaScript, CSS, Git',
          postedDate: '2024-01-15'
        },
        {
          id: '2',
          title: 'Software Engineering Graduate',
          company: 'StartupXYZ',
          location: 'Remote',
          type: 'Graduate',
          matchPercentage: 87,
          description: 'Full-stack development role for recent graduates',
          requirements: 'JavaScript, Node.js, Database knowledge',
          postedDate: '2024-01-14'
        },
        {
          id: '3',
          title: 'Data Analyst Trainee',
          company: 'DataCorp',
          location: 'New York, NY',
          type: 'Trainee',
          matchPercentage: 72,
          description: 'Analyze data and create insights for business decisions',
          requirements: 'Python, SQL, Excel, Statistics',
          postedDate: '2024-01-13'
        }
      ];

      setMatches(mockMatches.sort((a, b) => b.matchPercentage - a.matchPercentage));
    } catch (error) {
      console.error('Error fetching job matches:', error);
    } finally {
      setLoading(false);
    }
  };

  const getMatchColor = (percentage: number) => {
    if (percentage >= 90) return 'text-green-600';
    if (percentage >= 70) return 'text-blue-600';
    return 'text-orange-600';
  };

  const getMatchBadgeColor = (percentage: number) => {
    if (percentage >= 90) return 'bg-green-100 text-green-800';
    if (percentage >= 70) return 'bg-blue-100 text-blue-800';
    return 'bg-orange-100 text-orange-800';
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-pulse space-y-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-48 bg-gray-200 rounded-lg"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-2">
          <Sparkles className="w-8 h-8 text-blue-600" />
          AI Job Matches
        </h1>
        <p className="text-gray-600">Jobs ranked by compatibility with your profile</p>
      </div>

      <div className="space-y-6">
        {matches.map((job) => (
          <Card key={job.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-xl mb-2">{job.title}</CardTitle>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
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
                      {new Date(job.postedDate).toLocaleDateString()}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <Badge className={`${getMatchBadgeColor(job.matchPercentage)} mb-2`}>
                    {job.matchPercentage}% Match
                  </Badge>
                  <Badge variant="outline">{job.type}</Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Match Score</span>
                  <span className={`text-sm font-bold ${getMatchColor(job.matchPercentage)}`}>
                    {job.matchPercentage}%
                  </span>
                </div>
                <Progress value={job.matchPercentage} className="h-2" />
              </div>
              
              <div className="space-y-3">
                <div>
                  <h4 className="font-medium mb-1">Description</h4>
                  <p className="text-gray-600 text-sm">{job.description}</p>
                </div>
                <div>
                  <h4 className="font-medium mb-1">Requirements</h4>
                  <p className="text-gray-600 text-sm">{job.requirements}</p>
                </div>
              </div>
              
              <div className="flex gap-3 mt-6">
                <Button className="bg-blue-600 hover:bg-blue-700">
                  Apply Now
                </Button>
                <Button variant="outline">
                  Save Job
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default AIJobMatch;