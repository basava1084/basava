import React from 'react';
import { useApp } from '../../context/AppContext';
import { Card, Button, Badge, AnalyticsCard, ChartPlaceholder } from '../../components/UI';
import { Link } from 'react-router-dom';
import { 
  TrendingUp, Users, ShieldCheck, CreditCard, 
  ArrowRight, AlertOctagon 
} from 'lucide-react';

export default function AdminDashboard() {
  const { bookings, caregivers, patients, complaints } = useApp();

  const totalRevenue = bookings.reduce((sum, b) => sum + b.totalPrice, 0);
  const pendingApprovals = caregivers.filter(c => !c.verified).length;
  const openComplaints = complaints.filter(c => c.status === "Open").length;

  return (
    <div className="space-y-6 bg-dots">
      
      {/* Header Welcome */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 bg-slate-900 text-slate-350 p-6 sm:p-8 rounded-3xl shadow-premium border border-slate-850 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-primary-500/10 rounded-full blur-2xl animate-pulse-subtle" />
        <div className="space-y-1 relative z-10">
          <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white leading-tight">Operations Console</h1>
          <p className="text-xs text-slate-400 font-semibold mt-0.5">Oversee background vetting pipelines, dispute tables, and platforms financial summaries</p>
        </div>
        <div className="flex gap-2 shrink-0 relative z-10 w-full sm:w-auto">
          <Link to="/admin/verify-caregivers" className="w-full sm:w-auto">
            <Button size="sm" className="w-full text-[11px] font-bold py-2 bg-white text-slate-900 hover:bg-slate-50 border border-slate-200 gap-1 shadow-2xs">
              <ShieldCheck className="w-4 h-4 text-emerald-600" /> Vetting Queue ({pendingApprovals})
            </Button>
          </Link>
        </div>
      </div>

      {/* KPI Stats widgets grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <AnalyticsCard 
          title="Payout Volume" 
          value={`$${totalRevenue}.00`} 
          icon={CreditCard} 
          color="teal" 
          change="+24% this week"
          isPositive={true}
        />
        <AnalyticsCard 
          title="Registered Families" 
          value="12" 
          icon={Users} 
          color="blue" 
          change="+2 overall"
          isPositive={true}
        />
        <AnalyticsCard 
          title="Pending Vetting Checks" 
          value={pendingApprovals} 
          icon={ShieldCheck} 
          color="indigo" 
          change="Verify logs pending"
          isPositive={true}
        />
        <AnalyticsCard 
          title="Active Dispute Tickets" 
          value={openComplaints} 
          icon={AlertOctagon} 
          color="red" 
          change={openComplaints > 0 ? "Requires review" : "Disputes cleared"}
          isPositive={openComplaints === 0}
        />
      </div>

      {/* Analytics Charts split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Columns: Revenue Chart */}
        <div className="lg:col-span-8 space-y-6">
          <Card hoverEffect={false} className="space-y-4">
            <h3 className="text-xs font-bold text-slate-855 tracking-tight uppercase">Platform Financial Ledger Volume</h3>
            <ChartPlaceholder type="line" dataPoints={[240, 380, 410, 520, 680, 810]} labels={["Jan", "Feb", "Mar", "Apr", "May", "Today"]} />
          </Card>
        </div>

        {/* Right Columns: Approvals queue summary */}
        <div className="lg:col-span-4 space-y-6">
          <Card hoverEffect={false} className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100/60">
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Vetting Approval Tasks</h3>
              <Link to="/admin/verify-caregivers" className="text-[10px] font-black text-primary-650 hover:underline">
                Open Queue
              </Link>
            </div>

            {pendingApprovals === 0 ? (
              <p className="text-[11px] text-slate-400 italic py-8 text-center font-semibold">Background check queue currently empty.</p>
            ) : (
              <div className="space-y-3">
                {caregivers.filter(c => !c.verified).map(cg => (
                  <div key={cg.id} className="border border-slate-100 p-3.5 rounded-2xl bg-slate-50/50 flex justify-between items-center text-xs hover-card-effect">
                    <div className="overflow-hidden space-y-0.5">
                      <span className="font-bold text-slate-850 block truncate">{cg.name}</span>
                      <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">{cg.role}</span>
                    </div>
                    <Link to="/admin/verify-caregivers">
                      <Button size="sm" className="text-[10px] font-bold py-1.5 px-3 shadow-2xs shrink-0">
                        Verify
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
