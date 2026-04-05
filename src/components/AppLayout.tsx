import React, { useState, useEffect } from 'react';
import { ViewType, UserRole } from '@/data/lmsData';
import { useAuth } from '@/contexts/AuthContext';
import Sidebar from '@/components/lms/Sidebar';
import TopBar from '@/components/lms/TopBar';
import LandingPage from '@/components/lms/LandingPage';
import StudentDashboard from '@/components/lms/StudentDashboard';
import CoursesCatalog from '@/components/lms/CoursesCatalog';
import AdminDashboard from '@/components/lms/AdminDashboard';
import StudioBooking from '@/components/lms/StudioBooking';
import FacultyPortal from '@/components/lms/FacultyPortal';
import CapstoneTracker from '@/components/lms/CapstoneTracker';
import CertificationEngine from '@/components/lms/CertificationEngine';
import PlacementModule from '@/components/lms/PlacementModule';
import IncubationTracker from '@/components/lms/IncubationTracker';
import SettingsPage from '@/components/lms/SettingsPage';
import AuthModal, { ProfileSetupModal } from '@/components/lms/AuthModal';

// Custom hook for lg breakpoint (1024px) to match Tailwind's lg:
function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(false);
  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 1024);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);
  return isDesktop;
}

// Map roles to their default dashboard views
const ROLE_DEFAULT_VIEWS: Record<UserRole, ViewType> = {
  super_admin: 'admin_dashboard',
  academic_director: 'admin_dashboard',
  program_head: 'courses',
  faculty: 'faculty_portal',
  industry_mentor: 'faculty_portal',
  student: 'student_dashboard',
  startup_founder: 'incubation',
  studio_manager: 'studio_booking',
  client_observer: 'courses',
};

const AppLayout: React.FC = () => {
  const isDesktop = useIsDesktop();
  const { user, profile, loading } = useAuth();

  const [currentView, setCurrentView] = useState<ViewType>('landing');
  const [currentRole, setCurrentRole] = useState<UserRole>('student');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hasAutoNavigated, setHasAutoNavigated] = useState(false);

  // When profile loads, set role and auto-navigate to correct dashboard
  useEffect(() => {
    if (profile && !hasAutoNavigated) {
      const role = profile.role as UserRole;
      setCurrentRole(role);
      const defaultView = ROLE_DEFAULT_VIEWS[role] || 'student_dashboard';
      setCurrentView(defaultView);
      setHasAutoNavigated(true);
    }
  }, [profile, hasAutoNavigated]);

  // When user signs out, reset to landing
  useEffect(() => {
    if (!user && !loading && hasAutoNavigated) {
      setCurrentView('landing');
      setCurrentRole('student');
      setHasAutoNavigated(false);
    }
  }, [user, loading, hasAutoNavigated]);

  const handleEnterLMS = (view: ViewType) => {
    setCurrentView(view);
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-[#F5F7FA] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#1F3C88] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-sm text-gray-500 font-medium">Loading AISA Platform...</p>
        </div>
      </div>
    );
  }

  // Landing page - full width, no sidebar
  if (currentView === 'landing') {
    return (
      <div className="min-h-screen bg-white">
        <LandingPage onEnterLMS={handleEnterLMS} />
        <AuthModal />
        <ProfileSetupModal />
      </div>
    );
  }

  // LMS Dashboard views - with sidebar
  const sidebarWidth = sidebarCollapsed ? 72 : 260;

  const renderView = () => {
    switch (currentView) {
      case 'student_dashboard':
        return <StudentDashboard setCurrentView={setCurrentView} />;
      case 'courses':
      case 'course_detail':
        return <CoursesCatalog setCurrentView={setCurrentView} />;
      case 'admin_dashboard':
        return <AdminDashboard />;
      case 'studio_booking':
        return <StudioBooking />;
      case 'faculty_portal':
        return <FacultyPortal />;
      case 'capstone':
        return <CapstoneTracker />;
      case 'certification':
        return <CertificationEngine />;
      case 'placement':
        return <PlacementModule />;
      case 'incubation':
        return <IncubationTracker />;
      case 'settings':
        return <SettingsPage currentRole={currentRole} />;
      default:
        return <StudentDashboard setCurrentView={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      {/* Auth Modals */}
      <AuthModal />
      <ProfileSetupModal />

      {/* Sidebar */}
      <Sidebar
        currentView={currentView}
        setCurrentView={setCurrentView}
        currentRole={currentRole}
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
        mobileOpen={mobileMenuOpen}
        setMobileOpen={setMobileMenuOpen}
      />

      {/* Main Content */}
      <div
        className="transition-all duration-300"
        style={{ marginLeft: isDesktop ? sidebarWidth : 0 }}
      >
        {/* Top Bar */}
        <TopBar
          currentRole={currentRole}
          setCurrentRole={setCurrentRole}
          currentView={currentView}
          onMenuClick={() => setMobileMenuOpen(true)}
        />

        {/* Page Content */}
        <main className="p-4 lg:p-6 xl:p-8">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-6 text-xs text-gray-400">
            <button
              onClick={() => setCurrentView('landing')}
              className="hover:text-[#1F3C88] transition-colors font-medium"
            >
              AISA
            </button>
            <span>/</span>
            <span className="text-gray-600 font-medium capitalize">
              {currentView.replace(/_/g, ' ')}
            </span>
          </div>

          {/* View Content */}
          {renderView()}
        </main>

        {/* Footer */}
        <footer className="border-t border-gray-200 bg-white px-6 py-4 mt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="text-xs text-gray-400">
              &copy; 2026 Atal Innovation Studio & Accelerator · Government of Rajasthan
            </p>
            <div className="flex items-center gap-4 text-xs text-gray-400">
              <button className="hover:text-[#1F3C88] transition-colors">Privacy Policy</button>
              <button className="hover:text-[#1F3C88] transition-colors">Terms of Service</button>
              <button className="hover:text-[#1F3C88] transition-colors">Help Center</button>
              <span className="text-gray-300">v2.1.0</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default AppLayout;
