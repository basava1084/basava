import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, PhoneCall, ShieldCheck, Heart, Calendar, HelpCircle, Mail } from 'lucide-react';
import { Button } from './UI';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-900">
      
      {/* 24/7 Emergency Support Helpline Banner */}
      <div className="bg-gradient-to-r from-rose-650 via-red-600 to-amber-600 text-white shadow-inner">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-7 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="bg-white/10 p-3 rounded-2xl animate-bounce shrink-0">
              <ShieldCheck className="w-7 h-7 text-white" />
            </div>
            <div>
              <h4 className="text-md md:text-lg font-black tracking-tight leading-tight">Need Immediate Emergency Clinical Placement?</h4>
              <p className="text-xs text-rose-50 font-semibold mt-0.5">Critical care geriatric nurses and private ambulances on standby 24/7.</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
            <a 
              href="tel:+18005552424" 
              className="flex items-center justify-center gap-2 bg-white text-rose-600 hover:bg-slate-50 px-5.5 py-3 rounded-xl font-black text-xs transition-all shadow-soft w-full sm:w-auto text-center cursor-pointer"
            >
              <PhoneCall className="w-4 h-4 animate-pulse" />
              1-800-555-CARE (2424)
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Directory */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 md:gap-12 items-start">
        
        {/* Brand Column (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="flex items-center gap-2">
            <div className="bg-gradient-to-tr from-primary-500 to-brand-400 p-1.5 rounded-lg text-white">
              <Activity className="w-4.5 h-4.5" />
            </div>
            <span className="text-lg font-black text-white tracking-tight">Care24</span>
          </div>
          <p className="text-xs leading-relaxed text-slate-400 max-w-sm">
            Care24 is the leading digital healthcare platform dedicated to connecting families with certified geriatric nurses, attendants, and home-care assistants. We prioritize clinical dignity, safety, and rigorous vetting above all else.
          </p>
          <div className="flex items-center gap-2 pt-1">
            <div className="flex items-center gap-1 text-[9px] uppercase font-bold text-teal-400 bg-teal-950/40 px-2 py-0.5 rounded border border-teal-900/60">
              <Heart className="w-3 h-3 fill-teal-400" /> Vetted Caregivers
            </div>
            <div className="flex items-center gap-1 text-[9px] uppercase font-bold text-primary-400 bg-primary-950/40 px-2 py-0.5 rounded border border-primary-900/60">
              <Calendar className="w-3 h-3" /> Book 24/7
            </div>
          </div>
        </div>

        {/* Services List Column (2 cols) */}
        <div className="lg:col-span-2">
          <h4 className="text-[10px] font-bold text-white uppercase tracking-wider mb-4.5">Our Services</h4>
          <ul className="space-y-2 text-xs font-semibold">
            <li><Link to="/services" className="hover:text-primary-400 transition-colors">Registered Nursing</Link></li>
            <li><Link to="/services" className="hover:text-primary-400 transition-colors">Attendant Support</Link></li>
            <li><Link to="/services" className="hover:text-primary-400 transition-colors">Physiotherapy Rehab</Link></li>
            <li><Link to="/services" className="hover:text-primary-400 transition-colors">Post-Hospital Care</Link></li>
            <li><Link to="/services" className="hover:text-primary-400 transition-colors">Companion Care</Link></li>
            <li><Link to="/services" className="hover:text-primary-400 transition-colors">Weekly Checkups</Link></li>
          </ul>
        </div>

        {/* Quick Links Column (2 cols) */}
        <div className="lg:col-span-2">
          <h4 className="text-[10px] font-bold text-white uppercase tracking-wider mb-4.5">Quick Links</h4>
          <ul className="space-y-2 text-xs font-semibold">
            <li><Link to="/about" className="hover:text-primary-400 transition-colors">About Us</Link></li>
            <li><Link to="/how-it-works" className="hover:text-primary-400 transition-colors">How It Works</Link></li>
            <li><Link to="/testimonials" className="hover:text-primary-400 transition-colors">Testimonials</Link></li>
            <li><Link to="/faq" className="hover:text-primary-400 transition-colors">Help & FAQ Desk</Link></li>
            <li><Link to="/contact" className="hover:text-primary-400 transition-colors">Contact</Link></li>
          </ul>
        </div>

        {/* Newsletter & Office Column (4 cols) - Stripe Style */}
        <div className="lg:col-span-4 space-y-4">
          <h4 className="text-[10px] font-bold text-white uppercase tracking-wider mb-4.5">Subscribe to Clinical Updates</h4>
          <p className="text-xs leading-relaxed text-slate-400 max-w-sm">
            Receive weekly geriatric health directives compiled by our medical advisory board.
          </p>
          
          <div className="flex bg-slate-900 border border-slate-800 rounded-xl p-1 max-w-sm">
            <input 
              type="email" 
              placeholder="amanda@example.com" 
              className="bg-transparent border-none text-[11px] outline-none px-2 w-full text-slate-300 font-semibold placeholder-slate-500"
            />
            <button className="bg-slate-800 hover:bg-slate-750 text-white font-bold text-[10px] px-3.5 py-2 rounded-lg transition-colors cursor-pointer">
              Subscribe
            </button>
          </div>

          <div className="pt-2 text-[11px] leading-relaxed text-slate-500 font-semibold">
            <span className="font-bold text-slate-400 block">Corporate Office:</span>
            <span>Care24 Inc. • 500 Medical Plaza Blvd, Suite 210, New York, NY 10016</span>
          </div>
        </div>

      </div>

      {/* Corporate Info & Bottom Bar */}
      <div className="border-t border-slate-900 bg-slate-950 text-slate-550 py-5 text-xs text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-semibold text-slate-500">
          <p>© 2026 Care24 Healthcare Inc. All rights reserved. Vetting verified globally.</p>
          <div className="flex gap-4">
            <Link to="/privacy-policy" className="hover:text-slate-450 transition-colors">Privacy Protocol</Link>
            <span>•</span>
            <Link to="/terms-conditions" className="hover:text-slate-450 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>

    </footer>
  );
}
