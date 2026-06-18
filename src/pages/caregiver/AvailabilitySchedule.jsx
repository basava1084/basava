import React, { useState } from 'react';
import { Card, Button, FeedbackAlert } from '../../components/UI';
import { Calendar, ShieldCheck, Clock } from 'lucide-react';

export default function AvailabilitySchedule() {
  const [success, setSuccess] = useState(false);
  const [schedule, setSchedule] = useState([
    { day: "Monday", slots: ["08:00 AM - 12:00 PM", "02:00 PM - 06:00 PM"], active: true },
    { day: "Tuesday", slots: ["09:00 AM - 01:00 PM"], active: false },
    { day: "Wednesday", slots: ["08:00 AM - 12:00 PM", "02:00 PM - 06:00 PM"], active: true },
    { day: "Thursday", slots: ["09:00 AM - 01:00 PM"], active: false },
    { day: "Friday", slots: ["08:00 AM - 12:00 PM", "02:00 PM - 06:00 PM"], active: true },
    { day: "Saturday", slots: ["08:00 PM - 08:00 AM (Night Shift)"], active: false },
    { day: "Sunday", slots: ["Rest Day"], active: false }
  ]);

  const toggleDay = (idx) => {
    setSuccess(false);
    setSchedule(schedule.map((s, i) => i === idx ? { ...s, active: !s.active } : s));
  };

  const handleSave = () => {
    setSuccess(true);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      
      {/* Header */}
      <div>
        <h1 className="text-xl md:text-2xl font-black text-slate-800 tracking-tight">Availability Grid</h1>
        <p className="text-xs text-slate-400 font-semibold mt-0.5">Toggle active weekly scheduling slots for client family bookings</p>
      </div>

      <Card hoverEffect={false} className="space-y-6">
        
        {success && <FeedbackAlert type="success" message="Specialist availability schedule slots updated successfully." />}

        <div className="space-y-4">
          {schedule.map((item, idx) => (
            <div 
              key={idx} 
              className={`flex items-center justify-between p-4.5 rounded-2xl border text-xs font-semibold transition-all ${
                item.active 
                  ? "bg-primary-50/20 border-primary-100 text-slate-800" 
                  : "bg-white border-slate-100 text-slate-450"
              }`}
            >
              <div className="flex items-center gap-3">
                <Calendar className={`w-5 h-5 ${item.active ? "text-primary-600" : "text-slate-300"}`} />
                <div>
                  <span className="font-bold block">{item.day}</span>
                  <span className="text-[10px] text-slate-400 font-normal leading-relaxed block mt-0.5">
                    {item.slots.join(" | ")}
                  </span>
                </div>
              </div>

              <button
                onClick={() => toggleDay(idx)}
                className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-colors cursor-pointer ${
                  item.active 
                    ? "bg-primary-600 text-white" 
                    : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                }`}
              >
                {item.active ? "Active" : "Disabled"}
              </button>

            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-slate-100 flex justify-end">
          <Button size="sm" onClick={handleSave} className="text-xs">
            Save Weekly Slots
          </Button>
        </div>

      </Card>

    </div>
  );
}
