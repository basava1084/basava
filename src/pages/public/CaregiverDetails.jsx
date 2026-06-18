import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Button, Card, StarRating, Badge } from '../../components/UI';
import { ArrowLeft, ShieldCheck, Award, Calendar, Clock, Heart } from 'lucide-react';

export default function CaregiverDetails() {
  const { id } = useParams();
  const { caregivers } = useApp();

  const cg = caregivers.find(c => c.id === id);

  if (!cg) {
    return <Navigate to="/404" replace />;
  }

  const reviews = [
    { author: "Dr. Amanda Sterling", rating: 5, date: "May 18, 2026", comment: "Exceptional clinical care. Attentive to every detail of the diagnostic prescription." },
    { author: "Christopher Reynolds", rating: 5, date: "April 24, 2026", comment: "Punctual, gentle, and communicated nursing updates flawlessly to our family overseas." }
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 bg-dots">
      
      {/* Back link */}
      <Link to="/caregivers" className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-450 hover:text-primary-600 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Caregivers Listing
      </Link>

      {/* Main Profile Header Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: General Profile Summary */}
        <div className="lg:col-span-8 space-y-8">
          
          <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center bg-white border border-slate-100 p-6 rounded-3xl shadow-soft">
            <img 
              src={cg.avatar} 
              alt={cg.name} 
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover ring-4 ring-primary-500/10 shrink-0 mx-auto sm:mx-0"
            />
            <div className="space-y-2 text-center sm:text-left w-full overflow-hidden">
              <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-2">
                <h1 className="text-xl font-black text-slate-800 tracking-tight">{cg.name}</h1>
                <div className="flex gap-1.5">
                  {cg.verified && <ShieldCheck className="w-4.5 h-4.5 text-teal-605 fill-teal-50 shrink-0" />}
                  <Badge status={cg.status} className="text-[8px]" />
                </div>
              </div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">{cg.role}</span>
              <div className="flex items-center justify-center sm:justify-start gap-4">
                <StarRating rating={cg.rating} />
                <span className="w-1.5 h-1.5 rounded-full bg-slate-200" />
                <span className="text-xs text-slate-500 font-bold">{cg.experience} years experience</span>
              </div>
            </div>
          </div>

          {/* Biography */}
          <div className="space-y-3 pt-2">
            <h3 className="text-sm font-bold text-slate-805 tracking-tight flex items-center gap-1.5 uppercase">
              <Heart className="w-4 h-4 text-rose-500" /> Professional Bio & Care Vision
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 font-semibold leading-relaxed">
              {cg.bio}
            </p>
          </div>

          {/* Qualifications & Accreditations */}
          <div className="space-y-3.5 pt-4 border-t border-slate-100/60">
            <h3 className="text-sm font-bold text-slate-850 tracking-tight flex items-center gap-1.5 uppercase">
              <Award className="w-4 h-4 text-primary-500" /> Licences & Competency Vetting
            </h3>
            <div className="bg-slate-50 border border-slate-150 p-4.5 rounded-2xl space-y-3 text-xs font-semibold text-slate-500">
              <div className="flex items-start justify-between">
                <span>Verified Credentials</span>
                <span className="text-slate-800 font-bold text-right">{cg.qualification}</span>
              </div>
              <div className="flex items-start justify-between border-t border-slate-200/50 pt-2.5">
                <span>Active Specializations</span>
                <div className="flex flex-wrap justify-end gap-1 max-w-xs">
                  {cg.specializations.map((s, idx) => (
                    <span key={idx} className="text-[8px] font-black text-teal-700 bg-teal-50 border border-teal-100/50 px-2 py-0.5 rounded">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Vetting Checklist details */}
          <div className="space-y-4 pt-4 border-t border-slate-100/60">
            <h3 className="text-sm font-bold text-slate-800 tracking-tight">Security & Clinical Clearance Audits</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-semibold">
              <div className="border border-slate-150 p-4 rounded-2xl bg-white shadow-soft hover-card-effect">
                <ShieldCheck className="w-5.5 h-5.5 text-teal-650 mb-2.5" />
                <span className="font-bold text-slate-800 block">Identity Checked</span>
                <span className="text-[10px] text-slate-400 mt-1 block font-medium">Government database validated</span>
              </div>
              <div className="border border-slate-150 p-4 rounded-2xl bg-white shadow-soft hover-card-effect">
                <ShieldCheck className="w-5.5 h-5.5 text-teal-650 mb-2.5" />
                <span className="font-bold text-slate-800 block">Licence Check</span>
                <span className="text-[10px] text-slate-400 mt-1 block font-medium">Nursing Council cleared</span>
              </div>
              <div className="border border-slate-150 p-4 rounded-2xl bg-white shadow-soft hover-card-effect">
                <ShieldCheck className="w-5.5 h-5.5 text-teal-650 mb-2.5" />
                <span className="font-bold text-slate-800 block">Biometric Vetted</span>
                <span className="text-[10px] text-slate-400 mt-1 block font-medium">National criminal search passed</span>
              </div>
            </div>
          </div>

          {/* Review Board */}
          <div className="space-y-4 pt-4 border-t border-slate-100/60">
            <h3 className="text-sm font-bold text-slate-800 tracking-tight">Client Review Logs ({reviews.length})</h3>
            <div className="space-y-3.5">
              {reviews.map((r, i) => (
                <div key={i} className="bg-white border border-slate-100 p-4.5 rounded-2xl shadow-soft space-y-2 hover-card-effect">
                  <div className="flex justify-between items-center text-xs font-semibold text-slate-550">
                    <span className="font-bold text-slate-800">{r.author}</span>
                    <span className="text-[9px] text-slate-400">{r.date}</span>
                  </div>
                  <StarRating rating={r.rating} />
                  <p className="text-xs text-slate-500 font-semibold leading-relaxed">"{r.comment}"</p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Side: Price Card & Immediate Action */}
        <div className="lg:col-span-4 space-y-6">
          
          <Card className="bg-gradient-soft border-primary-100/60 space-y-6" hoverEffect={false}>
            <div>
              <span className="text-[9px] text-slate-400 font-bold uppercase block tracking-wider">Wage Rate</span>
              <div className="flex items-baseline gap-1 mt-2">
                <span className="text-3xl font-black text-slate-850 tracking-tight">${cg.hourlyRate}</span>
                <span className="text-xs text-slate-400 font-bold">/ Hour</span>
              </div>
            </div>

            <div className="space-y-3 text-xs text-slate-500 font-semibold">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-primary-500 shrink-0" />
                <span>{cg.availability}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary-500 shrink-0" />
                <span>Flexible hours scheduling</span>
              </div>
            </div>

            <div className="border-t border-slate-200/50 pt-4">
              <Link to="/auth/login" className="w-full block">
                <Button size="md" className="w-full text-xs font-bold py-3 shadow-sm">
                  Book {cg.name}
                </Button>
              </Link>
            </div>
          </Card>

        </div>

      </div>

    </div>
  );
}
