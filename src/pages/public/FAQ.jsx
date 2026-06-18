import React, { useState } from 'react';
import { FAQS } from '../../data/mockData';
import { Accordion } from '../../components/UI';
import { Search, HelpCircle } from 'lucide-react';

export default function FAQ() {
  const [query, setQuery] = useState("");

  const filteredFaqs = FAQS.filter(f => 
    f.question.toLowerCase().includes(query.toLowerCase()) ||
    f.answer.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 bg-dots">
      
      {/* Title */}
      <div className="text-center space-y-4 max-w-xl mx-auto">
        <span className="px-3.5 py-1 bg-primary-50 border border-primary-100/50 text-[9px] font-black uppercase text-primary-700 rounded-full inline-block">
          Support Desk
        </span>
        <h1 className="text-3xl font-black text-slate-800 tracking-tight text-gradient">
          Frequently Answered Questions
        </h1>
        <p className="text-xs text-slate-450 font-semibold leading-relaxed">
          Search details on licensing criteria, caregiver scheduling, billing calculations, and backup guarantee protocols.
        </p>
      </div>

      {/* Search Input */}
      <div className="max-w-md mx-auto bg-white border border-slate-150 p-2.5 rounded-2xl shadow-soft flex items-center gap-2.5 focus-within:ring-2 focus-within:ring-primary-500/20 transition-all">
        <Search className="w-4.5 h-4.5 text-slate-450 shrink-0 ml-1" />
        <input 
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search vetting checks, billing rates..."
          className="bg-transparent border-none text-xs outline-none w-full text-slate-700 font-semibold placeholder-slate-400"
        />
      </div>

      {/* Accordions */}
      <div className="space-y-6">
        {filteredFaqs.length === 0 ? (
          <div className="text-center py-12 bg-white border border-slate-100 rounded-2xl p-10 max-w-sm mx-auto space-y-3 shadow-soft">
            <HelpCircle className="w-10 h-10 text-slate-200 mx-auto" />
            <h4 className="text-sm font-bold text-slate-750">No FAQs Match</h4>
            <p className="text-[11px] text-slate-450 font-semibold leading-relaxed">Try checking another query or contact our 24/7 care hotline.</p>
          </div>
        ) : (
          <Accordion items={filteredFaqs} />
        )}
      </div>

    </div>
  );
}
