"use client";

import { useState, useEffect } from "react";
import { 
  Calendar as CalendarIcon, 
  Clock, 
  Stethoscope, 
  User, 
  ChevronRight, 
  ChevronLeft, 
  Check, 
  AlertCircle,
  Activity
} from "lucide-react";

interface BookedSlot {
  date: string;
  slot: string;
  status: string;
}

interface BlockedSlot {
  date: string;
  slot: string;
  reason: string;
}

interface AvailabilityData {
  bookedSlots: BookedSlot[];
  blockedSlots: BlockedSlot[];
}

function toLocalYMD(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export default function BookingWizard() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<{ bookingId: string; } | null>(null);

  // --- Step 1 States (Date & Time) ---
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<"morning" | "afternoon" | null>(null);
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [availability, setAvailability] = useState<AvailabilityData>({ bookedSlots: [], blockedSlots: [] });

  // --- Step 2 States (Service) ---
  const [service, setService] = useState<string>("General Checkup");
  const [notes, setNotes] = useState("");

  // --- Step 3 States (Contact Info) ---
  const [patientName, setPatientName] = useState("");
  const [patientEmail, setPatientEmail] = useState("");
  const [patientPhone, setPatientPhone] = useState("");

  const SERVICES = [
    "General Checkup",
    "Teeth Whitening",
    "Orthodontics Consultation",
    "Dental Implants",
    "Emergency Care"
  ];

  const getDaysInMonth = (month: number, year: number) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (month: number, year: number) => new Date(year, month, 1).getDay();

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
    setSelectedDate(null);
    setSelectedSlot(null);
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
    setSelectedDate(null);
    setSelectedSlot(null);
  };

  const isSlotBookedOrBlocked = (dateStr: string, slot: string) => false; // Simplified for template

  const handleDateClick = (day: number) => {
    const date = new Date(currentYear, currentMonth, day);
    const today = new Date();
    today.setHours(0,0,0,0);
    if (date < today) return;
    setSelectedDate(date);
    setSelectedSlot(null);
  };

  const formatSelectedDate = () => {
    if (!selectedDate) return "";
    return selectedDate.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
  };

  const handleSubmitBooking = async () => {
    setLoading(true);
    // Simulate API call for template
    setTimeout(() => {
      setSuccessData({ bookingId: "APT-" + Math.floor(Math.random() * 10000) });
      setStep(4);
      setLoading(false);
    }, 1000);
  };

  const validateStep = (nextStep: number) => {
    setError(null);
    if (step === 1 && nextStep > 1) {
      if (!selectedDate) return setError("Please pick an appointment date.");
      if (!selectedSlot) return setError("Please choose a time slot.");
    }
    if (step === 2 && nextStep > 2) {
      if (!service) return setError("Please select a service.");
    }
    if (step === 3 && nextStep > 3) {
      if (!patientName.trim()) return setError("Name is required.");
      if (!patientPhone.trim()) return setError("Phone number is required.");
    }
    setStep(nextStep);
  };

  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const daysInMonth = getDaysInMonth(currentMonth, currentYear);
  const firstDayIndex = getFirstDayOfMonth(currentMonth, currentYear);
  const calendarCells = [];
  
  for (let i = 0; i < firstDayIndex; i++) calendarCells.push(null);
  for (let i = 1; i <= daysInMonth; i++) calendarCells.push(i);

  return (
    <div className="w-full max-w-4xl mx-auto rounded-3xl border border-slate-200 bg-white p-6 md:p-10 shadow-2xl relative overflow-hidden">
      {step < 4 && (
        <div className="mb-10">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">
            <span>Step {step} of 3</span>
            <span className="text-cyan-600 font-bold">SmileBright Dental</span>
          </div>
          <div className="flex gap-2">
            {[1, 2, 3].map((s) => (
              <div key={s} className={`h-1.5 flex-grow rounded-full transition-all duration-300 ${s <= step ? "bg-cyan-500" : "bg-slate-200"}`} />
            ))}
          </div>
        </div>
      )}

      {error && (
        <div className="mb-6 p-4 rounded-xl bg-red-50 text-red-600 text-sm flex items-center gap-3 border border-red-100">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* STEP 1 */}
      {step === 1 && (
        <div>
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2 mb-2">
            <CalendarIcon className="w-6 h-6 text-cyan-600" />
            Select Appointment Date & Time
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8">
            <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-2xl p-4">
              <div className="flex items-center justify-between mb-4 px-2">
                <h3 className="font-bold text-slate-900">{months[currentMonth]} {currentYear}</h3>
                <div className="flex gap-1">
                  <button onClick={handlePrevMonth} className="p-2 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 transition-all"><ChevronLeft className="w-4 h-4" /></button>
                  <button onClick={handleNextMonth} className="p-2 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 transition-all"><ChevronRight className="w-4 h-4" /></button>
                </div>
              </div>
              <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-slate-500 mb-2">
                <span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span>
              </div>
              <div className="grid grid-cols-7 gap-1">
                {calendarCells.map((day, idx) => {
                  if (day === null) return <div key={`empty-${idx}`} className="aspect-square" />;
                  const dateObj = new Date(currentYear, currentMonth, day);
                  const isPast = dateObj < new Date(new Date().setHours(0,0,0,0));
                  const isSelected = selectedDate?.getDate() === day && selectedDate?.getMonth() === currentMonth;
                  return (
                    <button
                      key={`day-${day}`}
                      disabled={isPast}
                      onClick={() => handleDateClick(day)}
                      className={`aspect-square rounded-xl flex items-center justify-center text-sm font-semibold transition-all ${
                        isPast ? "text-slate-300 cursor-not-allowed" : 
                        isSelected ? "bg-cyan-600 text-white shadow-lg shadow-cyan-600/20" : 
                        "bg-white border border-slate-200 text-slate-700 hover:bg-cyan-50 hover:border-cyan-200"
                      }`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-4">{selectedDate ? formatSelectedDate() : "Choose a Date First"}</h3>
                {selectedDate ? (
                  <div className="space-y-3">
                    <button
                      onClick={() => setSelectedSlot("morning")}
                      className={`w-full p-4 rounded-xl border text-left flex items-center gap-3 transition-all ${
                        selectedSlot === "morning" ? "border-cyan-500 bg-cyan-50 text-cyan-700" : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <Clock className="w-5 h-5 text-cyan-600" />
                      <div>
                        <div className="font-bold text-sm">Morning Appointment</div>
                        <div className="text-xs text-slate-500">09:00 AM - 12:00 PM</div>
                      </div>
                    </button>
                    <button
                      onClick={() => setSelectedSlot("afternoon")}
                      className={`w-full p-4 rounded-xl border text-left flex items-center gap-3 transition-all ${
                        selectedSlot === "afternoon" ? "border-cyan-500 bg-cyan-50 text-cyan-700" : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <Clock className="w-5 h-5 text-cyan-600" />
                      <div>
                        <div className="font-bold text-sm">Afternoon Appointment</div>
                        <div className="text-xs text-slate-500">01:00 PM - 05:00 PM</div>
                      </div>
                    </button>
                  </div>
                ) : (
                  <div className="border border-dashed border-slate-200 rounded-xl p-8 text-center text-slate-500 text-sm">
                    Select a date on the calendar to view time slots.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* STEP 2 */}
      {step === 2 && (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2 mb-2">
            <Stethoscope className="w-6 h-6 text-cyan-600" />
            Select Service
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SERVICES.map((s) => (
              <button
                key={s}
                onClick={() => setService(s)}
                className={`p-4 rounded-xl border text-left transition-all ${
                  service === s ? "border-cyan-500 bg-cyan-50 text-cyan-700 font-bold" : "border-slate-200 bg-white text-slate-700 hover:border-cyan-200 hover:bg-cyan-50/50"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          <div className="mt-6">
            <label className="block text-sm font-bold text-slate-700 mb-2">Additional Notes (Optional)</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Describe any specific pain, concerns, or requests..."
              rows={3}
              className="w-full bg-white border border-slate-200 rounded-lg p-3 text-sm text-slate-900 focus:ring-2 focus:ring-cyan-500 focus:outline-none"
            />
          </div>
        </div>
      )}

      {/* STEP 3 */}
      {step === 3 && (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2 mb-6">
            <User className="w-6 h-6 text-cyan-600" />
            Patient Details
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Full Name</label>
              <input type="text" value={patientName} onChange={(e) => setPatientName(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-cyan-500" placeholder="John Doe" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Phone Number</label>
              <input type="tel" value={patientPhone} onChange={(e) => setPatientPhone(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-cyan-500" placeholder="+1 (555) 000-0000" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Email Address (Optional)</label>
              <input type="email" value={patientEmail} onChange={(e) => setPatientEmail(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-cyan-500" placeholder="john@example.com" />
            </div>
          </div>
        </div>
      )}

      {/* SUCCESS STEP */}
      {step === 4 && successData && (
        <div className="text-center py-12">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Appointment Confirmed!</h2>
          <p className="text-slate-600 max-w-md mx-auto mb-8">
            Thank you for booking with SmileBright Dental. Your appointment reference is <strong className="text-slate-900">{successData.bookingId}</strong>. We will contact you shortly to confirm the exact time.
          </p>
          <button onClick={() => window.location.href = "/"} className="px-6 py-3 bg-slate-900 text-white rounded-full font-bold hover:bg-slate-800 transition-colors">
            Return to Home
          </button>
        </div>
      )}

      {/* Footer Navigation */}
      {step < 4 && (
        <div className="mt-12 pt-6 border-t border-slate-200 flex items-center justify-between">
          {step > 1 ? (
            <button onClick={() => setStep(step - 1)} className="px-6 py-2.5 rounded-full border border-slate-200 text-slate-600 font-bold hover:bg-slate-50 transition-colors">
              Back
            </button>
          ) : <div />}

          {step < 3 ? (
            <button onClick={() => validateStep(step + 1)} className="px-6 py-2.5 rounded-full bg-cyan-600 text-white font-bold hover:bg-cyan-700 transition-colors shadow-md flex items-center gap-2">
              Continue <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button onClick={handleSubmitBooking} disabled={loading} className="px-8 py-2.5 rounded-full bg-slate-900 text-white font-bold hover:bg-slate-800 transition-all shadow-md flex items-center gap-2 disabled:opacity-70">
              {loading ? "Confirming..." : "Confirm Booking"}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
