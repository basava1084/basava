import React from 'react';
import { useApp } from '../../context/AppContext';
import { Card, StarRating } from '../../components/UI';
import { Smile, MessageSquare, Quote, Heart } from 'lucide-react';

export default function Testimonials() {
  const { caregivers } = useApp();

  // Unified testimonials list
  const clientFeedbacks = [
    { name: "Christopher Reynolds", relationship: "Son of Margaret (82)", quote: "Care24 has changed our lives. Finding Sister Mary for my mother's post-stroke recovery was incredibly simple. The daily nursing notes kept our whole family in the loop.", rating: 5, avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150" },
    { name: "Dr. Amanda Sterling", relationship: "Daughter of Arthur (87)", quote: "As a physician, I had very high standards for my father's home care. Dr. Sarah Jenkins exceeded them all. Her home physiotherapy rehab has gotten my dad walking in the garden again.", rating: 5, avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150" },
    { name: "Vikram & Neha Malhotra", relationship: "Family of Devraj (79)", quote: "Living overseas makes caring for elderly parents stressful. With Care24's weekly home checkups, we receive detailed diagnostic dashboards and medical check lists that give us peace of mind.", rating: 5, avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=150" },
    { name: "Sarah K. Jenkins", relationship: "Wife of Robert (74)", quote: "Companion care with Elena Rostova has been a godsend. She prepares healthy diabetic meals, plays chess with Robert, and escorts him safely on walks.", rating: 4.9, avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150" }
  ];

  return (
    <div className="space-y-16 pb-16 pt-10">
      
      {/* Title */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="px-3.5 py-1 bg-primary-50 border border-primary-100 text-xs font-black uppercase text-primary-700 rounded-full inline-block">
          Platform Reviews
        </span>
        <h1 className="text-3xl md:text-5xl font-black text-slate-800 tracking-tight text-gradient">
          Client Feedback & Stories
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 font-semibold max-w-xl mx-auto">
          Read what families say about our clinical attendants, nurses, and home physiotherapy plans.
        </p>
      </section>

      {/* Grid of Feedbacks */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {clientFeedbacks.map((item, idx) => (
            <Card key={idx} className="relative flex flex-col justify-between" hoverEffect={true}>
              <Quote className="w-10 h-10 text-primary-500/10 absolute top-4 right-6 stroke-[3]" />
              <div className="space-y-4">
                <StarRating rating={item.rating} />
                <p className="text-xs md:text-sm text-slate-600 font-medium leading-relaxed italic">
                  "{item.quote}"
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-50 flex items-center gap-3">
                <img src={item.avatar} alt={item.name} className="w-10 h-10 rounded-full object-cover shrink-0" />
                <div>
                  <h4 className="text-xs font-bold text-slate-800">{item.name}</h4>
                  <span className="text-[10px] text-slate-400 font-semibold">{item.relationship}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

    </div>
  );
}
