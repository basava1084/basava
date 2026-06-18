import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Button, FeedbackAlert } from '../../components/UI';
import { Mail, Lock, User, Phone } from 'lucide-react';

export default function Register() {
  const { loginAs } = useApp();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", password: "", terms: false
  });
  const [error, setError] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.password) {
      setError("Please fill out all mandatory fields.");
      return;
    }
    if (!formData.terms) {
      setError("You must accept our Care Privacy Protocol.");
      return;
    }
    loginAs('user');
    navigate('/user/dashboard');
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="space-y-2 text-center">
        <h2 className="text-xl font-black text-slate-800 tracking-tight">Create Family Profile</h2>
        <p className="text-[11px] text-slate-450 font-semibold leading-relaxed">
          Start scheduling verified clinical assistance and vital checkups.
        </p>
      </div>

      {error && <FeedbackAlert type="error" message={error} />}

      <form onSubmit={handleRegister} className="space-y-4 text-xs font-semibold text-slate-655">
        
        {/* Name */}
        <div className="space-y-1.5">
          <label className="text-[9px] uppercase font-bold text-slate-400">Full Name</label>
          <div className="flex items-center gap-2.5 bg-slate-50 border border-slate-200/50 rounded-xl px-3.5 py-2.5 focus-within:ring-2 focus-within:ring-primary-500/20 transition-all">
            <User className="w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              required
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              placeholder="Amanda Sterling" 
              className="bg-transparent border-none text-[11px] outline-none w-full text-slate-700 font-semibold"
            />
          </div>
        </div>

        {/* Email */}
        <div className="space-y-1.5">
          <label className="text-[9px] uppercase font-bold text-slate-400">Email Address</label>
          <div className="flex items-center gap-2.5 bg-slate-50 border border-slate-200/50 rounded-xl px-3.5 py-2.5 focus-within:ring-2 focus-within:ring-primary-500/20 transition-all">
            <Mail className="w-4 h-4 text-slate-400" />
            <input 
              type="email" 
              required
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              placeholder="amanda@example.com" 
              className="bg-transparent border-none text-[11px] outline-none w-full text-slate-700 font-semibold"
            />
          </div>
        </div>

        {/* Phone */}
        <div className="space-y-1.5">
          <label className="text-[9px] uppercase font-bold text-slate-400">Phone Number</label>
          <div className="flex items-center gap-2.5 bg-slate-50 border border-slate-200/50 rounded-xl px-3.5 py-2.5 focus-within:ring-2 focus-within:ring-primary-500/20 transition-all">
            <Phone className="w-4 h-4 text-slate-400" />
            <input 
              type="tel" 
              required
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              placeholder="+1 (555) 432-1200" 
              className="bg-transparent border-none text-[11px] outline-none w-full text-slate-700 font-semibold"
            />
          </div>
        </div>

        {/* Password */}
        <div className="space-y-1.5">
          <label className="text-[9px] uppercase font-bold text-slate-400">Password</label>
          <div className="flex items-center gap-2.5 bg-slate-50 border border-slate-200/50 rounded-xl px-3.5 py-2.5 focus-within:ring-2 focus-within:ring-primary-500/20 transition-all">
            <Lock className="w-4 h-4 text-slate-400" />
            <input 
              type="password" 
              required
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              placeholder="••••••••" 
              className="bg-transparent border-none text-[11px] outline-none w-full text-slate-700 font-semibold"
            />
          </div>
        </div>

        {/* Terms */}
        <label className="flex gap-2.5 items-start text-[10px] font-semibold text-slate-500 select-none cursor-pointer">
          <input 
            type="checkbox" 
            checked={formData.terms}
            onChange={(e) => setFormData({...formData, terms: e.target.checked})}
            className="mt-0.5 accent-primary-500 w-3.5 h-3.5 cursor-pointer"
          />
          <span className="leading-relaxed">I authorize Care24 to log senior diagnostics and agree to the platform Privacy Protocol.</span>
        </label>

        <Button type="submit" size="md" className="w-full text-xs font-bold py-3 shadow-sm">
          Register & Create Profile
        </Button>

      </form>

      <div className="border-t border-slate-100 pt-4 flex justify-between text-xs font-semibold text-slate-500">
        <span>Already have an account?</span>
        <Link to="/auth/login" className="text-primary-600 hover:underline">
          Sign In
        </Link>
      </div>

    </div>
  );
}
