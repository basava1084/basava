import React from 'react';
import { Card } from '../../components/UI';
import { ShieldCheck, Eye, Heart, Award } from 'lucide-react';

export default function About() {
  const pillars = [
    { title: "Rigorous Vetting", desc: "Every nurse and companion is vetted with physical license audits and biometric background checks.", icon: ShieldCheck },
    { title: "Empathetic Care", desc: "We prioritize patient dignity and warm emotional support to enhance physical rehabilitation.", icon: Heart },
    { title: "Transparent Logs", desc: "Our platform ensures real-time checkoffs and daily clinical notes readable by children overseas.", icon: Eye }
  ];

  return (
    <div className="space-y-16 pb-16 pt-8 bg-dots">
      
      {/* Hero Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="px-3.5 py-1 bg-primary-50 border border-primary-100 text-[9px] font-black uppercase text-primary-700 rounded-full inline-block">
          Our Clinical Mission
        </span>
        <h1 
          className="text-3xl md:text-5xl font-black text-slate-800 tracking-tight text-gradient max-w-2xl mx-auto leading-tight"
          style={{ fontFamily: '"Times New Roman", Times, serif', fontWeight: 'bold' }}
        >
          Dignifying Aging through Seamless Home Healthcare.
        </h1>
        <p className="text-xs sm:text-sm text-slate-450 font-semibold max-w-lg mx-auto leading-relaxed">
          Founded in 2021, Care24 was created to solve senior isolation and clinical coordination bottlenecks, delivering premium hospital-grade nursing assistance in comfortable home settings.
        </p>
      </section>

      {/* Pillars Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <Card key={idx} hoverEffect={true} className="space-y-4">
                <div className="bg-primary-50/50 text-primary-600 p-3 rounded-xl border border-primary-100/50 inline-block">
                  <Icon className="w-5.5 h-5.5" />
                </div>
                <h3 
                  className="text-base font-bold text-slate-800 tracking-tight"
                  style={{ fontFamily: '"Times New Roman", Times, serif', fontWeight: 'bold' }}
                >
                  {p.title}
                </h3>
                <p className="text-xs text-slate-500 font-semibold leading-relaxed">{p.desc}</p>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Vetting Milestones Banner */}
      <section className="bg-gradient-soft py-16 border-t border-b border-slate-100/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h2 
              className="text-2xl md:text-3xl font-black text-slate-850 tracking-tight leading-tight"
              style={{ fontFamily: '"Times New Roman", Times, serif', fontWeight: 'bold' }}
            >
              Our Standard of Vetting Integrity
            </h2>
            <p className="text-xs text-slate-500 font-semibold leading-relaxed">
              We understand that choosing an in-home clinical companion is a monumental decision for your family. We enforce clinical vetting standards that exceed regional hospital protocols.
            </p>
            <div className="space-y-4">
              {[
                { title: "National Licensing Check", text: "Direct online database validations with state nursing and physiotherapy councils." },
                { title: "Multi-tier Background Scans", text: "Comprehensive verification including criminal database checks and address validations." },
                { title: "Practical Competency Test", text: "Physical assessments conducted in care simulation spaces evaluated by clinical advisors." }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-3">
                  <Award className="w-5 h-5 text-emerald-650 shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <h5 
                      className="text-xs font-bold text-slate-800 tracking-tight"
                      style={{ fontFamily: '"Times New Roman", Times, serif', fontWeight: 'bold' }}
                    >
                      {item.title}
                    </h5>
                    <p className="text-[11px] text-slate-450 font-semibold leading-relaxed">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-6">
            <img 
              src="https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=600" 
              alt="Nurse training check" 
              className="rounded-[28px] shadow-premium border-4 border-white w-full h-[300px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* Advisory Leadership */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3.5 max-w-xl mx-auto">
          <h2 
            className="text-2xl md:text-3xl font-black text-slate-850 tracking-tight"
            style={{ fontFamily: '"Times New Roman", Times, serif', fontWeight: 'bold' }}
          >
            Our Medical Advisory Board
          </h2>
          <p className="text-xs text-slate-450 font-semibold">
            Care24 is guided by a distinguished panel of geriatric doctors, physical therapists, and care managers.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { name: "Dr. Elizabeth Vance, MD", role: "Chief Geriatric Liaison", school: "Johns Hopkins Medicine", avatar: "https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=250" },
            { name: "Prof. Kenneth Miller, PT", role: "Rehab Program Director", school: "Stanford Health Care", avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=250" },
            { name: "Sister Helen Carter, BSN", role: "Nursing Quality Auditor", school: "Columbia School of Nursing", avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=250" },
            { name: "Marcus Thorne, LCSW", role: "Companion Care Consultant", school: "NYU Social Work", avatar: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=250" }
          ].map((m, idx) => (
            <div key={idx} className="bg-white border border-slate-100 rounded-2xl p-5 text-center shadow-soft hover:shadow-premium hover-card-effect">
              <img src={m.avatar} alt={m.name} className="w-16 h-16 rounded-full mx-auto object-cover border-2 border-slate-100 ring-2 ring-primary-500/10" />
              <h4 
                className="text-xs font-bold text-slate-800 mt-4 tracking-tight"
                style={{ fontFamily: '"Times New Roman", Times, serif', fontWeight: 'bold' }}
              >
                {m.name}
              </h4>
              <span className="text-[9px] text-teal-600 font-bold uppercase tracking-wider block mt-1">{m.role}</span>
              <p className="text-[10px] text-slate-400 font-bold mt-2">{m.school}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
