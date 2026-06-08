import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { 
  ShieldCheck, UserCheck, GraduationCap, 
  Terminal, ShieldAlert, Cpu, Database, 
  Activity, Users, ClipboardList, BookOpen, 
  PlayCircle, Award, CheckCircle2, AlertTriangle, 
  LogOut, Compass
} from 'lucide-react';

const API_BASE = 'http://localhost:8000/api/accounts';

export default function Dashboard({ roleRequired }) {
  const navigate = useNavigate();
  const token = localStorage.getItem('access_token');
  const userEmail = localStorage.getItem('user_email');
  const userRole = localStorage.getItem('user_role');

  const [backendMessage, setBackendMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(false);

  useEffect(() => {
    // 1. Authenticity check
    if (!token || userRole !== roleRequired) {
      setAuthError(true);
      setLoading(false);
      return;
    }

    // 2. Query matching backend endpoint
    const fetchDashboardData = async () => {
      try {
        const res = await axios.get(`${API_BASE}/${roleRequired}/`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        setBackendMessage(res.data.message);
      } catch (err) {
        console.error('Auth error calling role API:', err);
        setBackendMessage('Access forbidden: Could not verify authorization token.');
        setAuthError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [token, userRole, roleRequired]);

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('user_email');
    localStorage.removeItem('user_role');
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-73px)] flex items-center justify-center bg-grid-pattern">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-400 font-semibold">Decrypting secure environment...</p>
        </div>
      </div>
    );
  }

  if (authError) {
    return (
      <div className="min-h-[calc(100vh-73px)] flex items-center justify-center px-4 bg-grid-pattern">
        <div className="w-full max-w-md glass-card rounded-3xl p-8 text-center border-red-500/25 shadow-lg shadow-red-950/20">
          <div className="w-14 h-14 bg-red-500/10 rounded-2xl flex items-center justify-center text-red-400 mx-auto mb-5 border border-red-500/20">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-extrabold text-white mb-2">Unauthorized Access</h2>
          <p className="text-slate-400 text-sm mb-6">
            You do not have the required permissions to view the <strong>{roleRequired}</strong> dashboard.
          </p>
          <div className="flex flex-col gap-3">
            <button
              onClick={() => navigate('/login')}
              className="py-3 px-4 bg-gradient-to-r from-indigo-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white font-bold rounded-2xl transition-all duration-300 cursor-pointer shadow-md shadow-indigo-950/40"
            >
              Sign in as another user
            </button>
            <button
              onClick={() => navigate(-1)}
              className="py-3 px-4 bg-white/5 hover:bg-white/10 text-slate-300 font-semibold rounded-2xl transition-all border border-white/5 cursor-pointer"
            >
              Go Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Dashboard visuals depending on user role
  const renderDashboardDetails = () => {
    switch (roleRequired) {
      case 'admin':
        return (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* System Status */}
            <div className="glass-card p-6 rounded-2xl flex items-start space-x-4 border-indigo-500/10">
              <div className="p-3 bg-indigo-500/10 rounded-xl text-indigo-400 border border-indigo-500/20">
                <Cpu className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-slate-400 text-xs font-bold uppercase tracking-wider">Engine Status</h4>
                <p className="text-xl font-bold text-white mt-1">Active</p>
                <span className="text-[10px] text-emerald-400 font-medium flex items-center mt-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-1 animate-pulse"></span>
                  99.9% uptime
                </span>
              </div>
            </div>

            {/* Total Users */}
            <div className="glass-card p-6 rounded-2xl flex items-start space-x-4 border-indigo-500/10">
              <div className="p-3 bg-pink-500/10 rounded-xl text-pink-400 border border-pink-500/20">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-slate-400 text-xs font-bold uppercase tracking-wider">Platform Accounts</h4>
                <p className="text-xl font-bold text-white mt-1">1,208</p>
                <span className="text-[10px] text-pink-400 font-medium mt-1 block">
                  +12 new registrations today
                </span>
              </div>
            </div>

            {/* Database Connections */}
            <div className="glass-card p-6 rounded-2xl flex items-start space-x-4 border-indigo-500/10">
              <div className="p-3 bg-cyan-500/10 rounded-xl text-cyan-400 border border-cyan-500/20">
                <Database className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-slate-400 text-xs font-bold uppercase tracking-wider">Storage Engine</h4>
                <p className="text-xl font-bold text-white mt-1">PostgreSQL</p>
                <span className="text-[10px] text-cyan-400 font-medium mt-1 block">
                  Active connection verified
                </span>
              </div>
            </div>
          </div>
        );
      case 'mentor':
        return (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Active Class */}
            <div className="glass-card p-6 rounded-2xl flex items-start space-x-4">
              <div className="p-3 bg-indigo-500/10 rounded-xl text-indigo-400 border border-indigo-500/20">
                <Compass className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-slate-400 text-xs font-bold uppercase tracking-wider">Mentored Courses</h4>
                <p className="text-xl font-bold text-white mt-1">4 Enrolled</p>
                <span className="text-[10px] text-slate-400 mt-1 block">
                  Next lecture: Today at 4:00 PM
                </span>
              </div>
            </div>

            {/* Students Enrolled */}
            <div className="glass-card p-6 rounded-2xl flex items-start space-x-4">
              <div className="p-3 bg-pink-500/10 rounded-xl text-pink-400 border border-pink-500/20">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-slate-400 text-xs font-bold uppercase tracking-wider">Assigned Students</h4>
                <p className="text-xl font-bold text-white mt-1">84 Students</p>
                <span className="text-[10px] text-emerald-400 font-medium mt-1 block">
                  8 active now
                </span>
              </div>
            </div>

            {/* Submissions */}
            <div className="glass-card p-6 rounded-2xl flex items-start space-x-4">
              <div className="p-3 bg-cyan-500/10 rounded-xl text-cyan-400 border border-cyan-500/20">
                <ClipboardList className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-slate-400 text-xs font-bold uppercase tracking-wider">Tasks to Grade</h4>
                <p className="text-xl font-bold text-white mt-1">7 Pending</p>
                <span className="text-[10px] text-yellow-400 font-medium mt-1 block">
                  Requires immediate action
                </span>
              </div>
            </div>
          </div>
        );
      default: // student
        return (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Learning Progression */}
            <div className="glass-card p-6 rounded-2xl flex items-start space-x-4">
              <div className="p-3 bg-indigo-500/10 rounded-xl text-indigo-400 border border-indigo-500/20">
                <PlayCircle className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-slate-400 text-xs font-bold uppercase tracking-wider">Progress Ratio</h4>
                <p className="text-xl font-bold text-white mt-1">74% Complete</p>
                <div className="w-32 bg-white/10 rounded-full h-1.5 mt-2 overflow-hidden">
                  <div className="bg-indigo-500 h-1.5 rounded-full" style={{ width: '74%' }}></div>
                </div>
              </div>
            </div>

            {/* Courses Enrolled */}
            <div className="glass-card p-6 rounded-2xl flex items-start space-x-4">
              <div className="p-3 bg-pink-500/10 rounded-xl text-pink-400 border border-pink-500/20">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-slate-400 text-xs font-bold uppercase tracking-wider">Active Subjects</h4>
                <p className="text-xl font-bold text-white mt-1">3 Enrolled</p>
                <span className="text-[10px] text-pink-400 font-medium mt-1 block">
                  Next milestone due tomorrow
                </span>
              </div>
            </div>

            {/* Certificates */}
            <div className="glass-card p-6 rounded-2xl flex items-start space-x-4">
              <div className="p-3 bg-cyan-500/10 rounded-xl text-cyan-400 border border-cyan-500/20">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-slate-400 text-xs font-bold uppercase tracking-wider">Achievements</h4>
                <p className="text-xl font-bold text-white mt-1">2 Badges Earned</p>
                <span className="text-[10px] text-cyan-400 font-medium mt-1 block">
                  View credentials wallet
                </span>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-[calc(100vh-73px)] py-12 px-6 max-w-7xl mx-auto space-y-8 bg-grid-pattern relative">
      
      {/* Decorative Orbs */}
      <div className="absolute top-1/6 left-1/3 w-96 h-96 gradient-orb-1 rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-1/6 right-1/3 w-96 h-96 gradient-orb-2 rounded-full pointer-events-none translate-x-1/2 translate-y-1/2"></div>

      {/* Hero Welcome */}
      <div className="glass-panel p-8 md:p-10 rounded-3xl glow-indigo border-indigo-500/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
        <div className="flex items-center space-x-5">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-500 to-pink-500 flex items-center justify-center text-white shadow-xl shadow-indigo-500/25">
            {roleRequired === 'admin' ? (
              <ShieldCheck className="w-8 h-8" />
            ) : roleRequired === 'mentor' ? (
              <UserCheck className="w-8 h-8" />
            ) : (
              <GraduationCap className="w-8 h-8" />
            )}
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 font-mono">
              Dashboard / {roleRequired}
            </span>
            <h2 className="text-3xl font-extrabold text-white mt-0.5">
              Welcome, {userEmail}!
            </h2>
            <p className="text-slate-400 text-sm mt-1 max-w-lg">
              You are logged into the secure LearnMate AI environment. Select resources are listed below.
            </p>
          </div>
        </div>

        {/* Action controls */}
        <button
          onClick={handleLogout}
          className="flex items-center space-x-2 px-6 py-3.5 rounded-2xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-300 font-semibold transition-all duration-300 cursor-pointer shadow-md shadow-red-950/20 self-start md:self-auto"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out Session</span>
        </button>
      </div>

      {/* Role specific components */}
      <div className="relative z-10">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center space-x-2">
          <Activity className="w-5 h-5 text-indigo-400" />
          <span>Overview Metrics</span>
        </h3>
        {renderDashboardDetails()}
      </div>

      {/* Authenticated API endpoint check results */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Backend integration card */}
        <div className="glass-panel p-6 md:p-8 rounded-3xl border-white/5 space-y-4">
          <h3 className="text-lg font-bold text-white flex items-center space-x-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span>Backend DRF Integration</span>
          </h3>
          <p className="text-slate-400 text-sm">
            We sent an authenticated request to `GET /api/accounts/{roleRequired}/` with the bearer access token to query this message:
          </p>
          
          <div className="bg-[#0b0f19] border border-white/10 rounded-2xl p-4 flex items-center space-x-3.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-500 block font-mono">Response Payload</span>
              <span className="text-slate-200 text-sm font-semibold font-mono">{backendMessage}</span>
            </div>
          </div>
        </div>

        {/* Security / JWT inspection */}
        <div className="glass-panel p-6 md:p-8 rounded-3xl border-white/5 space-y-4">
          <h3 className="text-lg font-bold text-white flex items-center space-x-2">
            <Terminal className="w-5 h-5 text-indigo-400" />
            <span>Authentication Tokens</span>
          </h3>
          <p className="text-slate-400 text-sm">
            Inspect the active session token stored locally:
          </p>

          <div className="space-y-3 font-mono text-xs">
            <div>
              <span className="text-slate-500 block text-[10px] font-bold uppercase">Authorization Type</span>
              <span className="text-indigo-300">Bearer Token (simplejwt)</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px] font-bold uppercase">Access Token (Truncated)</span>
              <span className="text-slate-300 break-all">{token ? `${token.substring(0, 45)}...` : 'N/A'}</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px] font-bold uppercase">Role Flag</span>
              <span className="text-indigo-400 uppercase font-semibold">{userRole}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
