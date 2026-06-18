import React from 'react';
import { useApp } from '../../context/AppContext';
import { Card, Button, Badge } from '../../components/UI';
import { AlertOctagon, CheckCircle2 } from 'lucide-react';

export default function ComplaintsDisputes() {
  const { complaints, resolveComplaint } = useApp();

  const openTickets = complaints.filter(c => c.status === "Open");
  const resolvedTickets = complaints.filter(c => c.status === "Resolved");

  return (
    <div className="space-y-6 bg-dots">
      
      {/* Header */}
      <div>
        <h1 className="text-xl md:text-2xl font-black text-slate-805 tracking-tight">Incidents & Disputes Console</h1>
        <p className="text-xs text-slate-400 font-semibold mt-0.5">Audit patient punctuality concerns, billing disputes, and geofence discrepancies</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        
        {/* Active open disputes */}
        <Card hoverEffect={false} className="space-y-4 shadow-soft">
          <h3 className="text-xs font-bold text-slate-855 tracking-tight flex items-center gap-1.5 uppercase">
            <AlertOctagon className="w-5 h-5 text-rose-500 animate-pulse-subtle" /> Active Open Incident Tickets ({openTickets.length})
          </h3>

          {openTickets.length === 0 ? (
            <p className="text-xs text-slate-450 italic py-6 text-center font-semibold">No open dispute tickets active. Clean ledger.</p>
          ) : (
            <div className="divide-y divide-slate-100/60">
              {openTickets.map(ticket => (
                <div key={ticket.id} className="py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 first:pt-0 last:pb-0 animate-fade-in-up">
                  <div className="space-y-1.5 text-xs text-slate-500 font-semibold leading-relaxed">
                    <div className="flex items-center gap-2 font-bold text-slate-800">
                      <span>Ticket Reference: <span className="font-mono text-primary-650">{ticket.id}</span></span>
                      <Badge status={ticket.status} />
                    </div>
                    <div className="font-bold text-slate-850">Subject: {ticket.subject}</div>
                    <p className="text-[11px] text-slate-500 mt-1 max-w-xl leading-normal">{ticket.details}</p>
                    <div className="text-[10px] text-slate-400 font-bold block pt-1.5 bg-slate-50 p-2 rounded-xl mt-2 border border-slate-150 shadow-2xs">
                      Filer: {ticket.userName} • Date: {ticket.date} • Shift Ref: {ticket.bookingId}
                    </div>
                  </div>

                  <Button 
                    size="sm" 
                    variant="success" 
                    onClick={() => resolveComplaint(ticket.id)}
                    className="w-full sm:w-auto text-[10px] font-bold py-1.5 px-3.5 gap-1 shrink-0 shadow-2xs"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" /> Resolve Incident
                  </Button>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Resolved tickets history ledger */}
        <Card hoverEffect={false} className="space-y-4">
          <h3 className="text-xs font-bold text-slate-855 tracking-tight uppercase">Resolved Incident Archive ({resolvedTickets.length})</h3>
          
          <div className="overflow-x-auto rounded-xl border border-slate-100">
            <table className="w-full text-xs text-left text-slate-500 font-semibold">
              <thead className="text-[9px] uppercase font-bold text-slate-400 border-b border-slate-100 bg-slate-50/50 tracking-wider">
                <tr>
                  <th className="py-2.5 px-4">Ticket</th>
                  <th className="py-2.5 px-4">Subject</th>
                  <th className="py-2.5 px-4">Filer</th>
                  <th className="py-2.5 px-4">Date</th>
                  <th className="py-2.5 px-4 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {resolvedTickets.map(ticket => (
                  <tr key={ticket.id} className="hover:bg-slate-50/20">
                    <td className="py-3 px-4 font-mono font-bold text-slate-750">{ticket.id}</td>
                    <td className="py-3 px-4 text-slate-850 font-bold">{ticket.subject}</td>
                    <td className="py-3 px-4">{ticket.userName}</td>
                    <td className="py-3 px-4 text-slate-450">{ticket.date}</td>
                    <td className="py-3 px-4 text-right">
                      <Badge status="Resolved" className="text-[8px]" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

      </div>

    </div>
  );
}
