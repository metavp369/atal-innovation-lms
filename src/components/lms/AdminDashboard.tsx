import React, { useState } from 'react';
import { ADMIN_STATS } from '@/data/lmsData';
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Area, AreaChart
} from 'recharts';
import {
  Users, GraduationCap, TrendingUp, TrendingDown, Building2,
  Monitor, IndianRupee, Rocket, Globe, UserCheck, BookOpen,
  Award, Download, FileSpreadsheet, FileText, Calendar,
  ArrowUpRight, ArrowDownRight, Shield
} from 'lucide-react';

const AdminDashboard: React.FC = () => {
  const [timeRange, setTimeRange] = useState('6M');
  const [exportFormat, setExportFormat] = useState<string | null>(null);
  const stats = ADMIN_STATS;

  const handleExport = (format: string) => {
    setExportFormat(format);
    setTimeout(() => setExportFormat(null), 2000);
  };

  const KPICard = ({ icon: Icon, label, value, change, positive, color, bgColor }: any) => (
    <div className="bg-white rounded-xl border border-gray-100 p-4 hover:shadow-lg transition-all duration-200">
      <div className="flex items-start justify-between">
        <div className={`p-2.5 rounded-xl ${bgColor}`}>
          <Icon size={18} className={color} />
        </div>
        {change && (
          <div className={`flex items-center gap-0.5 text-xs font-bold ${positive ? 'text-green-600' : 'text-red-500'}`}>
            {positive ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
            {change}
          </div>
        )}
      </div>
      <p className="text-2xl font-bold text-[#0B1A3B] mt-3">{value}</p>
      <p className="text-xs text-gray-500 mt-0.5">{label}</p>
    </div>
  );

  const genderData = [
    { name: 'Male', value: stats.genderDiversity.male, color: '#1F3C88' },
    { name: 'Female', value: stats.genderDiversity.female, color: '#FF9933' },
    { name: 'Other', value: stats.genderDiversity.other, color: '#059669' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Shield size={20} className="text-[#1F3C88]" />
            <h2 className="text-lg font-bold text-[#0B1A3B]">Government Monitoring Dashboard</h2>
          </div>
          <p className="text-xs text-gray-500 mt-1">Real-time institutional analytics · Audit-ready reports</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex bg-gray-100 rounded-lg p-0.5">
            {['1M', '3M', '6M', '1Y', 'All'].map(range => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  timeRange === range ? 'bg-[#1F3C88] text-white' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {range}
              </button>
            ))}
          </div>
          <div className="relative">
            <button
              onClick={() => handleExport('pdf')}
              className="flex items-center gap-2 px-4 py-2 bg-[#1F3C88] text-white rounded-lg text-xs font-medium hover:bg-[#162d6b] transition-colors"
            >
              <Download size={14} />
              Export Report
            </button>
            {exportFormat && (
              <div className="absolute right-0 top-full mt-1 px-3 py-1.5 bg-green-500 text-white text-xs rounded-lg whitespace-nowrap">
                Generating {exportFormat.toUpperCase()} report...
              </div>
            )}
          </div>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        <KPICard icon={Users} label="Total Enrollment" value={stats.totalEnrollment.toLocaleString()} change="+12.5%" positive bgColor="bg-blue-50" color="text-blue-600" />
        <KPICard icon={GraduationCap} label="Completion Rate" value={`${stats.completionRate}%`} change="+3.2%" positive bgColor="bg-green-50" color="text-green-600" />
        <KPICard icon={TrendingDown} label="Dropout Rate" value={`${stats.dropoutRate}%`} change="-1.1%" positive bgColor="bg-red-50" color="text-red-500" />
        <KPICard icon={UserCheck} label="Placement Rate" value={`${stats.placementRate}%`} change="+5.4%" positive bgColor="bg-purple-50" color="text-purple-600" />
        <KPICard icon={Monitor} label="Studio Utilization" value={`${stats.studioUtilization}%`} change="+8.7%" positive bgColor="bg-orange-50" color="text-orange-600" />
        <KPICard icon={IndianRupee} label="Revenue/Program" value={`${stats.revenuePerProgram}L`} change="+15.2%" positive bgColor="bg-emerald-50" color="text-emerald-600" />
        <KPICard icon={Rocket} label="Startup Incubations" value={stats.startupIncubations} change="+4" positive bgColor="bg-pink-50" color="text-pink-600" />
        <KPICard icon={Globe} label="Intl. Collaborations" value={stats.internationalCollabs} change="+3" positive bgColor="bg-cyan-50" color="text-cyan-600" />
        <KPICard icon={BookOpen} label="Active Courses" value={stats.activeCourses} bgColor="bg-indigo-50" color="text-indigo-600" />
        <KPICard icon={Award} label="Certificates Issued" value={stats.certIssued} change="+124" positive bgColor="bg-amber-50" color="text-amber-600" />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Enrollment Trend */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-[#0B1A3B]">Enrollment & Placement Trends</h3>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1"><span className="w-3 h-1 bg-[#1F3C88] rounded-full" />Enrollment</span>
              <span className="flex items-center gap-1"><span className="w-3 h-1 bg-[#FF9933] rounded-full" />Completion</span>
              <span className="flex items-center gap-1"><span className="w-3 h-1 bg-[#059669] rounded-full" />Placement</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={stats.monthlyTrend}>
              <defs>
                <linearGradient id="colorEnroll" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1F3C88" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#1F3C88" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorComplete" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#FF9933" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#FF9933" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#9CA3AF" />
              <YAxis tick={{ fontSize: 12 }} stroke="#9CA3AF" />
              <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e5e7eb', fontSize: 12 }} />
              <Area type="monotone" dataKey="enrollment" stroke="#1F3C88" strokeWidth={2} fill="url(#colorEnroll)" />
              <Area type="monotone" dataKey="completion" stroke="#FF9933" strokeWidth={2} fill="url(#colorComplete)" />
              <Line type="monotone" dataKey="placement" stroke="#059669" strokeWidth={2} dot={{ r: 4 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Gender Diversity */}
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <h3 className="font-bold text-[#0B1A3B] mb-4">Gender Diversity</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={genderData}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={80}
                paddingAngle={3}
                dataKey="value"
              >
                {genderData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e5e7eb', fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-4 mt-2">
            {genderData.map(g => (
              <div key={g.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: g.color }} />
                <span className="text-xs text-gray-600">{g.name} {g.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Studio Utilization & BUH Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Studio Utilization */}
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <h3 className="font-bold text-[#0B1A3B] mb-4">Studio Utilization (Hours)</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={stats.studioUsage} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis type="number" tick={{ fontSize: 11 }} stroke="#9CA3AF" />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 11 }} stroke="#9CA3AF" width={80} />
              <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e5e7eb', fontSize: 12 }} />
              <Bar dataKey="hours" fill="#1F3C88" radius={[0, 6, 6, 0]} barSize={20} name="Used Hours" />
              <Bar dataKey="capacity" fill="#E5E7EB" radius={[0, 6, 6, 0]} barSize={20} name="Total Capacity" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* BUH Distribution */}
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <h3 className="font-bold text-[#0B1A3B] mb-4">Student Distribution by BUH</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={stats.buhDistribution}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke="#9CA3AF" />
              <YAxis tick={{ fontSize: 12 }} stroke="#9CA3AF" />
              <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e5e7eb', fontSize: 12 }} />
              <Bar dataKey="students" radius={[8, 8, 0, 0]} barSize={50}>
                {stats.buhDistribution.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Audit Trail */}
      <div className="bg-white rounded-xl border border-gray-100 p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-[#0B1A3B]">Recent Audit Trail</h3>
          <button className="text-xs text-[#1F3C88] font-medium hover:underline">View Full Log</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left py-2 px-3 text-xs font-semibold text-gray-400 uppercase">Timestamp</th>
                <th className="text-left py-2 px-3 text-xs font-semibold text-gray-400 uppercase">User</th>
                <th className="text-left py-2 px-3 text-xs font-semibold text-gray-400 uppercase">Action</th>
                <th className="text-left py-2 px-3 text-xs font-semibold text-gray-400 uppercase">Module</th>
                <th className="text-left py-2 px-3 text-xs font-semibold text-gray-400 uppercase">Status</th>
              </tr>
            </thead>
            <tbody>
              {[
                { time: '2026-02-12 04:30', user: 'Dr. Rajesh Kumar', action: 'Published grades for VP-101', module: 'Courses', status: 'Success' },
                { time: '2026-02-12 03:15', user: 'System', action: 'Automated backup completed', module: 'System', status: 'Success' },
                { time: '2026-02-11 22:45', user: 'Admin', action: 'New course XR-201 created', module: 'Courses', status: 'Success' },
                { time: '2026-02-11 18:30', user: 'Meera Patel', action: 'Capstone proposal submitted', module: 'Capstone', status: 'Pending' },
                { time: '2026-02-11 16:00', user: 'Studio Manager', action: 'MoCap Studio maintenance logged', module: 'Studios', status: 'Info' },
              ].map((log, i) => (
                <tr key={i} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="py-2.5 px-3 text-xs text-gray-500 font-mono">{log.time}</td>
                  <td className="py-2.5 px-3 text-xs font-medium text-gray-700">{log.user}</td>
                  <td className="py-2.5 px-3 text-xs text-gray-600">{log.action}</td>
                  <td className="py-2.5 px-3"><span className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{log.module}</span></td>
                  <td className="py-2.5 px-3">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      log.status === 'Success' ? 'bg-green-50 text-green-700' :
                      log.status === 'Pending' ? 'bg-yellow-50 text-yellow-700' :
                      'bg-blue-50 text-blue-700'
                    }`}>{log.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
