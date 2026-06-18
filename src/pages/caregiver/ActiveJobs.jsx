import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Card, Button, Badge, FeedbackAlert } from '../../components/UI';
import { Clipboard, ShieldCheck, HeartPulse, User } from 'lucide-react';

export default function ActiveJobs() {
  const { bookings, addCareNote, currentUser } = useApp();
  const [success, setSuccess] = useState(false);
  const [activeJobId, setActiveJobId] = useState("");
  const [noteText, setNoteText] = useState("");

  const activeJobs = bookings.filter(b => b.status === "Active" && b.caregiverId === currentUser?.id);

  React.useEffect(() => {
    if (activeJobs.length > 0 && !activeJobId) {
      setActiveJobId(activeJobs[0].id);
    }
  }, [activeJobs, activeJobId]);

  const selectedJob = bookings.find(b => b.id === activeJobId) || activeJobs[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!activeJobId || !noteText) return;
    addCareNote(activeJobId, noteText);
    setSuccess(true);
    setNoteText("");
  };

  return (
    <div className="space-y-6 bg-dots">
      
      {/* Header */}
      <div>
        <h1 className="text-xl md:text-2xl font-black text-slate-800 tracking-tight">Active Placements</h1>
        <p className="text-xs text-slate-405 font-semibold mt-0.5">Oversee assigned patient parameters, check diagnostics alerts, and submit daily notes</p>
      </div>

      {activeJobs.length === 0 ? (
        <Card hoverEffect={false} className="text-center py-20 max-w-sm mx-auto space-y-4 shadow-soft">
          <HeartPulse className="w-10 h-10 text-slate-200 mx-auto animate-pulse-subtle" />
          <h3 className="text-sm font-bold text-slate-750">No Active Shifts Today</h3>
          <p className="text-[11px] text-slate-450 font-semibold leading-relaxed">Please accept requests in the dashboard main console panel.</p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Columns: Compile notes */}
          <div className="lg:col-span-7 space-y-6">
            <Card hoverEffect={false} className="space-y-4">
              <h3 className="text-xs font-bold text-slate-805 tracking-tight flex items-center gap-1.5 uppercase">
                <Clipboard className="w-4.5 h-4.5 text-primary-500" /> Compile Clinical Care Notes
              </h3>

              {success && <FeedbackAlert type="success" message="Care progress log recorded and uploaded to family dashboard." />}

              <form onSubmit={handleSubmit} className="space-y-4 text-xs font-semibold text-slate-655">
                <div className="space-y-1.5">
                  <label>Select Active Senior Patient</label>
                  <select
                    value={activeJobId}
                    onChange={(e) => {
                      setSuccess(false);
                      setActiveJobId(e.target.value);
                    }}
                    className="w-full bg-slate-50 border border-slate-200/50 rounded-xl p-2.5 outline-none text-xs font-semibold text-slate-600 focus:ring-2 focus:ring-primary-500/20"
                  >
                    {activeJobs.map(job => (
                      <option key={job.id} value={job.id}>{job.patientName} ({job.serviceTitle})</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label>Daily Care Progress Logs</label>
                  <textarea 
                    rows="4"
                    required
                    value={noteText}
                    onChange={(e) => {
                      setSuccess(false);
                      setNoteText(e.target.value);
                    }}
                    placeholder="Arrived on schedule. margaret was responsive. Checked Blood Pressure: 128/82 mmHg. lead light active balance stretching..."
                    className="w-full bg-slate-50 border border-slate-200/50 rounded-xl p-2.5 outline-none font-semibold text-slate-700 focus:ring-2 focus:ring-primary-500/20"
                  />
                </div>

                <Button type="submit" size="sm" className="w-full text-xs font-bold py-2.5 shadow-sm">
                  Upload Daily Notes & Logs
                </Button>
              </form>
            </Card>

            {/* Past logs list for the active job */}
            {selectedJob && (
              <Card hoverEffect={false} className="space-y-4">
                <h3 className="text-xs font-bold text-slate-805 tracking-tight uppercase">Shift History Notes Log ({selectedJob.careNotes.length})</h3>
                
                {selectedJob.careNotes.length === 0 ? (
                  <p className="text-xs text-slate-400 italic font-semibold">No notes recorded yet for this active shift.</p>
                ) : (
                  <div className="space-y-3.5">
                    {selectedJob.careNotes.map((note, idx) => (
                      <div key={idx} className="bg-slate-50 border border-slate-100 p-4 rounded-xl text-xs space-y-2 shadow-2xs">
                        <div className="flex justify-between items-center font-bold text-slate-750">
                          <span>{note.author}</span>
                          <span className="text-[8px] text-slate-405 font-bold">{note.timestamp}</span>
                        </div>
                        <p className="text-slate-500 font-semibold leading-relaxed">{note.note}</p>
                      </div>
                    ))}
                  </div>
                )}
              </Card>
            )}

          </div>

          {/* Right Columns: Patient parameters */}
          <div className="lg:col-span-5 space-y-6">
            {selectedJob && (
              <Card hoverEffect={false} className="space-y-4">
                <div className="flex items-center gap-3 pb-3 border-b border-slate-100/60">
                  <div className="bg-primary-50/50 text-primary-500 p-2 rounded-xl shrink-0 border border-primary-100/50">
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-slate-805 tracking-tight uppercase">{selectedJob.patientName}</h3>
                    <span className="text-[9px] text-slate-400 font-bold block mt-0.5">Shift Chart Details</span>
                  </div>
                </div>

                <div className="space-y-3 text-xs text-slate-500 font-semibold leading-relaxed">
                  <div>Diagnoses Alert: <span className="text-slate-800 block mt-0.5 font-bold">Stroke Rehab program, Mild Hypertension</span></div>
                  <div>Allergies Warning: <span className="text-rose-650 block mt-0.5 font-bold">Penicillin, Sulfonamides</span></div>
                  <div>Medication Guidelines: <span className="text-slate-750 block mt-0.5 leading-relaxed font-bold">Donepezil 5mg daily. Lisinopril 10mg daily at breakfast.</span></div>
                </div>

                <div className="bg-emerald-50/50 border border-emerald-150 p-4 rounded-2xl flex items-start gap-2.5 text-emerald-800">
                  <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div className="text-[10px] leading-relaxed font-semibold">
                    <span className="font-bold block">Assigned Nurse Protocols</span>
                    <p className="mt-0.5 text-emerald-700">Check pulse rates at start of rehab. Log progress notes hourly.</p>
                  </div>
                </div>
              </Card>
            )}
          </div>

        </div>
      )}

    </div>
  );
}
