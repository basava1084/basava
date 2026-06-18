import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Card, Button, FeedbackAlert } from '../../components/UI';
import { User, Mail, Phone, MapPin, ShieldCheck, Key } from 'lucide-react';

export default function ProfileSettings() {
  const { currentUser } = useApp();
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: currentUser?.name || "Amanda Sterling",
    email: currentUser?.email || "amanda@example.com",
    phone: currentUser?.phone || "+1 (555) 432-1200",
    address: "500 Medical Plaza Blvd, New York, NY 10016"
  });

  const handleSave = (e) => {
    e.preventDefault();
    setSuccess(true);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      
      {/* Header */}
      <div>
        <h1 className="text-xl md:text-2xl font-black text-slate-800 tracking-tight">Profile & Settings</h1>
        <p className="text-xs text-slate-400 font-semibold mt-0.5">Manage communication coordinates and account security parameters</p>
      </div>

      <Card hoverEffect={false} className="space-y-6">
        
        {success && <FeedbackAlert type="success" message="Profile parameters updated successfully." />}

        <form onSubmit={handleSave} className="space-y-4 text-xs font-semibold text-slate-655">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label>Full Name</label>
              <div className="flex items-center gap-2.5 bg-slate-50 border border-slate-200/60 rounded-xl px-3.5 py-2.5">
                <User className="w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={(e) => {
                    setSuccess(false);
                    setFormData({...formData, name: e.target.value});
                  }}
                  className="bg-transparent border-none text-xs outline-none w-full text-slate-700 font-semibold"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label>Phone Number</label>
              <div className="flex items-center gap-2.5 bg-slate-50 border border-slate-200/60 rounded-xl px-3.5 py-2.5">
                <Phone className="w-4 h-4 text-slate-400" />
                <input 
                  type="tel" 
                  required
                  value={formData.phone}
                  onChange={(e) => {
                    setSuccess(false);
                    setFormData({...formData, phone: e.target.value});
                  }}
                  className="bg-transparent border-none text-xs outline-none w-full text-slate-700 font-semibold"
                />
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <label>Email Address</label>
            <div className="flex items-center gap-2.5 bg-slate-50 border border-slate-200/60 rounded-xl px-3.5 py-2.5">
              <Mail className="w-4 h-4 text-slate-400" />
              <input 
                type="email" 
                required
                value={formData.email}
                onChange={(e) => {
                  setSuccess(false);
                  setFormData({...formData, email: e.target.value});
                }}
                className="bg-transparent border-none text-xs outline-none w-full text-slate-700 font-semibold"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label>Physical Address (For Attendant Check-ins)</label>
            <div className="flex items-center gap-2.5 bg-slate-50 border border-slate-200/60 rounded-xl px-3.5 py-2.5">
              <MapPin className="w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                required
                value={formData.address}
                onChange={(e) => {
                  setSuccess(false);
                  setFormData({...formData, address: e.target.value});
                }}
                className="bg-transparent border-none text-xs outline-none w-full text-slate-700 font-semibold"
              />
            </div>
          </div>

          <Button type="submit" size="md" className="w-full text-xs">
            Save Coordination Settings
          </Button>

        </form>

      </Card>

    </div>
  );
}
