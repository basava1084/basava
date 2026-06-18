import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Card, Button, Badge } from '../../components/UI';
import { Link } from 'react-router-dom';
import { Calendar, ArrowRight, ShieldCheck } from 'lucide-react';

export default function MyBookings() {
  const { bookings } = useApp();
  const [filterTab, setFilterTab] = useState("all");

  const filtered = bookings.filter(b => {
    if (filterTab === "active") return b.status === "Active";
    if (filterTab === "upcoming") return b.status === "Upcoming";
    if (filterTab === "completed") return b.status === "Completed";
    return true;
  });

  return (
    <div className="space-y-6 bg-dots">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-black text-slate-800 tracking-tight">My Scheduled Shifts</h1>
          <p className="text-xs text-slate-400 font-semibold mt-0.5">Track caregiver check-ins, payments ledger, and vital clinical notes</p>
        </div>
        <Link to="/user/book-service">
          <Button size="sm" className="gap-1 text-[11px] font-bold py-2 shadow-2xs">
            Schedule Shift
          </Button>
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-100/60 gap-1.5 pt-2">
        {[
          { tab: "all", label: "All Shifts" },
          { tab: "active", label: "Active Now" },
          { tab: "upcoming", label: "Upcoming" },
          { tab: "completed", label: "Completed" }
        ].map(t => (
          <button
            key={t.tab}
            onClick={() => setFilterTab(t.tab)}
            className={`pb-2.5 px-3.5 text-xs font-bold border-b-2 cursor-pointer transition-all ${
              filterTab === t.tab 
                ? "border-slate-800 text-slate-850 font-extrabold" 
                : "border-transparent text-slate-400 hover:text-slate-600"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Grid list */}
      {filtered.length === 0 ? (
        <Card hoverEffect={false} className="text-center py-20 max-w-sm mx-auto space-y-4 shadow-soft">
          <Calendar className="w-10 h-10 text-slate-200 mx-auto animate-pulse-subtle" />
          <h3 className="text-sm font-bold text-slate-750">No Shifts Found</h3>
          <p className="text-[11px] text-slate-450 font-semibold leading-relaxed">We couldn't locate shifts matching this status filter.</p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map(b => (
            <Card key={b.id} hoverEffect={true} className="flex flex-col justify-between">
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-black uppercase text-slate-400 font-mono tracking-wider">ID: {b.id}</span>
                  <Badge status={b.status} />
                </div>

                <div className="flex items-center gap-3.5">
                  <img src={b.caregiverAvatar} alt={b.caregiverName} className="w-10 h-10 rounded-xl object-cover shrink-0" />
                  <div>
                    <h3 className="text-xs font-bold text-slate-800 tracking-tight">{b.caregiverName}</h3>
                    <span className="text-[9px] text-slate-400 font-bold block uppercase mt-0.5">{b.serviceTitle}</span>
                  </div>
                </div>

                <div className="space-y-2 text-xs text-slate-500 font-semibold pt-3 border-t border-slate-50 leading-relaxed">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Senior Patient:</span>
                    <span className="text-slate-800 font-bold">{b.patientName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Date / Schedule:</span>
                    <span className="text-slate-700">{b.date} • {b.timeSlot}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Total Charge:</span>
                    <span className="text-slate-800 font-black">${b.totalPrice} ({b.durationHours} hrs)</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-50 flex justify-between items-center">
                <div className="flex items-center gap-1">
                  <ShieldCheck className="w-4.5 h-4.5 text-teal-650 fill-teal-50" />
                  <span className="text-[9px] text-slate-405 font-bold uppercase tracking-wider">Secure Billing</span>
                </div>
                <Link to={`/user/my-bookings/${b.id}`}>
                  <Button size="sm" variant="outline" className="text-[10px] font-bold py-1.5 px-3 gap-1 shadow-2xs">
                    Details & Care Logs <ArrowRight className="w-3 h-3" />
                  </Button>
                </Link>
              </div>

            </Card>
          ))}
        </div>
      )}

    </div>
  );
}
