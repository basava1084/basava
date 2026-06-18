import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Button } from './UI';
import { Menu, X, Activity, User, ShieldAlert, LogOut, ChevronDown, Check } from 'lucide-react';

export default function Navbar() {
  const { currentUserRole, loginAs, logout, currentUser } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [roleDropOpen, setRoleDropOpen] = useState(false);
  const location = useLocation();

  const links = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Caregivers", path: "/caregivers" },
    { name: "How It Works", path: "/how-it-works" },
    { name: "Testimonials", path: "/testimonials" },
    { name: "Contact", path: "/contact" },
    { name: "FAQs", path: "/faq" }
  ];

  const activeLink = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-40 w-full bg-white/70 backdrop-blur-md border-b border-slate-100/80 transition-all duration-300 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-18">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-slate-900 p-2 rounded-xl text-white shadow-soft">
              <Activity className="w-5 h-5 stroke-[2.5] text-primary-400" />
            </div>
            <span className="text-lg font-black text-slate-800 tracking-tight">
              Care<span className="text-primary-500">24</span>
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1">
            {links.map((link) => {
              const active = activeLink(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 relative ${
                    active 
                      ? "text-primary-700 font-extrabold" 
                      : "text-slate-500 hover:text-slate-850 hover:bg-slate-50/50"
                  }`}
                >
                  {link.name}
                  {active && (
                    <span className="absolute bottom-[-16px] left-3 right-3 h-[2px] bg-primary-500 rounded-full" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* User Controls & Testing Switcher */}
          <div className="hidden lg:flex items-center gap-3">
            
            {/* Quick Testing Switcher */}
            <div className="relative">
              <button 
                onClick={() => setRoleDropOpen(!roleDropOpen)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider bg-slate-50 text-slate-500 hover:bg-slate-100 border border-slate-200/50 transition-all cursor-pointer shadow-2xs"
              >
                Sim: <span className="text-primary-600 font-black">{currentUserRole || 'Guest'}</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>
              
              {roleDropOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setRoleDropOpen(false)} />
                  <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-100 rounded-2xl shadow-premium py-2 z-20 overflow-hidden">
                    <div className="px-3.5 py-1 text-[9px] uppercase font-black text-slate-400 border-b border-slate-50 mb-1 tracking-wider">
                      Switch Active Role
                    </div>
                    {[
                      { role: 'user', label: 'Family Member' },
                      { role: 'caregiver', label: 'Specialist Attendant' },
                      { role: 'admin', label: 'Console Admin' }
                    ].map((item) => (
                      <button
                        key={item.role}
                        onClick={() => {
                          loginAs(item.role);
                          setRoleDropOpen(false);
                        }}
                        className="w-full flex items-center justify-between px-3.5 py-2 text-[11px] text-left text-slate-650 hover:bg-slate-50 font-semibold cursor-pointer"
                      >
                        {item.label}
                        {currentUserRole === item.role && <Check className="w-3.5 h-3.5 text-brand-600" />}
                      </button>
                    ))}
                    <button
                      onClick={() => {
                        logout();
                        setRoleDropOpen(false);
                      }}
                      className="w-full flex items-center justify-between px-3.5 py-2 text-[10px] text-left text-rose-650 hover:bg-rose-50 font-bold border-t border-slate-50 mt-1 cursor-pointer"
                    >
                      Logout to Guest
                      {currentUserRole === null && <Check className="w-3.5 h-3.5 text-rose-600" />}
                    </button>
                  </div>
                </>
              )}
            </div>

            {/* Dashboard Redirect or Authentication Button */}
            {currentUserRole ? (
              <div className="flex items-center gap-1.5">
                <Link to={`/${currentUserRole}/dashboard`}>
                  <Button variant="secondary" size="sm" className="text-[11px] py-1.5 font-bold shadow-2xs">
                    Console Dashboard
                  </Button>
                </Link>
                <button 
                  onClick={logout}
                  className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50/50 transition-colors cursor-pointer"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/auth/login">
                  <button className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-600 hover:text-slate-900 transition-colors cursor-pointer">
                    Login
                  </button>
                </Link>
                <Link to="/auth/register">
                  <Button variant="primary" size="sm" className="text-[11px] py-1.5 font-bold">
                    Join Platform
                  </Button>
                </Link>
              </div>
            )}
          </div>

          {/* Hamburger Mobile Trigger */}
          <div className="flex lg:hidden items-center gap-2">
            <button 
              onClick={() => {
                if (currentUserRole === 'user') loginAs('caregiver');
                else if (currentUserRole === 'caregiver') loginAs('admin');
                else if (currentUserRole === 'admin') logout();
                else loginAs('user');
              }}
              className="px-2 py-1 rounded-lg text-[9px] font-black uppercase bg-slate-100 text-slate-600 cursor-pointer"
            >
              {currentUserRole || 'Guest'}
            </button>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-xl text-slate-500 hover:bg-slate-50 transition-all cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-100 bg-white px-4 pt-2 pb-6 space-y-1.5 shadow-inner">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileOpen(false)}
              className={`block px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                activeLink(link.path) 
                  ? "text-primary-700 bg-primary-50/50" 
                  : "text-slate-500 hover:text-primary-650 hover:bg-slate-50"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="border-t border-slate-150 pt-4 mt-2 flex flex-col gap-2.5">
            {currentUserRole ? (
              <>
                <Link 
                  to={`/${currentUserRole}/dashboard`}
                  onClick={() => setMobileOpen(false)}
                  className="w-full"
                >
                  <Button variant="primary" size="sm" className="w-full font-bold">
                    My Console Dashboard
                  </Button>
                </Link>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => {
                    logout();
                    setMobileOpen(false);
                  }}
                  className="w-full font-bold border-rose-600 text-rose-650 hover:bg-rose-50"
                >
                  Logout
                </Button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link to="/auth/login" onClick={() => setMobileOpen(false)}>
                  <Button variant="secondary" size="sm" className="w-full">Login</Button>
                </Link>
                <Link to="/auth/register" onClick={() => setMobileOpen(false)}>
                  <Button variant="primary" size="sm" className="w-full">Register</Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
