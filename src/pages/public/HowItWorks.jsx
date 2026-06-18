import React from 'react';
import { Card, Button } from '../../components/UI';
import { ShieldCheck, UserPlus, Calendar, Clipboard, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function HowItWorks() {
  const steps = [
    { num: "01", title: "Create Your Account", desc: "Register your family profile and enter basic contact parameters in under 2 minutes.", icon: UserPlus },
    { num: "02", title: "Complete Senior Profile", desc: "Log active medical diagnoses, prescription medications, transfer restrictions, and emergency lists.", icon: Clipboard },
    { num: "03", title: "Browse & Match Staff", desc: "Select certified nurses or companions in your area, and secure your hours.", icon: Calendar },
    { num: "04", title: "Oversee Care Logs", desc: "Track shift completions, accept notifications, and read detailed clinical notes from anywhere.", icon: Activity }
  ];

  return (
    <div className="space-y-16 pb-16 pt-8 bg-dots">
      
      {/* Title */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="px-3.5 py-1 bg-primary-50 border border-primary-100/50 text-[9px] font-black uppercase text-primary-700 rounded-full inline-block">
          System Journey
        </span>
        <h1 className="text-3xl md:text-5xl font-black text-slate-800 tracking-tight text-gradient">
          Simple, Secure Home Care Placements
        </h1>
        <p className="text-xs sm:text-sm text-slate-450 font-semibold max-w-xl mx-auto">
          We’ve re-engineered home nursing placements to focus on rigid safety protocols and complete client clarity.
        </p>
      </section>

      {/* Steps List */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, idx) => {
            const Icon = s.icon;
            return (
              <Card key={idx} className="relative flex flex-col justify-between" hoverEffect={true}>
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <div className="bg-primary-50/50 text-primary-655 p-3 rounded-2xl border border-primary-100/50 shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-2xl font-black text-primary-600/20 font-mono tracking-tight">{s.num}</span>
                  </div>
                  <h3 className="text-xs font-bold text-slate-800 tracking-tight mt-4 uppercase">{s.title}</h3>
                  <p className="text-[11px] text-slate-500 font-semibold leading-relaxed">{s.desc}</p>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Assurance details */}
      <section className="bg-slate-950 text-slate-350 py-16 border-t border-b border-slate-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-6">
            <span className="text-[9px] font-black uppercase text-teal-400 tracking-wider">Quality Audits</span>
            <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight leading-tight">Our 100% Replacement Guarantee</h2>
            <p className="text-xs leading-relaxed text-slate-450 font-semibold">
              We know consistency matters. If your primary caregiver faces transit delays or takes personal leave, our digital placement system immediately flags highly rated backups in your neighborhood.
            </p>
            <div className="space-y-3.5 text-xs font-semibold text-slate-400">
              <div className="flex gap-2.5 items-center">
                <ShieldCheck className="w-4.5 h-4.5 text-teal-405 shrink-0" />
                <span>Simultaneous automatic SMS alerts on delays</span>
              </div>
              <div className="flex gap-2.5 items-center">
                <ShieldCheck className="w-4.5 h-4.5 text-teal-405 shrink-0" />
                <span>Overlapping shift notes handover checklists</span>
              </div>
              <div className="flex gap-2.5 items-center">
                <ShieldCheck className="w-4.5 h-4.5 text-teal-405 shrink-0" />
                <span>No secondary booking match fees</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-6 md:p-8 rounded-[28px] space-y-5">
            <h3 className="text-sm font-bold text-white tracking-tight">Ready to Get Started?</h3>
            <p className="text-xs text-slate-400 leading-relaxed font-semibold">
              Join thousands of families relying on Care24 for verified post-operative nursing, attendants, and home companion support.
            </p>
            <div className="flex gap-3">
              <Link to="/auth/register" className="flex-1">
                <Button size="md" className="w-full text-xs font-bold py-2.5 shadow-sm">
                  Create Free Account
                </Button>
              </Link>
              <Link to="/contact" className="flex-1">
                <Button size="md" variant="secondary" className="w-full text-xs font-bold py-2.5 bg-slate-950 border-slate-850 text-white hover:bg-slate-900">
                  Speak to Coordinator
                </Button>
              </Link>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
