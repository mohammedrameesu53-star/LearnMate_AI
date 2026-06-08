import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Register from './pages/Register';
import VerifyEmail from './pages/VerifyEmail';
import Login from './pages/Login';
import VerifyLoginOTP from './pages/VerifyLoginOTP';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import Dashboard from './pages/Dashboard';

// Route protection wrapper
function ProtectedRoute({ children, roleRequired }) {
  const token = localStorage.getItem('access_token');
  const userRole = localStorage.getItem('user_role');

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (roleRequired && userRole !== roleRequired) {
    // If roles do not match, the Dashboard component will display an unauthorized error.
    // That gives the user a beautiful interactive option instead of a blank redirect.
  }

  return children;
}

// Home page redirect logic
function HomeRedirect() {
  const token = localStorage.getItem('access_token');
  const userRole = localStorage.getItem('user_role');

  if (token && userRole) {
    return <Navigate to={`/${userRole}`} replace />;
  }
  return <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#030712] flex flex-col">
        {/* Navbar */}
        <Navbar />

        {/* Content Routes */}
        <div className="flex-grow">
          <Routes>
            {/* Authentications */}
            <Route path="/register" element={<Register />} />
            <Route path="/verify-email" element={<VerifyEmail />} />
            <Route path="/login" element={<Login />} />
            <Route path="/verify-login" element={<VerifyLoginOTP />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />

            {/* Protected Role-Based Dashboards */}
            <Route 
              path="/admin" 
              element={
                <ProtectedRoute roleRequired="admin">
                  <Dashboard roleRequired="admin" />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/mentor" 
              element={
                <ProtectedRoute roleRequired="mentor">
                  <Dashboard roleRequired="mentor" />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/student" 
              element={
                <ProtectedRoute roleRequired="student">
                  <Dashboard roleRequired="student" />
                </ProtectedRoute>
              } 
            />

            {/* Default routing */}
            <Route path="/" element={<HomeRedirect />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}
