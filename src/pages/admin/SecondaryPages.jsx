import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Card, Button, Badge } from '../../components/UI';
import { Users, HeartHandshake, CalendarDays, Settings, ShieldCheck } from 'lucide-react';

export function ManageUsers() {
  const { patients } = useApp();
  
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl md:text-2xl font-black text-slate-800 tracking-tight">Registered Families Registry</h1>
        <p className="text-xs text-slate-400 font-semibold mt-0.5">Directory of registered patient seniors</p>
      </div>

      <Card hoverEffect={false} className="space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left text-slate-500 font-semibold">
            <thead className="text-[10px] uppercase font-bold text-slate-400 border-b border-slate-100 bg-slate-50/50">
              <tr>
                <th className="py-2.5 px-4">Patient Senior</th>
                <th className="py-2.5 px-4">Relationship</th>
                <th className="py-2.5 px-4">Diagnoses</th>
                <th className="py-2.5 px-4 text-right">Age</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {patients.map(p => (
                <tr key={p.id} className="hover:bg-slate-50/20">
                  <td className="py-3 px-4 text-slate-850 font-bold">{p.name}</td>
                  <td className="py-3 px-4">{p.relationship}</td>
                  <td className="py-3 px-4">{p.conditions}</td>
                  <td className="py-3 px-4 text-right">{p.age} years</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

export function ManageCaregivers() {
  const { caregivers, verifyCaregiver } = useApp();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl md:text-2xl font-black text-slate-800 tracking-tight">Care Specialists Database</h1>
        <p className="text-xs text-slate-400 font-semibold mt-0.5">Vetting statuses and activation controllers</p>
      </div>

      <Card hoverEffect={false} className="space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left text-slate-500 font-semibold">
            <thead className="text-[10px] uppercase font-bold text-slate-400 border-b border-slate-100 bg-slate-50/50">
              <tr>
                <th className="py-2.5 px-4">Care Specialist</th>
                <th className="py-2.5 px-4">Role Focus</th>
                <th className="py-2.5 px-4">Certificates</th>
                <th className="py-2.5 px-4">Wage / Hour</th>
                <th className="py-2.5 px-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {caregivers.map(cg => (
                <tr key={cg.id} className="hover:bg-slate-50/20">
                  <td className="py-3 px-4 flex items-center gap-3">
                    <img src={cg.avatar} alt={cg.name} className="w-8 h-8 rounded-lg object-cover" />
                    <span className="text-slate-850 font-bold">{cg.name}</span>
                  </td>
                  <td className="py-3 px-4">{cg.role}</td>
                  <td className="py-3 px-4 font-mono text-[10px]">{cg.qualification.split(',')[0]}</td>
                  <td className="py-3 px-4 font-bold text-slate-800">${cg.hourlyRate}/hr</td>
                  <td className="py-3 px-4 text-right">
                    <Badge status={cg.verified ? "Verified" : "Pending Verification"} className="text-[8px]" />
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

export function ManageBookings() {
  const { bookings } = useApp();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl md:text-2xl font-black text-slate-800 tracking-tight">Platform Placement Invoices</h1>
        <p className="text-xs text-slate-400 font-semibold mt-0.5">Review active shift calendars and escrow cash flows</p>
      </div>

      <Card hoverEffect={false} className="space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left text-slate-500 font-semibold">
            <thead className="text-[10px] uppercase font-bold text-slate-400 border-b border-slate-100 bg-slate-50/50">
              <tr>
                <th className="py-2.5 px-4">Booking Ref</th>
                <th className="py-2.5 px-4">Patient Senior</th>
                <th className="py-2.5 px-4">Specialist</th>
                <th className="py-2.5 px-4">Schedule Date</th>
                <th className="py-2.5 px-4">Invoiced price</th>
                <th className="py-2.5 px-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {bookings.map(b => (
                <tr key={b.id} className="hover:bg-slate-50/20">
                  <td className="py-3 px-4 font-mono font-bold text-slate-700">{b.id}</td>
                  <td className="py-3 px-4">{b.patientName}</td>
                  <td className="py-3 px-4">{b.caregiverName}</td>
                  <td className="py-3 px-4">{b.date}</td>
                  <td className="py-3 px-4 font-black text-slate-850">${b.totalPrice}</td>
                  <td className="py-3 px-4 text-right">
                    <Badge status={b.status} className="text-[8px]" />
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

export function AdminSettings() {
  const [success, setSuccess] = useState(false);

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-xl md:text-2xl font-black text-slate-800 tracking-tight">Platform Coordinates</h1>
        <p className="text-xs text-slate-400 font-semibold mt-0.5">Lock secure payment ledgers and notification switches</p>
      </div>

      <Card hoverEffect={false} className="space-y-4">
        {success && <div className="text-xs font-bold text-emerald-600">Operations updated.</div>}
        <form onSubmit={(e) => { e.preventDefault(); setSuccess(true); }} className="space-y-4 text-xs font-semibold text-slate-655">
          <div className="space-y-2">
            <label className="flex gap-2 items-start cursor-pointer">
              <input type="checkbox" defaultChecked className="mt-0.5 accent-primary-600" />
              <span>Enforce geofenced double check-ins before payout disbursements</span>
            </label>
            <label className="flex gap-2 items-start cursor-pointer">
              <input type="checkbox" defaultChecked className="mt-0.5 accent-primary-600" />
              <span>Lock secure escrow auto-disburse at 24 hours post-shift</span>
            </label>
          </div>
          <Button type="submit" size="sm" className="text-xs">
            Save Console Configurations
          </Button>
        </form>
      </Card>
    </div>
  );
}
