import React from 'react';
import { IMAGES, NAV_ITEMS, ViewType, UserRole, NOTIFICATIONS } from '@/data/lmsData';
import { useAuth } from '@/contexts/AuthContext';
import {
  LayoutDashboard, BookOpen, Monitor, Trophy, Award, Briefcase,
  Rocket, Users, BarChart3, Settings, ChevronLeft, ChevronRight,
  Bell, LogOut, Search, X, LogIn
} from 'lucide-react';

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  LayoutDashboard, BookOpen, Monitor, Trophy, Award, Briefcase,
  Rocket, Users, BarChart3, Settings,
};

interface SidebarProps {
  currentView: ViewType;
  setCurrentView: (view: ViewType) => void;
  currentRole: UserRole;
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
  mobileOpen: boolean;
  setMobileOpen: (v: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  currentView, setCurrentView, currentRole, collapsed, setCollapsed, mobileOpen, setMobileOpen
}) => {
  const { user, profile, signOut, setShowAuthModal } = useAuth();
  const filteredNav = NAV_ITEMS.filter(item => item.roles.includes(currentRole));
  const unreadCount = NOTIFICATIONS.filter(n => !n.read).length;

  const handleNav = (view: ViewType) => {
    setCurrentView(view);
    setMobileOpen(false);
  };

  const handleLogout = async () => {
    await signOut();
    setCurrentView('landing');
    setMobileOpen(false);
  };

  const displayName = profile?.full_name || user?.email?.split('@')[0] || 'Guest';
  const userInitials = profile?.full_name
    ? profile.full_name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : 'U';

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setMobileOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed top-0 left-0 h-full bg-[#0B1A3B] text-white z-50 flex flex-col
        transition-all duration-300 ease-in-out
        ${collapsed ? 'w-[72px]' : 'w-[260px]'}
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Logo */}
        <div className={`flex items-center gap-3 px-4 py-5 border-b border-white/10 ${collapsed ? 'justify-center' : ''}`}>
          <img src={IMAGES.logo} alt="AISA" className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
          {!collapsed && (
            <div className="min-w-0">
              <h1 className="text-sm font-bold tracking-wide text-white truncate">AISA</h1>
              <p className="text-[10px] text-blue-300 truncate">Atal Innovation Academy</p>
            </div>
          )}
          <button
            onClick={() => setMobileOpen(false)}
            className="lg:hidden ml-auto p-1 hover:bg-white/10 rounded"
          >
            <X size={18} />
          </button>
        </div>

        {/* Search */}
        {!collapsed && (
          <div className="px-3 py-3">
            <div className="flex items-center gap-2 bg-white/10 rounded-lg px-3 py-2">
              <Search size={14} className="text-blue-300 flex-shrink-0" />
              <input
                type="text"
                placeholder="Search..."
                className="bg-transparent text-sm text-white placeholder-blue-300/60 outline-none w-full"
              />
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-2 py-2 space-y-1">
          {filteredNav.map(item => {
            const Icon = iconMap[item.icon] || LayoutDashboard;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`
                  w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
                  transition-all duration-200 group relative
                  ${isActive
                    ? 'bg-[#FF9933] text-white shadow-lg shadow-orange-500/20'
                    : 'text-blue-200 hover:bg-white/10 hover:text-white'
                  }
                  ${collapsed ? 'justify-center' : ''}
                `}
                title={collapsed ? item.label : undefined}
              >
                <Icon className={`flex-shrink-0 ${isActive ? 'text-white' : 'text-blue-300 group-hover:text-white'}`} />
                {!collapsed && <span className="truncate">{item.label}</span>}
                {collapsed && (
                  <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50">
                    {item.label}
                  </div>
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom section */}
        <div className="border-t border-white/10 p-3 space-y-2">
          {/* Notifications */}
          <button
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-blue-200 hover:bg-white/10 hover:text-white transition-colors ${collapsed ? 'justify-center' : ''}`}
          >
            <div className="relative flex-shrink-0">
              <Bell size={18} />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[10px] flex items-center justify-center text-white font-bold">
                  {unreadCount}
                </span>
              )}
            </div>
            {!collapsed && <span>Notifications</span>}
          </button>

          {/* Collapse toggle */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className={`hidden lg:flex w-full items-center gap-3 px-3 py-2 rounded-lg text-sm text-blue-200 hover:bg-white/10 hover:text-white transition-colors ${collapsed ? 'justify-center' : ''}`}
          >
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
            {!collapsed && <span>Collapse</span>}
          </button>

          {/* User */}
          {user ? (
            <div className={`flex items-center gap-3 px-3 py-2 rounded-lg bg-white/5 ${collapsed ? 'justify-center' : ''}`}>
              {profile?.avatar_url ? (
                <img src={profile.avatar_url} alt="" className="w-8 h-8 rounded-full object-cover flex-shrink-0 ring-2 ring-[#FF9933]" />
              ) : (
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#1F3C88] to-[#FF9933] flex items-center justify-center flex-shrink-0 ring-2 ring-[#FF9933]/30">
                  <span className="text-[10px] font-bold text-white">{userInitials}</span>
                </div>
              )}
              {!collapsed && (
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-white truncate">{displayName}</p>
                  <p className="text-[10px] text-blue-300 truncate capitalize">{currentRole.replace(/_/g, ' ')}</p>
                </div>
              )}
              {!collapsed && (
                <button
                  onClick={handleLogout}
                  className="p-1 hover:bg-white/10 rounded text-blue-300 hover:text-white flex-shrink-0"
                  title="Sign Out"
                >
                  <LogOut size={14} />
                </button>
              )}
            </div>
          ) : (
            <button
              onClick={() => { setShowAuthModal(true); setMobileOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium bg-[#FF9933] text-white hover:bg-[#e88a2a] transition-colors ${collapsed ? 'justify-center' : ''}`}
            >
              <LogIn size={16} className="flex-shrink-0" />
              {!collapsed && <span>Sign In</span>}
            </button>
          )}
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
