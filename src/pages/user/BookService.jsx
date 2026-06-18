import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Button, Card, Badge, StarRating } from '../../components/UI';
import { 
  User, Stethoscope, Calendar, Users, 
  DollarSign, CheckCircle2, ArrowRight, ArrowLeft 
} from 'lucide-react';

export default function BookService() {
  const { patients, services, caregivers, addBooking } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  const [patientId, setPatientId] = useState(patients[0]?.id || "");
  const [serviceId, setServiceId] = useState(services[0]?.id || "");
  const [date, setDate] = useState("2026-05-28");
  const [timeSlot, setTimeSlot] = useState("09:00 AM - 11:00 AM");
  const [durationHours, setDurationHours] = useState(2);
  const [caregiverId, setCaregiverId] = useState(caregivers[0]?.id || "");

  const selectedPatient = patients.find(p => p.id === patientId) || patients[0];
  const selectedService = services.find(s => s.id === serviceId) || services[0];
  
  const getSpecialtyQuery = (srvId) => {
    if (srvId === 'physiotherapy') return "Physiotherapist";
    if (srvId === 'nursing-care') return "Nurse";
    return "Attendant";
  };
  const specialtyQuery = getSpecialtyQuery(serviceId);
  const matchingCaregivers = caregivers.filter(c => 
    c.role.toLowerCase().includes(specialtyQuery.toLowerCase()) || 
    c.specializations.some(s => s.toLowerCase().includes(specialtyQuery.toLowerCase()))
  );

  const selectedCaregiver = caregivers.find(c => c.id === caregiverId) || matchingCaregivers[0] || caregivers[0];

  const rate = selectedCaregiver?.hourlyRate || selectedService?.pricePerHour || 30;
  const totalPrice = rate * durationHours;

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleFinalize = () => {
    addBooking({
      patientName: selectedPatient.name,
      serviceId: selectedService.id,
      serviceTitle: selectedService.title,
      caregiverId: selectedCaregiver.id,
      date,
      timeSlot,
      durationHours,
      totalPrice
    });
    navigate('/user/my-bookings');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 bg-dots">
      
      {/* Wizard Steps Timeline Progress */}
      <div className="bg-white border border-slate-100 p-4 rounded-2xl flex items-center justify-between text-[11px] font-bold text-slate-400 shadow-soft">
        {[
          { num: 1, label: "Senior" },
          { num: 2, label: "Plan" },
          { num: 3, label: "Schedule" },
          { num: 4, label: "Caregiver" },
          { num: 5, label: "Confirm" }
        ].map((s) => (
          <div key={s.num} className="flex items-center gap-2">
            <span className={`w-5.5 h-5.5 rounded-full flex items-center justify-center text-[10px] ${
              step === s.num 
                ? "bg-slate-900 text-white font-bold" 
                : step > s.num 
                  ? "bg-emerald-650 text-white" 
                  : "bg-slate-50 border border-slate-150 text-slate-400"
            }`}>
              {s.num}
            </span>
            <span className={step === s.num ? "text-slate-800 font-extrabold" : ""}>{s.label}</span>
            {s.num < 5 && <span className="text-slate-150">/</span>}
          </div>
        ))}
      </div>

      {/* Main Wizard Form Cards */}
      <Card hoverEffect={false} className="p-6 sm:p-8 space-y-6">
        
        {/* STEP 1: SELECT PATIENT SENIOR */}
        {step === 1 && (
          <div className="space-y-6 animate-fade-in-up">
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-slate-800 tracking-tight uppercase">Step 1: Select Senior Family Member</h3>
              <p className="text-xs text-slate-405 font-semibold">Choose who will receive home-care clinical assistance.</p>
            </div>
            
            {patients.length === 0 ? (
              <div className="text-center py-6 space-y-3 font-semibold">
                <p className="text-xs text-rose-600">Please register a senior family profile before booking.</p>
                <Link to="/user/patient-profile">
                  <Button size="sm">Add Senior Profile</Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-4 font-semibold text-slate-550">
                <select
                  value={patientId}
                  onChange={(e) => setPatientId(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200/50 rounded-xl p-3 outline-none text-xs font-semibold text-slate-650 focus:ring-2 focus:ring-primary-500/20"
                >
                  {patients.map(p => (
                    <option key={p.id} value={p.id}>{p.name} ({p.relationship})</option>
                  ))}
                </select>
                
                <div className="bg-slate-50 p-4.5 rounded-2xl border border-slate-150 text-xs text-slate-500 space-y-2.5">
                  <span className="text-[9px] text-slate-400 uppercase tracking-wider block font-bold">Selected Senior Vitals Summary</span>
                  <div>Diagnoses: <span className="text-slate-850 font-bold">{selectedPatient?.conditions}</span></div>
                  <div>Allergies: <span className="text-rose-650 font-bold">{selectedPatient?.allergies}</span></div>
                </div>
              </div>
            )}

            <div className="flex justify-end pt-4 border-t border-slate-50">
              <Button size="sm" onClick={nextStep} disabled={!patientId} className="gap-1.5 text-xs font-bold shadow-2xs">
                Continue <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}

        {/* STEP 2: SELECT SERVICE PLAN */}
        {step === 2 && (
          <div className="space-y-6 animate-fade-in-up">
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-slate-805 tracking-tight uppercase">Step 2: Choose Care Program</h3>
              <p className="text-xs text-slate-405 font-semibold">Select the healthcare support plan matching senior requirements.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {services.map(s => (
                <label 
                  key={s.id} 
                  className={`border rounded-2xl p-4.5 flex flex-col justify-between cursor-pointer transition-all hover:border-primary-400 ${
                    serviceId === s.id 
                      ? "border-slate-800 bg-slate-900/5 ring-1 ring-slate-800/10 shadow-2xs" 
                      : "border-slate-150 bg-white shadow-3xs"
                  }`}
                >
                  <input 
                    type="radio" 
                    name="srvPlan" 
                    value={s.id}
                    checked={serviceId === s.id}
                    onChange={() => setServiceId(s.id)}
                    className="hidden" 
                  />
                  <div className="space-y-2 text-xs font-semibold text-slate-500">
                    <span className="text-slate-800 font-bold block">{s.title}</span>
                    <p className="text-[10px] leading-relaxed text-slate-450">{s.shortDesc}</p>
                  </div>
                  <span className="text-xs font-black text-slate-850 mt-4 block">From ${s.pricePerHour}/hr</span>
                </label>
              ))}
            </div>

            <div className="flex justify-between pt-4 border-t border-slate-50">
              <Button size="sm" variant="secondary" onClick={prevStep} className="gap-1.5 text-xs font-bold">
                <ArrowLeft className="w-4 h-4" /> Back
              </Button>
              <Button size="sm" onClick={nextStep} className="gap-1.5 text-xs font-bold">
                Continue <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}

        {/* STEP 3: SCHEDULE PARAMETERS */}
        {step === 3 && (
          <div className="space-y-6 animate-fade-in-up">
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-slate-805 tracking-tight uppercase">Step 3: Shift Schedule Details</h3>
              <p className="text-xs text-slate-405 font-semibold">Coordinate shift duration times and recovery dates.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-semibold text-slate-655">
              <div className="space-y-1.5">
                <label>Recovery Date</label>
                <input 
                  type="date" 
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200/50 rounded-xl p-2.5 outline-none font-semibold text-slate-700 focus:ring-2 focus:ring-primary-500/20"
                />
              </div>

              <div className="space-y-1.5">
                <label>Select Time Slot</label>
                <select
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200/50 rounded-xl p-2.5 outline-none text-slate-650 font-semibold focus:ring-2 focus:ring-primary-500/20"
                >
                  <option value="08:00 AM - 12:00 PM">Morning Slot (4 hrs)</option>
                  <option value="09:00 AM - 11:00 AM">Short Rehab (2 hrs)</option>
                  <option value="02:00 PM - 06:00 PM">Afternoon Slot (4 hrs)</option>
                  <option value="08:00 PM - 08:00 AM">Overnight Shift (12 hrs)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label>Shifts Duration (Hours)</label>
                <input 
                  type="number"
                  min="1"
                  max="12"
                  value={durationHours}
                  onChange={(e) => setDurationHours(Number(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-200/50 rounded-xl p-2.5 outline-none font-semibold text-slate-700 focus:ring-2 focus:ring-primary-500/20"
                />
              </div>
            </div>

            <div className="flex justify-between pt-4 border-t border-slate-50">
              <Button size="sm" variant="secondary" onClick={prevStep} className="gap-1.5 text-xs font-bold">
                <ArrowLeft className="w-4 h-4" /> Back
              </Button>
              <Button size="sm" onClick={nextStep} className="gap-1.5 text-xs font-bold">
                Continue <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}

        {/* STEP 4: CHOOSE MATCHING CAREGIVER */}
        {step === 4 && (
          <div className="space-y-6 animate-fade-in-up">
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-slate-805 tracking-tight uppercase">Step 4: Match Vetted Specialists</h3>
              <p className="text-xs text-slate-405 font-semibold">Browse active clinical nurses and attendants certified in {specialtyQuery}.</p>
            </div>

            <div className="space-y-4">
              {matchingCaregivers.length === 0 ? (
                <p className="text-xs text-slate-400 italic">No direct specialist matched. Displaying platform caregivers list.</p>
              ) : (
                <div className="grid grid-cols-1 gap-3.5">
                  {matchingCaregivers.map(cg => (
                    <label 
                      key={cg.id} 
                      className={`border rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between cursor-pointer transition-all hover:border-primary-400 ${
                        caregiverId === cg.id 
                          ? "border-slate-800 bg-slate-900/5 ring-1 ring-slate-800/10 shadow-2xs" 
                          : "border-slate-150 bg-white"
                      }`}
                    >
                      <input 
                        type="radio" 
                        name="cgSelect" 
                        value={cg.id}
                        checked={caregiverId === cg.id}
                        onChange={() => setCaregiverId(cg.id)}
                        className="hidden" 
                      />
                      
                      <div className="flex items-center gap-3.5">
                        <img src={cg.avatar} alt={cg.name} className="w-11 h-11 rounded-xl object-cover shrink-0" />
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-bold text-slate-850 tracking-tight">{cg.name}</span>
                            <Badge status={cg.status} className="text-[8px]" />
                          </div>
                          <span className="text-[9px] text-slate-400 font-bold block uppercase mt-0.5">{cg.role}</span>
                          <div className="mt-1">
                            <StarRating rating={cg.rating} />
                          </div>
                        </div>
                      </div>

                      <div className="text-right text-xs font-semibold text-slate-700 mt-3 sm:mt-0">
                        <span className="font-bold text-slate-850 block">${cg.hourlyRate} / Hour</span>
                        <span className="text-[9px] text-slate-400 block font-semibold mt-0.5">{cg.experience} yrs exp</span>
                      </div>

                    </label>
                  ))}
                </div>
              )}
            </div>

            <div className="flex justify-between pt-4 border-t border-slate-50">
              <Button size="sm" variant="secondary" onClick={prevStep} className="gap-1.5 text-xs font-bold">
                <ArrowLeft className="w-4 h-4" /> Back
              </Button>
              <Button size="sm" onClick={nextStep} className="gap-1.5 text-xs font-bold">
                Continue <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}

        {/* STEP 5: SUMMARY & CONFIRMATION */}
        {step === 5 && (
          <div className="space-y-6 animate-fade-in-up">
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-slate-805 tracking-tight uppercase">Step 5: Billing & Summary Confirmation</h3>
              <p className="text-xs text-slate-405 font-semibold">Verify clinical shift parameters and secure platform checkouts.</p>
            </div>

            <div className="bg-slate-50 border border-slate-150 rounded-2xl p-5 text-xs font-semibold text-slate-500 space-y-4 shadow-2xs">
              <div className="flex justify-between pb-2.5 border-b border-slate-200/50">
                <span>Senior Patient:</span>
                <span className="text-slate-850 font-bold">{selectedPatient?.name} ({selectedPatient?.relationship})</span>
              </div>
              <div className="flex justify-between pb-2.5 border-b border-slate-200/50">
                <span>Service Program:</span>
                <span className="text-slate-850 font-bold">{selectedService?.title}</span>
              </div>
              <div className="flex justify-between pb-2.5 border-b border-slate-200/50">
                <span>Shift Schedule:</span>
                <span className="text-slate-850 font-bold">{date} • {timeSlot}</span>
              </div>
              <div className="flex justify-between pb-2.5 border-b border-slate-200/50">
                <span>Matched Specialist:</span>
                <span className="text-slate-850 font-bold">{selectedCaregiver?.name}</span>
              </div>

              {/* Total Calculation */}
              <div className="flex justify-between pt-2.5 text-sm font-black text-slate-850">
                <span>Total Secure Payment:</span>
                <span>${totalPrice}.00</span>
              </div>
            </div>

            <div className="bg-emerald-50/50 text-emerald-800 border border-emerald-150 p-4 rounded-xl flex items-start gap-2.5 text-xs">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5 animate-pulse-subtle" />
              <div className="space-y-0.5">
                <span className="font-bold block">Secure Escrow Autopay Protected</span>
                <p className="text-[10px] text-emerald-700 leading-relaxed font-semibold mt-0.5">
                  Payment is held securely in platform escrow and disbursed to {selectedCaregiver?.name} strictly upon verified daily care logs completion.
                </p>
              </div>
            </div>

            <div className="flex justify-between pt-4 border-t border-slate-50">
              <Button size="sm" variant="secondary" onClick={prevStep} className="gap-1.5 text-xs font-bold">
                <ArrowLeft className="w-4 h-4" /> Back
              </Button>
              <Button size="sm" onClick={handleFinalize} className="gap-1.5 text-xs font-bold shadow-sm">
                Confirm & Secure Pay
              </Button>
            </div>
          </div>
        )}

      </Card>

    </div>
  );
}
