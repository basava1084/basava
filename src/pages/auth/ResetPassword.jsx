import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button, FeedbackAlert } from '../../components/UI';
import { Lock, CheckCircle2 } from 'lucide-react';

export default function ResetPassword() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!password || !confirm) return;
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    setSuccess(true);
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-black text-slate-800 tracking-tight">Create New Password</h2>
        <p className="text-xs text-slate-400 font-semibold font-medium">Please enter and confirm your new account security credentials below.</p>
      </div>

      {success ? (
        <div className="text-center py-6 space-y-4 max-w-sm mx-auto">
          <div className="bg-emerald-50 text-emerald-600 p-3 rounded-full inline-block">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h4 className="text-sm font-bold text-slate-800">Password Updated</h4>
          <p className="text-[11px] text-slate-500 leading-relaxed font-semibold">
            Your login password was updated successfully. You can now authenticate your profile.
          </p>
          <div className="pt-2">
            <Link to="/auth/login" className="w-full block">
              <Button size="sm" className="w-full text-xs">
                Proceed to Login Gate
              </Button>
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 text-xs font-semibold text-slate-655">
          
          {error && <FeedbackAlert type="error" message={error} />}

          <div className="space-y-1.5">
            <label className="text-[10px] uppercase font-bold text-slate-400">New Password</label>
            <div className="flex items-center gap-2.5 bg-slate-50 border border-slate-200/60 rounded-xl px-3.5 py-2.5 focus-within:ring-2 focus-within:ring-primary-500/20 transition-all">
              <Lock className="w-4 h-4 text-slate-400" />
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => {
                  setError("");
                  setPassword(e.target.value);
                }}
                placeholder="••••••••"
                className="bg-transparent border-none text-xs outline-none w-full text-slate-700 font-semibold"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] uppercase font-bold text-slate-400">Confirm New Password</label>
            <div className="flex items-center gap-2.5 bg-slate-50 border border-slate-200/60 rounded-xl px-3.5 py-2.5 focus-within:ring-2 focus-within:ring-primary-500/20 transition-all">
              <Lock className="w-4 h-4 text-slate-400" />
              <input 
                type="password" 
                required
                value={confirm}
                onChange={(e) => {
                  setError("");
                  setConfirm(e.target.value);
                }}
                placeholder="••••••••"
                className="bg-transparent border-none text-xs outline-none w-full text-slate-700 font-semibold"
              />
            </div>
          </div>

          <Button type="submit" size="md" className="w-full text-xs">
            Save Security Credentials
          </Button>

        </form>
      )}

    </div>
  );
}
