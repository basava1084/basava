import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Card, Button, StarRating, Badge } from '../../components/UI';
import { Search, SlidersHorizontal, ShieldCheck, Heart, Award, Calendar, DollarSign, UserCheck } from 'lucide-react';

export default function CaregiversListing() {
  const { caregivers } = useApp();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("All");
  const [maxRate, setMaxRate] = useState(60);

  const specialties = ["All", "Stroke Recovery", "Post-Surgical Care", "Alzheimer's Support", "Senior Companionship", "Bedbound Elder Support"];

  const filteredCaregivers = caregivers.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          c.role.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesSpecialty = selectedSpecialty === "All" || 
                             c.specializations.includes(selectedSpecialty);
                             
    const matchesRate = c.hourlyRate <= maxRate;

    return matchesSearch && matchesSpecialty && matchesRate;
  });

  return (
    <div className="space-y-12 pb-16 pt-8 bg-dots">
      
      {/* Title */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="px-3.5 py-1 bg-primary-50 border border-primary-100 text-[9px] font-black uppercase text-primary-700 rounded-full inline-block">
          Specialists Roster
        </span>
        <h1 className="text-3xl md:text-5xl font-black text-slate-800 tracking-tight text-gradient">
          Our Verified Healthcare Assistants
        </h1>
        <p className="text-xs sm:text-sm text-slate-450 font-semibold max-w-xl mx-auto">
          We screen all applicants. Review clinical licenses, hourly rates, experience ratings, and availability schedules below.
        </p>
      </section>

      {/* Main Grid: Filters + Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Filter Sidebar Panel */}
        <div className="lg:col-span-3 bg-white border border-slate-100 p-6 rounded-2xl shadow-soft space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-50">
            <h3 className="text-xs font-bold text-slate-800 tracking-tight flex items-center gap-1.5 uppercase">
              <SlidersHorizontal className="w-4 h-4 text-primary-500" /> Filters
            </h3>
            <button 
              onClick={() => {
                setSearchQuery("");
                setSelectedSpecialty("All");
                setMaxRate(60);
              }}
              className="text-[9px] text-slate-400 hover:text-primary-655 font-bold uppercase tracking-wider cursor-pointer"
            >
              Reset All
            </button>
          </div>

          {/* Search */}
          <div className="space-y-2">
            <label className="text-[9px] font-black uppercase text-slate-400 tracking-wider">Search Name</label>
            <div className="flex items-center gap-2 bg-slate-50 border border-slate-200/50 rounded-xl px-3.5 py-2 w-full focus-within:ring-2 focus-within:ring-primary-500/20 transition-all">
              <Search className="w-4 h-4 text-slate-400" />
              <input 
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Doctor, Sister Mary..."
                className="bg-transparent border-none text-[11px] outline-none w-full text-slate-700 font-semibold"
              />
            </div>
          </div>

          {/* Specialty Select */}
          <div className="space-y-2">
            <label className="text-[9px] font-black uppercase text-slate-400 tracking-wider">Specialty Focus</label>
            <select
              value={selectedSpecialty}
              onChange={(e) => setSelectedSpecialty(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200/50 rounded-xl p-2.5 text-xs font-semibold text-slate-600 outline-none"
            >
              {specialties.map((s, i) => (
                <option key={i} value={s}>{s}</option>
              ))}
            </select>
          </div>

          {/* Pricing Scale Range */}
          <div className="space-y-3">
            <div className="flex justify-between text-[9px] font-black uppercase text-slate-400 tracking-wider">
              <span>Max Wage Rate</span>
              <span className="text-primary-600 font-bold">${maxRate}/hr</span>
            </div>
            <input 
              type="range" 
              min="20"
              max="60"
              step="2"
              value={maxRate}
              onChange={(e) => setMaxRate(Number(e.target.value))}
              className="w-full accent-primary-500 cursor-pointer"
            />
            <div className="flex justify-between text-[8px] font-bold text-slate-400">
              <span>$20/hr</span>
              <span>$60/hr</span>
            </div>
          </div>

        </div>

        {/* Right Column: Caregivers Listing Grid */}
        <div className="lg:col-span-9">
          {filteredCaregivers.length === 0 ? (
            <div className="text-center py-20 bg-white border border-slate-100 rounded-3xl p-10 max-w-sm mx-auto space-y-4">
              <UserCheck className="w-10 h-10 text-slate-300 mx-auto" />
              <h3 className="text-base font-bold text-slate-750">No Specialists Match</h3>
              <p className="text-xs text-slate-450 font-semibold leading-relaxed">Try broadening your pricing scale or resetting filters to default.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCaregivers.map((cg) => (
                <Card key={cg.id} className="flex flex-col justify-between" hoverEffect={true}>
                  <div className="space-y-4">
                    
                    {/* Header */}
                    <div className="flex items-start gap-3.5">
                      <img 
                        src={cg.avatar} 
                        alt={cg.name} 
                        className="w-12 h-12 rounded-xl object-cover shrink-0 ring-2 ring-primary-500/10"
                      />
                      <div className="overflow-hidden space-y-0.5">
                        <div className="flex items-center gap-1.5">
                          <h4 className="text-xs font-bold text-slate-800 truncate" title={cg.name}>{cg.name}</h4>
                          {cg.verified && <ShieldCheck className="w-4 h-4 text-teal-600 shrink-0 fill-teal-50" />}
                        </div>
                        <span className="text-[9px] text-slate-400 font-bold block uppercase tracking-wider truncate" title={cg.role}>
                          {cg.role}
                        </span>
                        <div className="pt-0.5">
                          <Badge status={cg.status} className="text-[8px]" />
                        </div>
                      </div>
                    </div>

                    {/* Bio Snippet */}
                    <p className="text-xs text-slate-500 font-semibold leading-relaxed line-clamp-3">
                      {cg.bio}
                    </p>

                    {/* Specializations Tag row */}
                    <div className="flex flex-wrap gap-1">
                      {cg.specializations.map((spec, i) => (
                        <span key={i} className="text-[8px] font-black text-teal-700 bg-teal-50 border border-teal-100/50 px-2 py-0.5 rounded">
                          {spec}
                        </span>
                      ))}
                    </div>

                  </div>

                  {/* Pricing and Action footer */}
                  <div className="mt-6 pt-4 border-t border-slate-50 flex items-center justify-between font-semibold text-xs text-slate-550">
                    <div>
                      <span className="text-[8px] text-slate-405 font-bold block uppercase">Wage Rate</span>
                      <span className="text-sm font-black text-slate-850">${cg.hourlyRate}/hr</span>
                    </div>
                    <div className="flex gap-1.5">
                      <Link to={`/caregivers/${cg.id}`}>
                        <Button size="sm" variant="secondary" className="text-[11px] font-bold py-1.5 shadow-2xs">
                          Profile
                        </Button>
                      </Link>
                      <Link to="/auth/login">
                        <Button size="sm" variant="primary" className="text-[11px] font-bold py-1.5 shadow-2xs">
                          Book
                        </Button>
                      </Link>
                    </div>
                  </div>

                </Card>
              ))}
            </div>
          )}
        </div>

      </section>

    </div>
  );
}
