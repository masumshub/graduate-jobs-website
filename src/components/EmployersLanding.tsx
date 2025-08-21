import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Building, Target, Users, BarChart, CheckCircle, Star } from 'lucide-react';

const EmployersLanding: React.FC = () => {
  const features = [
    {
      icon: Target,
      title: 'Smart Candidate Matching',
      description: 'AI-powered algorithms find candidates that perfectly match your requirements.'
    },
    {
      icon: Users,
      title: 'Diverse Talent Pool',
      description: 'Access to students and graduates from top universities across Australia.'
    },
    {
      icon: BarChart,
      title: 'Analytics & Insights',
      description: 'Track your hiring performance with detailed analytics and reporting.'
    }
  ];

  const benefits = [
    'Access to pre-screened, high-quality candidates',
    'Reduced time-to-hire with smart matching',
    'University partnerships for campus recruiting',
    'Diversity and inclusion insights',
    'Dedicated account management support',
    'Integration with existing HR systems'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 bg-purple-100 text-purple-800">
            <Building className="w-4 h-4 mr-2" />
            For Employers
          </Badge>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Hire Top Early-Career
            <span className="text-purple-600"> Talent</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Connect with the best students, graduates, and interns from Australia's top universities. 
            Our AI-powered platform makes hiring faster, smarter, and more diverse.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3">
              Start Hiring Today
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="px-8 py-3"
              onClick={() => window.location.hash = 'schedule-demo'}
            >
              Schedule Demo
            </Button>
          </div>
        </div>

        {/* Hero Image */}
        {/* Hero Image - Half Height */}
        <div className="mb-16">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
              alt="Professional team meeting" 
              className="w-full h-32 sm:h-40 lg:h-48 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600/80 to-blue-600/80 flex items-center justify-center">
              <div className="text-center text-white px-4">
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-2">
                  Find Your Next Star Employee
                </h2>
                <p className="text-sm sm:text-base lg:text-lg opacity-90">
                  Access Australia's largest pool of verified early-career talent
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
              Why Top Companies Choose Us
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Join hundreds of leading employers who trust us to find their next generation of talent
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

        {/* Company Logos Section */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              Trusted by Leading Companies
            </h2>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 items-center opacity-60">
              <div className="text-center">
                <div className="w-16 h-16 bg-gray-200 rounded-lg mx-auto mb-2"></div>
                <div className="text-sm font-semibold">TechCorp</div>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gray-200 rounded-lg mx-auto mb-2"></div>
                <div className="text-sm font-semibold">FinanceAus</div>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gray-200 rounded-lg mx-auto mb-2"></div>
                <div className="text-sm font-semibold">StartupHub</div>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gray-200 rounded-lg mx-auto mb-2"></div>
                <div className="text-sm font-semibold">BigCorp</div>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="text-center mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">What Employers Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {[
              { name: 'Tech Corp', role: 'Head of Talent', quote: 'Reduced our graduate hiring time by 60%' },
              { name: 'Finance Plus', role: 'HR Director', quote: 'Best quality candidates we\'ve ever seen' },
              { name: 'Startup Inc', role: 'Founder', quote: 'Perfect for finding diverse early-career talent' }
            ].map((testimonial, i) => (
              <Card key={i} className="border-0 shadow-lg bg-white hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4 justify-center">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-4 italic text-sm sm:text-base">
                    "{testimonial.quote}"
                  </p>
                  <div className="text-sm">
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-gray-500">{testimonial.role}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 text-white">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Ready to Find Your Next Hire?</h2>
          <p className="text-lg sm:text-xl mb-6 opacity-90">
            Join 500+ companies already hiring through our platform
          </p>
          <Button size="lg" variant="secondary" className="bg-white text-purple-600 hover:bg-gray-100">
            Get Started Now
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default EmployersLanding;