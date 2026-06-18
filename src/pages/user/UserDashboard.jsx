import React from 'react';
import { useApp } from '../../context/AppContext';
import { Card, Button, Badge, AnalyticsCard } from '../../components/UI';
import { Link } from 'react-router-dom';
import { 
  Users, Calendar, Wallet, HeartPulse, 
  ArrowRight, ShieldCheck, Plus, ClipboardList 
} from 'lucide-react';

export default function UserDashboard() {
  const { patients, bookings, caregivers } = useApp();

  const activeBookings = bookings.filter(b => b.status === "Active" || b.status === "Upcoming");
  const completedCount = bookings.filter(b => b.status === "Completed").length;

  return (
    <div className="space-y-6 bg-dots">
      
      {/* Welcome Banner */}
      <div className="bg-slate-900 p-6 sm:p-8 rounded-3xl text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-premium relative overflow-hidden border border-slate-800">
        <div className="absolute top-0 right-0 w-48 h-48 bg-primary-500/10 rounded-full blur-2xl animate-pulse-subtle" />
        <div className="space-y-2 relative z-10 max-w-xl">
          <h1 className="text-xl sm:text-2xl font-black tracking-tight">Family Console Overview</h1>
          <p className="text-xs text-slate-400 leading-relaxed font-semibold">
            Track active home attendants, read daily care notes progress logs, and manage clinical schedules for Arthur and Margaret in real-time.
          </p>
        </div>
        <div className="flex gap-2 w-full md:w-auto shrink-0 relative z-10 max-w-xs md:max-w-none">
          <Link to="/user/book-service" className="flex-1 sm:flex-none">
            <Button variant="glass" size="sm" className="w-full gap-1 text-[11px] font-bold py-2 shadow-2xs">
              <Plus className="w-4 h-4 text-primary-500" /> Book Caregiver
            </Button>
          </Link>
          <Link to="/user/patient-profile" className="flex-1 sm:flex-none">
            <Button size="sm" className="w-full text-[11px] font-bold py-2 bg-slate-800 border-slate-700 hover:bg-slate-750">
              Senior Profiles
            </Button>
          </Link>
        </div>
      </div>

      {/* KPI Stats widgets grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <AnalyticsCard 
          title="Active Seniors" 
          value={patients.length} 
          icon={Users} 
          color="blue" 
          change="Updated"
          isPositive={true}
        />
        <AnalyticsCard 
          title="Active & Upcoming Shifts" 
          value={activeBookings.length} 
          icon={Calendar} 
          color="green" 
          change="On Schedule"
          isPositive={true}
        />
        <AnalyticsCard 
          title="Escrow Balance" 
          value="$340.50" 
          icon={Wallet} 
          color="teal" 
          change="Autopay enabled"
          isPositive={true}
        />
        <AnalyticsCard 
          title="Completed Shifts" 
          value={completedCount} 
          icon={HeartPulse} 
          color="indigo" 
          change="+8 overall"
          isPositive={true}
        />
      </div>

      {/* Main Panel Content split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left 8 columns: Active & Upcoming Bookings */}
        <div className="lg:col-span-8 space-y-6">
          <Card hoverEffect={false} className="space-y-4">
            <div className="flex items-center justify-between pb-4 border-b border-slate-50">
              <div>
                <h3 className="text-xs font-bold text-slate-800 tracking-tight uppercase">Active & Upcoming Placements</h3>
                <span className="text-[10px] text-slate-400 font-semibold mt-0.5 block">Shifts scheduled for senior family members</span>
              </div>
              <Link to="/user/my-bookings" className="text-xs font-black text-primary-600 hover:underline flex items-center gap-1">
                View All <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {activeBookings.length === 0 ? (
              <div className="text-center py-10 space-y-3 text-slate-400 text-xs font-semibold">
                <Calendar className="w-8 h-8 mx-auto text-slate-200" />
                <p>No active scheduled placements. Click "Book Caregiver" above.</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100/60">
                {activeBookings.map((b) => (
                  <div key={b.id} className="py-3.5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 first:pt-0 last:pb-0 font-semibold text-xs text-slate-550">
                    <div className="flex items-center gap-3">
                      <img src={b.caregiverAvatar} alt={b.caregiverName} className="w-9 h-9 rounded-xl object-cover shrink-0" />
                      <div>
                        <h4 className="font-bold text-slate-800 tracking-tight">{b.caregiverName}</h4>
                        <span className="text-[10px] text-slate-400 font-bold block uppercase mt-0.5">{b.serviceTitle} • Senior: {b.patientName}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                      <div className="text-left sm:text-right text-[10px] text-slate-400">
                        <span className="block font-bold text-slate-500">{b.date}</span>
                        <span className="text-[9px] block mt-0.5">{b.timeSlot}</span>
                      </div>
                      <Badge status={b.status} />
                      <Link to={`/user/my-bookings/${b.id}`}>
                        <Button size="sm" variant="secondary" className="text-[10px] font-bold py-1.5 px-3.5 shadow-2xs">
                          Logs
                        </Button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>

          {/* Senior diagnostics overview */}
          <Card hoverEffect={false} className="space-y-4">
            <h3 className="text-xs font-bold text-slate-850 tracking-tight uppercase">Senior Vitals Overview</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {patients.map((p) => (
                <div key={p.id} className="bg-slate-50 border border-slate-150 p-4.5 rounded-2xl space-y-3.5 text-xs font-semibold text-slate-500">
                  <div className="flex justify-between items-center pb-2 border-b border-slate-200/50">
                    <span className="font-bold text-slate-800">{p.name} ({p.relationship})</span>
                    <span className="text-[8px] font-black uppercase text-teal-700 bg-teal-50 border border-teal-150 px-2 py-0.5 rounded">
                      Blood {p.bloodGroup}
                    </span>
                  </div>
                  <div className="space-y-2 text-[11px]">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Diagnoses:</span>
                      <span className="text-slate-850 font-bold max-w-[150px] truncate">{p.conditions}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Allergies:</span>
                      <span className="text-rose-650 font-bold max-w-[150px] truncate">{p.allergies}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Medications:</span>
                      <span className="text-slate-750 font-bold max-w-[150px] truncate">{p.medications}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

        </div>

        {/* Right 4 columns: Shortcuts & Notifications */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Quick booking link helper */}
          <div className="bg-white border border-slate-100 p-6 rounded-3xl space-y-4 shadow-soft flex flex-col justify-between hover-card-effect">
            <div className="bg-primary-50/50 p-3 rounded-2xl text-primary-500 border border-primary-100/50 inline-block w-fit">
              <ClipboardList className="w-5.5 h-5.5" />
            </div>
            <div>
              <h3 className="text-xs font-bold text-slate-850 tracking-tight uppercase">Vetting Board Approved</h3>
              <p className="text-[10px] text-slate-500 mt-1 font-semibold leading-relaxed">
                All caregivers carry 100% platform security clearance and biometric audits.
              </p>
            </div>
            <Link to="/user/book-service" className="w-full">
              <Button size="sm" className="w-full text-xs font-bold py-2.5 shadow-sm">
                Book Attendant
              </Button>
            </Link>
          </div>

          {/* Vetting Guarantee Badge */}
          <div className="bg-gradient-soft border border-primary-100 p-4.5 rounded-2xl flex items-start gap-3 hover-card-effect">
            <ShieldCheck className="w-5.5 h-5.5 text-teal-650 shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <span className="text-xs font-bold text-slate-800 block">Care24 Trust Check</span>
              <p className="text-[10px] text-slate-450 font-semibold leading-relaxed mt-0.5">
                Every booking processes automatic backup matching to eliminate placement gaps.
              </p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
