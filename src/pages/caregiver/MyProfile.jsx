import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Card, Button, FeedbackAlert, Badge } from '../../components/UI';
import { ShieldCheck, Award, Heart, Edit, FileText } from 'lucide-react';

export default function MyProfile() {
  const { currentUser } = useApp();
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    bio: currentUser?.bio || "Sarah is a passionate physical therapist with over 8 years of clinical experience specializing in home-based rehabilitation for the elderly. She has successfully treated over 300 stroke recovery and knee-replacement seniors, restoring dignity through mobility.",
    rate: currentUser?.hourlyRate || 55,
    skills: ["Stroke Recovery", "Geriatric Balance", "Post-Knee Rehab", "Cardio Pulmonary Support"]
  });

  const handleSave = (e) => {
    e.preventDefault();
    setSuccess(true);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      
      {/* Header */}
      <div>
        <h1 className="text-xl md:text-2xl font-black text-slate-800 tracking-tight">Vetting & Credentials</h1>
        <p className="text-xs text-slate-400 font-semibold mt-0.5">Manage professional licenses, bio coordinates, and hourly rates</p>
      </div>

      <Card hoverEffect={false} className="space-y-6">
        
        <div className="flex items-center gap-4 pb-4 border-b border-slate-100">
          <img src={currentUser?.avatar} alt={currentUser?.name} className="w-16 h-16 rounded-2xl object-cover ring-2 ring-primary-500/10 shrink-0" />
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-slate-850">{currentUser?.name}</h3>
              <Badge status="Verified" className="text-[9px]" />
            </div>
            <span className="text-[10px] text-slate-400 font-bold block uppercase mt-0.5">{currentUser?.title}</span>
          </div>
        </div>

        {success && <FeedbackAlert type="success" message="Specialist profile and bio coordinates saved." />}

        <form onSubmit={handleSave} className="space-y-4 text-xs font-semibold text-slate-655">
          
          <div className="space-y-1.5">
            <label>Wage Payout Rate ($ / hour)</label>
            <input 
              type="number"
              value={formData.rate}
              onChange={(e) => {
                setSuccess(false);
                setFormData({...formData, rate: Number(e.target.value)});
              }}
              className="w-full bg-slate-50 border border-slate-200/60 rounded-xl p-2.5 outline-none font-semibold text-slate-700 focus:ring-2 focus:ring-primary-500/20"
            />
          </div>

          <div className="space-y-1.5">
            <label> Geriatric Professional Biography</label>
            <textarea 
              rows="4"
              value={formData.bio}
              onChange={(e) => {
                setSuccess(false);
                setFormData({...formData, bio: e.target.value});
              }}
              className="w-full bg-slate-50 border border-slate-200/60 rounded-xl p-2.5 outline-none font-semibold text-slate-700 focus:ring-2 focus:ring-primary-500/20"
            />
          </div>

          <div className="space-y-2">
            <label>Verified Platform Specialties</label>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {formData.skills.map((s, idx) => (
                <span key={idx} className="text-[10px] font-black text-teal-700 bg-teal-50 border border-teal-100 px-3 py-1 rounded-md">
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-2xl flex items-start gap-3 text-emerald-800">
            <ShieldCheck className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
            <div className="text-[10px] leading-relaxed">
              <span className="font-bold block">Biometrics Clearance Certificate Locked</span>
              <p className="text-emerald-700 mt-0.5">National background vetting check cleared on October 24, 2025.</p>
            </div>
          </div>

          <Button type="submit" size="md" className="w-full text-xs">
            Save Specialist Bio
          </Button>

        </form>

      </Card>

    </div>
  );
}
