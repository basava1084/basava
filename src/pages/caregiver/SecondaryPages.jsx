import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Card, Button, Badge } from '../../components/UI';
import { Bell, Settings, ShieldCheck, Mail, Lock } from 'lucide-react';

export function ServiceRequests() {
  const { bookings, updateBookingStatus, currentUser } = useApp();

  const requests = bookings.filter(b => b.status === "Upcoming" && b.caregiverId === currentUser?.id);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl md:text-2xl font-black text-slate-800 tracking-tight">Incoming Shifts Directory</h1>
        <p className="text-xs text-slate-400 font-semibold mt-0.5">Manage pending senior coordination schedules</p>
      </div>

      <Card hoverEffect={false} className="space-y-4">
        {requests.length === 0 ? (
          <p className="text-xs text-slate-450 italic py-6 text-center">No pending coordination shift requests.</p>
        ) : (
          <div className="divide-y divide-slate-100">
            {requests.map(b => (
              <div key={b.id} className="py-4 flex justify-between items-center gap-4">
                <div className="text-xs">
                  <span className="font-bold text-slate-800 block">Senior: {b.patientName}</span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">{b.serviceTitle} • {b.date} • {b.timeSlot}</span>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="success" onClick={() => updateBookingStatus(b.id, "Active")} className="text-[10px] py-1 px-3">
                    Accept
                  </Button>
                  <Button size="sm" variant="danger" onClick={() => updateBookingStatus(b.id, "Cancelled")} className="text-[10px] py-1 px-3 bg-red-50 text-red-600 border border-red-200 hover:bg-red-100">
                    Reject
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

export function CaregiverSettings() {
  const [success, setSuccess] = useState(false);

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-xl md:text-2xl font-black text-slate-800 tracking-tight">Account Settings</h1>
        <p className="text-xs text-slate-400 font-semibold mt-0.5">Manage notifications and security coordinates</p>
      </div>

      <Card hoverEffect={false} className="space-y-4">
        {success && <div className="text-xs font-bold text-emerald-600">Preferences updated.</div>}
        <form onSubmit={(e) => { e.preventDefault(); setSuccess(true); }} className="space-y-4 text-xs font-semibold text-slate-655">
          <div className="space-y-2">
            <label className="flex gap-2 items-start cursor-pointer">
              <input type="checkbox" defaultChecked className="mt-0.5 accent-primary-600" />
              <span>Send immediate SMS alerts on new booking assignments</span>
            </label>
            <label className="flex gap-2 items-start cursor-pointer">
              <input type="checkbox" defaultChecked className="mt-0.5 accent-primary-600" />
              <span>Email daily clinical summary reports</span>
            </label>
          </div>
          <Button type="submit" size="sm" className="text-xs">
            Save Preferences
          </Button>
        </form>
      </Card>
    </div>
  );
}
