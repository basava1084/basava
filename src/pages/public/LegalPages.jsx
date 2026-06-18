import React, { useState } from 'react';
import { Card } from '../../components/UI';
import { ShieldAlert, Scale, HelpCircle } from 'lucide-react';

export default function LegalPages() {
  const [activeTab, setActiveTab] = useState("privacy");

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Tab Switcher */}
      <div className="flex border-b border-slate-200">
        <button
          onClick={() => setActiveTab("privacy")}
          className={`flex items-center gap-2 pb-3.5 px-4 text-sm font-bold border-b-2 transition-all cursor-pointer ${
            activeTab === "privacy" 
              ? "border-primary-600 text-primary-700" 
              : "border-transparent text-slate-400 hover:text-slate-650"
          }`}
        >
          <Scale className="w-4 h-4" /> Privacy Protocol
        </button>
        <button
          onClick={() => setActiveTab("terms")}
          className={`flex items-center gap-2 pb-3.5 px-4 text-sm font-bold border-b-2 transition-all cursor-pointer ${
            activeTab === "terms" 
              ? "border-primary-600 text-primary-700" 
              : "border-transparent text-slate-400 hover:text-slate-650"
          }`}
        >
          <Scale className="w-4 h-4" /> Terms of Service
        </button>
      </div>

      {/* Content */}
      <Card hoverEffect={false} className="prose prose-slate max-w-none p-8 md:p-10 space-y-6 text-xs text-slate-600 font-semibold leading-relaxed">
        
        {activeTab === "privacy" ? (
          <div className="space-y-6 animate-fade-in-up">
            <h2 className="text-xl font-black text-slate-800 tracking-tight">Care24 Family Privacy Protocol</h2>
            <p className="text-[11px] text-slate-400 italic">Effective Date: May 26, 2026</p>
            
            <p>
              At Care24, we prioritize the secure storage of patient clinical records, diagnosis reports, and caregiver tracking records. This Privacy Protocol documents exactly how we manage personal medical inputs.
            </p>

            <h3 className="text-sm font-bold text-slate-850">1. Medical Information Security</h3>
            <p>
              Any senior profile details logged on our system (including clinical diagnoses, allergies, and medication checklists) are stored securely under localized, high-standard encryption standards. We restrict accessibility strictly to assigned active caregivers.
            </p>

            <h3 className="text-sm font-bold text-slate-850">2. GPS Location Monitoring</h3>
            <p>
              For security, real-time geographic location coordinates are audited solely during active caregiver shift hours. This data is deleted immediately upon shift completion logs.
            </p>

            <h3 className="text-sm font-bold text-slate-850">3. Contact Records</h3>
            <p>
              We will never distribute family telephone numbers or email records to third-party marketing companies. Communication channels are strictly confined to medical scheduling coordination.
            </p>
          </div>
        ) : (
          <div className="space-y-6 animate-fade-in-up">
            <h2 className="text-xl font-black text-slate-800 tracking-tight">Care24 Corporate Terms of Service</h2>
            <p className="text-[11px] text-slate-400 italic">Effective Date: May 26, 2026</p>
            
            <p>
              Welcome to Care24. By utilizing our digital scheduling platform, you agree to coordinate bookings strictly through our secure billing gateways.
            </p>

            <h3 className="text-sm font-bold text-slate-850">1. Vetting Limitations</h3>
            <p>
              While Care24 conducts extensive national licensing checks and biometrics scans, families are advised to supervise initial shift checkoffs and report diagnostic discrepancies immediately to our help coordinators.
            </p>

            <h3 className="text-sm font-bold text-slate-850">2. Incident Liability Protocols</h3>
            <p>
              Care24 provides scheduling coordination and caregiver platform verification. In-home treatments are performed by independent medical nurses or physical therapists who maintain their individual professional indemnity insurances.
            </p>

            <h3 className="text-sm font-bold text-slate-850">3. Attendance & Replacement Guarantee</h3>
            <p>
              We guarantee backup placements for all scheduled clinical shifts. However, in extreme atmospheric or transport blockages, placements are scheduled within a 2-hour window.
            </p>
          </div>
        )}

      </Card>

    </div>
  );
}
