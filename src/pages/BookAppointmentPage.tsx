import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CalendarCheck,
  CalendarClock,
  CheckCircle2,
  Clock,
  PhoneCall,
  RefreshCw,
  Search,
  Sparkles,
  Trash2,
  Video,
} from 'lucide-react';
import { ConsultationMode, DOCTORS, Doctor, SlotPeriod } from '../data/doctors';
import {
  DemoAppointment,
  cancelAppointment,
  formatDateKey,
  formatFriendlyDate,
  getAppointments,
  getDoctorDaySchedule,
  getNextAvailableSlot,
  saveAppointment,
} from '../utils/appointmentStorage';
import { AppointmentCalendar } from '../components/AppointmentCalendar';
import { Reveal, SMOOTH_EASE } from '../components/MotionPrimitives';

export const BookAppointmentPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const paramDoctor = searchParams.get('doctor') || '';
  const paramSpecialty = searchParams.get('specialty') || 'All';
  const paramDate = searchParams.get('date') || '';
  const paramSlot = searchParams.get('slot') || '';

  const todayStr = formatDateKey(new Date());

  const initialDoctorObj = useMemo(() => {
    if (paramDoctor) {
      const found = DOCTORS.find(
        (d) => d.name.toLowerCase() === paramDoctor.toLowerCase()
      );
      if (found) return found;
    }
    if (paramSpecialty && paramSpecialty !== 'All') {
      const bySpec = DOCTORS.find((d) => d.specialty === paramSpecialty);
      if (bySpec) return bySpec;
    }
    return DOCTORS[0];
  }, [paramDoctor, paramSpecialty]);

  const [activeTab, setActiveTab] = useState<'schedule' | 'bookings'>('schedule');
  const [specialtyFilter, setSpecialtyFilter] = useState<string>(
    paramSpecialty && DOCTORS.some((d) => d.specialty === paramSpecialty)
      ? paramSpecialty
      : 'All'
  );
  const [searchTerm, setSearchTerm] = useState('');
  const [onlyAvailableOnDate, setOnlyAvailableOnDate] = useState(false);
  const [modeFilter, setModeFilter] = useState<'All' | ConsultationMode>('All');

  const [selectedDoctorId, setSelectedDoctorId] = useState<string>(initialDoctorObj.id);
  const [selectedDate, setSelectedDate] = useState<string>(
    paramDate && paramDate >= todayStr ? paramDate : todayStr
  );
  const [selectedSlot, setSelectedSlot] = useState<string>(paramSlot);
  const [selectedMode, setSelectedMode] = useState<ConsultationMode>(
    initialDoctorObj.consultationModes[0] || 'In-Person OPD'
  );

  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');

  const [appointments, setAppointments] = useState<DemoAppointment[]>(() => getAppointments());
  const [confirmation, setConfirmation] = useState<DemoAppointment | null>(null);
  const [reschedulingTarget, setReschedulingTarget] = useState<DemoAppointment | null>(null);

  useEffect(() => {
    const sync = () => setAppointments(getAppointments());
    window.addEventListener('simran-appointments-updated', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('simran-appointments-updated', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const specialtyOptions = useMemo(
    () => ['All', ...Array.from(new Set(DOCTORS.map((d) => d.specialty)))],
    []
  );

  const selectedDoctor: Doctor = useMemo(
    () => DOCTORS.find((d) => d.id === selectedDoctorId) || DOCTORS[0],
    [selectedDoctorId]
  );

  useEffect(() => {
    if (!selectedDoctor.consultationModes.includes(selectedMode)) {
      setSelectedMode(selectedDoctor.consultationModes[0]);
    }
  }, [selectedDoctor, selectedMode]);

  const filteredDoctorsList = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return DOCTORS.filter((doc) => {
      if (specialtyFilter !== 'All' && doc.specialty !== specialtyFilter) return false;
      if (modeFilter !== 'All' && !doc.consultationModes.includes(modeFilter)) return false;
      if (
        q &&
        !doc.name.toLowerCase().includes(q) &&
        !doc.specialty.toLowerCase().includes(q) &&
        !doc.expertise.some((e) => e.toLowerCase().includes(q))
      ) {
        return false;
      }
      if (onlyAvailableOnDate) {
        const sched = getDoctorDaySchedule(doc, selectedDate, appointments);
        if (!sched.isWorkingDay || sched.openCount === 0) return false;
      }
      return true;
    });
  }, [specialtyFilter, modeFilter, searchTerm, onlyAvailableOnDate, selectedDate, appointments]);

  const currentSchedule = useMemo(
    () => getDoctorDaySchedule(selectedDoctor, selectedDate, appointments),
    [selectedDoctor, selectedDate, appointments]
  );

  const nextAvailableForSelected = useMemo(
    () => getNextAvailableSlot(selectedDoctor, todayStr, 21, appointments),
    [selectedDoctor, todayStr, appointments]
  );

  useEffect(() => {
    if (!currentSchedule.isWorkingDay) {
      setSelectedSlot('');
      return;
    }
    const stillValid = currentSchedule.slots.some(
      (s) => s.time === selectedSlot && s.status === 'available'
    );
    if (!stillValid) {
      const firstOpen = currentSchedule.slots.find((s) => s.status === 'available');
      setSelectedSlot(firstOpen ? firstOpen.time : '');
    }
  }, [currentSchedule, selectedSlot]);

  const groupedSlots = useMemo(() => {
    const groups: Record<SlotPeriod, typeof currentSchedule.slots> = {
      Morning: [],
      Afternoon: [],
      Evening: [],
    };
    for (const s of currentSchedule.slots) {
      groups[s.period].push(s);
    }
    return groups;
  }, [currentSchedule]);

  const handleSelectDoctor = (doc: Doctor) => {
    setSelectedDoctorId(doc.id);
    setConfirmation(null);
    const sched = getDoctorDaySchedule(doc, selectedDate, appointments);
    if (!sched.isWorkingDay || sched.openCount === 0) {
      const next = getNextAvailableSlot(doc, selectedDate, 21, appointments);
      if (next) setSelectedDate(next.dateStr);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSlot) return;

    const slotObj = currentSchedule.slots.find((s) => s.time === selectedSlot);
    if (!slotObj || slotObj.status !== 'available') return;

    if (reschedulingTarget) {
      cancelAppointment(reschedulingTarget.id);
      setReschedulingTarget(null);
    }

    const saved = saveAppointment({
      doctorId: selectedDoctor.id,
      doctorName: selectedDoctor.name,
      specialty: selectedDoctor.specialty,
      date: selectedDate,
      timeSlot: selectedSlot,
      period: slotObj.period,
      mode: selectedMode,
      fee: selectedDoctor.consultationFee,
      patientName,
      phone,
      email: email || undefined,
      notes: notes || undefined,
    });

    setConfirmation(saved);
  };

  const handleReschedule = (appt: DemoAppointment) => {
    const doc = DOCTORS.find((d) => d.id === appt.doctorId) || DOCTORS[0];
    setSelectedDoctorId(doc.id);
    setPatientName(appt.patientName);
    setPhone(appt.phone);
    setEmail(appt.email || '');
    setNotes(appt.notes || '');
    setSelectedMode(appt.mode);
    setReschedulingTarget(appt);
    setConfirmation(null);
    setActiveTab('schedule');
  };

  return (
    <div className="bg-[#f8fafb] min-h-screen pb-20">
      <section className="bg-gradient-to-b from-[#f0f9fb] to-[#f8fafb] border-b border-black/5 py-10 sm:py-12">
        <div className="max-w-[1240px] mx-auto px-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <Reveal>
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#00aecd] mb-2">
              Interactive OPD Scheduler
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#373435]">
              Book an Appointment
            </h1>
            <p className="text-sm text-[#666666] mt-2 max-w-2xl">
              Check live doctor OPD calendars, pick an open time slot, and reserve your consultation instantly.
            </p>
          </Reveal>

          <div className="inline-flex bg-white p-1.5 rounded-full border border-black/8 shadow-2xs self-start md:self-auto">
            <button
              type="button"
              onClick={() => setActiveTab('schedule')}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-colors ${
                activeTab === 'schedule'
                  ? 'bg-[#00aecd] text-white shadow-xs'
                  : 'text-[#666666] hover:text-[#373435]'
              }`}
            >
              Schedule Appointment
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('bookings')}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-colors inline-flex items-center gap-1.5 ${
                activeTab === 'bookings'
                  ? 'bg-[#00aecd] text-white shadow-xs'
                  : 'text-[#666666] hover:text-[#373435]'
              }`}
            >
              <span>My Scheduled</span>
              <span
                className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                  activeTab === 'bookings'
                    ? 'bg-white text-[#00aecd]'
                    : 'bg-[#f1f1f1] text-[#373435]'
                }`}
              >
                {appointments.length}
              </span>
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-[1240px] mx-auto px-4 mt-8">
        <AnimatePresence mode="wait">
          {activeTab === 'bookings' ? (
            <motion.div
              key="bookings-tab"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: SMOOTH_EASE }}
              className="space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-[#373435]">
                    My Scheduled Appointments ({appointments.length})
                  </h2>
                  <p className="text-xs text-[#666666]">
                    Stored locally in your browser. Cancelling or rescheduling frees the slot immediately on the calendar.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('schedule')}
                  className="px-5 py-2 rounded-full bg-[#00aecd] text-white text-xs font-bold"
                >
                  + Book New Slot
                </button>
              </div>

              {appointments.length === 0 ? (
                <div className="bg-white rounded-3xl border border-black/6 p-12 text-center space-y-3">
                  <CalendarClock className="w-10 h-10 text-[#00aecd] mx-auto" />
                  <p className="text-base font-bold text-[#373435]">No appointments booked yet</p>
                  <p className="text-xs text-[#666666]">
                    Switch to the calendar scheduler to select a specialist and time slot.
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveTab('schedule')}
                    className="px-6 py-2.5 rounded-full bg-[#00aecd] text-white text-xs font-bold uppercase"
                  >
                    Open Calendar Scheduler
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {appointments.map((appt) => (
                    <div
                      key={appt.id}
                      className="bg-white rounded-2xl border border-black/8 p-5 shadow-2xs flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="px-2.5 py-0.5 rounded-full bg-[#00aecd]/12 text-[#00aecd] text-[11px] font-bold">
                            {appt.referenceId}
                          </span>
                          <span className="text-xs font-bold text-[#373435]">
                            ₹{appt.fee} • {appt.mode}
                          </span>
                        </div>
                        <h3 className="text-base font-bold text-[#373435]">{appt.doctorName}</h3>
                        <p className="text-xs font-semibold text-[#00aecd]">{appt.specialty}</p>
                        <div className="bg-[#f8fafb] rounded-xl p-3 border border-black/5 text-xs space-y-1">
                          <p>
                            <strong>When:</strong> {formatFriendlyDate(appt.date)} ({appt.date}) at{' '}
                            <strong>{appt.timeSlot}</strong>
                          </p>
                          <p>
                            <strong>Patient:</strong> {appt.patientName} ({appt.phone})
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-end gap-2 pt-2 border-t border-black/5">
                        <button
                          type="button"
                          onClick={() => handleReschedule(appt)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#00aecd]/40 text-[#00aecd] text-xs font-bold hover:bg-[#00aecd] hover:text-white transition-colors"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                          Reschedule
                        </button>
                        <button
                          type="button"
                          onClick={() => cancelAppointment(appt.id)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#e53d34]/30 text-[#e53d34] text-xs font-bold hover:bg-[#e53d34] hover:text-white transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Cancel
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="schedule-tab"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: SMOOTH_EASE }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start"
            >
              {/* Left Column: Doctor Filter & Selection */}
              <aside className="lg:col-span-4 bg-white rounded-3xl border border-black/8 p-5 space-y-4 shadow-2xs">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-bold uppercase tracking-wider text-[#373435]">
                    1. Choose Specialist
                  </h2>
                  <span className="text-[11px] font-semibold text-[#868686]">
                    {filteredDoctorsList.length} shown
                  </span>
                </div>

                <div className="space-y-3">
                  <select
                    aria-label="Filter by specialty"
                    value={specialtyFilter}
                    onChange={(e) => setSpecialtyFilter(e.target.value)}
                    className="w-full border border-black/10 rounded-xl px-3 py-2 text-xs bg-[#f8fafb] focus:outline-none focus:border-[#00aecd]"
                  >
                    {specialtyOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt === 'All' ? 'All Specialties' : opt}
                      </option>
                    ))}
                  </select>

                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-[#868686] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="Search doctor or symptom..."
                      className="w-full border border-black/10 rounded-xl pl-8 pr-3 py-2 text-xs bg-[#f8fafb] focus:outline-none focus:border-[#00aecd]"
                    />
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {(['All', 'In-Person OPD', 'Video Consult'] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setModeFilter(m)}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors ${
                          modeFilter === m
                            ? 'bg-[#373435] text-white'
                            : 'bg-[#f8fafb] border border-black/8 text-[#666666]'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>

                  <label className="flex items-center justify-between gap-2 text-xs text-[#555555] pt-1 cursor-pointer">
                    <span className="font-semibold">
                      Available on {formatFriendlyDate(selectedDate)}
                    </span>
                    <input
                      type="checkbox"
                      checked={onlyAvailableOnDate}
                      onChange={(e) => setOnlyAvailableOnDate(e.target.checked)}
                      className="accent-[#00aecd] w-4 h-4"
                    />
                  </label>
                </div>

                <div className="space-y-2.5 max-h-[500px] overflow-y-auto pr-1 pt-2 border-t border-black/5">
                  {filteredDoctorsList.length === 0 ? (
                    <div className="text-center py-6 text-xs text-[#666666]">
                      No doctors match these filters.{' '}
                      <button
                        type="button"
                        onClick={() => {
                          setSpecialtyFilter('All');
                          setSearchTerm('');
                          setModeFilter('All');
                          setOnlyAvailableOnDate(false);
                        }}
                        className="text-[#00aecd] font-bold underline"
                      >
                        Reset
                      </button>
                    </div>
                  ) : (
                    filteredDoctorsList.map((doc) => {
                      const isSelected = doc.id === selectedDoctor.id;
                      const daySched = getDoctorDaySchedule(doc, selectedDate, appointments);
                      return (
                        <button
                          key={doc.id}
                          type="button"
                          onClick={() => handleSelectDoctor(doc)}
                          className={`w-full text-left rounded-2xl p-3.5 border transition-all flex items-start gap-3 ${
                            isSelected
                              ? 'bg-[#00aecd]/8 border-[#00aecd] shadow-xs'
                              : 'bg-[#f8fafb] border-black/6 hover:border-[#00aecd]/50'
                          }`}
                        >
                          <div className="w-10 h-10 rounded-xl doctor-amber-bg text-white font-bold text-xs flex items-center justify-center shrink-0">
                            {doc.initials}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                              <p className="text-xs font-bold text-[#373435] truncate">
                                {doc.name}
                              </p>
                              <span className="text-[11px] font-bold text-[#373435] shrink-0">
                                ₹{doc.consultationFee}
                              </span>
                            </div>
                            <p className="text-[11px] font-semibold text-[#00aecd] truncate">
                              {doc.specialty}
                            </p>
                            <div className="mt-1.5 flex items-center justify-between gap-2">
                              {daySched.isWorkingDay && daySched.openCount > 0 ? (
                                <span className="text-[10px] font-bold text-[#00aecd] bg-[#00aecd]/10 px-2 py-0.5 rounded-full">
                                  {daySched.openCount} slots open
                                </span>
                              ) : (
                                <span className="text-[10px] font-semibold text-[#868686] bg-white px-2 py-0.5 rounded-full border border-black/5">
                                  Off / Full
                                </span>
                              )}
                              {doc.consultationModes.includes('Video Consult') && (
                                <span className="inline-flex items-center gap-0.5 text-[10px] text-[#666666]">
                                  <Video className="w-3 h-3 text-[#00aecd]" /> Video
                                </span>
                              )}
                            </div>
                          </div>
                        </button>
                      );
                    })
                  )}
                </div>
              </aside>

              {/* Main Panel */}
              <div className="lg:col-span-8 space-y-6">
                {reschedulingTarget && !confirmation && (
                  <div className="bg-[#f09a23]/12 border border-[#f09a23]/40 rounded-2xl px-4 py-3 flex items-center justify-between gap-3 text-xs">
                    <span className="font-semibold text-[#373435]">
                      Rescheduling <strong>{reschedulingTarget.referenceId}</strong> — pick your new date &amp; slot below.
                    </span>
                    <button
                      type="button"
                      onClick={() => setReschedulingTarget(null)}
                      className="font-bold text-[#e53d34] hover:underline shrink-0"
                    >
                      Cancel Reschedule
                    </button>
                  </div>
                )}

                {confirmation ? (
                  <div className="bg-white rounded-3xl shadow-sm border border-black/8 border-t-4 border-t-[#00aecd] p-6 sm:p-8 space-y-6">
                    <div className="flex items-center gap-3 text-[#00aecd]">
                      <CheckCircle2 className="w-10 h-10 shrink-0" />
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider">
                          Appointment Confirmed
                        </p>
                        <h2 className="text-xl sm:text-2xl font-bold text-[#373435]">
                          Booking ID: {confirmation.referenceId}
                        </h2>
                      </div>
                    </div>

                    <p className="text-sm text-[#666666]">
                      Confirmed for <strong>{confirmation.patientName}</strong>. Your slot on the calendar is now reserved and marked as Booked.
                    </p>

                    <div className="bg-[#f8fafb] rounded-2xl p-5 border border-black/6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-[11px] font-bold uppercase text-[#868686]">Doctor</p>
                        <p className="font-bold text-[#373435]">{confirmation.doctorName}</p>
                        <p className="text-xs text-[#00aecd] font-semibold">
                          {confirmation.specialty}
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] font-bold uppercase text-[#868686]">
                          Date &amp; Time Slot
                        </p>
                        <p className="font-bold text-[#373435]">
                          {formatFriendlyDate(confirmation.date)} ({confirmation.date})
                        </p>
                        <p className="text-xs font-bold text-[#f1624b]">{confirmation.timeSlot}</p>
                      </div>
                      <div>
                        <p className="text-[11px] font-bold uppercase text-[#868686]">
                          Consultation Mode
                        </p>
                        <p className="font-bold text-[#373435]">{confirmation.mode}</p>
                      </div>
                      <div>
                        <p className="text-[11px] font-bold uppercase text-[#868686]">
                          Consultation Fee
                        </p>
                        <p className="font-bold text-[#373435]">₹{confirmation.fee}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setConfirmation(null);
                          setPatientName('');
                          setPhone('');
                          setNotes('');
                        }}
                        className="px-6 py-2.5 rounded-full bg-[#00aecd] text-white text-xs font-bold uppercase"
                      >
                        Back to Calendar
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab('bookings')}
                        className="px-6 py-2.5 rounded-full border border-black/12 text-[#373435] text-xs font-bold uppercase hover:border-[#00aecd]"
                      >
                        Manage My Scheduled ({appointments.length})
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                      <div className="md:col-span-6">
                        <AppointmentCalendar
                          doctor={selectedDoctor}
                          selectedDate={selectedDate}
                          onSelectDate={setSelectedDate}
                          appointments={appointments}
                        />
                      </div>

                      <div className="md:col-span-6 bg-white rounded-2xl border border-black/8 p-5 space-y-4">
                        <div className="flex items-start justify-between gap-2 pb-3 border-b border-black/6">
                          <div>
                            <p className="text-[11px] font-bold uppercase tracking-wider text-[#00aecd]">
                              2. Select Time Slot
                            </p>
                            <h3 className="text-sm font-bold text-[#373435] mt-0.5">
                              {formatFriendlyDate(selectedDate)} ({selectedDate})
                            </h3>
                          </div>
                          <span className="px-2.5 py-1 rounded-full bg-[#f8fafb] border border-black/6 text-[11px] font-bold text-[#373435]">
                            {currentSchedule.openCount} Open
                          </span>
                        </div>

                        {!currentSchedule.isWorkingDay || currentSchedule.slots.length === 0 ? (
                          <div className="py-6 text-center space-y-3">
                            <Clock className="w-8 h-8 text-[#868686] mx-auto" />
                            <p className="text-sm font-bold text-[#373435]">
                              {selectedDoctor.name} is not in OPD on {formatFriendlyDate(selectedDate)}
                            </p>
                            {nextAvailableForSelected && (
                              <button
                                type="button"
                                onClick={() => setSelectedDate(nextAvailableForSelected.dateStr)}
                                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#00aecd] text-white text-xs font-bold"
                              >
                                <Sparkles className="w-3.5 h-3.5" />
                                Jump to {nextAvailableForSelected.label}
                              </button>
                            )}
                          </div>
                        ) : (
                          <div className="space-y-4">
                            {(['Morning', 'Afternoon', 'Evening'] as SlotPeriod[]).map(
                              (period) => {
                                const list = groupedSlots[period];
                                if (list.length === 0) return null;
                                return (
                                  <div key={period}>
                                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#868686] mb-2">
                                      {period}
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                      {list.map((slot) => {
                                        const isAvail = slot.status === 'available';
                                        const isPicked = isAvail && selectedSlot === slot.time;
                                        return (
                                          <button
                                            key={slot.time}
                                            type="button"
                                            disabled={!isAvail}
                                            title={
                                              isAvail
                                                ? `Select ${slot.time}`
                                                : slot.status === 'userbooked'
                                                ? 'Booked by you'
                                                : 'Booked'
                                            }
                                            onClick={() => setSelectedSlot(slot.time)}
                                            className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                                              isPicked
                                                ? 'bg-[#00aecd] text-white shadow-sm'
                                                : isAvail
                                                ? 'bg-white border border-black/12 text-[#373435] hover:border-[#00aecd] hover:text-[#00aecd]'
                                                : 'bg-[#f1f1f1] text-[#aaaaaa] line-through cursor-not-allowed'
                                            }`}
                                          >
                                            {slot.time}
                                          </button>
                                        );
                                      })}
                                    </div>
                                  </div>
                                );
                              }
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    <form
                      onSubmit={handleSubmit}
                      className="bg-white rounded-3xl border border-black/8 p-6 sm:p-7 space-y-5 shadow-2xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-black/6">
                        <h3 className="text-base font-bold text-[#373435] flex items-center gap-2">
                          <CalendarCheck className="w-5 h-5 text-[#00aecd]" />
                          3. Patient Details &amp; Confirmation
                        </h3>
                        <span className="text-xs font-bold text-[#00aecd]">
                          {selectedDoctor.name} •{' '}
                          {selectedSlot
                            ? `${formatFriendlyDate(selectedDate)} at ${selectedSlot}`
                            : 'Select a slot above'}
                        </span>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#373435] mb-1.5">
                          Consultation Mode
                        </label>
                        <div className="flex flex-wrap gap-2.5">
                          {(['In-Person OPD', 'Video Consult'] as ConsultationMode[]).map(
                            (modeOpt) => {
                              const supported =
                                selectedDoctor.consultationModes.includes(modeOpt);
                              const active = selectedMode === modeOpt;
                              return (
                                <button
                                  key={modeOpt}
                                  type="button"
                                  disabled={!supported}
                                  onClick={() => setSelectedMode(modeOpt)}
                                  className={`px-4 py-2 rounded-full text-xs font-bold border transition-colors ${
                                    !supported
                                      ? 'bg-[#f8fafb] border-black/5 text-[#bbbbbb] cursor-not-allowed'
                                      : active
                                      ? 'bg-[#00aecd] border-[#00aecd] text-white'
                                      : 'bg-white border-black/10 text-[#373435] hover:border-[#00aecd]'
                                  }`}
                                >
                                  {modeOpt}
                                  {!supported ? ' (OPD Only)' : ''}
                                </button>
                              );
                            }
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-[#373435] mb-1">
                            Patient Full Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={patientName}
                            onChange={(e) => setPatientName(e.target.value)}
                            placeholder="Enter patient name"
                            className="w-full border border-black/10 rounded-xl px-3.5 py-2.5 text-sm bg-[#f8fafb] focus:outline-none focus:border-[#00aecd]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-[#373435] mb-1">
                            Mobile Number *
                          </label>
                          <input
                            type="tel"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+91 98XXX XXXXX"
                            className="w-full border border-black/10 rounded-xl px-3.5 py-2.5 text-sm bg-[#f8fafb] focus:outline-none focus:border-[#00aecd]"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-[#373435] mb-1">
                            Email (Optional)
                          </label>
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="patient@example.com"
                            className="w-full border border-black/10 rounded-xl px-3.5 py-2.5 text-sm bg-[#f8fafb] focus:outline-none focus:border-[#00aecd]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-[#373435] mb-1">
                            Visit Reason / Notes (Optional)
                          </label>
                          <input
                            type="text"
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder="Symptoms or follow-up details"
                            className="w-full border border-black/10 rounded-xl px-3.5 py-2.5 text-sm bg-[#f8fafb] focus:outline-none focus:border-[#00aecd]"
                          />
                        </div>
                      </div>

                      <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                        <p className="text-xs text-[#666666] inline-flex items-center gap-1.5">
                          <PhoneCall className="w-4 h-4 text-[#f1624b]" />
                          Emergency cases? Call <strong>+91 98000 00000</strong> (24x7)
                        </p>
                        <button
                          type="submit"
                          disabled={!selectedSlot}
                          className="px-8 py-3 rounded-full bg-[#00aecd] hover:bg-[#0197b3] disabled:bg-[#cccccc] text-white text-xs font-bold uppercase tracking-wide shadow-[0_8px_22px_rgba(0,174,205,0.28)] transition-all"
                        >
                          {reschedulingTarget
                            ? 'Confirm Rescheduled Slot'
                            : `Confirm Appointment • ₹${selectedDoctor.consultationFee}`}
                        </button>
                      </div>
                    </form>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
