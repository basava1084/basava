import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Button, FeedbackAlert } from '../../components/UI';
import { Mail, Lock, User, FileText, ShieldCheck } from 'lucide-react';

export default function CaregiverAuth() {
  const { loginAs } = useApp();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("login");
  const [error, setError] = useState("");
  const [fileName, setFileName] = useState("");

  const [formData, setFormData] = useState({
    name: "", email: "", specialty: "Registered Nurse", experience: 5, certName: ""
  });

  const handleAction = (e) => {
    e.preventDefault();
    loginAs('caregiver');
    navigate('/caregiver/dashboard');
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      
      <div className="text-center space-y-2">
        <h2 className="text-xl font-black text-slate-800 tracking-tight">Caregiver Portal</h2>
        <p className="text-[11px] text-slate-450 font-semibold leading-relaxed">
          Join Care24 as a certified physical therapist, nurse or companion.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-100">
        <button
          onClick={() => setActiveTab("login")}
          className={`flex-1 pb-2.5 text-xs font-bold text-center border-b-2 cursor-pointer ${
            activeTab === "login" ? "border-slate-900 text-slate-900" : "border-transparent text-slate-400 hover:text-slate-600"
          }`}
        >
          Specialist Login
        </button>
        <button
          onClick={() => setActiveTab("register")}
          className={`flex-1 pb-2.5 text-xs font-bold text-center border-b-2 cursor-pointer ${
            activeTab === "register" ? "border-slate-900 text-slate-900" : "border-transparent text-slate-400 hover:text-slate-600"
          }`}
        >
          Apply & Register
        </button>
      </div>

      {error && <FeedbackAlert type="error" message={error} />}

      {activeTab === "login" ? (
        <form onSubmit={handleAction} className="space-y-4 text-xs font-semibold text-slate-600">
          
          <div className="space-y-1.5">
            <label className="text-[9px] uppercase font-bold text-slate-400">Professional Email</label>
            <div className="flex items-center gap-2.5 bg-slate-50 border border-slate-200/50 rounded-xl px-3.5 py-2.5 focus-within:ring-2 focus-within:ring-primary-500/20 transition-all">
              <Mail className="w-4 h-4 text-slate-400" />
              <input 
                type="email" 
                required
                placeholder="sarah.jenkins@care24.com"
                className="bg-transparent border-none text-[11px] outline-none w-full text-slate-700 font-semibold"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[9px] uppercase font-bold text-slate-400">Password</label>
            <div className="flex items-center gap-2.5 bg-slate-50 border border-slate-200/50 rounded-xl px-3.5 py-2.5 focus-within:ring-2 focus-within:ring-primary-500/20 transition-all">
              <Lock className="w-4 h-4 text-slate-400" />
              <input 
                type="password" 
                required
                placeholder="••••••••"
                className="bg-transparent border-none text-[11px] outline-none w-full text-slate-700 font-semibold"
              />
            </div>
          </div>

          <Button type="submit" size="md" className="w-full text-xs font-bold py-3 shadow-sm">
            Authenticate Specialist Account
          </Button>

        </form>
      ) : (
        <form onSubmit={handleAction} className="space-y-4 text-xs font-semibold text-slate-600">
          
          <div className="space-y-1.5">
            <label className="text-[9px] uppercase font-bold text-slate-400">Full Name</label>
            <div className="flex items-center gap-2.5 bg-slate-50 border border-slate-200/50 rounded-xl px-3.5 py-2.5 focus-within:ring-2 focus-within:ring-primary-500/20 transition-all">
              <User className="w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                placeholder="Amina Yusuf"
                className="bg-transparent border-none text-[11px] outline-none w-full text-slate-700 font-semibold"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[9px] uppercase font-bold text-slate-400">Primary Specialty</label>
              <select
                value={formData.specialty}
                onChange={(e) => setFormData({...formData, specialty: e.target.value})}
                className="w-full bg-slate-50 border border-slate-200/50 rounded-xl p-2.5 outline-none text-xs font-semibold text-slate-600 focus:ring-2 focus:ring-primary-500/20"
              >
                <option value="Registered Nurse">Registered Nurse (RN)</option>
                <option value="Physiotherapist">Physiotherapist (PT)</option>
                <option value="Geriatric Attendant">General Attendant</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-[9px] uppercase font-bold text-slate-400">Experience Years</label>
              <input 
                type="number" 
                required
                value={formData.experience}
                onChange={(e) => setFormData({...formData, experience: Number(e.target.value)})}
                className="w-full bg-slate-50 border border-slate-200/50 rounded-xl p-2.5 outline-none text-xs font-semibold text-slate-700 focus:ring-2 focus:ring-primary-500/20"
              />
            </div>
          </div>

          {/* Vetting Credentials Upload simulation */}
          <div className="space-y-2">
            <label className="text-[9px] uppercase font-bold text-slate-400">Upload Professional License (PDF, JPG)</label>
            <label className="border-2 border-dashed border-slate-250 hover:border-primary-400 p-4.5 rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-colors bg-slate-50/50 shadow-2xs">
              <FileText className="w-5.5 h-5.5 text-slate-400 mb-1" />
              <span className="text-[10px] text-slate-500 font-bold text-center">
                {fileName || "Select credential certificates..."}
              </span>
              <input 
                type="file" 
                className="hidden" 
                onChange={(e) => {
                  if (e.target.files?.[0]) setFileName(e.target.files[0].name);
                }}
              />
            </label>
          </div>

          <label className="flex gap-2 items-start text-[10px] font-semibold text-slate-450 select-none cursor-pointer">
            <input type="checkbox" required className="mt-0.5 accent-primary-500 w-3.5 h-3.5" />
            <span>I authorize Care24 to perform biometric background checks and national nursing license audits.</span>
          </label>

          <Button type="submit" size="md" className="w-full text-xs font-bold py-3 shadow-sm">
            Submit Platform Application
          </Button>

        </form>
      )}

      <div className="border-t border-slate-100 pt-4 flex justify-between text-xs font-semibold text-slate-500">
        <span>Family Account?</span>
        <Link to="/auth/login" className="text-primary-600 hover:underline font-bold">
          User Login
        </Link>
      </div>

    </div>
  );
}
