import React, { useEffect } from 'react';
import { useAppContext } from '@/contexts/AppContext';
import Header from './Header';
import HomePage from './HomePage';
import CandidatesPage from './CandidatesPage';
import EmployersLanding from './EmployersLanding';
import JobFeed from './JobFeed';
import AdminDashboard from './AdminDashboard';
import ScheduleDemo from './ScheduleDemo';
import SampleProfile from './SampleProfile';
import AIMatchingCandidates from './AIMatchingCandidates';
import BlogsPage from './BlogsPage';

const AppLayout: React.FC = () => {
  const { currentView, setCurrentView } = useAppContext();

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1);
      if (hash === 'schedule-demo') {
        setCurrentView('schedule-demo');
      } else if (hash === 'admin-access') {
        setCurrentView('admin');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Check initial hash
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [setCurrentView]);

  const renderCurrentView = () => {
    switch (currentView) {
      case 'home':
        return <HomePage />;
      case 'jobs':
        return <JobFeed />;
      case 'candidate':
        return <CandidatesPage />;
      case 'employer':
        return <EmployersLanding />;
      case 'schedule-demo':
        return <ScheduleDemo />;
      case 'admin':
        return <AdminDashboard />;
      case 'sample-profile':
        return <SampleProfile />;
      case 'ai-matching-candidates':
        return <AIMatchingCandidates />;
      case 'blogs':
        return <BlogsPage />;
      default:
        return <HomePage />;
    }
  };

  const showAdminButton = currentView !== 'admin';

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main>
        {renderCurrentView()}
      </main>
      
      {/* Super Admin Access - Hidden from end users */}
      {showAdminButton && (
        <div className="fixed bottom-4 right-4">
          <button
            onClick={() => window.location.hash = 'admin-access'}
            className="w-2 h-2 bg-transparent opacity-0 hover:opacity-10"
            style={{ fontSize: '1px' }}
          >
            •
          </button>
        </div>
      )}
    </div>
  );
};

export default AppLayout;
