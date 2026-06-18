import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button, FeedbackAlert } from '../../components/UI';
import { Mail, CheckCircle2, ArrowLeft } from 'lucide-react';

export default function ForgotPassword() {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-black text-slate-800 tracking-tight">Recover Credentials</h2>
        <p className="text-xs text-slate-400 font-semibold font-medium">Enter your registered email below to receive a security recovery link.</p>
      </div>

      {submitted ? (
        <div className="text-center py-6 space-y-4 max-w-sm mx-auto">
          <div className="bg-emerald-50 text-emerald-600 p-3 rounded-full inline-block">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h4 className="text-sm font-bold text-slate-800">Recovery Link Dispatched</h4>
          <p className="text-[11px] text-slate-500 leading-relaxed font-semibold">
            We sent a secure token to <span className="text-slate-800">{email}</span>. Click the link in your email to create a new password.
          </p>
          <div className="flex flex-col gap-2 pt-2">
            <Link to="/auth/reset-password">
              <Button size="sm" className="w-full text-xs">
                Go to Reset Screen (Simulator)
              </Button>
            </Link>
            <Link to="/auth/login" className="text-xs font-bold text-slate-400 hover:text-slate-650">
              Return to Login
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 text-xs font-semibold text-slate-600">
          
          <div className="space-y-1.5">
            <label className="text-[10px] uppercase font-bold text-slate-400">Your Email Address</label>
            <div className="flex items-center gap-2.5 bg-slate-50 border border-slate-200/60 rounded-xl px-3.5 py-2.5 focus-within:ring-2 focus-within:ring-primary-500/20 transition-all">
              <Mail className="w-4 h-4 text-slate-400" />
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="amanda@example.com"
                className="bg-transparent border-none text-xs outline-none w-full text-slate-700 font-semibold"
              />
            </div>
          </div>

          <Button type="submit" size="md" className="w-full text-xs">
            Send Reset Instructions
          </Button>

          <div className="text-center pt-2">
            <Link to="/auth/login" className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-650 transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to Login
            </Link>
          </div>

        </form>
      )}

    </div>
  );
}
