import React from 'react';
import { Button } from '@/components/ui/button';
import { useAppContext } from '@/contexts/AppContext';
import { Home, User, Briefcase, Building, BookOpen } from 'lucide-react';

const Header: React.FC = () => {
  const { currentView, setCurrentView } = useAppContext();

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'jobs', label: 'Jobs & Internships', icon: Briefcase },
    { id: 'candidate', label: 'Candidates', icon: User },
    { id: 'employer', label: 'Employers', icon: Building },
    { id: 'blogs', label: 'Career Insights', icon: BookOpen },
  ];

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img 
              src="https://d64gsuwffb70l.cloudfront.net/6891b5d394f75de4facb5475_1755074605673_ef7bd010.png"
              alt="Hirely" 
              className="h-12 w-auto bg-transparent"
              style={{ backgroundColor: 'transparent', mixBlendMode: 'multiply' }}
            />
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={`text-sm font-medium transition-colors ${
                  currentView === item.id
                    ? 'text-blue-600'
                    : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Auth Buttons */}
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" className="text-gray-700">
              Login
            </Button>
            <Button size="sm" className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-full font-medium">
              Sign Up
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;