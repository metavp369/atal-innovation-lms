import React, { useState, useMemo } from 'react';
import { COURSES, Course, ViewType } from '@/data/lmsData';
import {
  Search, Filter, Grid3X3, List, Clock, Users, Star,
  ChevronRight, Play, BookOpen, X, Download, MessageSquare,
  CheckCircle2, Lock, Video, FileText, FlaskConical
} from 'lucide-react';

interface CoursesCatalogProps {
  setCurrentView: (view: ViewType) => void;
}

const CoursesCatalog: React.FC<CoursesCatalogProps> = ({ setCurrentView }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'modules' | 'reviews'>('overview');

  const categories = ['All', ...Array.from(new Set(COURSES.map(c => c.category)))];
  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced', 'Expert'];
  const types = ['All', 'Diploma', 'Certification', 'Bootcamp', 'Faculty Dev'];

  const filteredCourses = useMemo(() => {
    return COURSES.filter(c => {
      const matchSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.instructor.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchCategory = selectedCategory === 'All' || c.category === selectedCategory;
      const matchLevel = selectedLevel === 'All' || c.level === selectedLevel;
      const matchType = selectedType === 'All' || c.type === selectedType;
      return matchSearch && matchCategory && matchLevel && matchType;
    });
  }, [searchQuery, selectedCategory, selectedLevel, selectedType]);

  const CourseCard = ({ course }: { course: Course }) => {
    const progress = Math.round((course.completedModules / course.modules) * 100);
    return (
      <div
        onClick={() => setSelectedCourse(course)}
        className="bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-xl hover:border-gray-200 transition-all duration-300 cursor-pointer group"
      >
        <div className="relative">
          <img src={course.image} alt={course.title} className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-500" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute top-3 left-3 flex gap-2">
            <span className="text-[10px] font-bold bg-[#1F3C88] text-white px-2 py-1 rounded-md">{course.type}</span>
            <span className={`text-[10px] font-bold px-2 py-1 rounded-md ${
              course.level === 'Beginner' ? 'bg-green-500 text-white' :
              course.level === 'Intermediate' ? 'bg-blue-500 text-white' :
              course.level === 'Advanced' ? 'bg-purple-500 text-white' :
              'bg-red-500 text-white'
            }`}>{course.level}</span>
          </div>
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <img src={course.instructorImg} alt="" className="w-6 h-6 rounded-full object-cover border-2 border-white" />
              <span className="text-xs text-white font-medium">{course.instructor}</span>
            </div>
            <div className="flex items-center gap-1 bg-black/40 backdrop-blur-sm px-2 py-1 rounded-md">
              <Star size={10} className="text-[#FF9933] fill-[#FF9933]" />
              <span className="text-xs text-white font-bold">{course.rating}</span>
            </div>
          </div>
        </div>
        <div className="p-4">
          <p className="text-[10px] font-bold text-[#1F3C88] mb-1">{course.id} · {course.buh}</p>
          <h4 className="text-sm font-bold text-gray-800 line-clamp-2 group-hover:text-[#1F3C88] transition-colors">{course.title}</h4>
          <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
            <span className="flex items-center gap-1"><Clock size={12} />{course.duration}</span>
            <span className="flex items-center gap-1"><BookOpen size={12} />{course.modules} modules</span>
            <span className="flex items-center gap-1"><Users size={12} />{course.enrolledStudents}</span>
          </div>
          <div className="flex flex-wrap gap-1 mt-3">
            {course.skills.slice(0, 3).map(s => (
              <span key={s} className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{s}</span>
            ))}
          </div>
          <div className="mt-3">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] text-gray-400">Progress</span>
              <span className="text-[10px] font-bold text-gray-600">{progress}%</span>
            </div>
            <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div className={`h-full rounded-full ${progress === 100 ? 'bg-green-500' : 'bg-[#1F3C88]'}`} style={{ width: `${progress}%` }} />
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Course Detail Modal
  if (selectedCourse) {
    const progress = Math.round((selectedCourse.completedModules / selectedCourse.modules) * 100);
    const modules = Array.from({ length: selectedCourse.modules }, (_, i) => ({
      id: i + 1,
      title: `Module ${i + 1}: ${['Introduction', 'Core Concepts', 'Practical Setup', 'Hands-on Lab', 'Advanced Techniques', 'Industry Workflow', 'Pipeline Integration', 'Optimization', 'Case Study', 'Project Work', 'Peer Review', 'Assessment', 'Studio Session', 'Mentor Feedback', 'Final Project', 'Presentation', 'Certification Prep', 'Portfolio Building', 'Industry Connect', 'Capstone'][i % 20]}`,
      completed: i < selectedCourse.completedModules,
      type: i % 3 === 0 ? 'video' : i % 3 === 1 ? 'lab' : 'quiz',
      duration: `${20 + (i * 5) % 40} min`,
    }));

    return (
      <div className="space-y-6">
        <button onClick={() => setSelectedCourse(null)} className="flex items-center gap-2 text-sm text-gray-500 hover:text-[#1F3C88] transition-colors">
          <ChevronRight size={14} className="rotate-180" /> Back to Courses
        </button>

        {/* Course Header */}
        <div className="relative rounded-2xl overflow-hidden">
          <img src={selectedCourse.image} alt="" className="w-full h-64 object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1A3B] via-[#0B1A3B]/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
            <div className="flex flex-wrap gap-2 mb-3">
              <span className="text-xs font-bold bg-[#FF9933] text-white px-3 py-1 rounded-full">{selectedCourse.type}</span>
              <span className="text-xs font-bold bg-white/20 text-white px-3 py-1 rounded-full backdrop-blur-sm">{selectedCourse.level}</span>
              <span className="text-xs font-bold bg-white/20 text-white px-3 py-1 rounded-full backdrop-blur-sm">{selectedCourse.buh}</span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-bold text-white">{selectedCourse.title}</h1>
            <p className="text-blue-200 mt-2 max-w-2xl">{selectedCourse.description}</p>
            <div className="flex items-center gap-4 mt-4">
              <div className="flex items-center gap-2">
                <img src={selectedCourse.instructorImg} alt="" className="w-8 h-8 rounded-full object-cover border-2 border-white" />
                <span className="text-sm text-white font-medium">{selectedCourse.instructor}</span>
              </div>
              <span className="text-sm text-blue-200 flex items-center gap-1"><Clock size={14} />{selectedCourse.duration}</span>
              <span className="text-sm text-blue-200 flex items-center gap-1"><Users size={14} />{selectedCourse.enrolledStudents} enrolled</span>
              <span className="text-sm text-[#FF9933] flex items-center gap-1 font-bold"><Star size={14} className="fill-[#FF9933]" />{selectedCourse.rating}</span>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-bold text-[#0B1A3B]">Course Progress</span>
            <span className="text-sm font-bold text-[#1F3C88]">{progress}% Complete</span>
          </div>
          <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
            <div className={`h-full rounded-full transition-all ${progress === 100 ? 'bg-green-500' : 'bg-gradient-to-r from-[#1F3C88] to-[#FF9933]'}`} style={{ width: `${progress}%` }} />
          </div>
          <div className="flex items-center justify-between mt-2 text-xs text-gray-500">
            <span>{selectedCourse.completedModules} of {selectedCourse.modules} modules completed</span>
            <span>{selectedCourse.modules - selectedCourse.completedModules} remaining</span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-gray-100 rounded-xl p-1">
          {(['overview', 'modules', 'reviews'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-colors capitalize ${
                activeTab === tab ? 'bg-white text-[#1F3C88] shadow-sm' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-xl border border-gray-100 p-5">
                <h3 className="font-bold text-[#0B1A3B] mb-3">Skills You'll Learn</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedCourse.skills.map(s => (
                    <span key={s} className="text-sm bg-blue-50 text-[#1F3C88] px-3 py-1.5 rounded-lg font-medium">{s}</span>
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-xl border border-gray-100 p-5">
                <h3 className="font-bold text-[#0B1A3B] mb-3">Course Description</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{selectedCourse.description}</p>
                <p className="text-sm text-gray-600 leading-relaxed mt-3">
                  This program combines theoretical foundations with hands-on studio experience, preparing students for industry-ready roles in {selectedCourse.category}. Students will work with state-of-the-art equipment in AISA's world-class studios.
                </p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="bg-white rounded-xl border border-gray-100 p-5">
                <h3 className="font-bold text-[#0B1A3B] mb-3">Instructor</h3>
                <div className="flex items-center gap-3">
                  <img src={selectedCourse.instructorImg} alt="" className="w-14 h-14 rounded-xl object-cover" />
                  <div>
                    <p className="text-sm font-bold text-gray-800">{selectedCourse.instructor}</p>
                    <p className="text-xs text-gray-500">{selectedCourse.category} Expert</p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl border border-gray-100 p-5">
                <h3 className="font-bold text-[#0B1A3B] mb-3">Resources</h3>
                <div className="space-y-2">
                  {['Course Handbook', 'Lab Safety Guide', 'Software Licenses', 'Reference Materials'].map(r => (
                    <button key={r} className="w-full flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors text-sm text-gray-700">
                      <Download size={14} className="text-gray-400" />
                      {r}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'modules' && (
          <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
            <div className="divide-y divide-gray-50">
              {modules.map(mod => (
                <div key={mod.id} className={`px-5 py-4 flex items-center gap-4 hover:bg-gray-50 transition-colors cursor-pointer ${!mod.completed && mod.id > selectedCourse.completedModules + 1 ? 'opacity-50' : ''}`}>
                  {mod.completed ? (
                    <CheckCircle2 size={20} className="text-green-500 flex-shrink-0" />
                  ) : mod.id === selectedCourse.completedModules + 1 ? (
                    <Play size={20} className="text-[#FF9933] flex-shrink-0" />
                  ) : (
                    <Lock size={20} className="text-gray-300 flex-shrink-0" />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-gray-800">{mod.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      {mod.type === 'video' && <Video size={12} className="text-blue-500" />}
                      {mod.type === 'lab' && <FlaskConical size={12} className="text-purple-500" />}
                      {mod.type === 'quiz' && <FileText size={12} className="text-orange-500" />}
                      <span className="text-xs text-gray-400 capitalize">{mod.type} · {mod.duration}</span>
                    </div>
                  </div>
                  {mod.id === selectedCourse.completedModules + 1 && (
                    <button className="px-4 py-1.5 bg-[#FF9933] text-white text-xs font-bold rounded-lg hover:bg-[#e88a2a] transition-colors">
                      Start
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <div className="flex items-center gap-4 mb-6">
              <div className="text-center">
                <p className="text-4xl font-bold text-[#0B1A3B]">{selectedCourse.rating}</p>
                <div className="flex gap-0.5 mt-1">
                  {[1,2,3,4,5].map(i => (
                    <Star key={i} size={14} className={i <= Math.round(selectedCourse.rating) ? 'text-[#FF9933] fill-[#FF9933]' : 'text-gray-300'} />
                  ))}
                </div>
                <p className="text-xs text-gray-500 mt-1">{selectedCourse.enrolledStudents} reviews</p>
              </div>
            </div>
            <div className="space-y-4">
              {[
                { name: 'Priya M.', rating: 5, text: 'Exceptional course with hands-on studio access. The VP stage sessions were incredible.' },
                { name: 'Rahul K.', rating: 4, text: 'Great curriculum and industry-relevant content. Would love more advanced modules.' },
                { name: 'Sneha R.', rating: 5, text: 'Best creative technology program in India. The faculty and mentors are world-class.' },
              ].map((review, i) => (
                <div key={i} className="border-t border-gray-100 pt-4">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-gray-800">{review.name}</span>
                    <div className="flex gap-0.5">
                      {[1,2,3,4,5].map(j => (
                        <Star key={j} size={10} className={j <= review.rating ? 'text-[#FF9933] fill-[#FF9933]' : 'text-gray-300'} />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{review.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="bg-white rounded-xl border border-gray-100 p-4">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 flex items-center gap-2 bg-gray-50 rounded-xl px-4 py-2.5 border border-gray-200">
            <Search size={16} className="text-gray-400 flex-shrink-0" />
            <input
              type="text"
              placeholder="Search courses, skills, instructors..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent text-sm text-gray-700 placeholder-gray-400 outline-none w-full"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')}><X size={14} className="text-gray-400" /></button>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="text-sm bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-gray-700 outline-none"
            >
              {categories.map(c => <option key={c}>{c}</option>)}
            </select>
            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="text-sm bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-gray-700 outline-none"
            >
              {levels.map(l => <option key={l}>{l}</option>)}
            </select>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="text-sm bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-gray-700 outline-none"
            >
              {types.map(t => <option key={t}>{t}</option>)}
            </select>
            <div className="flex bg-gray-50 border border-gray-200 rounded-xl overflow-hidden">
              <button onClick={() => setViewMode('grid')} className={`p-2.5 ${viewMode === 'grid' ? 'bg-[#1F3C88] text-white' : 'text-gray-500'}`}>
                <Grid3X3 size={16} />
              </button>
              <button onClick={() => setViewMode('list')} className={`p-2.5 ${viewMode === 'list' ? 'bg-[#1F3C88] text-white' : 'text-gray-500'}`}>
                <List size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">Showing <span className="font-bold text-gray-800">{filteredCourses.length}</span> courses</p>
      </div>

      {/* Course Grid */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-5">
          {filteredCourses.map(course => <CourseCard key={course.id} course={course} />)}
        </div>
      ) : (
        <div className="space-y-3">
          {filteredCourses.map(course => {
            const progress = Math.round((course.completedModules / course.modules) * 100);
            return (
              <div
                key={course.id}
                onClick={() => setSelectedCourse(course)}
                className="bg-white rounded-xl border border-gray-100 p-4 flex items-center gap-4 hover:shadow-lg hover:border-gray-200 transition-all cursor-pointer"
              >
                <img src={course.image} alt="" className="w-24 h-16 rounded-lg object-cover flex-shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-[#1F3C88] bg-blue-50 px-2 py-0.5 rounded-full">{course.id}</span>
                    <span className="text-[10px] font-bold bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{course.type}</span>
                  </div>
                  <p className="text-sm font-bold text-gray-800 mt-1">{course.title}</p>
                  <p className="text-xs text-gray-500">{course.instructor} · {course.duration} · {course.enrolledStudents} students</p>
                </div>
                <div className="text-right flex-shrink-0 hidden sm:block">
                  <p className="text-lg font-bold text-[#0B1A3B]">{progress}%</p>
                  <div className="flex gap-0.5 justify-end">
                    {[1,2,3,4,5].map(i => (
                      <Star key={i} size={10} className={i <= Math.round(course.rating) ? 'text-[#FF9933] fill-[#FF9933]' : 'text-gray-300'} />
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {filteredCourses.length === 0 && (
        <div className="text-center py-16">
          <Search size={48} className="text-gray-300 mx-auto mb-4" />
          <p className="text-lg font-bold text-gray-400">No courses found</p>
          <p className="text-sm text-gray-400 mt-1">Try adjusting your filters or search query</p>
        </div>
      )}
    </div>
  );
};

export default CoursesCatalog;
