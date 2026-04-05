import React, { useState } from 'react';
import { UserRole, USER_ROLES, NOTIFICATIONS, ViewType } from '@/data/lmsData';
import { useAuth } from '@/contexts/AuthContext';
import {
  Menu, Bell, Search, ChevronDown, X, Clock, BookOpen,
  Award, Monitor, Megaphone, LogIn, LogOut, User, Settings
} from 'lucide-react';

interface TopBarProps {
  currentRole: UserRole;
  setCurrentRole: (role: UserRole) => void;
  currentView: ViewType;
  onMenuClick: () => void;
}

const TopBar: React.FC<TopBarProps> = ({ currentRole, setCurrentRole, currentView, onMenuClick }) => {
  const { user, profile, signOut, setShowAuthModal } = useAuth();
  const [showRolePicker, setShowRolePicker] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const currentRoleInfo = USER_ROLES.find(r => r.id === currentRole);
  const unreadCount = NOTIFICATIONS.filter(n => !n.read).length;

  const viewTitles: Record<string, string> = {
    landing: 'Welcome',
    student_dashboard: 'Student Dashboard',
    courses: 'Course Catalog',
    course_detail: 'Course Detail',
    admin_dashboard: 'Government Analytics',
    studio_booking: 'Studio & Lab Booking',
    faculty_portal: 'Faculty Portal',
    capstone: 'Capstone Projects',
    certification: 'Certifications',
    placement: 'Placement & Industry Connect',
    incubation: 'Incubation Hub',
    settings: 'Settings',
  };

  const notifIcon = (type: string) => {
    switch (type) {
      case 'assignment': return <BookOpen size={14} className="text-blue-500" />;
      case 'grade': return <Award size={14} className="text-green-500" />;
      case 'studio': return <Monitor size={14} className="text-purple-500" />;
      case 'announcement': return <Megaphone size={14} className="text-orange-500" />;
      default: return <Bell size={14} className="text-gray-500" />;
    }
  };

  const closeAll = () => {
    setShowRolePicker(false);
    setShowNotifications(false);
    setShowUserMenu(false);
  };

  const handleSignOut = async () => {
    closeAll();
    await signOut();
  };

  const userInitials = profile?.full_name
    ? profile.full_name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : user?.email?.[0]?.toUpperCase() || 'U';

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 lg:px-6 sticky top-0 z-30">
      {/* Left */}
      <div className="flex items-center gap-3">
        <button onClick={onMenuClick} className="lg:hidden p-2 hover:bg-gray-100 rounded-lg">
          <Menu size={20} className="text-gray-600" />
        </button>
        <div>
          <h2 className="text-lg font-bold text-[#0B1A3B]">{viewTitles[currentView] || 'Dashboard'}</h2>
          <p className="text-xs text-gray-500 hidden sm:block">Atal Innovation Studio & Accelerator</p>
        </div>
      </div>

      {/* Center - Search (desktop) */}
      <div className="hidden md:flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 w-80">
        <Search size={16} className="text-gray-400" />
        <input
          type="text"
          placeholder="Search courses, students, studios..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="bg-transparent text-sm text-gray-700 placeholder-gray-400 outline-none w-full"
        />
        {searchQuery && (
          <button onClick={() => setSearchQuery('')} className="text-gray-400 hover:text-gray-600">
            <X size={14} />
          </button>
        )}
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        {/* Role Switcher (only for logged-in users) */}
        {user && (
          <div className="relative">
            <button
              onClick={() => { setShowRolePicker(!showRolePicker); setShowNotifications(false); setShowUserMenu(false); }}
              className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: currentRoleInfo?.color }} />
              <span className="text-xs font-medium text-gray-700 hidden sm:inline">{currentRoleInfo?.label}</span>
              <ChevronDown size={14} className="text-gray-400" />
            </button>

            {showRolePicker && (
              <div className="absolute right-0 top-full mt-2 w-72 bg-white rounded-xl shadow-xl border border-gray-200 py-2 z-50">
                <p className="px-4 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">Switch Role</p>
                {USER_ROLES.map(role => (
                  <button
                    key={role.id}
                    onClick={() => { setCurrentRole(role.id); setShowRolePicker(false); }}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition-colors ${currentRole === role.id ? 'bg-blue-50' : ''}`}
                  >
                    <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: role.color }} />
                    <div className="text-left">
                      <p className="text-sm font-medium text-gray-800">{role.label}</p>
                      <p className="text-[10px] text-gray-500">{role.description}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Notifications (only for logged-in users) */}
        {user && (
          <div className="relative">
            <button
              onClick={() => { setShowNotifications(!showNotifications); setShowRolePicker(false); setShowUserMenu(false); }}
              className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Bell size={20} className="text-gray-600" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 rounded-full text-[10px] flex items-center justify-center text-white font-bold">
                  {unreadCount}
                </span>
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-xl border border-gray-200 z-50">
                <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
                  <h3 className="text-sm font-bold text-gray-800">Notifications</h3>
                  <span className="text-xs text-[#FF9933] font-medium cursor-pointer hover:underline">Mark all read</span>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {NOTIFICATIONS.map(notif => (
                    <div key={notif.id} className={`px-4 py-3 border-b border-gray-50 hover:bg-gray-50 cursor-pointer ${!notif.read ? 'bg-blue-50/50' : ''}`}>
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5 p-1.5 bg-gray-100 rounded-lg">{notifIcon(notif.type)}</div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium text-gray-800">{notif.title}</p>
                          <p className="text-xs text-gray-500 mt-0.5">{notif.message}</p>
                          <div className="flex items-center gap-1 mt-1">
                            <Clock size={10} className="text-gray-400" />
                            <span className="text-[10px] text-gray-400">{notif.time}</span>
                          </div>
                        </div>
                        {!notif.read && <div className="w-2 h-2 bg-blue-500 rounded-full mt-1.5 flex-shrink-0" />}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="px-4 py-2 text-center">
                  <span className="text-xs text-[#1F3C88] font-medium cursor-pointer hover:underline">View All Notifications</span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* User Avatar / Sign In */}
        {user ? (
          <div className="relative">
            <button
              onClick={() => { setShowUserMenu(!showUserMenu); setShowRolePicker(false); setShowNotifications(false); }}
              className="flex items-center gap-2 pl-2 pr-3 py-1.5 hover:bg-gray-50 rounded-xl transition-colors"
            >
              {profile?.avatar_url ? (
                <img src={profile.avatar_url} alt="" className="w-8 h-8 rounded-full object-cover ring-2 ring-[#FF9933]" />
              ) : (
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#1F3C88] to-[#FF9933] flex items-center justify-center ring-2 ring-[#FF9933]/30">
                  <span className="text-xs font-bold text-white">{userInitials}</span>
                </div>
              )}
              <div className="hidden sm:block text-left">
                <p className="text-xs font-semibold text-gray-800 leading-tight">{profile?.full_name || 'User'}</p>
                <p className="text-[10px] text-gray-400 leading-tight">{profile?.email || user.email}</p>
              </div>
              <ChevronDown size={14} className="text-gray-400 hidden sm:block" />
            </button>

            {showUserMenu && (
              <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-200 py-2 z-50">
                <div className="px-4 py-3 border-b border-gray-100">
                  <p className="text-sm font-bold text-gray-800">{profile?.full_name || 'User'}</p>
                  <p className="text-xs text-gray-500">{profile?.email || user.email}</p>
                  <div className="flex items-center gap-1.5 mt-1.5">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: currentRoleInfo?.color }} />
                    <span className="text-[10px] font-medium text-gray-500">{currentRoleInfo?.label}</span>
                  </div>
                </div>
                <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                  <User size={16} className="text-gray-400" />
                  My Profile
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                  <Settings size={16} className="text-gray-400" />
                  Settings
                </button>
                <div className="border-t border-gray-100 mt-1 pt-1">
                  <button
                    onClick={handleSignOut}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors"
                  >
                    <LogOut size={16} className="text-red-400" />
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <button
            onClick={() => setShowAuthModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-[#1F3C88] text-white rounded-xl text-sm font-medium hover:bg-[#162d6b] transition-colors"
          >
            <LogIn size={16} />
            <span className="hidden sm:inline">Sign In</span>
          </button>
        )}
      </div>

      {/* Click outside handler */}
      {(showRolePicker || showNotifications || showUserMenu) && (
        <div className="fixed inset-0 z-40" onClick={closeAll} />
      )}
    </header>
  );
};

export default TopBar;
