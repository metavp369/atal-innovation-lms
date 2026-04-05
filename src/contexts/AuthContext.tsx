import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import type { UserRole } from '@/data/lmsData';

export interface UserProfile {
  id: string;
  auth_id: string;
  email: string;
  full_name: string;
  phone: string;
  role: UserRole;
  department: string;
  program: string;
  bio: string;
  avatar_url: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

interface AuthContextType {
  user: any | null;
  profile: UserProfile | null;
  loading: boolean;
  signInWithEmail: (email: string, password: string) => Promise<{ error: string | null }>;
  signUpWithEmail: (email: string, password: string) => Promise<{ error: string | null; needsProfile: boolean }>;
  signInWithOAuth: (provider: 'google' | 'azure') => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
  createProfile: (data: Partial<UserProfile>) => Promise<{ error: string | null }>;
  updateProfile: (data: Partial<UserProfile>) => Promise<{ error: string | null }>;
  showAuthModal: boolean;
  setShowAuthModal: (v: boolean) => void;
  showProfileSetup: boolean;
  setShowProfileSetup: (v: boolean) => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  profile: null,
  loading: true,
  signInWithEmail: async () => ({ error: null }),
  signUpWithEmail: async () => ({ error: null, needsProfile: false }),
  signInWithOAuth: async () => ({ error: null }),
  signOut: async () => {},
  createProfile: async () => ({ error: null }),
  updateProfile: async () => ({ error: null }),
  showAuthModal: false,
  setShowAuthModal: () => {},
  showProfileSetup: false,
  setShowProfileSetup: () => {},
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<any | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showProfileSetup, setShowProfileSetup] = useState(false);

  const fetchProfile = useCallback(async (authId: string, email: string) => {
    try {
      const { data, error } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('auth_id', authId)
        .maybeSingle();

      if (error) {
        console.error('Error fetching profile:', error);
        return null;
      }

      if (data) {
        setProfile(data as UserProfile);
        return data as UserProfile;
      }

      // No profile found - check by email
      const { data: emailData } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('email', email)
        .maybeSingle();

      if (emailData) {
        // Link existing profile to auth
        await supabase
          .from('user_profiles')
          .update({ auth_id: authId })
          .eq('id', emailData.id);
        setProfile(emailData as UserProfile);
        return emailData as UserProfile;
      }

      return null;
    } catch (err) {
      console.error('Profile fetch error:', err);
      return null;
    }
  }, []);

  // Initialize auth state
  useEffect(() => {
    const initAuth = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user) {
          setUser(session.user);
          const prof = await fetchProfile(session.user.id, session.user.email || '');
          if (!prof) {
            setShowProfileSetup(true);
          }
        }
      } catch (err) {
        console.error('Auth init error:', err);
      } finally {
        setLoading(false);
      }
    };

    initAuth();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === 'SIGNED_IN' && session?.user) {
        setUser(session.user);
        const prof = await fetchProfile(session.user.id, session.user.email || '');
        if (!prof) {
          setShowProfileSetup(true);
        }
        setShowAuthModal(false);
      } else if (event === 'SIGNED_OUT') {
        setUser(null);
        setProfile(null);
        setShowProfileSetup(false);
      }
    });

    return () => subscription.unsubscribe();
  }, [fetchProfile]);

  const signInWithEmail = async (email: string, password: string) => {
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) return { error: error.message };
      return { error: null };
    } catch (err: any) {
      return { error: err.message || 'Sign in failed' };
    }
  };

  const signUpWithEmail = async (email: string, password: string) => {
    try {
      const { data, error } = await supabase.auth.signUp({ email, password });
      if (error) return { error: error.message, needsProfile: false };
      if (data.user) {
        setUser(data.user);
        return { error: null, needsProfile: true };
      }
      return { error: null, needsProfile: false };
    } catch (err: any) {
      return { error: err.message || 'Sign up failed', needsProfile: false };
    }
  };

  const signInWithOAuth = async (provider: 'google' | 'azure') => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: window.location.origin,
        },
      });
      if (error) return { error: error.message };
      return { error: null };
    } catch (err: any) {
      return { error: err.message || 'OAuth sign in failed' };
    }
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setProfile(null);
  };

  const createProfile = async (data: Partial<UserProfile>) => {
    if (!user) return { error: 'Not authenticated' };
    try {
      const profileData = {
        auth_id: user.id,
        email: user.email || data.email || '',
        full_name: data.full_name || '',
        phone: data.phone || '',
        role: data.role || 'student',
        department: data.department || '',
        program: data.program || '',
        bio: data.bio || '',
        avatar_url: data.avatar_url || '',
        is_active: true,
      };

      const { data: inserted, error } = await supabase
        .from('user_profiles')
        .insert(profileData)
        .select()
        .single();

      if (error) return { error: error.message };
      setProfile(inserted as UserProfile);
      setShowProfileSetup(false);
      return { error: null };
    } catch (err: any) {
      return { error: err.message || 'Profile creation failed' };
    }
  };

  const updateProfile = async (data: Partial<UserProfile>) => {
    if (!profile) return { error: 'No profile found' };
    try {
      const { data: updated, error } = await supabase
        .from('user_profiles')
        .update({ ...data, updated_at: new Date().toISOString() })
        .eq('id', profile.id)
        .select()
        .single();

      if (error) return { error: error.message };
      setProfile(updated as UserProfile);
      return { error: null };
    } catch (err: any) {
      return { error: err.message || 'Profile update failed' };
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        loading,
        signInWithEmail,
        signUpWithEmail,
        signInWithOAuth,
        signOut,
        createProfile,
        updateProfile,
        showAuthModal,
        setShowAuthModal,
        showProfileSetup,
        setShowProfileSetup,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
