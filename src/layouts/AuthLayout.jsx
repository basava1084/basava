import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Activity, ShieldCheck, Heart, Users, Star } from 'lucide-react';

export default function AuthLayout() {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-slate-50/20 bg-dots">
      
      {/* Left Column: Interactive Forms */}
      <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-10 md:p-12 bg-white shadow-premium z-10 border-r border-slate-100/50">
        
        {/* Brand Logo header */}
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-slate-900 p-2 rounded-xl text-white shadow-soft">
              <Activity className="w-5 h-5 text-primary-400 stroke-[2.5]" />
            </div>
            <span className="text-md font-black text-slate-800 tracking-tight">Care24</span>
          </Link>
          <Link to="/" className="text-xs font-bold text-primary-600 hover:underline">
            Back to Website
          </Link>
        </div>

        {/* Dynamic Auth forms nested pages */}
        <div className="my-auto py-8 w-full max-w-sm mx-auto">
          <Outlet />
        </div>

        {/* Footer info */}
        <div className="text-[10px] text-slate-400 text-center sm:text-left mt-4 border-t border-slate-50 pt-4 font-semibold">
          © 2026 Care24 Inc. Securing dignity and home medical assistance globally.
        </div>

      </div>

      {/* Right Column: Premium Clinical Graphic Banner */}
      <div className="hidden lg:col-span-7 bg-slate-50/30 relative overflow-hidden flex flex-col justify-center items-center p-12">
        
        {/* Stripe-style floating visual gradients */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-200/25 rounded-full blur-[90px] -z-10 animate-pulse-subtle" />
        <div className="absolute top-1/4 right-1/4 w-[350px] h-[350px] bg-brand-100/35 rounded-full blur-[70px] -z-10" />

        <div className="max-w-md text-center space-y-8 relative z-10">
          
          {/* Main Visual Callout */}
          <div className="space-y-4">
            <span className="px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-wider text-teal-700 bg-teal-50 border border-teal-100/80 shadow-2xs inline-block">
              Clinical Vigor Assured
            </span>
            <h1 className="text-3xl xl:text-4xl font-black tracking-tight text-slate-850 leading-tight text-gradient">
              Connecting Families with Compassionate Care.
            </h1>
            <p className="text-xs text-slate-500 font-semibold leading-relaxed max-w-sm mx-auto">
              We vet every caregiver, verify nursing licenses, and compile diagnostic schedules so your elderly parents receive premier clinical attention at home.
            </p>
          </div>

          {/* Quick Stat Widgets Overlay */}
          <div className="grid grid-cols-2 gap-4">
            
            <div className="bg-white/90 backdrop-blur-sm p-4.5 rounded-2xl border border-slate-100 shadow-soft text-left hover-card-effect">
              <div className="bg-teal-50 text-teal-600 p-2 rounded-xl inline-block border border-teal-100/50 mb-3">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="text-base font-black text-slate-800 tracking-tight">100% Vetted</h4>
              <p className="text-[10px] text-slate-400 font-bold mt-1">Background checks & councils approved</p>
            </div>

            <div className="bg-white/90 backdrop-blur-sm p-4.5 rounded-2xl border border-slate-100 shadow-soft text-left hover-card-effect">
              <div className="bg-blue-50 text-blue-600 p-2 rounded-xl inline-block border border-blue-100/50 mb-3">
                <Users className="w-5 h-5" />
              </div>
              <h4 className="text-base font-black text-slate-800 tracking-tight">25,000+</h4>
              <p className="text-[10px] text-slate-400 font-bold mt-1">Families active across the nation</p>
            </div>

          </div>

          {/* Satisfied quote badge */}
          <div className="bg-white p-4.5 rounded-2xl border border-slate-150 shadow-premium text-left flex items-start gap-3.5 max-w-sm mx-auto hover-card-effect">
            <img 
              src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150" 
              alt="Testimony" 
              className="w-9 h-9 rounded-full object-cover shrink-0 ring-2 ring-slate-100"
            />
            <div className="overflow-hidden">
              <div className="flex gap-0.5 mb-1">
                {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-3 h-3 text-amber-400 fill-amber-400" />)}
              </div>
              <p className="text-[10px] text-slate-500 italic font-semibold leading-relaxed">
                "Finding Mary RN for my mother's post-rehab transition was exceptionally clean and transparent."
              </p>
              <span className="text-[9px] font-black text-slate-800 mt-1.5 block">— Dr. Amanda Sterling</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
