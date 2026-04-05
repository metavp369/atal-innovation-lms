import React, { useState, useEffect } from 'react';
import { IMAGES, UserRole } from '@/data/lmsData';
import { useAuth } from '@/contexts/AuthContext';
import {
  User, Shield, Bell, Lock,
  Save, CheckCircle2, Eye, EyeOff, Loader2
} from 'lucide-react';

interface SettingsPageProps {
  currentRole: UserRole;
}

const SettingsPage: React.FC<SettingsPageProps> = ({ currentRole }) => {
  const { user, profile, updateProfile } = useAuth();
  const [activeSection, setActiveSection] = useState('profile');
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [profileData, setProfileData] = useState({
    full_name: '',
    email: '',
    phone: '',
    department: '',
    program: '',
    bio: '',
  });
  const [notifications, setNotifications] = useState({
    email: true, push: true, assignments: true, grades: true, studio: true, announcements: false,
  });

  // Load profile data
  useEffect(() => {
    if (profile) {
      setProfileData({
        full_name: profile.full_name || '',
        email: profile.email || user?.email || '',
        phone: profile.phone || '',
        department: profile.department || '',
        program: profile.program || '',
        bio: profile.bio || '',
      });
    } else if (user) {
      setProfileData(prev => ({ ...prev, email: user.email || '' }));
    }
  }, [profile, user]);

  const handleSave = async () => {
    setSaving(true);
    const { error } = await updateProfile({
      full_name: profileData.full_name,
      phone: profileData.phone,
      department: profileData.department,
      program: profileData.program,
      bio: profileData.bio,
    });
    setSaving(false);
    if (!error) {
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    }
  };

  const handleNotifSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const sections = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ];

  const userInitials = profile?.full_name
    ? profile.full_name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : 'U';

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="bg-white rounded-xl border border-gray-100 p-4 h-fit">
          <div className="space-y-1">
            {sections.map(section => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  activeSection === section.id ? 'bg-[#1F3C88] text-white' : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <section.icon size={16} />
                {section.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-3 space-y-6">
          {activeSection === 'profile' && (
            <div className="bg-white rounded-xl border border-gray-100 p-6 space-y-6">
              <h3 className="text-lg font-bold text-[#0B1A3B]">Profile Settings</h3>
              <div className="flex items-center gap-4">
                {profile?.avatar_url ? (
                  <img src={profile.avatar_url} alt="" className="w-20 h-20 rounded-xl object-cover" />
                ) : (
                  <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-[#1F3C88] to-[#FF9933] flex items-center justify-center">
                    <span className="text-2xl font-bold text-white">{userInitials}</span>
                  </div>
                )}
                <div>
                  <button className="px-4 py-2 bg-[#1F3C88] text-white rounded-lg text-xs font-medium hover:bg-[#162d6b] transition-colors">
                    Change Photo
                  </button>
                  <p className="text-[10px] text-gray-400 mt-1">JPG, PNG. Max 5MB.</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-gray-600 mb-1 block">Full Name</label>
                  <input
                    type="text"
                    value={profileData.full_name}
                    onChange={(e) => setProfileData(prev => ({ ...prev, full_name: e.target.value }))}
                    className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#1F3C88]"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-600 mb-1 block">Email</label>
                  <input
                    type="email"
                    value={profileData.email}
                    disabled
                    className="w-full px-3 py-2.5 bg-gray-100 border border-gray-200 rounded-xl text-sm text-gray-500 cursor-not-allowed"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-600 mb-1 block">Phone</label>
                  <input
                    type="text"
                    value={profileData.phone}
                    onChange={(e) => setProfileData(prev => ({ ...prev, phone: e.target.value }))}
                    className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#1F3C88]"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-600 mb-1 block">Department</label>
                  <select
                    value={profileData.department}
                    onChange={(e) => setProfileData(prev => ({ ...prev, department: e.target.value }))}
                    className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#1F3C88]"
                  >
                    <option value="">Select</option>
                    <option value="AVGC">AVGC</option>
                    <option value="XR">XR</option>
                    <option value="Media">Media</option>
                    <option value="Tech">Tech</option>
                    <option value="General">General</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-600 mb-1 block">Program</label>
                  <input
                    type="text"
                    value={profileData.program}
                    onChange={(e) => setProfileData(prev => ({ ...prev, program: e.target.value }))}
                    className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#1F3C88]"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-600 mb-1 block">Role</label>
                  <input
                    type="text"
                    value={currentRole.replace(/_/g, ' ')}
                    disabled
                    className="w-full px-3 py-2.5 bg-gray-100 border border-gray-200 rounded-xl text-sm text-gray-500 capitalize cursor-not-allowed"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="text-xs font-medium text-gray-600 mb-1 block">Bio</label>
                  <textarea
                    value={profileData.bio}
                    onChange={(e) => setProfileData(prev => ({ ...prev, bio: e.target.value }))}
                    rows={3}
                    className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#1F3C88] resize-none"
                  />
                </div>
              </div>
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex items-center gap-2 px-6 py-2.5 bg-[#FF9933] text-white rounded-xl text-sm font-medium hover:bg-[#e88a2a] transition-colors disabled:opacity-60"
              >
                {saving ? <Loader2 size={16} className="animate-spin" /> : saved ? <CheckCircle2 size={16} /> : <Save size={16} />}
                {saved ? 'Saved!' : saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          )}

          {activeSection === 'security' && (
            <div className="bg-white rounded-xl border border-gray-100 p-6 space-y-6">
              <h3 className="text-lg font-bold text-[#0B1A3B]">Security Settings</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-medium text-gray-600 mb-1 block">Current Password</label>
                  <div className="relative">
                    <input type={showPassword ? 'text' : 'password'} placeholder="Enter current password" className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#1F3C88] pr-10" />
                    <button onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-600 mb-1 block">New Password</label>
                  <input type="password" placeholder="Enter new password" className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#1F3C88]" />
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-600 mb-1 block">Confirm Password</label>
                  <input type="password" placeholder="Confirm new password" className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#1F3C88]" />
                </div>
              </div>
              <div className="border-t border-gray-100 pt-4">
                <h4 className="text-sm font-bold text-[#0B1A3B] mb-3">Two-Factor Authentication</h4>
                <div className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-xl">
                  <div className="flex items-center gap-3">
                    <Lock size={18} className="text-green-600" />
                    <div>
                      <p className="text-sm font-medium text-green-800">2FA Enabled</p>
                      <p className="text-xs text-green-600">Using authenticator app</p>
                    </div>
                  </div>
                  <button className="text-xs text-green-700 font-medium hover:underline">Manage</button>
                </div>
              </div>
              <div className="border-t border-gray-100 pt-4">
                <h4 className="text-sm font-bold text-[#0B1A3B] mb-2">Active Sessions</h4>
                <p className="text-xs text-gray-500 mb-3">You are currently signed in as <span className="font-medium text-gray-700">{user?.email || 'Unknown'}</span></p>
                <div className="p-3 bg-gray-50 rounded-xl flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-gray-700">Current Session</p>
                    <p className="text-[10px] text-gray-400">Browser · Active now</p>
                  </div>
                  <span className="text-[10px] bg-green-50 text-green-700 px-2 py-0.5 rounded-full font-bold">Active</span>
                </div>
              </div>
              <button className="flex items-center gap-2 px-6 py-2.5 bg-[#FF9933] text-white rounded-xl text-sm font-medium hover:bg-[#e88a2a] transition-colors">
                <Save size={16} /> Update Security
              </button>
            </div>
          )}

          {activeSection === 'notifications' && (
            <div className="bg-white rounded-xl border border-gray-100 p-6 space-y-6">
              <h3 className="text-lg font-bold text-[#0B1A3B]">Notification Preferences</h3>
              <div className="space-y-4">
                {Object.entries(notifications).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between py-3 border-b border-gray-50">
                    <div>
                      <p className="text-sm font-medium text-gray-800 capitalize">{key.replace(/([A-Z])/g, ' $1')}</p>
                      <p className="text-xs text-gray-400">Receive {key} notifications</p>
                    </div>
                    <button
                      onClick={() => setNotifications(prev => ({ ...prev, [key]: !value }))}
                      className={`w-10 h-6 rounded-full transition-colors ${value ? 'bg-[#1F3C88]' : 'bg-gray-300'}`}
                    >
                      <div className={`w-4 h-4 bg-white rounded-full transition-transform mx-1 ${value ? 'translate-x-4' : ''}`} />
                    </button>
                  </div>
                ))}
              </div>
              <button onClick={handleNotifSave} className="flex items-center gap-2 px-6 py-2.5 bg-[#FF9933] text-white rounded-xl text-sm font-medium hover:bg-[#e88a2a] transition-colors">
                {saved ? <><CheckCircle2 size={16} /> Saved!</> : <><Save size={16} /> Save Preferences</>}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
