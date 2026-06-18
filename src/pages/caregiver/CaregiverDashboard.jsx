import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Card, Button, Badge, AnalyticsCard } from '../../components/UI';
import { 
  TrendingUp, Award, Calendar, Star, CheckSquare, 
  ArrowRight, User, ShieldAlert, Check, X 
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CaregiverDashboard() {
  const { bookings, updateBookingStatus, currentUser } = useApp();

  const incomingRequests = bookings.filter(b => b.status === "Upcoming" && b.caregiverId === currentUser?.id);
  const activeJobs = bookings.filter(b => b.status === "Active" && b.caregiverId === currentUser?.id);

  const [tasks, setTasks] = useState([
    { id: 1, text: "Check senior blood pressure & oxygen (SpO2)", done: true },
    { id: 2, text: "Administer prescribed lisinopril medication at breakfast", done: true },
    { id: 3, text: "Lead orthopedic balance exercises for knee rehab", done: false },
    { id: 4, text: "Record daily clinical progress care logs in active jobs", done: false }
  ]);

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  return (
    <div className="space-y-6 bg-dots">
      
      {/* Welcome Banner */}
      <div className="bg-slate-900 p-6 sm:p-8 rounded-3xl text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-premium border border-slate-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-primary-500/10 rounded-full blur-2xl animate-pulse-subtle" />
        <div className="space-y-2 relative z-10 max-w-xl">
          <h1 className="text-xl sm:text-2xl font-black tracking-tight">Specialist Workspace</h1>
          <p className="text-xs text-slate-400 leading-relaxed font-semibold">
            Track weekly clinical payouts, log active daily checklists, and review incoming family coordination bookings.
          </p>
        </div>
        <div className="flex gap-2 w-full md:w-auto shrink-0 relative z-10">
          <Link to="/caregiver/availability" className="w-full sm:w-auto">
            <Button variant="glass" size="sm" className="w-full text-[11px] font-bold py-2 shadow-2xs">
              Manage Weekly Slots
            </Button>
          </Link>
        </div>
      </div>

      {/* KPI Stats widgets grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <AnalyticsCard 
          title="Total Earnings" 
          value={`$${currentUser?.earnings || 1240}`} 
          icon={TrendingUp} 
          color="teal" 
          change="+18% this month"
          isPositive={true}
        />
        <AnalyticsCard 
          title="Completed Placements" 
          value={currentUser?.completedJobs || 46} 
          icon={Award} 
          color="blue" 
          change="Top 5% Specialist"
          isPositive={true}
        />
        <AnalyticsCard 
          title="Average Rating" 
          value="4.9 / 5" 
          icon={Star} 
          color="green" 
          change="84 positive reviews"
          isPositive={true}
        />
        <AnalyticsCard 
          title="Active Shifts Today" 
          value={activeJobs.length} 
          icon={Calendar} 
          color="indigo" 
          change="Geofence active"
          isPositive={true}
        />
      </div>

      {/* Split details columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Columns: Requests & Checklists */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Incoming Shifts accept panel */}
          <Card hoverEffect={false} className="space-y-4">
            <div className="flex items-center justify-between pb-4 border-b border-slate-50">
              <div>
                <h3 className="text-xs font-bold text-slate-805 tracking-tight uppercase">Incoming Placement Requests</h3>
                <span className="text-[10px] text-slate-400 font-semibold mt-0.5 block">Review senior conditions and lock your schedule hours</span>
              </div>
              <Badge status="Upcoming" className="text-[8px]" />
            </div>

            {incomingRequests.length === 0 ? (
              <div className="text-center py-6 text-xs text-slate-400 italic font-semibold">
                No new placement requests pending. Currently on schedule.
              </div>
            ) : (
              <div className="divide-y divide-slate-100/60">
                {incomingRequests.map((b) => (
                  <div key={b.id} className="py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 first:pt-0 last:pb-0 animate-fade-in-up">
                    <div className="space-y-2 text-xs font-semibold text-slate-500">
                      <div className="flex items-center gap-2 font-bold text-slate-800">
                        <span>Senior Patient: {b.patientName}</span>
                        <span className="text-[8px] font-black uppercase text-teal-700 bg-teal-50 border border-teal-150 px-2 py-0.5 rounded">
                          {b.serviceTitle}
                        </span>
                      </div>
                      <div className="text-[11px] leading-relaxed space-y-0.5 text-slate-405">
                        <div>Schedule: <span className="text-slate-700 font-bold">{b.date} ({b.timeSlot})</span></div>
                        <div>Duration: <span className="text-slate-750 font-black">{b.durationHours} hours</span></div>
                        <div>Wage payout: <span className="text-teal-650 font-black">${b.totalPrice}</span></div>
                      </div>
                    </div>

                    <div className="flex gap-2 w-full sm:w-auto">
                      <Button 
                        size="sm" 
                        variant="success" 
                        onClick={() => updateBookingStatus(b.id, "Active")}
                        className="flex-1 sm:flex-none gap-1 text-[10px] font-bold py-1.5 px-3"
                      >
                        <Check className="w-3.5 h-3.5" /> Accept Request
                      </Button>
                      <Button 
                        size="sm" 
                        variant="danger" 
                        onClick={() => updateBookingStatus(b.id, "Cancelled")}
                        className="flex-1 sm:flex-none gap-1 text-[10px] font-bold py-1.5 px-3 bg-rose-50 text-rose-700 border border-rose-100 hover:bg-rose-100"
                      >
                        <X className="w-3.5 h-3.5" /> Reject
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>

          {/* Interactive Checkbox Daily Log Task Checker */}
          <Card hoverEffect={false} className="space-y-4">
            <div className="flex items-center justify-between pb-4 border-b border-slate-50">
              <div>
                <h3 className="text-xs font-bold text-slate-805 tracking-tight uppercase">Daily Clinical Checklists</h3>
                <span className="text-[10px] text-slate-400 font-semibold mt-0.5 block">Mark down daily clinical updates for in-home seniors</span>
              </div>
            </div>

            <div className="space-y-2.5">
              {tasks.map(t => (
                <label 
                  key={t.id} 
                  className={`flex gap-3 items-center p-3.5 rounded-2xl border transition-all cursor-pointer ${
                    t.done 
                      ? "bg-slate-50/50 border-slate-150 text-slate-400 line-through" 
                      : "bg-white border-slate-100 text-slate-700 font-bold hover:border-primary-400"
                  }`}
                >
                  <input 
                    type="checkbox"
                    checked={t.done}
                    onChange={() => toggleTask(t.id)}
                    className="accent-primary-500 w-4 h-4 cursor-pointer"
                  />
                  <span className="text-xs font-semibold select-none">{t.text}</span>
                </label>
              ))}
            </div>
          </Card>

        </div>

        {/* Right Columns: Active shift details */}
        <div className="lg:col-span-4 space-y-6">
          <Card hoverEffect={false} className="space-y-4">
            <h3 className="text-xs font-bold text-slate-805 tracking-tight uppercase">Active Jobs Directory</h3>
            {activeJobs.length === 0 ? (
              <p className="text-xs text-slate-450 italic py-4 text-center font-semibold">No active caregiver shifts today.</p>
            ) : (
              <div className="space-y-4">
                {activeJobs.map(job => (
                  <div key={job.id} className="border border-slate-150 p-4 rounded-2xl space-y-3 bg-slate-50/50 text-xs font-semibold">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-slate-805">{job.patientName}</span>
                      <Badge status={job.status} className="text-[8px]" />
                    </div>
                    <p className="text-[10px] text-slate-405">Shift: {job.date} • {job.timeSlot}</p>
                    <Link to="/caregiver/active-jobs" className="w-full block">
                      <Button size="sm" className="w-full text-[10px] py-1.5 font-bold shadow-2xs">
                        Compile Care Logs
                      </Button>
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>

      </div>

    </div>
  );
}
