import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import axios from 'axios';
import { Mail, CheckCircle2, ArrowRight, Loader2, RefreshCw } from 'lucide-react';

const API_BASE = 'http://localhost:8000/api/accounts';

export default function VerifyEmail() {
  const navigate = useNavigate();
  const location = useLocation();
  const initialEmail = location.state?.email || '';

  const [email, setEmail] = useState(initialEmail);
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  
  // Timer for Resend OTP (60s countdown)
  const [timer, setTimer] = useState(0);

  const inputRefs = useRef([]);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer(t => t - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  // Autofocus first input field on load
  useEffect(() => {
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);

  const handleOtpChange = (index, value) => {
    if (isNaN(value)) return; // Only allow numbers
    
    const newOtp = [...otp];
    newOtp[index] = value.substring(value.length - 1); // Get last typed char
    setOtp(newOtp);
    setError('');

    // Auto-focus next field
    if (value && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (index, e) => {
    // Backspace to focus previous field
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData('text').trim();
    if (/^\d{6}$/.test(pasteData)) {
      const newOtp = pasteData.split('');
      setOtp(newOtp);
      inputRefs.current[5].focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fullOtp = otp.join('');
    if (!email) {
      setError('Please provide your email address.');
      return;
    }
    if (fullOtp.length !== 6) {
      setError('Please enter all 6 digits of the OTP.');
      return;
    }

    setLoading(true);
    setError('');
    setSuccessMsg('');

    try {
      await axios.post(`${API_BASE}/verify-otp/`, {
        email: email,
        otp: fullOtp,
      });
      setSuccessMsg('Email verified successfully! Redirecting...');
      setTimeout(() => {
        navigate('/login', { state: { email: email } });
      }, 2000);
    } catch (err) {
      console.error(err);
      if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError('Verification failed. Invalid OTP or user not found.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (!email) {
      setError('Please input your email address first.');
      return;
    }

    setResending(true);
    setError('');
    setSuccessMsg('');

    try {
      await axios.post(`${API_BASE}/send-otp/`, { email: email });
      setSuccessMsg('A new OTP has been sent to your email.');
      setTimer(60); // Start 60-second cooldown
    } catch (err) {
      if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError('Failed to send OTP. Please check your email.');
      }
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-73px)] flex items-center justify-center px-4 py-12 overflow-hidden bg-grid-pattern">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 gradient-orb-1 rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 gradient-orb-2 rounded-full pointer-events-none translate-x-1/2 translate-y-1/2"></div>

      <div className="w-full max-w-md z-10">
        <div className="text-center mb-8">
          <div className="inline-flex w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-500 to-pink-500 items-center justify-center text-white shadow-xl shadow-indigo-500/20 mb-4">
            <Mail className="w-7 h-7" />
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white mb-2">
            Verify your email
          </h1>
          <p className="text-slate-400 text-sm">
            We sent a 6-digit confirmation code to your inbox.
          </p>
        </div>

        <div className="glass-card rounded-3xl p-8 glow-indigo">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-300 text-sm font-medium">
                {error}
              </div>
            )}
            {successMsg && (
              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-sm font-medium flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                <span>{successMsg}</span>
              </div>
            )}

            {/* Email Address Input (if not passed in state, show field) */}
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-slate-300 mb-2">
                Verify Email Address
              </label>
              <input
                type="email"
                name="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. name@example.com"
                required
                className="w-full px-4 py-3 bg-[#0f172a]/50 border border-white/10 rounded-2xl text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all duration-300"
              />
            </div>

            {/* OTP Grid */}
            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2 text-center">
                Enter 6-Digit Code
              </label>
              <div className="flex justify-between gap-2" onPaste={handlePaste}>
                {otp.map((digit, idx) => (
                  <input
                    key={idx}
                    ref={(el) => (inputRefs.current[idx] = el)}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(idx, e)}
                    className="w-12 h-14 bg-[#0f172a]/65 border border-white/10 rounded-xl text-center text-xl font-bold text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all duration-300 otp-active"
                  />
                ))}
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading || successMsg.includes('Redirecting')}
              className="glow-btn w-full py-3.5 px-4 bg-gradient-to-r from-indigo-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 rounded-2xl text-white text-base font-bold flex items-center justify-center space-x-2 transition-all duration-300 cursor-pointer shadow-lg shadow-indigo-950/40 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Verifying...</span>
                </>
              ) : (
                <>
                  <span>Verify Email</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>

          {/* Resend Action */}
          <div className="mt-8 text-center border-t border-white/5 pt-6 flex flex-col items-center justify-center space-y-2">
            <span className="text-slate-400 text-sm">Didn't receive the code?</span>
            <button
              onClick={handleResend}
              disabled={resending || timer > 0}
              className="flex items-center space-x-2 text-indigo-400 hover:text-indigo-300 font-semibold transition-colors duration-250 text-sm cursor-pointer disabled:text-slate-500 disabled:cursor-not-allowed"
            >
              {resending ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <RefreshCw className="w-4 h-4" />
              )}
              <span>{timer > 0 ? `Resend OTP in ${timer}s` : 'Resend OTP'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
