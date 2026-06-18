import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Button, FeedbackAlert } from '../../components/UI';
import { ShieldAlert, Mail, Lock } from 'lucide-react';

export default function AdminLogin() {
  const { loginAs } = useApp();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    loginAs('admin');
    navigate('/admin/dashboard');
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      
      <div className="text-center space-y-2">
        <div className="bg-rose-50 text-rose-600 p-2.5 rounded-full inline-block">
          <ShieldAlert className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-black text-slate-800 tracking-tight">Admin Console Gate</h2>
        <p className="text-xs text-slate-400 font-semibold">Verify clinical credentials, manage disputes, and oversee transactions.</p>
      </div>

      {error && <FeedbackAlert type="error" message={error} />}

      <form onSubmit={handleLogin} className="space-y-4 text-xs font-semibold text-slate-600">
        
        <div className="space-y-1.5">
          <label className="text-[10px] uppercase font-bold text-slate-400">Admin Email</label>
          <div className="flex items-center gap-2.5 bg-slate-50 border border-slate-200/60 rounded-xl px-3.5 py-2.5 focus-within:ring-2 focus-within:ring-primary-500/20 transition-all">
            <Mail className="w-4 h-4 text-slate-400" />
            <input 
              type="email" 
              required
              placeholder="admin@care24.com"
              className="bg-transparent border-none text-xs outline-none w-full text-slate-700 font-semibold"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-[10px] uppercase font-bold text-slate-400">Secure Password</label>
          <div className="flex items-center gap-2.5 bg-slate-50 border border-slate-200/60 rounded-xl px-3.5 py-2.5 focus-within:ring-2 focus-within:ring-primary-500/20 transition-all">
            <Lock className="w-4 h-4 text-slate-400" />
            <input 
              type="password" 
              required
              placeholder="••••••••"
              className="bg-transparent border-none text-xs outline-none w-full text-slate-700 font-semibold"
            />
          </div>
        </div>

        <Button type="submit" size="md" className="w-full text-xs">
          Open Platform Console
        </Button>

      </form>

      <div className="border-t border-slate-100 pt-4 flex justify-between text-xs font-semibold text-slate-500">
        <span>Regular Family Profile?</span>
        <Link to="/auth/login" className="text-primary-600 hover:underline">
          User Login
        </Link>
      </div>

    </div>
  );
}
