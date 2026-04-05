import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { IMAGES, USER_ROLES, UserRole } from '@/data/lmsData';
import {
  X, Mail, Lock, Eye, EyeOff, User, Phone, Building2,
  BookOpen, ChevronRight, AlertCircle, CheckCircle2, Loader2,
  ArrowLeft
} from 'lucide-react';

// ─── Sign In / Sign Up Modal ────────────────────────────────────────────────
const AuthModal: React.FC = () => {
  const {
    showAuthModal, setShowAuthModal,
    signInWithEmail, signUpWithEmail, signInWithOAuth,
  } = useAuth();

  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [signUpSuccess, setSignUpSuccess] = useState(false);

  if (!showAuthModal) return null;

  const resetForm = () => {
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setError('');
    setShowPassword(false);
    setSignUpSuccess(false);
  };

  const switchMode = (m: 'signin' | 'signup') => {
    resetForm();
    setMode(m);
  };

  const handleClose = () => {
    resetForm();
    setShowAuthModal(false);
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) { setError('Please fill in all fields'); return; }
    setError('');
    setLoading(true);
    const { error: err } = await signInWithEmail(email, password);
    setLoading(false);
    if (err) setError(err);
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || !confirmPassword) { setError('Please fill in all fields'); return; }
    if (password.length < 6) { setError('Password must be at least 6 characters'); return; }
    if (password !== confirmPassword) { setError('Passwords do not match'); return; }
    setError('');
    setLoading(true);
    const { error: err, needsProfile } = await signUpWithEmail(email, password);
    setLoading(false);
    if (err) {
      setError(err);
    } else {
      setSignUpSuccess(true);
    }
  };

  const handleOAuth = async (provider: 'google' | 'azure') => {
    setError('');
    setLoading(true);
    const { error: err } = await signInWithOAuth(provider);
    setLoading(false);
    if (err) setError(err);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4" onClick={handleClose}>
      <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="relative bg-gradient-to-r from-[#0B1A3B] to-[#1F3C88] px-6 py-8 text-center">
          <button onClick={handleClose} className="absolute top-4 right-4 p-1.5 text-white/60 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
            <X size={18} />
          </button>
          <img src={IMAGES.logo} alt="AISA" className="w-14 h-14 rounded-xl mx-auto mb-3 object-cover shadow-lg" />
          <h2 className="text-xl font-bold text-white">
            {mode === 'signin' ? 'Welcome Back' : 'Create Account'}
          </h2>
          <p className="text-blue-200 text-sm mt-1">Atal Innovation Studio & Accelerator</p>
        </div>

        <div className="p-6">
          {signUpSuccess ? (
            <div className="text-center py-4">
              <div className="w-16 h-16 bg-green-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 size={32} className="text-green-500" />
              </div>
              <h3 className="text-lg font-bold text-[#0B1A3B]">Account Created!</h3>
              <p className="text-sm text-gray-500 mt-2 leading-relaxed">
                Please check your email to verify your account, then sign in to complete your profile setup.
              </p>
              <button
                onClick={() => switchMode('signin')}
                className="mt-6 w-full py-3 bg-[#1F3C88] text-white rounded-xl font-medium text-sm hover:bg-[#162d6b] transition-colors"
              >
                Go to Sign In
              </button>
            </div>
          ) : (
            <>
              {/* OAuth Buttons */}
              <div className="space-y-2.5 mb-5">
                <button
                  onClick={() => handleOAuth('google')}
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-3 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-colors disabled:opacity-50"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                  Continue with Google
                </button>
                <button
                  onClick={() => handleOAuth('azure')}
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-3 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-colors disabled:opacity-50"
                >
                  <svg width="18" height="18" viewBox="0 0 23 23">
                    <path fill="#f35325" d="M1 1h10v10H1z"/>
                    <path fill="#81bc06" d="M12 1h10v10H12z"/>
                    <path fill="#05a6f0" d="M1 12h10v10H1z"/>
                    <path fill="#ffba08" d="M12 12h10v10H12z"/>
                  </svg>
                  Continue with Microsoft
                </button>
              </div>

              {/* Divider */}
              <div className="flex items-center gap-3 mb-5">
                <div className="flex-1 h-px bg-gray-200" />
                <span className="text-xs text-gray-400 font-medium">or use email</span>
                <div className="flex-1 h-px bg-gray-200" />
              </div>

              {/* Error */}
              {error && (
                <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl mb-4">
                  <AlertCircle size={16} className="text-red-500 flex-shrink-0" />
                  <p className="text-xs text-red-700">{error}</p>
                </div>
              )}

              {/* Form */}
              <form onSubmit={mode === 'signin' ? handleSignIn : handleSignUp} className="space-y-3.5">
                <div>
                  <label className="text-xs font-medium text-gray-600 mb-1 block">Email Address</label>
                  <div className="relative">
                    <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#1F3C88] focus:ring-2 focus:ring-[#1F3C88]/10 transition-all"
                      autoComplete="email"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-medium text-gray-600 mb-1 block">Password</label>
                  <div className="relative">
                    <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      placeholder={mode === 'signup' ? 'Min. 6 characters' : 'Enter password'}
                      className="w-full pl-10 pr-10 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#1F3C88] focus:ring-2 focus:ring-[#1F3C88]/10 transition-all"
                      autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                    />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                {mode === 'signup' && (
                  <div>
                    <label className="text-xs font-medium text-gray-600 mb-1 block">Confirm Password</label>
                    <div className="relative">
                      <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="password"
                        value={confirmPassword}
                        onChange={e => setConfirmPassword(e.target.value)}
                        placeholder="Re-enter password"
                        className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#1F3C88] focus:ring-2 focus:ring-[#1F3C88]/10 transition-all"
                        autoComplete="new-password"
                      />
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 bg-[#FF9933] text-white rounded-xl font-bold text-sm hover:bg-[#e88a2a] transition-colors shadow-lg shadow-orange-500/20 disabled:opacity-60 flex items-center justify-center gap-2"
                >
                  {loading && <Loader2 size={16} className="animate-spin" />}
                  {mode === 'signin' ? 'Sign In' : 'Create Account'}
                </button>
              </form>

              {/* Switch mode */}
              <p className="text-center text-xs text-gray-500 mt-5">
                {mode === 'signin' ? "Don't have an account?" : 'Already have an account?'}{' '}
                <button
                  onClick={() => switchMode(mode === 'signin' ? 'signup' : 'signin')}
                  className="text-[#1F3C88] font-bold hover:underline"
                >
                  {mode === 'signin' ? 'Sign Up' : 'Sign In'}
                </button>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

// ─── Profile Setup Modal ────────────────────────────────────────────────────
export const ProfileSetupModal: React.FC = () => {
  const { user, showProfileSetup, setShowProfileSetup, createProfile, signOut } = useAuth();
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedRole, setSelectedRole] = useState<UserRole>('student');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [department, setDepartment] = useState('');
  const [program, setProgram] = useState('');
  const [bio, setBio] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!showProfileSetup || !user) return null;

  const registrableRoles = USER_ROLES.filter(r =>
    ['student', 'faculty', 'startup_founder', 'industry_mentor'].includes(r.id)
  );

  const handleSubmit = async () => {
    if (!fullName.trim()) { setError('Full name is required'); return; }
    setError('');
    setLoading(true);
    const { error: err } = await createProfile({
      full_name: fullName.trim(),
      phone,
      role: selectedRole,
      department,
      program,
      bio,
    });
    setLoading(false);
    if (err) setError(err);
  };

  const handleCancel = async () => {
    await signOut();
    setShowProfileSetup(false);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#0B1A3B] to-[#1F3C88] px-6 py-6 text-center">
          <img src={IMAGES.logo} alt="AISA" className="w-12 h-12 rounded-xl mx-auto mb-2 object-cover" />
          <h2 className="text-lg font-bold text-white">Complete Your Profile</h2>
          <p className="text-blue-200 text-xs mt-1">Step {step} of 2 — {step === 1 ? 'Select Your Role' : 'Profile Details'}</p>
          {/* Progress bar */}
          <div className="flex gap-2 mt-4 px-8">
            <div className={`flex-1 h-1 rounded-full ${step >= 1 ? 'bg-[#FF9933]' : 'bg-white/20'}`} />
            <div className={`flex-1 h-1 rounded-full ${step >= 2 ? 'bg-[#FF9933]' : 'bg-white/20'}`} />
          </div>
        </div>

        <div className="p-6">
          {error && (
            <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl mb-4">
              <AlertCircle size={16} className="text-red-500 flex-shrink-0" />
              <p className="text-xs text-red-700">{error}</p>
            </div>
          )}

          {/* Step 1: Role Selection */}
          {step === 1 && (
            <div className="space-y-3">
              <p className="text-sm text-gray-600 mb-4">Choose the role that best describes you:</p>
              {registrableRoles.map(role => (
                <button
                  key={role.id}
                  onClick={() => setSelectedRole(role.id)}
                  className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left ${
                    selectedRole === role.id
                      ? 'border-[#1F3C88] bg-blue-50/50 shadow-md'
                      : 'border-gray-100 hover:border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: role.color + '18' }}
                  >
                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: role.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-gray-800">{role.label}</p>
                    <p className="text-xs text-gray-500">{role.description}</p>
                  </div>
                  {selectedRole === role.id && (
                    <CheckCircle2 size={20} className="text-[#1F3C88] flex-shrink-0" />
                  )}
                </button>
              ))}
              <div className="flex gap-3 mt-6">
                <button
                  onClick={handleCancel}
                  className="flex-1 py-2.5 bg-gray-100 text-gray-600 rounded-xl text-sm font-medium hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => setStep(2)}
                  className="flex-1 py-2.5 bg-[#1F3C88] text-white rounded-xl text-sm font-bold hover:bg-[#162d6b] transition-colors flex items-center justify-center gap-2"
                >
                  Continue <ChevronRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Profile Details */}
          {step === 2 && (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-medium text-gray-600 mb-1 block">Full Name *</label>
                <div className="relative">
                  <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={fullName}
                    onChange={e => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#1F3C88] focus:ring-2 focus:ring-[#1F3C88]/10"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-gray-600 mb-1 block">Phone Number</label>
                <div className="relative">
                  <Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#1F3C88] focus:ring-2 focus:ring-[#1F3C88]/10"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-gray-600 mb-1 block">Department / BUH</label>
                  <select
                    value={department}
                    onChange={e => setDepartment(e.target.value)}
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
                  <select
                    value={program}
                    onChange={e => setProgram(e.target.value)}
                    className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#1F3C88]"
                  >
                    <option value="">Select</option>
                    <option value="Diploma in Virtual Production">Diploma in Virtual Production</option>
                    <option value="Diploma in Motion Capture">Diploma in Motion Capture</option>
                    <option value="Diploma in XR Development">Diploma in XR Development</option>
                    <option value="Diploma in 3D Art">Diploma in 3D Art</option>
                    <option value="Certification in AI Creative Tech">Cert. in AI Creative Tech</option>
                    <option value="Certification in Post-Production">Cert. in Post-Production</option>
                    <option value="Game Design Bootcamp">Game Design Bootcamp</option>
                    <option value="Faculty Development">Faculty Development</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-gray-600 mb-1 block">Short Bio</label>
                <textarea
                  value={bio}
                  onChange={e => setBio(e.target.value)}
                  rows={2}
                  placeholder="Tell us about yourself..."
                  className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#1F3C88] resize-none"
                />
              </div>

              <div className="flex gap-3 mt-2">
                <button
                  onClick={() => { setStep(1); setError(''); }}
                  className="flex items-center justify-center gap-1.5 flex-1 py-2.5 bg-gray-100 text-gray-600 rounded-xl text-sm font-medium hover:bg-gray-200 transition-colors"
                >
                  <ArrowLeft size={14} /> Back
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={loading || !fullName.trim()}
                  className="flex-1 py-2.5 bg-[#FF9933] text-white rounded-xl text-sm font-bold hover:bg-[#e88a2a] transition-colors shadow-lg shadow-orange-500/20 disabled:opacity-60 flex items-center justify-center gap-2"
                >
                  {loading && <Loader2 size={16} className="animate-spin" />}
                  Complete Setup
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
