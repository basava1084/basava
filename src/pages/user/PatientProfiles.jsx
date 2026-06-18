import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Card, Button, Badge, Modal } from '../../components/UI';
import { Plus, User, Trash2, Edit, AlertCircle } from 'lucide-react';

export default function PatientProfiles() {
  const { patients, addPatient, editPatient, deletePatient } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingPatient, setEditingPatient] = useState(null);

  const [formData, setFormData] = useState({
    name: "", age: 80, gender: "Female", relationship: "Mother",
    conditions: "", allergies: "", bloodGroup: "O+",
    emergencyContactName: "", emergencyContactPhone: "", medications: ""
  });

  const handleOpenAdd = () => {
    setEditingPatient(null);
    setFormData({
      name: "", age: 80, gender: "Female", relationship: "Mother",
      conditions: "", allergies: "", bloodGroup: "O+",
      emergencyContactName: "Amanda Sterling", emergencyContactPhone: "+1 (555) 432-1200", medications: ""
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (p) => {
    setEditingPatient(p);
    setFormData({ ...p });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name) return;

    if (editingPatient) {
      editPatient(editingPatient.id, formData);
    } else {
      addPatient(formData);
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-6 bg-dots">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl md:text-2xl font-black text-slate-805 tracking-tight">Patient Senior Profiles</h1>
          <p className="text-xs text-slate-400 font-semibold mt-0.5">Manage diagnostics logs, medications checklists, and emergency contacts</p>
        </div>
        <Button size="sm" onClick={handleOpenAdd} className="gap-1 text-[11px] font-bold py-2 shadow-2xs">
          <Plus className="w-4 h-4" /> Add Senior Profile
        </Button>
      </div>

      {/* Grid */}
      {patients.length === 0 ? (
        <Card hoverEffect={false} className="text-center py-20 max-w-sm mx-auto space-y-4 shadow-soft">
          <User className="w-10 h-10 text-slate-200 mx-auto animate-pulse-subtle" />
          <h3 className="text-sm font-bold text-slate-750">No Seniors Registered</h3>
          <p className="text-xs text-slate-450 leading-relaxed font-semibold">
            To proceed with caregiver bookings, please register at least one senior family member profile first.
          </p>
          <Button size="sm" onClick={handleOpenAdd} className="font-bold text-[11px]">
            Register Senior Now
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {patients.map((p) => (
            <Card key={p.id} hoverEffect={true} className="space-y-4 flex flex-col justify-between">
              
              <div className="space-y-4">
                {/* Header profile summary */}
                <div className="flex justify-between items-start pb-3 border-b border-slate-100/60">
                  <div className="flex items-center gap-3">
                    <div className="bg-primary-50/50 text-primary-500 p-2 rounded-xl shrink-0 border border-primary-100/50">
                      <User className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-xs font-bold text-slate-850">{p.name}</h3>
                      <span className="text-[9px] text-slate-405 font-bold uppercase tracking-wider block mt-0.5">
                        {p.relationship} • {p.age} yrs • {p.gender}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-1 shrink-0">
                    <button 
                      onClick={() => handleOpenEdit(p)}
                      className="p-1.5 rounded hover:bg-slate-50 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
                      title="Edit Patient Details"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => deletePatient(p.id)}
                      className="p-1.5 rounded hover:bg-rose-50 text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                      title="Delete Patient Details"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Patient specs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold text-slate-500">
                  <div className="space-y-1">
                    <span className="text-[9px] text-slate-400 uppercase tracking-wider block">Clinical Diagnoses</span>
                    <p className="text-slate-800 font-bold">{p.conditions || "None declared"}</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[9px] text-slate-400 uppercase tracking-wider block">Allergies & Warnings</span>
                    <p className="text-rose-650 font-bold">{p.allergies || "No allergies"}</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[9px] text-slate-400 uppercase tracking-wider block">Medications Checklist</span>
                    <p className="text-slate-850 font-bold">{p.medications || "No routine medication"}</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[9px] text-slate-400 uppercase tracking-wider block">Blood Type</span>
                    <Badge status="Paid" className="bg-rose-50 text-rose-700 border-rose-100 text-[8px] tracking-wider mt-0.5">
                      {p.bloodGroup}
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Emergency Contact */}
              <div className="bg-slate-50 border border-slate-150 p-3.5 rounded-2xl flex items-start gap-3 mt-4">
                <AlertCircle className="w-4.5 h-4.5 text-amber-500 shrink-0 mt-0.5 animate-pulse-subtle" />
                <div className="text-[10px] font-semibold text-slate-500">
                  <span className="font-bold text-slate-800 block">Emergency Contact</span>
                  <span className="block">{p.emergencyContactName} ({p.emergencyContactPhone})</span>
                </div>
              </div>

            </Card>
          ))}
        </div>
      )}

      {/* Stateful Dialog Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingPatient ? `Edit Senior: ${editingPatient.name}` : "Register Senior Patient"}
      >
        <form onSubmit={handleSubmit} className="space-y-4 text-xs font-semibold text-slate-600">
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label>Senior Name</label>
              <input 
                type="text" 
                required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                placeholder="Margaret Reynolds"
                className="w-full bg-slate-50 border border-slate-200/50 rounded-xl p-2.5 font-semibold text-slate-700 focus:ring-2 focus:ring-primary-500/20 outline-none"
              />
            </div>
            <div className="space-y-1.5">
              <label>Senior Age</label>
              <input 
                type="number" 
                required
                value={formData.age}
                onChange={(e) => setFormData({...formData, age: Number(e.target.value)})}
                placeholder="82"
                className="w-full bg-slate-50 border border-slate-200/50 rounded-xl p-2.5 font-semibold text-slate-700 focus:ring-2 focus:ring-primary-500/20 outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label>Gender</label>
              <select
                value={formData.gender}
                onChange={(e) => setFormData({...formData, gender: e.target.value})}
                className="w-full bg-slate-50 border border-slate-200/50 rounded-xl p-2.5 font-semibold text-slate-650 outline-none"
              >
                <option value="Female">Female</option>
                <option value="Male">Male</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label>Relationship</label>
              <input 
                type="text" 
                required
                value={formData.relationship}
                onChange={(e) => setFormData({...formData, relationship: e.target.value})}
                placeholder="Mother"
                className="w-full bg-slate-50 border border-slate-200/50 rounded-xl p-2.5 font-semibold text-slate-700 outline-none"
              />
            </div>
            <div className="space-y-1.5">
              <label>Blood Type</label>
              <select
                value={formData.bloodGroup}
                onChange={(e) => setFormData({...formData, bloodGroup: e.target.value})}
                className="w-full bg-slate-50 border border-slate-200/50 rounded-xl p-2.5 font-semibold text-slate-650 outline-none"
              >
                {["O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"].map(x => (
                  <option key={x} value={x}>{x}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label>Clinical Diagnoses (e.g. Stroke Recovery, Early-stage Dementia)</label>
            <input 
              type="text" 
              value={formData.conditions}
              onChange={(e) => setFormData({...formData, conditions: e.target.value})}
              placeholder="Alzheimer's support, High blood pressure"
              className="w-full bg-slate-50 border border-slate-200/50 rounded-xl p-2.5 font-semibold text-slate-700 outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label>Allergies / Critical Warnings</label>
            <input 
              type="text" 
              value={formData.allergies}
              onChange={(e) => setFormData({...formData, allergies: e.target.value})}
              placeholder="Penicillin, Sulfonamides"
              className="w-full bg-slate-50 border border-slate-200/50 rounded-xl p-2.5 font-semibold text-rose-600 outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label>Medication Instructions</label>
            <textarea 
              rows="2"
              value={formData.medications}
              onChange={(e) => setFormData({...formData, medications: e.target.value})}
              placeholder="Donepezil 5mg once daily at breakfast."
              className="w-full bg-slate-50 border border-slate-200/50 rounded-xl p-2.5 font-semibold text-slate-700 outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label>Emergency Liaison Name</label>
              <input 
                type="text" 
                required
                value={formData.emergencyContactName}
                onChange={(e) => setFormData({...formData, emergencyContactName: e.target.value})}
                placeholder="Amanda Sterling"
                className="w-full bg-slate-50 border border-slate-200/50 rounded-xl p-2.5 font-semibold text-slate-700 outline-none"
              />
            </div>
            <div className="space-y-1.5">
              <label>Emergency Liaison Phone</label>
              <input 
                type="tel" 
                required
                value={formData.emergencyContactPhone}
                onChange={(e) => setFormData({...formData, emergencyContactPhone: e.target.value})}
                placeholder="+1 (555) 432-1200"
                className="w-full bg-slate-50 border border-slate-200/50 rounded-xl p-2.5 font-semibold text-slate-700 outline-none"
              />
            </div>
          </div>

          <div className="pt-2">
            <Button type="submit" size="md" className="w-full text-xs font-bold py-2.5 shadow-sm">
              {editingPatient ? "Update Medical Chart" : "Generate Medical Chart"}
            </Button>
          </div>

        </form>
      </Modal>

    </div>
  );
}
