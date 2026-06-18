import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Card, Button, StarRating } from '../../components/UI';
import { 
  ShieldCheck, HeartPulse, Activity, PhoneCall, 
  ArrowRight, Users, Sparkles, Stethoscope, Star 
} from 'lucide-react';

export default function Home() {
  const { services, caregivers } = useApp();

  const featuredServices = services.slice(0, 3);
  const topCaregivers = caregivers.filter(c => c.verified).slice(0, 3);

  const stats = [
    { value: "25,000+", label: "Families Served", icon: Users },
    { value: "100%", label: "Verified Licences", icon: ShieldCheck },
    { value: "4.95 / 5", label: "Family Ratings", icon: Star },
    { value: "24/7", label: "Emergency Helpline", icon: PhoneCall },
  ];

  return (
    <div className="space-y-16 md:space-y-24 pb-16 bg-dots">
      
      {/* 1. Hero Section - Stripe Style */}
      <section className="relative overflow-hidden pt-12 md:pt-20 pb-10 bg-gradient-soft border-b border-slate-100/60">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-10 right-10 w-[450px] h-[450px] bg-primary-200/20 rounded-full blur-[90px] animate-pulse-subtle" />
          <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-brand-100/25 rounded-full blur-[70px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text */}
          <div className="lg:col-span-6 space-y-6 md:space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-primary-50 text-primary-700 px-3.5 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider border border-primary-100/50 shadow-2xs">
              <Sparkles className="w-4 h-4 fill-primary-500 text-primary-400" />
              Trusted Geriatric Home Care
            </div>
            
            <h1 className="text-4xl sm:text-5xl xl:text-[56px] font-black text-slate-800 tracking-tight leading-[1.08] text-gradient">
              Dignified Care for Elderly Seniors.
            </h1>
            
            <p className="text-xs sm:text-sm text-slate-500 font-semibold leading-relaxed max-w-lg mx-auto lg:mx-0">
              Care24 connects your family with background-verified nurses, attendants, physical therapists, and emotional companions. We deliver complete peace of mind directly to your door.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 w-full max-w-md mx-auto lg:mx-0">
              <Link to="/services" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto gap-1.5 shadow-md">
                  Browse Services
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link to="/caregivers" className="w-full sm:w-auto">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto shadow-2xs">
                  Meet Specialists
                  </Button>
              </Link>
            </div>

            {/* Quick trust metrics */}
            <div className="flex items-center justify-center lg:justify-start gap-6 border-t border-slate-200/50 pt-6 font-semibold">
              <div>
                <span className="text-xl font-black text-slate-850">100%</span>
                <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider mt-0.5">Licensed Staff</span>
              </div>
              <div className="w-px h-8 bg-slate-200" />
              <div>
                <span className="text-xl font-black text-slate-850">4.9 / 5</span>
                <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider mt-0.5">Stars Reviews</span>
              </div>
              <div className="w-px h-8 bg-slate-200" />
              <div>
                <span className="text-xl font-black text-slate-850">2 Hr</span>
                <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider mt-0.5">Average Match</span>
              </div>
            </div>

          </div>

          {/* Right Visual Graphic Panel */}
          <div className="lg:col-span-6 relative flex justify-center">
            <div className="relative w-full max-w-md aspect-square">
              {/* Decorative radial blur background */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-400 to-brand-300 rounded-[32px] rotate-3 opacity-15 blur-sm" />
              
              <img 
                src="https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&q=80&w=600" 
                alt="Elderly Care Illustration" 
                className="w-full h-full object-cover rounded-[32px] shadow-premium border-4 border-white relative z-10"
              />
              
              {/* Overlay card - Left */}
              <div className="absolute -bottom-4 -left-4 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-premium border border-slate-100/80 z-20 hidden sm:flex items-center gap-3 hover-card-effect">
                <div className="bg-emerald-50 text-emerald-600 p-2.5 rounded-xl border border-emerald-100/50">
                  <ShieldCheck className="w-5 h-5 animate-pulse-subtle" />
                </div>
                <div>
                  <span className="text-[11px] font-black text-slate-800 block">Vetting Certified</span>
                  <span className="text-[9px] text-slate-450 font-bold uppercase block mt-0.5">Background Checked</span>
                </div>
              </div>

              {/* Vitals Overlay card - Right */}
              <div className="absolute -top-4 -right-4 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-premium border border-slate-100/80 z-20 hidden sm:flex items-center gap-3 animate-pulse-subtle hover-card-effect">
                <div className="bg-rose-50 text-rose-600 p-2.5 rounded-xl border border-rose-100/50">
                  <HeartPulse className="w-5 h-5 animate-bounce" />
                </div>
                <div>
                  <span className="text-[11px] font-black text-slate-800 block">24/7 Attendants</span>
                  <span className="text-[9px] text-slate-455 font-bold uppercase block mt-0.5">Daily Progress Logs</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 2. Trusted Statistics Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-white rounded-[24px] p-6 md:p-8 shadow-soft border border-slate-100">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className="text-center space-y-2">
                <div className="bg-primary-50/50 text-primary-500 p-2.5 rounded-xl inline-block border border-primary-100/50">
                  <Icon className="w-4.5 h-4.5" />
                </div>
                <h3 className="text-2xl font-black text-slate-800 tracking-tight">{stat.value}</h3>
                <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Featured Services Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3.5 max-w-xl mx-auto">
          <span className="text-[9px] font-black uppercase text-teal-700 bg-teal-50 px-3 py-1 rounded-full border border-teal-100/50">
            Professional Assistance
          </span>
          <h2 className="text-2xl md:text-3xl font-black text-slate-850 tracking-tight">Our Dedicated Care Services</h2>
          <p className="text-xs text-slate-450 font-semibold leading-relaxed">
            Choose from clinical elder support programs tailored to accelerate post-surgical recovery or sustain high emotional wellness.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredServices.map((service) => (
            <Card key={service.id} className="flex flex-col justify-between" hoverEffect={true}>
              <div className="space-y-4">
                <div className="bg-primary-50/50 text-primary-600 p-3.5 rounded-xl border border-primary-100/50 inline-block">
                  <Stethoscope className="w-5.5 h-5.5" />
                </div>
                <h3 className="text-base font-bold text-slate-800 tracking-tight">{service.title}</h3>
                <p className="text-xs leading-relaxed text-slate-500 font-semibold">{service.shortDesc}</p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-slate-50 pt-4 font-semibold text-xs">
                <span className="text-slate-800 font-black">From ${service.pricePerHour}/hr</span>
                <Link to={`/services/${service.id}`} className="text-primary-600 hover:text-primary-700 flex items-center gap-1">
                  Learn More <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Link to="/services">
            <Button variant="secondary" className="gap-1.5 text-xs shadow-2xs">
              View All Care Programs <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* 4. How It Works Section */}
      <section className="bg-slate-950 text-slate-350 py-16 md:py-20 border-t border-b border-slate-900 shadow-inner">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-3.5 max-w-xl mx-auto">
            <span className="text-[9px] font-black uppercase text-teal-400 tracking-wider">Operational Precision</span>
            <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">Four Simple Steps to Secure Care</h2>
            <p className="text-xs text-slate-450 font-semibold leading-relaxed">
              We've digitized home nursing transitions so you can deploy verified clinical specialists in minutes.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Select Service Program", desc: "Choose from Clinical Nursing, Attendants, Physiotherapists or Weekly Checkups." },
              { step: "02", title: "Input Patient Parameters", desc: "Provide details on diagnoses, allergies, daily routines, and senior care needs." },
              { step: "03", title: "Match Verified Specialist", desc: "Browse schedules, check background certificates, and lock your hours." },
              { step: "04", title: "Review Clinical Logs", desc: "Receive immediate live notifications and read daily medical checkoff lists." }
            ].map((item, idx) => (
              <div key={idx} className="bg-slate-900 border border-slate-800 p-6 rounded-[20px] space-y-3 relative hover:border-slate-700 transition-colors">
                <span className="text-2xl font-black text-primary-500/20 font-mono absolute top-4 right-6">{item.step}</span>
                <h3 className="text-xs font-black text-white mt-4 tracking-tight">{item.title}</h3>
                <p className="text-[11px] text-slate-400 font-semibold leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Top Caregivers Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3 max-w-xl mx-auto">
          <span className="text-[9px] font-black uppercase text-teal-700 bg-teal-50 px-3 py-1 rounded-full border border-teal-100/50">
            Certified Specialists
          </span>
          <h2 className="text-2xl md:text-3xl font-black text-slate-850 tracking-tight">Meet Our Top Rated Caregivers</h2>
          <p className="text-xs text-slate-450 font-semibold leading-relaxed">
            All listed assistants are licensed, fully background checked, and approved by the platform's medical panel.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {topCaregivers.map((cg) => (
            <Card key={cg.id} className="flex flex-col justify-between" hoverEffect={true}>
              <div className="space-y-4">
                <div className="flex items-center gap-3.5">
                  <img src={cg.avatar} alt={cg.name} className="w-12 h-12 rounded-xl object-cover ring-2 ring-primary-500/10 shrink-0" />
                  <div>
                    <h3 className="text-xs font-bold text-slate-800 tracking-tight">{cg.name}</h3>
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block mt-0.5">{cg.role}</span>
                  </div>
                </div>
                
                <p className="text-xs text-slate-500 font-semibold leading-relaxed line-clamp-3">{cg.bio}</p>
                
                <div className="flex flex-wrap gap-1">
                  {cg.specializations.map((spec, i) => (
                    <span key={i} className="text-[8px] font-black text-teal-700 bg-teal-50 border border-teal-100 px-2 py-0.5 rounded">
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-50 pt-4 font-semibold text-xs text-slate-550">
                <div>
                  <StarRating rating={cg.rating} />
                  <span className="text-[9px] text-slate-400 block mt-0.5 font-bold">{cg.experience} yrs experience</span>
                </div>
                <Link to={`/caregivers/${cg.id}`}>
                  <Button size="sm" variant="secondary" className="text-[11px] font-bold py-1.5 shadow-2xs">
                    Profile Details
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Link to="/caregivers">
            <Button variant="secondary" className="gap-1.5 text-xs shadow-2xs">
              Browse All Specialists <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* 6. Emergency Support CTA Section */}
      <section className="max-w-5xl mx-auto px-4">
        <div className="bg-slate-900 text-white rounded-[32px] p-8 md:p-12 shadow-premium text-center space-y-6 relative overflow-hidden border border-slate-800">
          <div className="absolute -top-10 -right-10 w-48 h-48 bg-primary-500/10 rounded-full blur-2xl animate-pulse-subtle" />
          <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-teal-500/10 rounded-full blur-2xl animate-pulse-subtle" />
          
          <div className="max-w-xl mx-auto space-y-4 relative z-10">
            <div className="bg-white/5 p-3 rounded-2xl inline-block border border-white/10 animate-pulse-subtle">
              <PhoneCall className="w-5.5 h-5.5 text-primary-400" />
            </div>
            <h2 className="text-xl md:text-2xl font-black tracking-tight">Looking for Dedicated Home Nursing Solutions?</h2>
            <p className="text-xs text-slate-400 leading-relaxed font-semibold max-w-sm mx-auto">
              Speak with our healthcare coordinators today. We will assist you in selecting caregivers, processing insurance compliance, and scheduling diagnostic audits immediately.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 relative z-10 max-w-md mx-auto">
            <a href="tel:+18005552424" className="w-full sm:w-auto bg-white text-slate-900 hover:bg-slate-50 px-5 py-2.5 rounded-xl font-bold text-xs shadow-md block text-center cursor-pointer">
              Call Hotline: 1-800-555-2424
            </a>
            <Link to="/contact" className="w-full sm:w-auto block">
              <button className="w-full bg-slate-800 hover:bg-slate-750 border border-slate-700 text-white px-5 py-2.5 rounded-xl font-bold text-xs shadow-md block text-center cursor-pointer">
                Submit Inquiry Form
              </button>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
