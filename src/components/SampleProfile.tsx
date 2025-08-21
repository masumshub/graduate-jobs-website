import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAppContext } from '@/contexts/AppContext';
import { ArrowLeft, MapPin, Calendar, GraduationCap, Briefcase, Star, Award, Video, Download } from 'lucide-react';

const SampleProfile: React.FC = () => {
  const { setCurrentView } = useAppContext();

  const skills = ['React', 'TypeScript', 'Node.js', 'Python', 'SQL', 'AWS', 'Git', 'Agile'];
  const achievements = [
    'Dean\'s List - 2023',
    'Hackathon Winner - TechFest 2023',
    'Student Leadership Award',
    'Volunteer of the Year'
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Button variant="ghost" onClick={() => setCurrentView('candidate')} className="mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Candidates
        </Button>

        {/* Profile Header */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-shrink-0">
                <Avatar className="w-32 h-32">
                  <AvatarImage src="https://images.unsplash.com/photo-1494790108755-2616b612b6c2?w=150" />
                  <AvatarFallback>SA</AvatarFallback>
                </Avatar>
              </div>
              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-start justify-between mb-4">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Sarah Anderson</h1>
                    <p className="text-xl text-gray-600 mb-2">Computer Science Student</p>
                    <div className="flex items-center gap-4 text-gray-500 mb-4">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        <span>Sydney, NSW</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <GraduationCap className="w-4 h-4" />
                        <span>University of Sydney</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>Graduating 2024</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button className="bg-green-500 hover:bg-green-600">
                      <Video className="w-4 h-4 mr-2" />
                      Watch Video
                    </Button>
                    <Button variant="outline">
                      <Download className="w-4 h-4 mr-2" />
                      Resume
                    </Button>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed">
                  Passionate Computer Science student with strong problem-solving skills and experience in full-stack development. 
                  Seeking internship opportunities to apply my technical knowledge and contribute to innovative projects.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Experience */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Briefcase className="w-5 h-5" />
                  Experience
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="border-l-2 border-blue-200 pl-4">
                  <h3 className="font-semibold text-gray-900">Frontend Developer Intern</h3>
                  <p className="text-blue-600 font-medium">TechStart Australia</p>
                  <p className="text-gray-500 text-sm mb-2">Jun 2023 - Aug 2023</p>
                  <p className="text-gray-700">
                    Developed responsive web applications using React and TypeScript. 
                    Collaborated with design team to implement user interfaces and improved website performance by 25%.
                  </p>
                </div>
                <div className="border-l-2 border-blue-200 pl-4">
                  <h3 className="font-semibold text-gray-900">Teaching Assistant</h3>
                  <p className="text-blue-600 font-medium">University of Sydney</p>
                  <p className="text-gray-500 text-sm mb-2">Feb 2023 - Present</p>
                  <p className="text-gray-700">
                    Assist in teaching introductory programming courses. Help students with coding assignments 
                    and provide feedback on projects.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Education */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <GraduationCap className="w-5 h-5" />
                  Education
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div>
                  <h3 className="font-semibold text-gray-900">Bachelor of Computer Science</h3>
                  <p className="text-blue-600 font-medium">University of Sydney</p>
                  <p className="text-gray-500 text-sm mb-2">2021 - 2024 (Expected)</p>
                  <p className="text-gray-700 mb-2">GPA: 3.8/4.0</p>
                  <p className="text-gray-700">
                    Relevant Coursework: Data Structures, Algorithms, Software Engineering, 
                    Database Systems, Machine Learning, Web Development
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Skills */}
            <Card>
              <CardHeader>
                <CardTitle>Skills</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill, index) => (
                    <Badge key={index} variant="secondary" className="bg-blue-100 text-blue-800">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  Achievements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {achievements.map((achievement, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <Star className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-700">{achievement}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Availability */}
            <Card>
              <CardHeader>
                <CardTitle>Availability</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Start Date:</span>
                    <span className="font-medium">Immediately</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Duration:</span>
                    <span className="font-medium">3-6 months</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Work Type:</span>
                    <span className="font-medium">Hybrid/Remote</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SampleProfile;