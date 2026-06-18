import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Card, Button } from '../../components/UI';
import { Search, Stethoscope, HeartPulse, ChevronRight, Activity, Smile, ShieldAlert, Award } from 'lucide-react';

export default function Services() {
  const { services } = useApp();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Clinical Care", "General Care", "Rehabilitation", "Preventative"];

  const filteredServices = services.filter(s => {
    const matchesSearch = s.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          s.shortDesc.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || s.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getServiceIcon = (iconName) => {
    switch (iconName) {
      case "Activity": return <Activity className="w-5 h-5 text-primary-500" />;
      case "Heart": return <HeartPulse className="w-5 h-5 text-brand-500" />;
      case "TrendingUp": return <Award className="w-5 h-5 text-indigo-500" />;
      case "Clock": return <ChevronRight className="w-5 h-5 text-teal-500" />;
      case "Users": return <Smile className="w-5 h-5 text-amber-500" />;
      case "ShieldAlert": return <ShieldAlert className="w-5 h-5 text-rose-500" />;
      default: return <Stethoscope className="w-5 h-5 text-primary-500" />;
    }
  };

  return (
    <div className="space-y-12 pb-16 pt-8 bg-dots">
      
      {/* Title */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="px-3.5 py-1 bg-emerald-50 border border-emerald-100/50 text-[9px] font-black uppercase text-teal-700 rounded-full inline-block">
          Care Catalogue
        </span>
        <h1 className="text-3xl md:text-5xl font-black text-slate-800 tracking-tight text-gradient">
          Home Care Solutions for Families
        </h1>
        <p className="text-xs sm:text-sm text-slate-450 font-semibold max-w-xl mx-auto">
          Deploy physical therapists, critical-care nurses, or long-term personal attendants securely through our verified system.
        </p>
      </section>

      {/* Filter and Search Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-slate-100 p-4 rounded-2xl shadow-soft flex flex-col md:flex-row gap-4 items-center justify-between">
          
          {/* Search bar input */}
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-200/50 rounded-xl px-3.5 py-2 w-full md:max-w-md focus-within:ring-2 focus-within:ring-primary-500/20 transition-all">
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search nursing, physiotherapy, clinical logs..." 
              className="bg-transparent border-none text-[11px] outline-none w-full text-slate-700 font-semibold placeholder-slate-400"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-1.5 w-full md:w-auto">
            {categories.map((c, i) => (
              <button
                key={i}
                onClick={() => setSelectedCategory(c)}
                className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer ${
                  selectedCategory === c 
                    ? "bg-slate-900 text-white shadow-soft border border-slate-950" 
                    : "bg-slate-50 text-slate-500 hover:bg-slate-100 hover:text-slate-700"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {filteredServices.length === 0 ? (
          <div className="text-center py-20 bg-white border border-slate-100 rounded-3xl p-10 max-w-sm mx-auto space-y-4">
            <ShieldAlert className="w-10 h-10 text-slate-300 mx-auto" />
            <h3 className="text-base font-bold text-slate-700">No Services Found</h3>
            <p className="text-[11px] text-slate-400 font-semibold">We couldn't find matches for "{searchQuery}". Try selecting another category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => (
              <Card key={service.id} className="flex flex-col justify-between" hoverEffect={true}>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="bg-primary-50/50 p-2.5 rounded-xl border border-primary-100/50 inline-block">
                      {getServiceIcon(service.icon)}
                    </div>
                    <span className="text-[9px] font-black uppercase text-teal-700 bg-teal-50 border border-teal-150 px-2 py-0.5 rounded">
                      {service.category}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-800 tracking-tight">{service.title}</h3>
                  <p className="text-xs leading-relaxed text-slate-500 font-semibold">{service.shortDesc}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-50 flex items-center justify-between">
                  <div>
                    <span className="text-[9px] text-slate-400 font-bold block uppercase tracking-wider">Hourly Rate</span>
                    <span className="text-sm font-extrabold text-slate-700">${service.pricePerHour} / Hr</span>
                  </div>
                  <div className="flex gap-1.5">
                    <Link to={`/services/${service.id}`}>
                      <Button size="sm" variant="secondary" className="text-[11px] font-bold py-1.5 shadow-2xs">
                        Details
                      </Button>
                    </Link>
                    <Link to="/auth/login">
                      <Button size="sm" variant="primary" className="text-[11px] font-bold py-1.5 shadow-2xs">
                        Book Plan
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </section>

    </div>
  );
}
