import React from 'react';
import { useApp } from '../../context/AppContext';
import { Card, Button } from '../../components/UI';
import { ShieldCheck, FileText, CheckCircle2 } from 'lucide-react';

export default function VerifyCaregivers() {
  const { caregivers, verifyCaregiver } = useApp();

  const pending = caregivers.filter(c => !c.verified);

  return (
    <div className="space-y-6 bg-dots">
      
      {/* Header */}
      <div>
        <h1 className="text-xl md:text-2xl font-black text-slate-800 tracking-tight">Vetting & Verification Queue</h1>
        <p className="text-xs text-slate-400 font-semibold mt-0.5">Audit uploaded clinical certifications and authorize criminal background clearance certificates</p>
      </div>

      <Card hoverEffect={false} className="space-y-4 shadow-soft">
        <h3 className="text-xs font-bold text-slate-805 tracking-tight uppercase">Active Background Vetting Tasks</h3>

        {pending.length === 0 ? (
          <div className="text-center py-20 max-w-sm mx-auto space-y-4 font-semibold text-slate-500 text-xs">
            <div className="bg-emerald-50 text-emerald-600 p-3 rounded-full inline-block border border-emerald-100/50">
              <CheckCircle2 className="w-10 h-10 animate-pulse-subtle" />
            </div>
            <h4 className="font-bold text-slate-850">Verification Queue Empty</h4>
            <p className="text-[10px] text-slate-450 mt-1 font-semibold leading-relaxed">Every platform caregiver is fully verified and cleared.</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100/60">
            {pending.map(cg => (
              <div key={cg.id} className="py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 first:pt-0 last:pb-0 animate-fade-in-up">
                
                {/* Details */}
                <div className="flex gap-4 items-start">
                  <img src={cg.avatar} alt={cg.name} className="w-11 h-11 rounded-xl object-cover shrink-0 ring-2 ring-slate-100" />
                  <div className="space-y-1 text-xs">
                    <h4 className="font-bold text-slate-805 tracking-tight">{cg.name}</h4>
                    <span className="text-[9px] text-slate-400 font-bold block uppercase tracking-wider">{cg.role}</span>
                    <div className="flex items-center gap-1.5 pt-1 text-slate-550 leading-relaxed font-semibold">
                      <FileText className="w-4 h-4 text-primary-500" />
                      <span>{cg.qualification}</span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 w-full sm:w-auto">
                  <Button 
                    size="sm" 
                    variant="success" 
                    onClick={() => verifyCaregiver(cg.id)}
                    className="flex-1 sm:flex-none text-[10px] font-bold py-1.5 px-3.5 gap-1.5 shadow-2xs"
                  >
                    <ShieldCheck className="w-4 h-4 text-emerald-300" /> Approve Vetting Checks
                  </Button>
                </div>

              </div>
            ))}
          </div>
        )}
      </Card>

    </div>
  );
}
