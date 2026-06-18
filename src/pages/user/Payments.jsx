import React from 'react';
import { useApp } from '../../context/AppContext';
import { Card, Button, Badge } from '../../components/UI';
import { Wallet, ShieldCheck } from 'lucide-react';

export default function Payments() {
  const { bookings } = useApp();

  return (
    <div className="space-y-6 bg-dots">
      
      {/* Header */}
      <div>
        <h1 className="text-xl md:text-2xl font-black text-slate-805 tracking-tight">Payments & Ledger</h1>
        <p className="text-xs text-slate-405 font-semibold mt-0.5">Manage wallet secure escrow funding, auto-pay configurations, and invoices</p>
      </div>

      {/* Wallet Panel */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <Card hoverEffect={false} className="bg-slate-900 text-slate-350 border-slate-950 md:col-span-2 flex flex-col sm:flex-row justify-between items-start sm:items-center p-6 gap-6 shadow-premium">
          <div className="space-y-2">
            <span className="text-[9px] text-slate-450 uppercase font-black tracking-wider block">Wallet Balance</span>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-black text-white">$340.50</span>
              <span className="text-xs text-slate-405">USD</span>
            </div>
            <p className="text-[10px] text-slate-500 font-semibold">Funds held in platform escrow for verified check-ins checkoffs.</p>
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <Button size="sm" className="w-full sm:w-auto text-[11px] font-bold py-2 bg-white text-slate-900 hover:bg-slate-50 border border-slate-200">
              Add Escrow Funds
            </Button>
          </div>
        </Card>

        {/* AutoPay Toggles */}
        <Card hoverEffect={false} className="space-y-4 hover-card-effect">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-8 h-8 text-teal-650 shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <span className="text-xs font-bold text-slate-800 block">Autopay Activated</span>
              <p className="text-[9px] text-slate-400 font-semibold mt-0.5 leading-relaxed">
                Escrow funds disburse automatically to matched assistants 24 hours after shifts verify.
              </p>
            </div>
          </div>
        </Card>

      </div>

      {/* Ledger Table */}
      <Card hoverEffect={false} className="space-y-4">
        <h3 className="text-xs font-bold text-slate-850 tracking-tight uppercase">Financial Billing Ledger</h3>
        
        <div className="overflow-x-auto rounded-xl border border-slate-100">
          <table className="w-full text-xs text-left text-slate-500 font-semibold">
            <thead className="text-[9px] uppercase font-bold text-slate-400 border-b border-slate-100 bg-slate-50/50 tracking-wider">
              <tr>
                <th className="py-2.5 px-4">Reference</th>
                <th className="py-2.5 px-4">Specialist</th>
                <th className="py-2.5 px-4">Senior Patient</th>
                <th className="py-2.5 px-4">Shift Schedule</th>
                <th className="py-2.5 px-4">Billing Fee</th>
                <th className="py-2.5 px-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {bookings.map(b => (
                <tr key={b.id} className="hover:bg-slate-50/20">
                  <td className="py-3 px-4 font-mono font-bold text-slate-700">{b.id}</td>
                  <td className="py-3 px-4 text-slate-850 font-bold">{b.caregiverName}</td>
                  <td className="py-3 px-4">{b.patientName}</td>
                  <td className="py-3 px-4 text-slate-450">{b.date}</td>
                  <td className="py-3 px-4 text-slate-850 font-black">${b.totalPrice}</td>
                  <td className="py-3 px-4 text-right">
                    <Badge status={b.paymentStatus || "Paid"} className="text-[8px]" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

    </div>
  );
}
