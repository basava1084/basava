import React, { useState } from 'react';
import { Card, Button, FeedbackAlert } from '../../components/UI';
import { Phone, Mail, MapPin, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", condition: "General Care", message: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) return;
    setSubmitted(true);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 bg-dots">
      
      {/* Title */}
      <div className="text-center space-y-4 max-w-xl mx-auto">
        <span className="px-3.5 py-1 bg-emerald-50 border border-emerald-100/50 text-[9px] font-black uppercase text-teal-700 rounded-full inline-block">
          Support Liaison
        </span>
        <h1 className="text-3xl font-black text-slate-800 tracking-tight text-gradient">
          Speak With Our Care Coordinators
        </h1>
        <p className="text-xs text-slate-450 font-semibold leading-relaxed">
          Submit an inquiry, ask about diagnostic compliance, or let our staff coordinate caregiver schedules.
        </p>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Contact details */}
        <div className="md:col-span-5 space-y-6">
          <Card hoverEffect={false} className="space-y-6 bg-slate-950 text-slate-350 border-slate-900 shadow-premium">
            <h3 className="text-sm font-bold text-white tracking-tight">Platform Coordinates</h3>
            
            <div className="space-y-4 text-xs font-semibold text-slate-400">
              <div className="flex gap-3">
                <Phone className="w-4.5 h-4.5 text-teal-450 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block">Emergency Helpline</span>
                  <a href="tel:+18005552424" className="hover:text-white transition-colors">1-800-555-2424 (24/7)</a>
                </div>
              </div>

              <div className="flex gap-3">
                <Mail className="w-4.5 h-4.5 text-teal-455 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block">Corporate Support</span>
                  <a href="mailto:support@care24.com" className="hover:text-white transition-colors">support@care24.com</a>
                </div>
              </div>

              <div className="flex gap-3">
                <MapPin className="w-4.5 h-4.5 text-teal-455 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block">Office Address</span>
                  <p>500 Medical Plaza Blvd, Suite 210, New York, NY 10016</p>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-900 pt-4 flex gap-2.5 items-start">
              <div className="bg-slate-900 p-2 rounded-xl text-teal-400 shrink-0">
                <ShieldCheck className="w-4.5 h-4.5" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase text-white block">Direct Vetting Audits</span>
                <span className="text-[9px] text-slate-500 font-semibold leading-normal">Every assistant is fully background checked.</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Right Side: Interactive Inquiry Form */}
        <div className="md:col-span-7 bg-white border border-slate-100 p-6 md:p-8 rounded-3xl shadow-soft">
          {submitted ? (
            <div className="text-center py-10 space-y-4 max-w-sm mx-auto animate-fade-in-up">
              <div className="bg-emerald-50 text-emerald-600 p-3 rounded-full inline-block">
                <CheckCircle2 className="w-8 h-8 animate-pulse-subtle" />
              </div>
              <h3 className="text-base font-bold text-slate-800 tracking-tight">Inquiry Logged</h3>
              <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                Thank you! Our Geriatric Care Coordinator is reviewing your medical parameters and will dial your telephone number within 2 hours.
              </p>
              <Button size="sm" onClick={() => setSubmitted(false)} className="text-[10px] py-1.5 font-bold">
                Submit Another Inquiry
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs font-semibold text-slate-655">
              <h3 className="text-sm font-bold text-slate-800 tracking-tight mb-4 uppercase">Request Callback</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label>Your Name</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="Amanda Sterling"
                    className="w-full bg-slate-50 border border-slate-200/50 rounded-xl p-2.5 outline-none font-semibold text-slate-700"
                  />
                </div>
                <div className="space-y-1.5">
                  <label>Telephone Number</label>
                  <input 
                    type="tel" 
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    placeholder="+1 (555) 432-1200"
                    className="w-full bg-slate-50 border border-slate-200/50 rounded-xl p-2.5 outline-none font-semibold text-slate-700"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label>Email Address</label>
                <input 
                  type="email" 
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  placeholder="amanda@example.com"
                  className="w-full bg-slate-50 border border-slate-200/50 rounded-xl p-2.5 outline-none font-semibold text-slate-700"
                />
              </div>

              <div className="space-y-1.5">
                <label>Primary Care Required</label>
                <select
                  value={formData.condition}
                  onChange={(e) => setFormData({...formData, condition: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200/50 rounded-xl p-2.5 outline-none text-xs font-semibold text-slate-600 focus:ring-2 focus:ring-primary-500/20"
                >
                  <option value="General Care">Elderly Companion & ADLs</option>
                  <option value="Registered Nursing">Licensed Clinical Nursing</option>
                  <option value="Physical Therapy">Home Physiotherapy Rehab</option>
                  <option value="Post-Hospital Recovery">Post-Hospital Transition</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label>Senior Conditions & Mobility Restrictions</label>
                <textarea 
                  rows="3"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  placeholder="Arthur is recovering from knee surgery and requires transfer support."
                  className="w-full bg-slate-50 border border-slate-200/50 rounded-xl p-2.5 outline-none font-semibold text-slate-700"
                />
              </div>

              <div className="pt-2">
                <Button type="submit" size="md" className="w-full text-xs font-bold py-3 shadow-sm">
                  Request Immediate Consultation
                </Button>
              </div>
            </form>
          )}
        </div>

      </div>

    </div>
  );
}
