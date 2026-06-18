import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Button, FeedbackAlert } from '../../components/UI';
import { Mail, Lock, UserCheck, ShieldAlert, Key } from 'lucide-react';

export default function Login() {
  const { loginAs } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState("amanda@example.com");
  const [password, setPassword] = useState("••••••••");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please input email and password.");
      return;
    }
    loginAs('user');
    navigate('/user/dashboard');
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="space-y-2 text-center">
        <h2 className="text-xl font-black text-slate-800 tracking-tight">Welcome Back</h2>
        <p className="text-[11px] text-slate-450 font-semibold leading-relaxed">
          Log in to oversee clinical updates, daily senior progress logs, and book attendants.
        </p>
      </div>

      {error && <FeedbackAlert type="error" message={error} />}

      <form onSubmit={handleLogin} className="space-y-4 text-xs font-semibold text-slate-655">
        
        {/* Email Field */}
        <div className="space-y-1.5">
          <label className="text-[9px] uppercase font-bold text-slate-400">Email Address</label>
          <div className="flex items-center gap-2.5 bg-slate-50 border border-slate-200/50 rounded-xl px-3.5 py-2.5 focus-within:ring-2 focus-within:ring-primary-500/20 transition-all">
            <Mail className="w-4 h-4 text-slate-400" />
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="amanda@example.com" 
              className="bg-transparent border-none text-[11px] outline-none w-full text-slate-700 font-semibold"
            />
          </div>
        </div>

        {/* Password Field */}
        <div className="space-y-1.5">
          <div className="flex justify-between items-center">
            <label className="text-[9px] uppercase font-bold text-slate-400">Password</label>
            <Link to="/auth/forgot-password" className="text-[9px] text-primary-600 hover:underline">
              Forgot Password?
            </Link>
          </div>
          <div className="flex items-center gap-2.5 bg-slate-50 border border-slate-200/50 rounded-xl px-3.5 py-2.5 focus-within:ring-2 focus-within:ring-primary-500/20 transition-all">
            <Lock className="w-4 h-4 text-slate-400" />
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••" 
              className="bg-transparent border-none text-[11px] outline-none w-full text-slate-700 font-semibold"
            />
          </div>
        </div>

        <Button type="submit" size="md" className="w-full text-xs font-bold py-3 shadow-sm">
          Sign In as Family Member
        </Button>

      </form>

      {/* Alternative portal quick-links */}
      <div className="border-t border-slate-100 pt-4 space-y-3">
        <div className="flex justify-between text-xs font-semibold text-slate-500">
          <span>New to Care24?</span>
          <Link to="/auth/register" className="text-primary-655 hover:underline font-bold">
            Create Account
          </Link>
        </div>
        <div className="flex flex-col gap-2 pt-2">
          <Link to="/auth/caregiver-auth" className="w-full text-center">
            <button className="w-full py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-[9px] font-black uppercase tracking-wider text-slate-500 rounded-xl cursor-pointer transition-colors shadow-2xs">
              Specialist Attendant Portal
            </button>
          </Link>
          <Link to="/auth/admin" className="w-full text-center">
            <button className="w-full py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-[9px] font-black uppercase tracking-wider text-slate-500 rounded-xl cursor-pointer transition-colors shadow-2xs">
              Admin Control Console
            </button>
          </Link>
        </div>
      </div>

    </div>
  );
}
