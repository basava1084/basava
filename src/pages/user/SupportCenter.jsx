import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Card, Button, Badge, FeedbackAlert } from '../../components/UI';
import { MessageSquare, ShieldCheck, Mail, Phone, LifeBuoy, AlertCircle } from 'lucide-react';

export default function SupportCenter() {
  const { complaints, addComplaint } = useApp();
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({ subject: "", details: "", bookingId: "General" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.subject || !formData.details) return;
    addComplaint(formData.subject, formData.details, formData.bookingId);
    setSuccess(true);
    setFormData({ subject: "", details: "", bookingId: "General" });
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div>
        <h1 className="text-xl md:text-2xl font-black text-slate-800 tracking-tight">Support & Incident Center</h1>
        <p className="text-xs text-slate-400 font-semibold mt-0.5">Submit dispute coordinates, ask coordinating queries, or review opened tickets</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Columns: Open Tickets list */}
        <div className="lg:col-span-7 space-y-6">
          
          <Card hoverEffect={false} className="space-y-4">
            <h3 className="text-sm font-bold text-slate-800 tracking-tight flex items-center gap-1.5">
              <LifeBuoy className="w-4.5 h-4.5 text-primary-600" /> Active Support Tickets ({complaints.length})
            </h3>

            {complaints.length === 0 ? (
              <div className="text-center py-10 text-xs text-slate-400 italic">
                No active help or billing dispute tickets opened.
              </div>
            ) : (
              <div className="space-y-4">
                {complaints.map(ticket => (
                  <div key={ticket.id} className="border border-slate-100 p-4.5 rounded-2xl bg-slate-50/50 text-xs space-y-3 shadow-xs">
                    <div className="flex justify-between items-center font-bold">
                      <span className="text-slate-800">{ticket.subject}</span>
                      <Badge status={ticket.status} className="text-[9px]" />
                    </div>
                    
                    <p className="text-slate-500 font-semibold leading-relaxed">{ticket.details}</p>
                    
                    <div className="flex justify-between items-center text-[10px] text-slate-400 font-bold border-t border-slate-100 pt-2 bg-slate-50 p-2 rounded-lg">
                      <span>Shift Ref: <span className="font-mono text-slate-600">{ticket.bookingId}</span></span>
                      <span>Filed: {ticket.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>

        </div>

        {/* Right Columns: Submit form & coordinates */}
        <div className="lg:col-span-5 space-y-6">
          
          <Card hoverEffect={false} className="space-y-4">
            <h3 className="text-sm font-bold text-slate-800 tracking-tight">Open Support Request</h3>
            
            {success && <FeedbackAlert type="success" message="Support request successfully dispatched to coordinating directors." />}

            <form onSubmit={handleSubmit} className="space-y-4 text-xs font-semibold text-slate-655">
              <div className="space-y-1">
                <label>Ticket Subject</label>
                <input 
                  type="text" 
                  required
                  value={formData.subject}
                  onChange={(e) => {
                    setSuccess(false);
                    setFormData({...formData, subject: e.target.value});
                  }}
                  placeholder="Diabetic diet question, invoice problem..."
                  className="w-full bg-slate-50 border border-slate-200/60 rounded-xl p-2.5 outline-none font-semibold text-slate-700 focus:ring-2 focus:ring-primary-500/20"
                />
              </div>

              <div className="space-y-1">
                <label>Linked Shift Reference (Optional)</label>
                <select
                  value={formData.bookingId}
                  onChange={(e) => setFormData({...formData, bookingId: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200/60 rounded-xl p-2.5 outline-none text-slate-600 font-semibold"
                >
                  <option value="General">General Inquiry (No Shift Link)</option>
                  <option value="bk-1">Physiotherapy Arthur (bk-1)</option>
                  <option value="bk-2">Nursing Margaret (bk-2)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label>Elaborate Coordinate Details</label>
                <textarea 
                  rows="3"
                  required
                  value={formData.details}
                  onChange={(e) => {
                    setSuccess(false);
                    setFormData({...formData, details: e.target.value});
                  }}
                  placeholder="Enter detailed description of issues..."
                  className="w-full bg-slate-50 border border-slate-200/60 rounded-xl p-2.5 outline-none font-semibold text-slate-700 focus:ring-2 focus:ring-primary-500/20"
                />
              </div>

              <Button type="submit" size="sm" className="w-full text-xs">
                Submit Support Request
              </Button>
            </form>
          </Card>

        </div>

      </div>

    </div>
  );
}
