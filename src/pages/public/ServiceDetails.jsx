import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Button, Card } from '../../components/UI';
import { ArrowLeft, CheckCircle2, ShieldCheck, Activity } from 'lucide-react';

export default function ServiceDetails() {
  const { id } = useParams();
  const { services } = useApp();

  const service = services.find(s => s.id === id);

  if (!service) {
    return <Navigate to="/404" replace />;
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 bg-dots">
      
      {/* Back button */}
      <Link to="/services" className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-450 hover:text-primary-600 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Services Directory
      </Link>

      {/* Main Details Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Service Description & Inclusions */}
        <div className="lg:col-span-8 space-y-8">
          
          <div className="space-y-4">
            <span className="text-[9px] font-black uppercase text-teal-700 bg-teal-50 border border-teal-150 px-3 py-1 rounded">
              {service.category}
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-800 tracking-tight leading-tight text-gradient">
              {service.title} Home Care Support
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 font-semibold leading-relaxed">
              {service.longDesc}
            </p>
          </div>

          {/* Benefits Bulletins */}
          <div className="space-y-4 pt-4 border-t border-slate-100/60">
            <h3 className="text-sm font-bold text-slate-800 tracking-tight">Key Inclusions & Clinical Benefits</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {service.benefits.map((b, idx) => (
                <div key={idx} className="flex gap-2.5 items-start">
                  <CheckCircle2 className="w-4.5 h-4.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="text-xs text-slate-500 font-semibold leading-relaxed">{b}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Limits Info Box */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-slate-100/60">
            <div className="space-y-2 bg-slate-50 p-4.5 rounded-2xl border border-slate-150">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">What's Included</span>
              <p className="text-[11px] text-slate-500 font-semibold leading-relaxed">{service.inclusions}</p>
            </div>
            <div className="space-y-2 bg-rose-50/20 p-4.5 rounded-2xl border border-rose-100/50">
              <span className="text-[10px] font-bold text-rose-550 uppercase tracking-wider block">What's Excluded</span>
              <p className="text-[11px] text-slate-500 font-semibold leading-relaxed">{service.exclusions}</p>
            </div>
          </div>

        </div>

        {/* Right Side: Price Card & Immediate Action */}
        <div className="lg:col-span-4 space-y-6">
          
          <Card className="bg-gradient-soft border-primary-100/65 space-y-6" hoverEffect={false}>
            <div>
              <span className="text-[9px] text-slate-400 font-bold uppercase block tracking-wider">Wage Rate</span>
              <div className="flex items-baseline gap-1 mt-2">
                <span className="text-3xl font-black text-slate-850 tracking-tight">${service.pricePerHour}</span>
                <span className="text-xs text-slate-400 font-bold">/ Hour</span>
              </div>
            </div>

            <div className="space-y-3.5 text-xs text-slate-500 font-semibold">
              <div className="flex items-center justify-between">
                <span>Vetting Guarantee</span>
                <span className="text-emerald-600 font-bold">100% Included</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Backup Replacement</span>
                <span className="text-emerald-600 font-bold">Always Active</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Direct Invoices</span>
                <span className="text-slate-800 font-bold">Insurance Ready</span>
              </div>
            </div>

            <div className="border-t border-slate-200/50 pt-4 space-y-2">
              <Link to="/auth/login" className="w-full block">
                <Button size="md" className="w-full gap-1.5 text-xs font-bold py-3 shadow-sm">
                  <Activity className="w-4 h-4 text-primary-400" /> Secure Online Placement
                </Button>
              </Link>
              <Link to="/contact" className="w-full block">
                <Button size="md" variant="secondary" className="w-full text-xs font-bold py-3 shadow-2xs">
                  Request Custom Coordination
                </Button>
              </Link>
            </div>
          </Card>

          {/* Vetting Assurance Card */}
          <div className="bg-white border border-slate-100 p-4.5 rounded-2xl shadow-soft space-y-3 flex items-start gap-3 hover-card-effect">
            <ShieldCheck className="w-8 h-8 text-teal-600 shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <span className="text-xs font-bold text-slate-800 block">Care24 Trust Check</span>
              <p className="text-[10px] text-slate-450 font-semibold leading-normal mt-1">
                Every service booked through Care24 is backed by our strict caregiver background guarantee and incident liability oversight.
              </p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
