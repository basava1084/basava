import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, AlertCircle, CheckCircle2, Info, X, TrendingUp, TrendingDown } from 'lucide-react';

// Reusable Button Component with premium micro-interactions & scale springs
export const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  ...props 
}) => {
  const baseStyle = "inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:opacity-55 disabled:cursor-not-allowed cursor-pointer tracking-tight";
  
  const variants = {
    primary: "bg-slate-900 hover:bg-slate-800 text-white shadow-soft border border-slate-950 focus:ring-primary-500 hover:shadow-premium",
    secondary: "bg-white text-slate-700 border border-slate-200/80 hover:bg-slate-50 hover:border-slate-300 focus:ring-primary-500 shadow-xs",
    outline: "border border-primary-500 text-primary-650 hover:bg-primary-50/50 focus:ring-primary-500",
    danger: "bg-rose-50 text-rose-700 border border-rose-100 hover:bg-rose-100 focus:ring-rose-500",
    success: "bg-emerald-50 text-emerald-700 border border-emerald-100 hover:bg-emerald-100 focus:ring-emerald-500",
    glass: "glass-card text-slate-800 hover:bg-white border-slate-200 focus:ring-primary-500 shadow-xs"
  };

  const sizes = {
    sm: "px-3.5 py-1.5 text-[11px]",
    md: "px-4.5 py-2.5 text-xs",
    lg: "px-6 py-3.5 text-sm"
  };

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};

// Reusable Card Component with premium HSL borders & lift effects
export const Card = ({ 
  children, 
  variant = 'default', 
  className = '', 
  hoverEffect = true,
  ...props 
}) => {
  const styles = {
    default: "bg-white border border-slate-100 rounded-2xl shadow-soft",
    glass: "glass-card rounded-2xl shadow-soft",
    accent: "bg-gradient-soft border border-primary-100/50 rounded-2xl shadow-soft"
  };

  const hoverStyle = hoverEffect ? "hover-card-effect" : "";

  return (
    <div 
      className={`${styles[variant]} ${hoverStyle} p-5 md:p-6 ${className}`} 
      {...props}
    >
      {children}
    </div>
  );
};

// Vetting & Status Badge with fine muted layouts
export const Badge = ({ status, className = '' }) => {
  const map = {
    "Upcoming": "bg-sky-50/60 text-sky-700 border border-sky-100",
    "Active": "bg-teal-50/80 text-teal-700 border border-teal-150 animate-pulse-subtle",
    "Completed": "bg-slate-50 text-slate-650 border border-slate-150",
    "Cancelled": "bg-rose-50 text-rose-700 border border-rose-100",
    "Verified": "bg-emerald-50 text-emerald-700 border border-emerald-100",
    "Pending Verification": "bg-amber-50 text-amber-700 border border-amber-100",
    "Resolved": "bg-emerald-50 text-emerald-700 border border-emerald-100",
    "Open": "bg-rose-50 text-rose-700 border border-rose-100",
    "Paid": "bg-primary-50 text-primary-750 border border-primary-100"
  };

  const badgeStyle = map[status] || "bg-slate-50 text-slate-600 border border-slate-150";

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-lg text-[9px] font-black uppercase tracking-wider ${badgeStyle} ${className}`}>
      {status}
    </span>
  );
};

// Reusable Modal Component with glassmorphism backdrop & spring scales
export const Modal = ({ isOpen, onClose, title, children, className = '' }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs"
          />
          
          {/* Content Container */}
          <motion.div 
            initial={{ scale: 0.97, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.97, opacity: 0, y: 10 }}
            transition={{ type: "spring", duration: 0.4 }}
            className={`relative w-full max-w-lg bg-white rounded-[24px] shadow-premium border border-slate-100 overflow-hidden z-10 ${className}`}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-800 tracking-tight">{title}</h3>
              <button 
                onClick={onClose}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-650 hover:bg-slate-50 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            {/* Body */}
            <div className="p-6 max-h-[75vh] overflow-y-auto">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

// Reusable FAQ Accordion
export const Accordion = ({ items }) => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div 
            key={idx} 
            className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-soft transition-all duration-300"
          >
            <button
              onClick={() => toggle(idx)}
              className="w-full flex items-center justify-between px-5 py-4 text-left font-bold text-slate-800 hover:bg-slate-50/50 transition-colors cursor-pointer"
            >
              <span className="text-xs sm:text-sm tracking-tight">{item.question}</span>
              <motion.span
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                className="text-primary-500 font-mono text-sm font-bold"
              >
                {isOpen ? '−' : '+'}
              </motion.span>
            </button>
            
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                >
                  <div className="px-5 pb-4.5 pt-1 text-slate-500 text-xs leading-relaxed border-t border-slate-50 font-semibold">
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
};

// Stripe-style KPI Dashboard Widget
export const AnalyticsCard = ({ title, value, change, isPositive = true, icon: Icon, color = "blue" }) => {
  const colors = {
    blue: "bg-blue-50 text-blue-600 border-blue-100/50",
    green: "bg-emerald-50 text-emerald-600 border-emerald-100/50",
    teal: "bg-teal-50 text-teal-600 border-teal-100/50",
    indigo: "bg-indigo-50 text-indigo-600 border-indigo-100/50",
    red: "bg-rose-50 text-rose-600 border-rose-100/50"
  };

  return (
    <Card className="flex flex-col justify-between border-slate-100" hoverEffect={true}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{title}</p>
          <h3 className="text-2xl font-black text-slate-800 mt-2 tracking-tight">{value}</h3>
        </div>
        <div className={`p-2.5 rounded-xl border ${colors[color] || colors.blue}`}>
          {Icon && <Icon className="w-5 h-5" />}
        </div>
      </div>
      
      {change && (
        <div className="flex items-center gap-1.5 mt-3.5 text-[10px] font-bold">
          {isPositive ? (
            <span className="flex items-center text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100/50">
              <TrendingUp className="w-3 h-3 mr-0.5" />
              {change}
            </span>
          ) : (
            <span className="flex items-center text-rose-600 bg-rose-50 px-2 py-0.5 rounded-md border border-rose-100/50">
              <TrendingDown className="w-3 h-3 mr-0.5" />
              {change}
            </span>
          )}
          <span className="text-slate-400">vs last month</span>
        </div>
      )}
    </Card>
  );
};

// Premium SVG Gradient Chart
export const ChartPlaceholder = ({ type = "line", dataPoints = [12, 19, 13, 25, 22, 32, 38], labels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"] }) => {
  const max = Math.max(...dataPoints) * 1.15;
  const min = 0;
  
  const height = 180;
  const width = 500;
  const padding = 30;

  const points = dataPoints.map((val, i) => {
    const x = padding + (i * (width - 2 * padding)) / (dataPoints.length - 1);
    const y = height - padding - ((val - min) * (height - 2 * padding)) / (max - min);
    return { x, y, value: val, label: labels[i] };
  });

  const pathD = points.reduce((acc, p, i) => {
    return i === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`;
  }, "");

  const areaD = points.length > 0 
    ? `${pathD} L ${points[points.length - 1].x} ${height - padding} L ${points[0].x} ${height - padding} Z`
    : "";

  return (
    <div className="w-full bg-slate-50/50 border border-slate-100 rounded-2xl p-4 overflow-hidden">
      <div className="flex items-center justify-between mb-4.5">
        <span className="text-[10px] font-bold text-slate-405 uppercase tracking-wider">Metrics Analytics</span>
        <span className="text-[9px] text-primary-600 bg-primary-50 px-2 py-0.5 rounded-md font-bold uppercase border border-primary-100/50">
          Realtime Simulated
        </span>
      </div>
      <div className="relative h-[180px] w-full">
        {type === "line" ? (
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible">
            <defs>
              <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.18"/>
                <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.0"/>
              </linearGradient>
              <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#0284c7" />
                <stop offset="100%" stopColor="#10b981" />
              </linearGradient>
            </defs>

            {/* Grid coordinates */}
            {[0, 0.25, 0.5, 0.75, 1].map((ratio, index) => {
              const y = padding + ratio * (height - 2 * padding);
              return (
                <line 
                  key={index} 
                  x1={padding} 
                  y1={y} 
                  x2={width - padding} 
                  y2={y} 
                  stroke="#e2e8f0" 
                  strokeDasharray="4 4" 
                  strokeWidth="0.75" 
                />
              );
            })}

            {/* Area Path fill */}
            <path d={areaD} fill="url(#areaGrad)" />

            {/* Main Gradient Line */}
            <path d={pathD} fill="none" stroke="url(#lineGrad)" strokeWidth="2.5" strokeLinecap="round" />

            {/* Coordinates Ticks */}
            {points.map((p, i) => (
              <g key={i}>
                <circle 
                  cx={p.x} 
                  cy={p.y} 
                  r="4" 
                  fill="#ffffff" 
                  stroke="#0284c7" 
                  strokeWidth="2.5" 
                />
                <text 
                  x={p.x} 
                  y={height - 6} 
                  textAnchor="middle" 
                  fontSize="9" 
                  fill="#94a3b8" 
                  fontWeight="bold"
                >
                  {p.label}
                </text>
                <text 
                  x={p.x} 
                  y={p.y - 10} 
                  textAnchor="middle" 
                  fontSize="8" 
                  fill="#1e293b" 
                  fontWeight="black"
                >
                  ${p.value}
                </text>
              </g>
            ))}
          </svg>
        ) : (
          <div className="flex items-end justify-between h-full px-2 pb-6 pt-4">
            {dataPoints.map((val, idx) => {
              const pct = (val / max) * 100;
              return (
                <div key={idx} className="flex flex-col items-center flex-1 mx-2">
                  <div className="text-[9px] font-black text-slate-800 mb-1">${val}</div>
                  <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: `${pct}%` }}
                    transition={{ duration: 0.5, delay: idx * 0.05 }}
                    className="w-full bg-gradient-to-t from-primary-500 to-brand-500 rounded-t-md min-h-[6px]"
                  />
                  <div className="text-[9px] font-bold text-slate-400 mt-2">{labels[idx]}</div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

// Reusable StarRating component
export const StarRating = ({ rating = 5 }) => {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star 
          key={s} 
          className={`w-3.5 h-3.5 ${s <= Math.round(rating) ? 'text-amber-400 fill-amber-400' : 'text-slate-200'}`} 
        />
      ))}
      <span className="text-[10px] font-bold text-slate-600 ml-1.5">{rating}</span>
    </div>
  );
};

// Upgraded high contrast alerts
export const FeedbackAlert = ({ type = "info", message, className = '' }) => {
  const icons = {
    info: <Info className="w-4.5 h-4.5 text-blue-600 flex-shrink-0" />,
    success: <CheckCircle2 className="w-4.5 h-4.5 text-emerald-600 flex-shrink-0" />,
    warning: <AlertCircle className="w-4.5 h-4.5 text-amber-600 flex-shrink-0" />,
    error: <AlertCircle className="w-4.5 h-4.5 text-red-650 flex-shrink-0" />
  };

  const bgStyles = {
    info: "bg-blue-50/50 border-blue-100 text-blue-800",
    success: "bg-emerald-50/50 border-emerald-100 text-emerald-800",
    warning: "bg-amber-50/50 border-amber-100 text-amber-800",
    error: "bg-red-50/50 border-red-100/80 text-red-800"
  };

  return (
    <div className={`flex items-start gap-2.5 p-3.5 rounded-xl border ${bgStyles[type]} ${className}`}>
      {icons[type]}
      <p className="text-[11px] font-medium leading-relaxed">{message}</p>
    </div>
  );
};
