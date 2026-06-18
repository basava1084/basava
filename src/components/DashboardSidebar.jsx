import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { 
  Activity, LayoutDashboard, Users, CalendarDays, 
  CreditCard, ShieldCheck, HeartHandshake, AlertOctagon, 
  Settings, Clock, FileBadge, ChevronLeft, ChevronRight,
  TrendingUp, HelpCircle, LogOut, ShieldAlert
} from 'lucide-react';

export default function DashboardSidebar({ collapsed, toggleCollapse }) {
  const { currentUserRole, currentUser, loginAs, logout } = useApp();
  const location = useLocation();

  const isLinkActive = (path) => location.pathname === path;

  // Dynamic Navigation Links based on role
  const getNavLinks = () => {
    switch (currentUserRole) {
      case 'user':
        return [
          { name: "Overview", path: "/user/dashboard", icon: LayoutDashboard },
          { name: "Patient Files", path: "/user/patient-profile", icon: Users },
          { name: "Book Caregiver", path: "/user/book-service", icon: CalendarDays },
          { name: "My Bookings", path: "/user/my-bookings", icon: Clock },
          { name: "Wallet & Payments", path: "/user/payments", icon: CreditCard },
          { name: "Support Center", path: "/user/support-center", icon: HelpCircle },
          { name: "Profile & Settings", path: "/user/settings", icon: Settings },
        ];
      case 'caregiver':
        return [
          { name: "Care Overview", path: "/caregiver/dashboard", icon: LayoutDashboard },
          { name: "My Vetting Profile", path: "/caregiver/my-profile", icon: FileBadge },
          { name: "Availability Grid", path: "/caregiver/availability", icon: CalendarDays },
          { name: "Incoming Requests", path: "/caregiver/requests", icon: Clock },
          { name: "Active Care Jobs", path: "/caregiver/active-jobs", icon: HeartHandshake },
          { name: "Earnings Insights", path: "/caregiver/earnings", icon: TrendingUp },
          { name: "Account Settings", path: "/caregiver/settings", icon: Settings },
        ];
      case 'admin':
        return [
          { name: "Platform Admin", path: "/admin/dashboard", icon: LayoutDashboard },
          { name: "Manage Families", path: "/admin/users", icon: Users },
          { name: "Manage Specialists", path: "/admin/caregivers", icon: HeartHandshake },
          { name: "Background Vetting", path: "/admin/verify-caregivers", icon: ShieldCheck },
          { name: "Platform Bookings", path: "/admin/bookings", icon: CalendarDays },
          { name: "Disputes & Incidents", path: "/admin/complaints", icon: AlertOctagon },
          { name: "Platform Settings", path: "/admin/settings", icon: Settings },
        ];
      default:
        return [];
    }
  };

  const navLinks = getNavLinks();

  return (
    <aside 
      className={`fixed top-0 bottom-0 left-0 z-30 bg-slate-950 text-slate-400 border-r border-slate-900 transition-all duration-300 flex flex-col justify-between ${
        collapsed ? "w-16" : "w-60"
      }`}
    >
      
      {/* Brand Header */}
      <div>
        <div className="h-16 flex items-center justify-between px-4 sm:px-5 border-b border-slate-900">
          <Link to="/" className="flex items-center gap-2 overflow-hidden">
            <div className="bg-slate-900 p-1.5 rounded-lg text-primary-400 shrink-0 border border-slate-800 shadow-sm">
              <Activity className="w-4.5 h-4.5 stroke-[2.5]" />
            </div>
            {!collapsed && (
              <span className="text-sm font-black text-white tracking-tight">
                Care<span className="text-primary-500">24</span>
              </span>
            )}
          </Link>
          
          <button 
            onClick={toggleCollapse}
            className="p-1 rounded-lg hover:bg-slate-900 text-slate-500 hover:text-white hidden md:block cursor-pointer"
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Current Active Account Profile Display */}
        {currentUser && (
          <div className={`p-4 border-b border-slate-900 bg-slate-900/10 flex items-center ${collapsed ? "justify-center" : "gap-3"}`}>
            <img 
              src={currentUser.avatar} 
              alt={currentUser.name} 
              className="w-8.5 h-8.5 rounded-xl object-cover ring-2 ring-primary-500/20 shrink-0" 
            />
            {!collapsed && (
              <div className="overflow-hidden">
                <h5 className="text-[11px] font-bold text-white truncate leading-tight">{currentUser.name}</h5>
                <span className="text-[9px] uppercase font-black text-teal-400 tracking-wider block mt-0.5">
                  {currentUserRole}
                </span>
              </div>
            )}
          </div>
        )}

        {/* Dynamic Navigation Directory */}
        <nav className="p-2 space-y-1 overflow-y-auto max-h-[55vh]">
          {navLinks.map((item, idx) => {
            const Icon = item.icon;
            const active = isLinkActive(item.path);
            return (
              <Link 
                key={idx}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2 rounded-xl text-[11px] font-bold transition-all duration-200 ${
                  active 
                    ? "bg-slate-900 text-white shadow-soft border border-slate-800" 
                    : "text-slate-400 hover:bg-slate-900/40 hover:text-slate-200"
                } ${collapsed ? "justify-center" : ""}`}
                title={item.name}
              >
                <Icon className={`w-4 h-4 ${active ? "text-primary-400" : "text-slate-400"}`} />
                {!collapsed && <span>{item.name}</span>}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Role Quick Swapper styled as Workspace selector */}
      <div className="p-3 border-t border-slate-900 bg-slate-900/10">
        {!collapsed && (
          <div className="mb-2 px-2 text-[8px] uppercase font-black text-slate-500 tracking-wider flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-primary-500" /> Simulated Workspace
          </div>
        )}
        <div className={`flex flex-col gap-1.5 ${collapsed ? "items-center" : ""}`}>
          
          {!collapsed ? (
            <div className="grid grid-cols-3 gap-1 bg-slate-950 p-1 rounded-xl border border-slate-900">
              {[
                { role: 'user', label: 'Family' },
                { role: 'caregiver', label: 'Staff' },
                { role: 'admin', label: 'Admin' }
              ].map(x => (
                <button
                  key={x.role}
                  onClick={() => loginAs(x.role)}
                  className={`text-[8.5px] font-black uppercase py-1 rounded cursor-pointer transition-colors ${
                    currentUserRole === x.role 
                      ? "bg-slate-900 text-white border border-slate-800 shadow-sm" 
                      : "text-slate-500 hover:text-slate-350"
                  }`}
                >
                  {x.label}
                </button>
              ))}
            </div>
          ) : (
            <button 
              onClick={() => {
                if (currentUserRole === 'user') loginAs('caregiver');
                else if (currentUserRole === 'caregiver') loginAs('admin');
                else loginAs('user');
              }}
              className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center text-[10px] font-black text-teal-400 border border-slate-800 cursor-pointer"
              title="Quick Toggle Role"
            >
              {currentUserRole?.[0]?.toUpperCase()}
            </button>
          )}

          <Link to="/" className="w-full">
            <button 
              onClick={logout}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-[11px] font-bold text-rose-450 hover:bg-rose-950/20 hover:text-rose-400 transition-colors ${
                collapsed ? "justify-center" : ""
              } cursor-pointer`}
            >
              <LogOut className="w-4 h-4 shrink-0" />
              {!collapsed && <span>Public Portal</span>}
            </button>
          </Link>
        </div>
      </div>

    </aside>
  );
}
