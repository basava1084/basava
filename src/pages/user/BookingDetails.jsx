import React, { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Card, Button, Badge, FeedbackAlert } from '../../components/UI';
import { 
  ArrowLeft, ShieldCheck, MapPin, 
  Clipboard, MessageSquare, CheckCircle2 
} from 'lucide-react';

export default function BookingDetails() {
  const { id } = useParams();
  const { bookings, addComplaint } = useApp();
  const [ticketSubmitted, setTicketSubmitted] = useState(false);
  const [complaintForm, setComplaintForm] = useState({ subject: "", details: "" });

  const booking = bookings.find(b => b.id === id);

  if (!booking) {
    return <Navigate to="/user/my-bookings" replace />;
  }

  const handleComplaintSubmit = (e) => {
    e.preventDefault();
    if (!complaintForm.subject || !complaintForm.details) return;
    addComplaint(complaintForm.subject, complaintForm.details, booking.id);
    setTicketSubmitted(true);
    setComplaintForm({ subject: "", details: "" });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 bg-dots">
      
      {/* Back link */}
      <Link to="/user/my-bookings" className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-450 hover:text-primary-650 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to My Bookings
      </Link>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Side: Shift Logs & Notes */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Header Card */}
          <Card hoverEffect={false} className="space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-slate-100/60">
              <span className="text-[9px] font-black uppercase text-slate-400 font-mono tracking-wider">Shift Ref: {booking.id}</span>
              <Badge status={booking.status} />
            </div>

            <div className="flex items-center gap-4">
              <img src={booking.caregiverAvatar} alt={booking.caregiverName} className="w-11 h-11 rounded-xl object-cover shrink-0 ring-2 ring-primary-500/10" />
              <div>
                <h3 className="text-xs sm:text-sm font-bold text-slate-850 tracking-tight">{booking.caregiverName}</h3>
                <span className="text-[9px] text-slate-400 font-bold block uppercase mt-0.5">{booking.serviceTitle} for {booking.patientName}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs font-semibold text-slate-500 pt-3 border-t border-slate-50/65 leading-relaxed">
              <div className="space-y-1">
                <span className="text-[9px] text-slate-400 uppercase tracking-wider block">Shift Schedule</span>
                <p className="text-slate-805 font-bold">{booking.date} • {booking.timeSlot}</p>
              </div>
              <div className="space-y-1">
                <span className="text-[9px] text-slate-400 uppercase tracking-wider block">Financial Cost</span>
                <p className="text-slate-805 font-bold">${booking.totalPrice} ({booking.durationHours} Hours)</p>
              </div>
            </div>
          </Card>

          {/* GPS Check-in simulator */}
          <Card hoverEffect={false} className="space-y-4">
            <h3 className="text-xs font-bold text-slate-800 tracking-tight flex items-center gap-1.5 uppercase">
              <MapPin className="w-4 h-4 text-primary-500" /> Geofenced GPS Check-in Timeline
            </h3>
            
            <div className="relative pl-6 border-l-2 border-slate-150 space-y-5 text-xs text-slate-550 font-semibold py-1 ml-2">
              
              <div className="relative">
                <span className="absolute -left-[30px] top-0.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white ring-2 ring-emerald-500/20" />
                <span className="text-[8px] text-slate-405 font-bold block">07:30 AM</span>
                <span className="text-slate-850 block mt-0.5 font-bold">Caregiver left corporate office</span>
                <span className="text-[9px] text-slate-400 block font-semibold leading-relaxed">License and biometric parameters scanned at dispatch.</span>
              </div>

              <div className="relative">
                <span className="absolute -left-[30px] top-0.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white ring-2 ring-emerald-500/20" />
                <span className="text-[8px] text-slate-405 font-bold block">08:12 AM</span>
                <span className="text-slate-855 block mt-0.5 font-bold">Checked-in at patient's residence</span>
                <span className="text-[9px] text-slate-400 block font-semibold leading-relaxed">Geofenced check-in verified within 10 meters of senior's residence.</span>
              </div>

              <div className="relative">
                <span className={`absolute -left-[30px] top-0.5 w-3 h-3 rounded-full border-2 border-white ring-2 ${
                  booking.status === "Completed" ? "bg-emerald-500 ring-emerald-500/20" : "bg-primary-500 ring-primary-500/20 animate-ping"
                }`} />
                <span className="text-[8px] text-slate-405 font-bold block">Active Tracking</span>
                <span className="text-slate-850 block mt-0.5 font-bold">Vitals screening & clinical updates compiling</span>
                <span className="text-[9px] text-slate-400 block font-semibold leading-relaxed">Checkoff checklists update interactively below.</span>
              </div>

            </div>
          </Card>

          {/* Live Care Notes Compilation */}
          <Card hoverEffect={false} className="space-y-4">
            <h3 className="text-xs font-bold text-slate-800 tracking-tight flex items-center gap-1.5 uppercase">
              <Clipboard className="w-4 h-4 text-primary-500" /> Caregiver Daily Logs & Progress Notes
            </h3>
            
            {booking.careNotes.length === 0 ? (
              <div className="text-center py-6 text-xs text-slate-400 italic font-semibold">
                Clinical log entries will populate here once the caregiver logs updates during shift.
              </div>
            ) : (
              <div className="space-y-4">
                {booking.careNotes.map((note, idx) => (
                  <div key={idx} className="bg-slate-50 border border-slate-150 p-4 rounded-2xl text-xs space-y-2">
                    <div className="flex justify-between items-center font-bold text-slate-700">
                      <span>{note.author}</span>
                      <span className="text-[8px] text-slate-405 font-bold">{note.timestamp}</span>
                    </div>
                    <p className="text-[11px] text-slate-500 font-semibold leading-relaxed">{note.note}</p>
                  </div>
                ))}
              </div>
            )}
          </Card>

        </div>

        {/* Right Side: Incident disputes portal */}
        <div className="lg:col-span-4 space-y-6">
          
          <Card hoverEffect={false} className="space-y-4">
            <h3 className="text-xs font-bold text-slate-800 tracking-tight flex items-center gap-1.5 uppercase">
              <MessageSquare className="w-4 h-4 text-rose-500" /> Raise Platform Ticket
            </h3>
            <p className="text-[10px] text-slate-500 font-semibold leading-relaxed">
              Facing issues with hours or caregiver arrival? Open a platform complaint ticket instantly.
            </p>

            {ticketSubmitted ? (
              <div className="text-center py-4 space-y-2 animate-fade-in-up text-xs font-semibold text-slate-500">
                <div className="bg-emerald-50 text-emerald-650 p-2.5 rounded-full inline-block border border-emerald-100">
                  <CheckCircle2 className="w-5.5 h-5.5" />
                </div>
                <h4 className="font-bold text-slate-800">Support Ticket Logged</h4>
                <p className="text-[10px] leading-relaxed">Admin console is investigating this shift reference.</p>
                <Button size="sm" onClick={() => setTicketSubmitted(false)} className="text-[9px] py-1 font-bold">
                  New Ticket
                </Button>
              </div>
            ) : (
              <form onSubmit={handleComplaintSubmit} className="space-y-3.5 text-xs font-semibold text-slate-655">
                <div className="space-y-1">
                  <label>Subject</label>
                  <input 
                    type="text"
                    required
                    value={complaintForm.subject}
                    onChange={(e) => setComplaintForm({...complaintForm, subject: e.target.value})}
                    placeholder="Caregiver delayed, billing issue..."
                    className="w-full bg-slate-50 border border-slate-200/50 rounded-xl p-2 outline-none text-slate-700 font-semibold"
                  />
                </div>
                
                <div className="space-y-1">
                  <label>Incident Details</label>
                  <textarea 
                    rows="3"
                    required
                    value={complaintForm.details}
                    onChange={(e) => setComplaintForm({...complaintForm, details: e.target.value})}
                    placeholder="Enter details on shift discrepancies..."
                    className="w-full bg-slate-50 border border-slate-200/50 rounded-xl p-2 outline-none text-slate-700 font-semibold"
                  />
                </div>

                <Button type="submit" size="sm" variant="danger" className="w-full text-xs font-bold shadow-2xs">
                  Submit Dispute Ticket
                </Button>
              </form>
            )}
          </Card>

        </div>

      </div>

    </div>
  );
}
