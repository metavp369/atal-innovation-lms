import React, { useState } from 'react';
import { COURSES, IMAGES } from '@/data/lmsData';
import {
  Users, BookOpen, Clock, Star, TrendingUp, Calendar,
  FileText, MessageSquare, CheckCircle2, AlertCircle,
  ChevronRight, BarChart3, GraduationCap, Edit3
} from 'lucide-react';

const FacultyPortal: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'courses' | 'grading' | 'schedule'>('overview');
  const [selectedStudent, setSelectedStudent] = useState<number | null>(null);

  const myCourses = COURSES.slice(0, 3);
  const students = [
    { id: 1, name: 'Aarav Sharma', img: IMAGES.people[0], course: 'VP-101', progress: 85, grade: 'A', attendance: 94, submissions: 11, pending: 1 },
    { id: 2, name: 'Meera Patel', img: IMAGES.people[1], course: 'VP-101', progress: 72, grade: 'B+', attendance: 88, submissions: 9, pending: 3 },
    { id: 3, name: 'Rohit Verma', img: IMAGES.people[4], course: 'MC-201', progress: 96, grade: 'A+', attendance: 97, submissions: 12, pending: 0 },
    { id: 4, name: 'Ananya Singh', img: IMAGES.people[3], course: 'MC-201', progress: 68, grade: 'B', attendance: 82, submissions: 8, pending: 4 },
    { id: 5, name: 'Vikram Joshi', img: IMAGES.people[2], course: 'VP-101', progress: 91, grade: 'A', attendance: 96, submissions: 11, pending: 1 },
    { id: 6, name: 'Priya Nair', img: IMAGES.people[5], course: 'PP-301', progress: 78, grade: 'B+', attendance: 90, submissions: 10, pending: 2 },
  ];

  const pendingGrades = [
    { student: 'Aarav Sharma', assignment: 'LED Volume Calibration Report', course: 'VP-101', submitted: '2026-02-10', img: IMAGES.people[0] },
    { student: 'Meera Patel', assignment: 'Facial Capture Pipeline Design', course: 'MC-201', submitted: '2026-02-09', img: IMAGES.people[1] },
    { student: 'Ananya Singh', assignment: 'Game Level Prototype', course: 'GM-101', submitted: '2026-02-08', img: IMAGES.people[3] },
  ];

  const scheduleItems = [
    { time: '09:00 - 11:00', title: 'VP-101: LED Volume Workshop', location: 'VP Stage', students: 24, type: 'Lab' },
    { time: '11:30 - 12:30', title: 'Office Hours', location: 'Room 305', students: 0, type: 'Office Hours' },
    { time: '14:00 - 16:00', title: 'MC-201: Performance Capture Session', location: 'MoCap Studio', students: 16, type: 'Lab' },
    { time: '16:30 - 17:30', title: 'Capstone Review Meeting', location: 'Online - Zoom', students: 4, type: 'Meeting' },
  ];

  const [grades, setGrades] = useState<Record<string, string>>({});

  const handleGradeChange = (studentName: string, grade: string) => {
    setGrades(prev => ({ ...prev, [studentName]: grade }));
  };

  const handleSubmitGrade = (studentName: string) => {
    if (grades[studentName]) {
      alert(`Grade "${grades[studentName]}" submitted for ${studentName}`);
      setGrades(prev => { const n = { ...prev }; delete n[studentName]; return n; });
    }
  };

  return (
    <div className="space-y-6">
      {/* Faculty Header */}
      <div className="bg-white rounded-xl border border-gray-100 p-5">
        <div className="flex items-center gap-4">
          <img src={IMAGES.people[2]} alt="" className="w-16 h-16 rounded-xl object-cover" />
          <div>
            <h2 className="text-lg font-bold text-[#0B1A3B]">Dr. Rajesh Kumar</h2>
            <p className="text-sm text-gray-500">Senior Faculty · Virtual Production & Motion Capture</p>
            <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
              <span className="flex items-center gap-1"><BookOpen size={12} />{myCourses.length} Active Courses</span>
              <span className="flex items-center gap-1"><Users size={12} />128 Students</span>
              <span className="flex items-center gap-1"><Star size={12} className="text-[#FF9933] fill-[#FF9933]" />4.8 Rating</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 rounded-xl p-1">
        {([
          { id: 'overview', label: 'Overview' },
          { id: 'courses', label: 'My Courses' },
          { id: 'grading', label: 'Grading' },
          { id: 'schedule', label: 'Schedule' },
        ] as const).map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              activeTab === tab.id ? 'bg-white text-[#1F3C88] shadow-sm' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Overview */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Total Students', value: '128', icon: Users, color: 'bg-blue-50 text-blue-600' },
                { label: 'Pending Reviews', value: '7', icon: FileText, color: 'bg-orange-50 text-orange-600' },
                { label: 'Avg. Completion', value: '82%', icon: TrendingUp, color: 'bg-green-50 text-green-600' },
                { label: 'Lab Sessions', value: '12', icon: Calendar, color: 'bg-purple-50 text-purple-600' },
              ].map(stat => (
                <div key={stat.label} className="bg-white rounded-xl border border-gray-100 p-4">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${stat.color} mb-2`}>
                    <stat.icon size={16} />
                  </div>
                  <p className="text-xl font-bold text-[#0B1A3B]">{stat.value}</p>
                  <p className="text-[10px] text-gray-500">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Student Performance */}
            <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100">
                <h3 className="font-bold text-[#0B1A3B]">Student Performance</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-100">
                      <th className="text-left py-3 px-4 text-xs font-semibold text-gray-400 uppercase">Student</th>
                      <th className="text-left py-3 px-4 text-xs font-semibold text-gray-400 uppercase">Course</th>
                      <th className="text-left py-3 px-4 text-xs font-semibold text-gray-400 uppercase">Progress</th>
                      <th className="text-left py-3 px-4 text-xs font-semibold text-gray-400 uppercase">Grade</th>
                      <th className="text-left py-3 px-4 text-xs font-semibold text-gray-400 uppercase">Attendance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.map(s => (
                      <tr key={s.id} className="border-b border-gray-50 hover:bg-gray-50 cursor-pointer" onClick={() => setSelectedStudent(s.id)}>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <img src={s.img} alt="" className="w-7 h-7 rounded-full object-cover" />
                            <span className="text-sm font-medium text-gray-800">{s.name}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4"><span className="text-xs bg-blue-50 text-[#1F3C88] px-2 py-0.5 rounded-full font-medium">{s.course}</span></td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                              <div className="h-full bg-[#1F3C88] rounded-full" style={{ width: `${s.progress}%` }} />
                            </div>
                            <span className="text-xs font-medium text-gray-600">{s.progress}%</span>
                          </div>
                        </td>
                        <td className="py-3 px-4"><span className="text-sm font-bold text-[#0B1A3B]">{s.grade}</span></td>
                        <td className="py-3 px-4">
                          <span className={`text-xs font-medium ${s.attendance >= 90 ? 'text-green-600' : s.attendance >= 80 ? 'text-orange-600' : 'text-red-600'}`}>
                            {s.attendance}%
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Pending Reviews */}
            <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
                <h3 className="font-bold text-[#0B1A3B]">Pending Reviews</h3>
                <span className="text-xs bg-red-50 text-red-600 px-2 py-0.5 rounded-full font-bold">{pendingGrades.length}</span>
              </div>
              <div className="divide-y divide-gray-50">
                {pendingGrades.map((item, i) => (
                  <div key={i} className="px-5 py-3 hover:bg-gray-50 cursor-pointer">
                    <div className="flex items-center gap-3">
                      <img src={item.img} alt="" className="w-8 h-8 rounded-full object-cover" />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold text-gray-800">{item.student}</p>
                        <p className="text-[10px] text-gray-500 truncate">{item.assignment}</p>
                        <p className="text-[10px] text-gray-400">{item.course} · {item.submitted}</p>
                      </div>
                      <button className="p-1.5 bg-[#FF9933] text-white rounded-lg hover:bg-[#e88a2a] transition-colors">
                        <Edit3 size={12} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Today's Schedule */}
            <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100">
                <h3 className="font-bold text-[#0B1A3B]">Today's Schedule</h3>
              </div>
              <div className="p-4 space-y-3">
                {scheduleItems.map((item, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                    <div className={`w-1 h-full min-h-[40px] rounded-full ${
                      item.type === 'Lab' ? 'bg-[#1F3C88]' :
                      item.type === 'Office Hours' ? 'bg-green-500' :
                      'bg-[#FF9933]'
                    }`} />
                    <div>
                      <p className="text-xs font-bold text-gray-800">{item.title}</p>
                      <p className="text-[10px] text-gray-500">{item.time} · {item.location}</p>
                      {item.students > 0 && (
                        <p className="text-[10px] text-gray-400 mt-0.5">{item.students} students</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Courses Tab */}
      {activeTab === 'courses' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {myCourses.map(course => (
            <div key={course.id} className="bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all">
              <img src={course.image} alt="" className="w-full h-40 object-cover" />
              <div className="p-4">
                <span className="text-[10px] font-bold text-[#1F3C88] bg-blue-50 px-2 py-0.5 rounded-full">{course.id}</span>
                <h4 className="text-sm font-bold text-gray-800 mt-2">{course.title}</h4>
                <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
                  <span className="flex items-center gap-1"><Users size={12} />{course.enrolledStudents}</span>
                  <span className="flex items-center gap-1"><BookOpen size={12} />{course.modules} modules</span>
                </div>
                <button className="w-full mt-3 py-2 bg-[#1F3C88] text-white rounded-lg text-xs font-medium hover:bg-[#162d6b] transition-colors">
                  Manage Course
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Grading Tab */}
      {activeTab === 'grading' && (
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100">
            <h3 className="font-bold text-[#0B1A3B]">Pending Submissions</h3>
          </div>
          <div className="divide-y divide-gray-50">
            {pendingGrades.map((item, i) => (
              <div key={i} className="px-5 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img src={item.img} alt="" className="w-10 h-10 rounded-full object-cover" />
                    <div>
                      <p className="text-sm font-bold text-gray-800">{item.student}</p>
                      <p className="text-xs text-gray-500">{item.assignment}</p>
                      <p className="text-[10px] text-gray-400">{item.course} · Submitted: {item.submitted}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      value={grades[item.student] || ''}
                      onChange={(e) => handleGradeChange(item.student, e.target.value)}
                      className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm outline-none"
                    >
                      <option value="">Grade</option>
                      {['A+', 'A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'D', 'F'].map(g => (
                        <option key={g} value={g}>{g}</option>
                      ))}
                    </select>
                    <button
                      onClick={() => handleSubmitGrade(item.student)}
                      disabled={!grades[item.student]}
                      className="px-4 py-2 bg-[#FF9933] text-white rounded-lg text-xs font-medium hover:bg-[#e88a2a] transition-colors disabled:opacity-50"
                    >
                      Submit
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Schedule Tab */}
      {activeTab === 'schedule' && (
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <h3 className="font-bold text-[#0B1A3B] mb-4">Weekly Schedule</h3>
          <div className="space-y-3">
            {scheduleItems.map((item, i) => (
              <div key={i} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  item.type === 'Lab' ? 'bg-[#1F3C88] text-white' :
                  item.type === 'Office Hours' ? 'bg-green-500 text-white' :
                  'bg-[#FF9933] text-white'
                }`}>
                  {item.type === 'Lab' ? <BookOpen size={20} /> :
                   item.type === 'Office Hours' ? <Clock size={20} /> :
                   <MessageSquare size={20} />}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-gray-800">{item.title}</p>
                  <p className="text-xs text-gray-500">{item.time} · {item.location}</p>
                </div>
                {item.students > 0 && (
                  <span className="text-xs bg-blue-50 text-[#1F3C88] px-2 py-1 rounded-full font-medium">{item.students} students</span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default FacultyPortal;
