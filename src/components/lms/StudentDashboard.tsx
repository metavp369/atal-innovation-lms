import React, { useState } from 'react';
import { COURSES, SCHEDULE_ITEMS, IMAGES, CERTIFICATES, ViewType } from '@/data/lmsData';
import {
  BookOpen, Clock, Award, Monitor, TrendingUp, Calendar,
  ChevronRight, Play, FileText, CheckCircle2, Circle,
  Flame, Target, GraduationCap
} from 'lucide-react';


interface StudentDashboardProps {
  setCurrentView: (view: ViewType) => void;
}

const StudentDashboard: React.FC<StudentDashboardProps> = ({ setCurrentView }) => {
  const [selectedDay, setSelectedDay] = useState(0);
  const enrolledCourses = COURSES.slice(0, 6);
  const totalModules = enrolledCourses.reduce((a, c) => a + c.modules, 0);
  const completedModules = enrolledCourses.reduce((a, c) => a + c.completedModules, 0);
  const overallProgress = Math.round((completedModules / totalModules) * 100);

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const StatCard = ({ icon: Icon, label, value, sub, color, onClick }: any) => (
    <button
      onClick={onClick}
      className="bg-white rounded-xl p-4 border border-gray-100 hover:shadow-lg hover:border-gray-200 transition-all duration-200 text-left group"
    >
      <div className="flex items-start justify-between">
        <div className={`p-2.5 rounded-xl ${color}`}>
          <Icon size={18} className="text-white" />
        </div>
        <ChevronRight size={14} className="text-gray-300 group-hover:text-gray-500 mt-1 transition-colors" />
      </div>
      <p className="text-2xl font-bold text-[#0B1A3B] mt-3">{value}</p>
      <p className="text-xs text-gray-500 mt-0.5">{label}</p>
      {sub && <p className="text-[10px] text-green-600 font-medium mt-1">{sub}</p>}
    </button>
  );

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="relative bg-gradient-to-r from-[#0B1A3B] via-[#1F3C88] to-[#2D5AC7] rounded-2xl p-6 lg:p-8 overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF9933]/10 rounded-full -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 left-1/2 w-48 h-48 bg-blue-400/10 rounded-full translate-y-1/2" />
        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div>
            <p className="text-blue-200 text-sm">Good morning,</p>
            <h1 className="text-2xl lg:text-3xl font-bold text-white mt-1">Aarav Sharma</h1>
            <p className="text-blue-200 text-sm mt-2">Diploma in Virtual Production & Creative Technology</p>
            <div className="flex items-center gap-4 mt-4">
              <div className="flex items-center gap-2">
                <Flame size={16} className="text-[#FF9933]" />
                <span className="text-sm text-white font-medium">42 Day Streak</span>
              </div>
              <div className="flex items-center gap-2">
                <Target size={16} className="text-green-400" />
                <span className="text-sm text-white font-medium">{overallProgress}% Complete</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setCurrentView('courses')}
              className="px-5 py-2.5 bg-[#FF9933] text-white rounded-xl font-medium text-sm hover:bg-[#e88a2a] transition-colors shadow-lg shadow-orange-500/20"
            >
              Continue Learning
            </button>
            <button
              onClick={() => setCurrentView('studio_booking')}
              className="px-5 py-2.5 bg-white/10 text-white rounded-xl font-medium text-sm hover:bg-white/20 transition-colors backdrop-blur-sm border border-white/20"
            >
              Book Studio
            </button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={BookOpen} label="Enrolled Courses" value={enrolledCourses.length} sub="+2 this semester" color="bg-[#1F3C88]" onClick={() => setCurrentView('courses')} />
        <StatCard icon={GraduationCap} label="Certifications" value="2/4" sub="2 in progress" color="bg-[#FF9933]" onClick={() => setCurrentView('certification')} />
        <StatCard icon={Monitor} label="Studio Hours" value="128h" sub="This semester" color="bg-purple-600" onClick={() => setCurrentView('studio_booking')} />
        <StatCard icon={TrendingUp} label="Skill Score" value="847" sub="+52 this month" color="bg-emerald-600" onClick={() => setCurrentView('capstone')} />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Enrolled Courses */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-bold text-[#0B1A3B]">Enrolled Programs</h3>
            <button onClick={() => setCurrentView('courses')} className="text-xs text-[#1F3C88] font-medium hover:underline">View All</button>
          </div>
          <div className="divide-y divide-gray-50">
            {enrolledCourses.map(course => {
              const progress = Math.round((course.completedModules / course.modules) * 100);
              return (
                <div key={course.id} className="px-5 py-4 hover:bg-gray-50/50 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-4">
                    <img src={course.image} alt={course.title} className="w-14 h-14 rounded-xl object-cover flex-shrink-0" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold text-[#1F3C88] bg-blue-50 px-2 py-0.5 rounded-full">{course.id}</span>
                        <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
                          progress === 100 ? 'bg-green-50 text-green-700' : 'bg-orange-50 text-orange-700'
                        }`}>
                          {progress === 100 ? 'Completed' : 'In Progress'}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-gray-800 mt-1 truncate">{course.title}</p>
                      <p className="text-xs text-gray-500">{course.instructor} · {course.duration}</p>
                    </div>
                    <div className="text-right flex-shrink-0 hidden sm:block">
                      <p className="text-lg font-bold text-[#0B1A3B]">{progress}%</p>
                      <p className="text-[10px] text-gray-400">{course.completedModules}/{course.modules} modules</p>
                    </div>
                  </div>
                  <div className="mt-3 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${progress === 100 ? 'bg-green-500' : 'bg-[#1F3C88]'}`}
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Today's Schedule */}
          <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-bold text-[#0B1A3B]">Today's Schedule</h3>
              <div className="flex items-center gap-1">
                <Calendar size={14} className="text-gray-400" />
                <span className="text-xs text-gray-500">Feb 12</span>
              </div>
            </div>
            {/* Day selector */}
            <div className="flex gap-1 px-4 py-3 border-b border-gray-50">
              {days.map((day, i) => (
                <button
                  key={day}
                  onClick={() => setSelectedDay(i)}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    selectedDay === i ? 'bg-[#1F3C88] text-white' : 'text-gray-500 hover:bg-gray-100'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
            <div className="p-4 space-y-3">
              {SCHEDULE_ITEMS.map((item, i) => (
                <div key={i} className="flex items-start gap-3 group cursor-pointer">
                  <div className="flex flex-col items-center">
                    <div className="w-2.5 h-2.5 rounded-full border-2 flex-shrink-0" style={{ borderColor: item.color }} />
                    {i < SCHEDULE_ITEMS.length - 1 && <div className="w-px h-8 bg-gray-200 mt-1" />}
                  </div>
                  <div className="min-w-0 pb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-gray-800">{item.time}</span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded-full font-medium" style={{ backgroundColor: item.color + '15', color: item.color }}>
                        {item.type}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700 font-medium mt-0.5">{item.title}</p>
                    {item.location && <p className="text-[10px] text-gray-400">{item.location}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h3 className="font-bold text-[#0B1A3B] mb-3">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-2">
              {[
                { icon: Play, label: 'Resume Course', color: 'bg-blue-50 text-blue-600', action: () => setCurrentView('courses') },
                { icon: Monitor, label: 'Book Studio', color: 'bg-purple-50 text-purple-600', action: () => setCurrentView('studio_booking') },
                { icon: FileText, label: 'Submit Work', color: 'bg-orange-50 text-orange-600', action: () => setCurrentView('capstone') },
                { icon: Award, label: 'View Certs', color: 'bg-green-50 text-green-600', action: () => setCurrentView('certification') },
              ].map((item, i) => (
                <button
                  key={i}
                  onClick={item.action}
                  className="flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  <div className={`p-2.5 rounded-xl ${item.color}`}>
                    <item.icon size={16} />
                  </div>
                  <span className="text-[10px] font-medium text-gray-600">{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Certification Progress */}
          <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100">
              <h3 className="font-bold text-[#0B1A3B]">Certifications</h3>
            </div>
            <div className="p-4 space-y-3">
              {CERTIFICATES.map(cert => (
                <div key={cert.id} className="flex items-center gap-3">
                  {cert.status === 'Issued' ? (
                    <CheckCircle2 size={16} className="text-green-500 flex-shrink-0" />
                  ) : (
                    <Circle size={16} className="text-gray-300 flex-shrink-0" />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-gray-800 truncate">{cert.title}</p>
                    <p className="text-[10px] text-gray-400">
                      {cert.status === 'Issued' ? `Grade: ${cert.grade} · ${cert.issueDate}` : cert.status}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Skills Radar */}
      <div className="bg-white rounded-xl border border-gray-100 p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-[#0B1A3B]">Skill Competency Map</h3>
          <span className="text-xs text-gray-400">Based on course performance & assessments</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { skill: 'Virtual Production', level: 85, color: '#1F3C88' },
            { skill: 'Motion Capture', level: 72, color: '#7C3AED' },
            { skill: 'Post-Production', level: 95, color: '#059669' },
            { skill: 'XR Development', level: 45, color: '#D97706' },
            { skill: '3D Modeling', level: 78, color: '#E11D48' },
            { skill: 'AI/ML Creative', level: 60, color: '#0891B2' },
          ].map(s => (
            <div key={s.skill} className="text-center">
              <div className="relative w-20 h-20 mx-auto">
                <svg className="w-20 h-20 -rotate-90" viewBox="0 0 36 36">
                  <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none" stroke="#f3f4f6" strokeWidth="3" />
                  <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none" stroke={s.color} strokeWidth="3"
                    strokeDasharray={`${s.level}, 100`}
                    strokeLinecap="round" />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-gray-800">{s.level}%</span>
              </div>
              <p className="text-[10px] font-medium text-gray-600 mt-2">{s.skill}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
