import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAppContext } from '@/contexts/AppContext';
import { ArrowRight, Users, Building, Zap, Video, Shield, Target, GraduationCap } from 'lucide-react';

const HomePage: React.FC = () => {
  const { setCurrentView } = useAppContext();

  const features = [
    { icon: Zap, title: 'AI-Powered Matching', desc: 'Smart algorithms connect you with perfect opportunities' },
    { icon: Video, title: 'Video Introductions', desc: 'Stand out with personalized video profiles' },
    { icon: Shield, title: 'Verified Profiles', desc: 'Document verification ensures authenticity' },
    { icon: Target, title: 'Targeted Opportunities', desc: 'Focus on early-career roles that fit your goals' }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Beautiful Banner Section */}
      <div className="relative h-[70vh] bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Students and professionals collaborating" 
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="text-center text-white w-full">
            <Badge variant="secondary" className="mb-6 bg-white/20 text-white border-white/30 text-sm">
              🇦🇺 Australia's #1 Early-Career Platform
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Launch Your Career with
              <span className="block text-yellow-300"> AI-Powered Matching</span>
            </h1>
            <p className="text-lg sm:text-xl lg:text-2xl max-w-4xl mx-auto mb-8 opacity-90">
              Connect students, graduates, and interns with top employers through intelligent matching, 
              video introductions, and verified profiles.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => setCurrentView('candidate')} 
                size="lg"
                className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold"
              >
                Get Started as Candidate
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button 
                onClick={() => setCurrentView('employer')} 
                variant="outline" 
                size="lg"
                className="border-white text-blue-600 bg-white hover:bg-gray-100 hover:text-blue-700 px-8 py-4 text-lg font-semibold"
              >
                <Building className="mr-2 w-5 h-5" />
                Hire Talent
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="border-0 shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-600">{feature.desc}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Side by Side Sections - No Background Colors */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* For Employers */}
          <div className="text-center">
            <div className="mb-6">
              <img 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                alt="Professional business meeting with diverse team" 
                className="w-full h-64 object-cover rounded-xl shadow-lg"
              />
            </div>
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Building className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl font-bold mb-4 text-gray-900">For Employers</h2>
            <p className="text-lg mb-6 text-gray-600">
              Find and hire the best early-career talent from Australia's top universities.
            </p>
            <div className="space-y-3 mb-8 text-left">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Access to 10,000+ verified student profiles</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Smart matching with compatibility scores</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>University partnerships for campus recruiting</span>
              </div>
            </div>
            <Button 
              onClick={() => setCurrentView('employer')} 
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8"
            >
              Start Hiring Today
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>

          {/* University Partners */}
          <div className="text-center">
            <div className="mb-6">
              <img 
                src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                alt="University graduation ceremony" 
                className="w-full h-64 object-cover rounded-xl shadow-lg"
              />
            </div>
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <GraduationCap className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl font-bold mb-4 text-gray-900">University Partners</h2>
            <p className="text-lg mb-6 text-gray-600">
              We partner with leading universities across Australia to connect students with opportunities.
            </p>
            <div className="space-y-3 mb-8 text-left">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Career services integration</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Graduate outcome tracking</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Campus recruiting events</span>
              </div>
            </div>
            <Button 
              size="lg"
              className="bg-green-600 hover:bg-green-700 text-white px-8"
            >
              Partner With Us
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Stats Section */}
        <div className="text-center">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">10,000+</div>
              <div className="text-gray-600">Active Students</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600 mb-2">500+</div>
              <div className="text-gray-600">Partner Companies</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-600 mb-2">95%</div>
              <div className="text-gray-600">Match Success Rate</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;