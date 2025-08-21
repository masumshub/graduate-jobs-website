import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAppContext } from '@/contexts/AppContext';
import { ArrowRight, Users, Target, Zap, Shield, CheckCircle, Star } from 'lucide-react';

const CandidatesPage: React.FC = () => {
  const { setCurrentView } = useAppContext();
  const features = [
    {
      icon: Target,
      title: 'Smart Matching',
      description: 'Get matched with opportunities that fit your skills, interests, and career goals.'
    },
    {
      icon: Zap,
      title: 'Quick Applications',
      description: 'Apply to multiple jobs with one click using your optimized profile.'
    },
    {
      icon: Shield,
      title: 'Verified Profiles',
      description: 'Stand out with verified education, skills, and work experience.'
    }
  ];

  const benefits = [
    'Access to exclusive early-career opportunities',
    'AI-powered job recommendations',
    'Direct messaging with recruiters',
    'Interview preparation resources',
    'Career coaching and guidance',
    'Salary insights and negotiation tips'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 bg-blue-100 text-blue-800">
            <Users className="w-4 h-4 mr-2" />
            For Students & Graduates
          </Badge>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Launch Your Career with
            <span className="text-blue-600"> Smart Matching</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Join thousands of students and recent graduates who've found their dream jobs 
            through our AI-powered platform. Get discovered by top employers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3">
              Create Your Profile
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button variant="outline" size="lg" className="px-8 py-3" onClick={() => setCurrentView('sample-profile')}>
              View Sample Profile
            </Button>
          </div>
        </div>

        {/* Hero Image */}
        {/* Hero Image - Half Height */}
        <div className="mb-16">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
              alt="Diverse group of young professionals" 
              className="w-full h-32 sm:h-40 lg:h-48 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/80 to-green-600/80 flex items-center justify-center">
              <div className="text-center text-white px-4">
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-2">
                  Your Future Starts Here
                </h2>
                <p className="text-sm sm:text-base lg:text-lg opacity-90">
                  Connect with Australia's top employers and launch your career
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="border-0 shadow-lg bg-white hover:shadow-xl transition-shadow">
                <CardHeader className="text-center">
                  <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-center">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Benefits Section */}
        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 mb-16">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              Why Choose Our Platform?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We're dedicated to helping early-career professionals find meaningful opportunities
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-4 h-4 text-white" />
                </div>
                <span className="text-gray-700 text-sm sm:text-base">{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Success Stories */}
        <div className="text-center mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">Success Stories</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {[
              { name: "Sarah M.", role: "Software Engineering Intern", quote: "Found my dream internship within 2 weeks of signing up!" },
              { name: "James L.", role: "Marketing Graduate", quote: "The AI matching helped me discover roles I never knew existed!" },
              { name: "Emma K.", role: "Data Analyst", quote: "Video profiles made all the difference in standing out to employers!" }
            ].map((story, i) => (
              <Card key={i} className="border-0 shadow-lg bg-white hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4 justify-center">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-4 italic text-sm sm:text-base">
                    "{story.quote}"
                  </p>
                  <div className="text-sm">
                    <div className="font-semibold">{story.name}</div>
                    <div className="text-gray-500">{story.role}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-8 text-white">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Ready to Launch Your Career?</h2>
          <p className="text-lg sm:text-xl mb-6 opacity-90">
            Join over 10,000 students and graduates who've found success with us
          </p>
          <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100">
            Get Started Today
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CandidatesPage;