import React from 'react';
import { IMAGES, COURSES, STUDIOS, ViewType } from '@/data/lmsData';
import { useAuth } from '@/contexts/AuthContext';
import {
  Play, ArrowRight, Monitor, BookOpen, Award, Users,
  Globe, Shield, Rocket, GraduationCap, Building2,
  Star, Target, LogIn, User
} from 'lucide-react';

interface LandingPageProps {
  onEnterLMS: (view: ViewType) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onEnterLMS }) => {
  const { user, profile, setShowAuthModal, signOut } = useAuth();

  return (
    <div className="min-h-screen bg-white">
      {/* Sticky Top Nav */}
      <nav className="sticky top-0 z-40 bg-[#0B1A3B]/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={IMAGES.logo} alt="AISA" className="w-9 h-9 rounded-lg object-cover" />
            <div className="hidden sm:block">
              <p className="text-sm font-bold text-white leading-tight">AISA</p>
              <p className="text-[10px] text-blue-300 leading-tight">Atal Innovation Academy</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <button onClick={() => onEnterLMS('courses')} className="text-xs text-blue-200 hover:text-white font-medium transition-colors">Programs</button>
            <button onClick={() => onEnterLMS('studio_booking')} className="text-xs text-blue-200 hover:text-white font-medium transition-colors">Studios</button>
            <button onClick={() => onEnterLMS('placement')} className="text-xs text-blue-200 hover:text-white font-medium transition-colors">Careers</button>
            <button onClick={() => onEnterLMS('admin_dashboard')} className="text-xs text-blue-200 hover:text-white font-medium transition-colors">About</button>
          </div>
          <div className="flex items-center gap-3">
            {user ? (
              <>
                <button
                  onClick={() => {
                    const roleViews: Record<string, ViewType> = {
                      student: 'student_dashboard', faculty: 'faculty_portal',
                      startup_founder: 'incubation', super_admin: 'admin_dashboard',
                      academic_director: 'admin_dashboard', industry_mentor: 'faculty_portal',
                      studio_manager: 'studio_booking', program_head: 'courses',
                      client_observer: 'courses',
                    };
                    onEnterLMS(roleViews[profile?.role || 'student'] || 'student_dashboard');
                  }}
                  className="flex items-center gap-2 px-4 py-2 bg-[#FF9933] text-white rounded-xl text-xs font-bold hover:bg-[#e88a2a] transition-colors"
                >
                  <User size={14} />
                  My Dashboard
                </button>
                <button
                  onClick={() => signOut()}
                  className="text-xs text-blue-300 hover:text-white font-medium transition-colors"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => setShowAuthModal(true)}
                  className="text-xs text-blue-200 hover:text-white font-medium transition-colors hidden sm:block"
                >
                  Sign In
                </button>
                <button
                  onClick={() => setShowAuthModal(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-[#FF9933] text-white rounded-xl text-xs font-bold hover:bg-[#e88a2a] transition-colors"
                >
                  <LogIn size={14} />
                  Get Started
                </button>
              </>
            )}
          </div>
        </div>
      </nav>


      {/* Hero Section */}
      <section className="relative min-h-[600px] flex items-center">
        <div className="absolute inset-0">
          <img src={IMAGES.hero} alt="AISA Campus" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1A3B]/95 via-[#0B1A3B]/80 to-[#0B1A3B]/40" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 py-20">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-6">
              <img src={IMAGES.logo} alt="AISA" className="w-12 h-12 rounded-xl object-cover" />
              <div>
                <p className="text-xs text-[#FF9933] font-bold uppercase tracking-wider">Government of Rajasthan</p>
                <p className="text-xs text-blue-300">Atal Innovation Studio & Accelerator</p>
              </div>
            </div>
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight">
              International-Grade
              <span className="block text-[#FF9933]">Creative Technology</span>
              Education
            </h1>
            <p className="text-lg text-blue-200 mt-6 leading-relaxed max-w-xl">
              World-class diploma programs in AVGC-XR, Virtual Production, AI, and Immersive Media — 
              integrated with real production studios and industry partnerships.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <button
                onClick={() => onEnterLMS('student_dashboard')}
                className="px-8 py-3.5 bg-[#FF9933] text-white rounded-xl font-bold text-sm hover:bg-[#e88a2a] transition-colors shadow-lg shadow-orange-500/30 flex items-center gap-2"
              >
                Enter LMS Portal
                <ArrowRight size={16} />
              </button>
              <button
                onClick={() => onEnterLMS('courses')}
                className="px-8 py-3.5 bg-white/10 text-white rounded-xl font-bold text-sm hover:bg-white/20 transition-colors backdrop-blur-sm border border-white/20 flex items-center gap-2"
              >
                <Play size={16} />
                Explore Programs
              </button>
            </div>
            <div className="flex items-center gap-6 mt-10">
              {[
                { value: '1,248+', label: 'Students' },
                { value: '34', label: 'Programs' },
                { value: '92%', label: 'Placement' },
                { value: '6', label: 'Studios' },
              ].map(stat => (
                <div key={stat.label}>
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                  <p className="text-xs text-blue-300">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-[#0B1A3B] py-4 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-wrap items-center justify-center gap-8 text-xs text-blue-300">
          {['ISO 27001 Ready', 'Government Approved', 'Industry Accredited', 'International Standards', 'Blockchain Certified'].map(badge => (
            <div key={badge} className="flex items-center gap-2">
              <Shield size={12} className="text-[#FF9933]" />
              <span>{badge}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-12">
            <p className="text-xs font-bold text-[#FF9933] uppercase tracking-wider mb-2">Platform Capabilities</p>
            <h2 className="text-3xl font-bold text-[#0B1A3B]">Enterprise-Grade Learning Infrastructure</h2>
            <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
              Built to compete with Canvas, Blackboard, and MIT Media Lab's digital platform — 
              designed specifically for creative technology education.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Monitor, title: 'Studio Integration', desc: 'Book labs, reserve equipment, track usage with QR-based attendance', color: 'bg-blue-50 text-blue-600' },
              { icon: BookOpen, title: 'Course Engine', desc: 'Video modules, quizzes, peer review, competency-based progression', color: 'bg-purple-50 text-purple-600' },
              { icon: Award, title: 'Certification', desc: 'QR-verifiable certificates with unique IDs and blockchain architecture', color: 'bg-green-50 text-green-600' },
              { icon: Rocket, title: 'Incubation', desc: 'Venture tracking, mentor sessions, funding rounds, studio credits', color: 'bg-orange-50 text-orange-600' },
              { icon: GraduationCap, title: 'Capstone Projects', desc: 'Proposal to portfolio — NDA, IP, jury evaluation, scorecard', color: 'bg-pink-50 text-pink-600' },
              { icon: Users, title: 'Faculty Portal', desc: 'Course management, grading, analytics, office hours, research', color: 'bg-cyan-50 text-cyan-600' },
              { icon: Building2, title: 'Placement Engine', desc: 'Industry job board, portfolio access, salary benchmarking', color: 'bg-amber-50 text-amber-600' },
              { icon: Shield, title: 'Gov. Dashboard', desc: 'Real-time KPIs, audit trail, exportable reports, compliance', color: 'bg-red-50 text-red-600' },
            ].map(feature => (
              <div key={feature.title} className="bg-white rounded-xl p-6 border border-gray-100 hover:shadow-xl hover:border-gray-200 transition-all duration-300 group cursor-pointer">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${feature.color} mb-4 group-hover:scale-110 transition-transform`}>
                  <feature.icon size={22} />
                </div>
                <h3 className="text-sm font-bold text-[#0B1A3B] mb-2">{feature.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Studios Showcase */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-12">
            <p className="text-xs font-bold text-[#FF9933] uppercase tracking-wider mb-2">World-Class Facilities</p>
            <h2 className="text-3xl font-bold text-[#0B1A3B]">Production Studios & Labs</h2>
            <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
              State-of-the-art studios integrated directly into the learning management system
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {STUDIOS.map(studio => (
              <div
                key={studio.id}
                onClick={() => onEnterLMS('studio_booking')}
                className="rounded-xl overflow-hidden group cursor-pointer hover:shadow-xl transition-all duration-300"
              >
                <div className="relative">
                  <img src={studio.image} alt={studio.name} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1A3B]/80 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-sm font-bold text-white">{studio.name}</h3>
                    <p className="text-xs text-blue-200 mt-1">Capacity: {studio.capacity} · {studio.buh}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between mb-12">
            <div>
              <p className="text-xs font-bold text-[#FF9933] uppercase tracking-wider mb-2">Academic Programs</p>
              <h2 className="text-3xl font-bold text-[#0B1A3B]">Featured Courses</h2>
            </div>
            <button
              onClick={() => onEnterLMS('courses')}
              className="hidden sm:flex items-center gap-2 text-sm text-[#1F3C88] font-medium hover:underline"
            >
              View All Programs <ArrowRight size={14} />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {COURSES.slice(0, 4).map(course => (
              <div
                key={course.id}
                onClick={() => onEnterLMS('courses')}
                className="bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer group"
              >
                <div className="relative">
                  <img src={course.image} alt={course.title} className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-3 left-3">
                    <span className="text-[10px] font-bold bg-[#1F3C88] text-white px-2 py-1 rounded-md">{course.type}</span>
                  </div>
                </div>
                <div className="p-4">
                  <h4 className="text-sm font-bold text-gray-800 line-clamp-2">{course.title}</h4>
                  <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                    <span>{course.duration}</span>
                    <span>·</span>
                    <span>{course.modules} modules</span>
                  </div>
                  <div className="flex items-center gap-1 mt-2">
                    <Star size={12} className="text-[#FF9933] fill-[#FF9933]" />
                    <span className="text-xs font-bold text-gray-700">{course.rating}</span>
                    <span className="text-xs text-gray-400">({course.enrolledStudents} enrolled)</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Role Architecture */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-12">
            <p className="text-xs font-bold text-[#FF9933] uppercase tracking-wider mb-2">Multi-Tier Access</p>
            <h2 className="text-3xl font-bold text-[#0B1A3B]">Role-Based Architecture</h2>
            <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
              9 distinct user roles with granular permission control, custom dashboards, and audit logging
            </p>
          </div>
          <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-3">
            {[
              { role: 'Super Admin', icon: Shield, color: '#DC2626' },
              { role: 'Academic Dir.', icon: GraduationCap, color: '#7C3AED' },
              { role: 'Program Head', icon: Target, color: '#2563EB' },
              { role: 'Faculty', icon: Users, color: '#0891B2' },
              { role: 'Ind. Mentor', icon: Award, color: '#059669' },
              { role: 'Student', icon: BookOpen, color: '#D97706' },
              { role: 'Founder', icon: Rocket, color: '#E11D48' },
              { role: 'Studio Mgr.', icon: Monitor, color: '#4F46E5' },
              { role: 'Observer', icon: Globe, color: '#6B7280' },
            ].map(item => (
              <div key={item.role} className="text-center group">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-2 transition-transform group-hover:scale-110"
                  style={{ backgroundColor: item.color + '15' }}
                >
                  <item.icon size={22} style={{ color: item.color }} />
                </div>
                <p className="text-[10px] font-bold text-gray-700">{item.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-[#0B1A3B] to-[#1F3C88]">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white">Ready to Transform Education?</h2>
          <p className="text-blue-200 mt-4 text-lg max-w-2xl mx-auto">
            Join India's most advanced creative technology academy platform.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <button
              onClick={() => onEnterLMS('student_dashboard')}
              className="px-8 py-3.5 bg-[#FF9933] text-white rounded-xl font-bold text-sm hover:bg-[#e88a2a] transition-colors shadow-lg shadow-orange-500/30"
            >
              Access Student Portal
            </button>
            <button
              onClick={() => onEnterLMS('admin_dashboard')}
              className="px-8 py-3.5 bg-white/10 text-white rounded-xl font-bold text-sm hover:bg-white/20 transition-colors border border-white/20"
            >
              Government Dashboard
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#050E1F] py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <img src={IMAGES.logo} alt="AISA" className="w-8 h-8 rounded-lg object-cover" />
                <span className="text-sm font-bold text-white">AISA LMS</span>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">
                Atal Innovation Studio & Accelerator<br />
                Government of Rajasthan, India
              </p>
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Programs</h4>
              <div className="space-y-2">
                {['Virtual Production', 'Motion Capture', 'XR Development', 'AI Creative Tech', 'Game Design'].map(item => (
                  <button key={item} onClick={() => onEnterLMS('courses')} className="block text-xs text-gray-400 hover:text-white transition-colors">{item}</button>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Platform</h4>
              <div className="space-y-2">
                {['Student Portal', 'Faculty Portal', 'Studio Booking', 'Certifications', 'Placement'].map(item => (
                  <button key={item} onClick={() => onEnterLMS('student_dashboard')} className="block text-xs text-gray-400 hover:text-white transition-colors">{item}</button>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Governance</h4>
              <div className="space-y-2">
                {['Admin Dashboard', 'Audit Reports', 'Compliance', 'Privacy Policy', 'Terms of Service'].map(item => (
                  <button key={item} onClick={() => onEnterLMS('admin_dashboard')} className="block text-xs text-gray-400 hover:text-white transition-colors">{item}</button>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-gray-500">&copy; 2026 Atal Innovation Studio & Accelerator. All rights reserved.</p>
            <p className="text-xs text-gray-500">Government of Rajasthan · ISO 27001 Architecture Ready</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
