import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Bell, Search, Menu, X, Check, BellRing } from 'lucide-react';
import { Badge } from './UI';
import { useLocation } from 'react-router-dom';

export default function DashboardNavbar({ toggleMobileSidebar }) {
  const { notifications, markAllNotificationsAsRead, currentUserRole } = useApp();
  const [notifOpen, setNotifOpen] = useState(false);
  const location = useLocation();

  const roleNotifs = notifications.filter(n => n.role === currentUserRole);
  const unreadCount = roleNotifs.filter(n => !n.read).length;

  const getBreadcrumb = () => {
    const parts = location.pathname.split('/').filter(Boolean);
    if (parts.length === 0) return "Dashboard";
    return parts.map(p => p.charAt(0).toUpperCase() + p.slice(1).replace('-', ' ')).join(' / ');
  };

  return (
    <header className="h-16 bg-white border-b border-slate-100/80 flex items-center justify-between px-6 sticky top-0 z-20 shadow-xs">
      
      {/* Mobile toggle and Breadcrumbs */}
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleMobileSidebar}
          className="p-2 rounded-xl text-slate-500 hover:bg-slate-50 md:hidden cursor-pointer"
        >
          <Menu className="w-4.5 h-4.5" />
        </button>
        
        <div>
          <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider hidden sm:block">
            Console Workspace
          </span>
          <h2 className="text-xs font-black text-slate-800 tracking-tight">
            {getBreadcrumb()}
          </h2>
        </div>
      </div>

      {/* Global Search Bar - Stripe style */}
      <div className="hidden md:flex items-center gap-2 bg-slate-50 border border-slate-200/50 rounded-xl px-3 py-1.5 w-60 max-w-xs focus-within:ring-2 focus-within:ring-primary-500/20 transition-all">
        <Search className="w-3.5 h-3.5 text-slate-400 shrink-0" />
        <input 
          type="text" 
          placeholder="Search logs, invoices..." 
          className="bg-transparent border-none text-[11px] outline-none w-full text-slate-700 font-semibold placeholder-slate-400"
        />
      </div>

      {/* Notification and System Info */}
      <div className="flex items-center gap-3">
        
        {/* Notification Bell Dropdown */}
        <div className="relative">
          <button 
            onClick={() => setNotifOpen(!notifOpen)}
            className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200/50 text-slate-655 relative transition-all cursor-pointer shadow-2xs"
          >
            {unreadCount > 0 ? (
              <BellRing className="w-4 h-4 text-primary-600 animate-swing" />
            ) : (
              <Bell className="w-4 h-4 text-slate-500" />
            )}
            
            {unreadCount > 0 && (
              <span className="absolute top-[-3px] right-[-3px] bg-rose-500 text-white font-extrabold text-[8px] w-4.5 h-4.5 rounded-full flex items-center justify-center border-2 border-white shadow-2xs">
                {unreadCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setNotifOpen(false)} />
              <div className="absolute right-0 mt-2.5 w-72 md:w-80 bg-white border border-slate-100 rounded-2xl shadow-premium py-2 z-20 overflow-hidden animate-fade-in-up">
                <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                  <span className="text-[10px] font-bold text-slate-700">Recent Alerts Log</span>
                  {unreadCount > 0 && (
                    <button 
                      onClick={() => markAllNotificationsAsRead(currentUserRole)}
                      className="text-[9px] text-primary-650 hover:text-primary-750 font-bold flex items-center gap-0.5 cursor-pointer"
                    >
                      <Check className="w-3 h-3" /> Dismiss all
                    </button>
                  )}
                </div>

                <div className="max-h-60 overflow-y-auto divide-y divide-slate-50">
                  {roleNotifs.length === 0 ? (
                    <div className="p-6 text-center text-xs text-slate-400 font-semibold">
                      No system notifications logged.
                    </div>
                  ) : (
                    roleNotifs.map((n) => (
                      <div 
                        key={n.id} 
                        className={`p-3.5 hover:bg-slate-50/50 transition-colors ${!n.read ? "bg-primary-50/10" : ""}`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className={`text-[11px] font-bold ${!n.read ? "text-slate-805" : "text-slate-500"}`}>
                            {n.title}
                          </span>
                          <span className="text-[8px] text-slate-405 font-bold shrink-0">{n.time}</span>
                        </div>
                        <p className="text-[10px] text-slate-450 mt-1 leading-normal font-semibold">{n.message}</p>
                      </div>
                    ))
                  )}
                </div>

                <div className="px-4 py-2 bg-slate-50 text-center border-t border-slate-100 text-[9px] font-bold text-slate-400 tracking-wider">
                  Care24 Platform Alerts Log
                </div>
              </div>
            </>
          )}
        </div>

        {/* Live system state */}
        <div className="hidden sm:flex items-center gap-1.5 border border-slate-200/50 bg-slate-50 px-3 py-1 rounded-xl shadow-2xs">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
          <span className="text-[9px] font-black uppercase text-slate-500 tracking-wider">Geofence Live</span>
        </div>

      </div>

    </header>
  );
}
