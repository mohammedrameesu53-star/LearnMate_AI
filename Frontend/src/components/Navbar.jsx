import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { LogOut, User, Sparkles, BookOpen } from 'lucide-react';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  
  const token = localStorage.getItem('access_token');
  const userEmail = localStorage.getItem('user_email');
  const userRole = localStorage.getItem('user_role');

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('user_email');
    localStorage.removeItem('user_role');
    navigate('/login');
  };

  // Do not show navbar on verification and login pages if we want a clean full screen
  const isAuthPage = ['/login', '/register', '/verify-email', '/verify-login', '/forgot-password', '/reset-password'].includes(location.pathname);

  if (isAuthPage && !token) return null;

  return (
    <nav className="sticky top-0 z-50 px-6 py-4 glass-panel border-b border-white/5 shadow-lg shadow-black/20">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand */}
        <div 
          onClick={() => navigate(userRole ? `/${userRole}` : '/login')}
          className="flex items-center space-x-2.5 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-pink-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-all duration-300">
            <BookOpen className="w-5.5 h-5.5" />
          </div>
          <div>
            <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-slate-400 group-hover:text-indigo-300 transition-colors duration-300">
              LearnMate
            </span>
            <span className="text-[10px] block font-medium uppercase tracking-widest text-indigo-400/90 -mt-1 font-mono">
              AI PLATFORM
            </span>
          </div>
        </div>

        {/* Navigation Items / Actions */}
        {token ? (
          <div className="flex items-center space-x-4">
            {/* User Profile Info */}
            <div className="hidden sm:flex items-center space-x-3 px-3 py-1.5 rounded-xl bg-white/5 border border-white/5">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold text-sm">
                {userEmail ? userEmail.charAt(0).toUpperCase() : 'U'}
              </div>
              <div className="text-left">
                <p className="text-xs font-semibold text-slate-200 leading-3">{userEmail}</p>
                <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider font-mono">
                  {userRole}
                </span>
              </div>
            </div>

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-red-500/10 hover:bg-red-500/25 border border-red-500/20 text-red-300 text-sm font-semibold transition-all duration-300 cursor-pointer shadow-sm shadow-red-950/20"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden xs:inline">Sign Out</span>
            </button>
          </div>
        ) : (
          <div className="flex items-center space-x-3">
            <button
              onClick={() => navigate('/login')}
              className="text-sm font-semibold text-slate-300 hover:text-white transition-colors px-4 py-2"
            >
              Sign In
            </button>
            <button
              onClick={() => navigate('/register')}
              className="glow-btn px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-pink-600 text-white text-sm font-bold shadow-md shadow-indigo-950/30"
            >
              Get Started
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
