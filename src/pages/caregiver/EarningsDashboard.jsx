import React from 'react';
import { useApp } from '../../context/AppContext';
import { Card, Button, Badge, ChartPlaceholder } from '../../components/UI';
import { DollarSign, ShieldCheck, ArrowUpRight, TrendingUp } from 'lucide-react';

export default function EarningsDashboard() {
  const { currentUser } = useApp();

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div>
        <h1 className="text-xl md:text-2xl font-black text-slate-800 tracking-tight">Earnings & Cashout Insights</h1>
        <p className="text-xs text-slate-400 font-semibold mt-0.5">Manage weekly hours compensation, bank cashouts, and platform tax ledgers</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Earnings Card */}
        <Card hoverEffect={false} className="bg-slate-900 text-slate-350 md:col-span-2 flex flex-col sm:flex-row justify-between items-start sm:items-center p-6 gap-4">
          <div className="space-y-2">
            <span className="text-[10px] text-slate-450 uppercase font-black tracking-wider block">Withdrawable Balance</span>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-black text-white">${currentUser?.earnings || 1240}.00</span>
              <span className="text-xs text-slate-450">USD</span>
            </div>
            <p className="text-[10px] text-slate-500 font-semibold">Compensation for 46 completed clinical shift hours.</p>
          </div>
          <Button size="sm" className="w-full sm:w-auto text-xs bg-white text-slate-900 hover:bg-slate-50">
            Request Bank Cashout
          </Button>
        </Card>

        {/* Security check */}
        <Card hoverEffect={false} className="flex items-start gap-3 justify-center flex-col">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-8 h-8 text-teal-600 shrink-0 mt-0.5" />
            <div>
              <span className="text-xs font-bold text-slate-800 block">Direct Payout Active</span>
              <p className="text-[9px] text-slate-400 font-semibold mt-0.5 leading-relaxed">
                Bank payouts process automatically every Friday at 12:00 PM EST.
              </p>
            </div>
          </div>
        </Card>

      </div>

      {/* SVG Chart */}
      <div className="grid grid-cols-1 gap-6">
        <Card hoverEffect={false} className="space-y-4">
          <h3 className="text-sm font-bold text-slate-800 tracking-tight">Platform Earnings Analytics</h3>
          <ChartPlaceholder type="bar" dataPoints={[180, 240, 310, 480, 550]} labels={["Week 1", "Week 2", "Week 3", "Week 4", "Week 5"]} />
        </Card>
      </div>

    </div>
  );
}
