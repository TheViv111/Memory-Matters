import React, { createContext, useContext, useState, useEffect } from 'react';

export type UserRole = 'dr_hegde' | 'vivaan' | null;

interface AuthContextType {
  isAuthenticated: boolean;
  userRole: UserRole;
  userName: string;
  login: (password: string) => { success: boolean; message?: string };
  logout: () => void;
  isLoginModalOpen: boolean;
  openLoginModal: () => void;
  closeLoginModal: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const AUTH_STORAGE_KEY = 'mm_admin_auth_session';

// Passwords configured for admin access
const CLIENT_PASSWORD = 'hegde@memory2026';
const DEVELOPER_PASSWORD = 'vivaan@admin2026';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [userName, setUserName] = useState<string>('');
  const [isLoginModalOpen, setIsLoginModalOpen] = useState<boolean>(false);

  useEffect(() => {
    try {
      const savedSession = localStorage.getItem(AUTH_STORAGE_KEY);
      if (savedSession) {
        const parsed = JSON.parse(savedSession);
        if (parsed.isAuthenticated && parsed.userRole) {
          setIsAuthenticated(true);
          setUserRole(parsed.userRole);
          setUserName(parsed.userName || (parsed.userRole === 'dr_hegde' ? 'Dr. Soumya Hegde' : 'Vivaan (Admin)'));
        }
      }
    } catch (e) {
      console.warn('Failed to parse auth session from localStorage', e);
    }
  }, []);

  const login = (password: string): { success: boolean; message?: string } => {
    const trimmed = password.trim();

    if (trimmed === CLIENT_PASSWORD) {
      const state = {
        isAuthenticated: true,
        userRole: 'dr_hegde' as UserRole,
        userName: 'Dr. Soumya Hegde',
      };
      setIsAuthenticated(true);
      setUserRole(state.userRole);
      setUserName(state.userName);
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(state));
      setIsLoginModalOpen(false);
      return { success: true };
    }

    if (trimmed === DEVELOPER_PASSWORD) {
      const state = {
        isAuthenticated: true,
        userRole: 'vivaan' as UserRole,
        userName: 'Vivaan (Admin)',
      };
      setIsAuthenticated(true);
      setUserRole(state.userRole);
      setUserName(state.userName);
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(state));
      setIsLoginModalOpen(false);
      return { success: true };
    }

    return {
      success: false,
      message: 'Invalid password. Please check your credentials and try again.',
    };
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUserRole(null);
    setUserName('');
    localStorage.removeItem(AUTH_STORAGE_KEY);
  };

  const openLoginModal = () => setIsLoginModalOpen(true);
  const closeLoginModal = () => setIsLoginModalOpen(false);

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        userRole,
        userName,
        login,
        logout,
        isLoginModalOpen,
        openLoginModal,
        closeLoginModal,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
