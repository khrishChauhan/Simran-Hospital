import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Sparkles,
  UserRound,
  Video,
  X,
} from 'lucide-react';
import { ConsultationMode, DOCTORS, Doctor, SlotPeriod } from '../data/doctors';
import {
  DemoAppointment,
  addDays,
  formatDateKey,
  formatFriendlyDate,
  getAppointments,
  getDoctorDaySchedule,
  getNextAvailableSlot,
  parseDateKey,
  saveAppointment,
} from '../utils/appointmentStorage';
import { Reveal, SMOOTH_EASE } from './MotionPrimitives';

const PERIOD_FILTERS: ('All' | SlotPeriod)[] = ['All', 'Morning', 'Afternoon', 'Evening'];

interface QuickBookTarget {
  doctor: Doctor;
  dateStr: string;
  timeSlot: string;
  period: SlotPeriod;
}

export const AppointmentSection: React.FC = () => {
  const todayStr = formatDateKey(new Date());
  const [selectedDate, setSelectedDate] = useState(todayStr);
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');
  const [availableOnly, setAvailableOnly] = useState(true);
  const [periodFilter, setPeriodFilter] = useState<'All' | SlotPeriod>('All');
  const [appointments, setAppointments] = useState<DemoAppointment[]>(() => getAppointments());

  const [quickBook, setQuickBook] = useState<QuickBookTarget | null>(null);
  const [mode, setMode] = useState<ConsultationMode>('In-Person OPD');
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [confirmedAppt, setConfirmedAppt] = useState<DemoAppointment | null>(null);

  useEffect(() => {
    const sync = () => setAppointments(getAppointments());
    window.addEventListener('simran-appointments-updated', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('simran-appointments-updated', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const specialtyOptions = useMemo(() => {
    return ['All', ...Array.from(new Set(DOCTORS.map((d) => d.specialty)))];
  }, []);

  const sevenDayStrip = useMemo(() => {
    return Array.from({ length: 7 }, (_, i) => {
      const dateStr = addDays(todayStr, i);
      const d = parseDateKey(dateStr);
      const dayLabel =
        i === 0 ? 'Today' : i === 1 ? 'Tmrw' : d.toLocaleDateString('en-IN', { weekday: 'short' });
      const dateNum = d.getDate();
      const monthShort = d.toLocaleDateString('en-IN', { month: 'short' });

      const availableDoctorsCount = DOCTORS.filter((doc) => {
        if (selectedSpecialty !== 'All' && doc.specialty !== selectedSpecialty) return false;
        const sched = getDoctorDaySchedule(doc, dateStr, appointments);
        if (!sched.isWorkingDay || sched.openCount === 0) return false;
        if (periodFilter === 'All') return true;
        return sched.slots.some(
          (s) => s.status === 'available' && s.period === periodFilter
        );
      }).length;

      return { dateStr, dayLabel, dateNum, monthShort, availableDoctorsCount };
    });
  }, [todayStr, selectedSpecialty, periodFilter, appointments]);

  const doctorCards = useMemo(() => {
    return DOCTORS.filter(
      (doc) => selectedSpecialty === 'All' || doc.specialty === selectedSpecialty
    )
      .map((doc) => {
        const schedule = getDoctorDaySchedule(doc, selectedDate, appointments);
        const filteredSlots = schedule.slots.filter(
          (s) => periodFilter === 'All' || s.period === periodFilter
        );
        const openFilteredCount = filteredSlots.filter(
          (s) => s.status === 'available'
        ).length;
        const nextAvail = getNextAvailableSlot(doc, todayStr, 21, appointments);

        return {
          doctor: doc,
          isWorkingDay: schedule.isWorkingDay,
          filteredSlots,
          openFilteredCount,
          nextAvail,
        };
      })
      .filter((entry) => !availableOnly || (entry.isWorkingDay && entry.openFilteredCount > 0));
  }, [selectedSpecialty, selectedDate, appointments, periodFilter, todayStr, availableOnly]);

  const openQuickBookModal = (target: QuickBookTarget) => {
    setQuickBook(target);
    setMode(target.doctor.consultationModes[0] || 'In-Person OPD');
    setConfirmedAppt(null);
  };

  const handleQuickBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickBook) return;
    const saved = saveAppointment({
      doctorId: quickBook.doctor.id,
      doctorName: quickBook.doctor.name,
      specialty: quickBook.doctor.specialty,
      date: quickBook.dateStr,
      timeSlot: quickBook.timeSlot,
      period: quickBook.period,
      mode,
      fee: quickBook.doctor.consultationFee,
      patientName,
      phone,
    });
    setConfirmedAppt(saved);
    setPatientName('');
    setPhone('');
  };

  return (
    <section id="appointment-section" className="py-20 lg:py-24 bg-white border-t border-black/5">
      <div className="max-w-[1240px] mx-auto px-4">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#00aecd]">
              Live OPD Scheduling
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#373435] mt-1">
              Book an Appointment &amp; Check Doctor Availability
            </h2>
            <p className="text-sm text-[#666666] mt-2 max-w-2xl">
              Filter specialists by specialty, date, and preferred time of day. Click any open slot to reserve instantly.
            </p>
          </div>
          <Link
            to="/book-an-appointment"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#00aecd] hover:underline shrink-0"
          >
            Open Full Month Calendar <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left Panel: Controls */}
          <div className="lg:col-span-4 bg-[#f8fafb] rounded-3xl border border-black/6 p-5 sm:p-6 space-y-6">
            {/* Specialty Filter */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#666666] mb-2">
                Specialty / Department
              </label>
              <select
                value={selectedSpecialty}
                onChange={(e) => setSelectedSpecialty(e.target.value)}
                className="w-full rounded-xl border border-black/10 bg-white px-3.5 py-2.5 text-sm text-[#373435] focus:outline-none focus:border-[#00aecd]"
              >
                {specialtyOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt === 'All' ? 'All Specialties (12 Doctors)' : opt}
                  </option>
                ))}
              </select>
            </div>

            {/* 7-Day Horizontal Date Strip */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#666666] mb-2">
                Select Date (Next 7 Days)
              </label>
              <div className="grid grid-cols-4 sm:grid-cols-7 lg:grid-cols-4 gap-2">
                {sevenDayStrip.map((d) => {
                  const active = d.dateStr === selectedDate;
                  return (
                    <button
                      key={d.dateStr}
                      type="button"
                      onClick={() => setSelectedDate(d.dateStr)}
                      className={`rounded-2xl p-2.5 text-center border transition-all ${
                        active
                          ? 'bg-[#00aecd] text-white border-[#00aecd] shadow-sm'
                          : 'bg-white text-[#373435] border-black/8 hover:border-[#00aecd]'
                      }`}
                    >
                      <p
                        className={`text-[10px] font-bold uppercase ${
                          active ? 'text-white/90' : 'text-[#868686]'
                        }`}
                      >
                        {d.dayLabel}
                      </p>
                      <p className="text-base font-extrabold leading-tight my-0.5">
                        {d.dateNum}
                      </p>
                      <p
                        className={`text-[10px] font-semibold ${
                          active
                            ? 'text-white/90'
                            : d.availableDoctorsCount > 0
                            ? 'text-[#00aecd]'
                            : 'text-[#cccccc]'
                        }`}
                      >
                        {d.availableDoctorsCount} open
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Time of Day Pills */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#666666] mb-2">
                Time of Day
              </label>
              <div className="flex flex-wrap gap-2">
                {PERIOD_FILTERS.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPeriodFilter(p)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${
                      periodFilter === p
                        ? 'bg-[#373435] text-white'
                        : 'bg-white border border-black/8 text-[#666666] hover:border-[#00aecd]'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            {/* Available Only Toggle */}
            <div className="pt-2 border-t border-black/6 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-[#373435]">Available Doctors Only</p>
                <p className="text-[11px] text-[#868686]">
                  Hide specialists off on {formatFriendlyDate(selectedDate)}
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={availableOnly}
                onClick={() => setAvailableOnly((v) => !v)}
                className={`relative w-11 h-6 rounded-full transition-colors ${
                  availableOnly ? 'bg-[#00aecd]' : 'bg-[#cccccc]'
                }`}
              >
                <span
                  className={`block w-4 h-4 rounded-full bg-white shadow transition-transform ${
                    availableOnly ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Right Panel: Live Doctor Slots List */}
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 px-1">
              <p className="text-xs font-bold uppercase tracking-wider text-[#666666]">
                {formatFriendlyDate(selectedDate)} • {doctorCards.length} Doctor
                {doctorCards.length === 1 ? '' : 's'} Shown
              </p>
              <Link
                to="/find-a-doctor"
                className="text-xs font-bold text-[#00aecd] hover:underline"
              >
                Full Doctor Directory &rarr;
              </Link>
            </div>

            {doctorCards.length === 0 ? (
              <div className="bg-[#f8fafb] rounded-3xl border border-black/6 p-10 text-center space-y-3">
                <p className="text-base font-bold text-[#373435]">
                  No open slots match these filters on {formatFriendlyDate(selectedDate)}
                </p>
                <p className="text-xs text-[#666666]">
                  Try switching &ldquo;Time of Day&rdquo; to All or toggling off &ldquo;Available Doctors Only&rdquo; to jump to each doctor&apos;s next open day.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setPeriodFilter('All');
                    setAvailableOnly(false);
                  }}
                  className="px-5 py-2 rounded-full bg-[#00aecd] text-white text-xs font-bold"
                >
                  Show All Doctors &amp; Next Available Dates
                </button>
              </div>
            ) : (
              <div className="space-y-4 max-h-[560px] overflow-y-auto pr-1">
                {doctorCards.map(
                  ({ doctor, isWorkingDay, filteredSlots, openFilteredCount, nextAvail }) => (
                    <div
                      key={doctor.id}
                      className="bg-white rounded-2xl border border-black/8 p-5 shadow-2xs hover:border-[#00aecd]/40 transition-colors"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-black/5">
                        <div className="flex items-center gap-3.5">
                          <div className="w-12 h-12 rounded-2xl doctor-amber-bg text-white flex items-center justify-center shrink-0 font-bold text-sm">
                            {doctor.initials}
                          </div>
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="text-sm sm:text-base font-bold text-[#373435]">
                                {doctor.name}
                              </h3>
                              <span className="px-2 py-0.5 rounded-full bg-[#f09a23]/12 text-[#b8710f] text-[10px] font-bold">
                                {doctor.experience}
                              </span>
                            </div>
                            <p className="text-xs font-semibold text-[#00aecd]">
                              {doctor.specialty}
                            </p>
                            <div className="flex flex-wrap items-center gap-3 mt-1 text-[11px] text-[#666666]">
                              <span>Fee: ₹{doctor.consultationFee}</span>
                              <span className="inline-flex items-center gap-1">
                                {doctor.consultationModes.includes('Video Consult') && (
                                  <Video className="w-3 h-3 text-[#00aecd]" />
                                )}
                                {doctor.consultationModes.join(' / ')}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Next Available Pill */}
                        <div className="text-right">
                          {isWorkingDay && openFilteredCount > 0 ? (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00aecd]/10 text-[#00aecd] text-[11px] font-bold">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#00aecd]" />
                              {openFilteredCount} slot{openFilteredCount === 1 ? '' : 's'} open
                            </span>
                          ) : nextAvail ? (
                            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#f1f1f1] text-[#555555] text-[11px] font-semibold">
                              Next: {nextAvail.label}
                            </span>
                          ) : null}
                        </div>
                      </div>

                      {/* Slots Row */}
                      <div className="pt-3.5">
                        {isWorkingDay && filteredSlots.length > 0 ? (
                          <div className="flex flex-wrap items-center gap-2">
                            {filteredSlots.map((slot) => {
                              const isAvail = slot.status === 'available';
                              return (
                                <button
                                  key={slot.time}
                                  type="button"
                                  disabled={!isAvail}
                                  title={
                                    isAvail
                                      ? `Quick-book ${slot.time}`
                                      : 'Already booked'
                                  }
                                  onClick={() =>
                                    openQuickBookModal({
                                      doctor,
                                      dateStr: selectedDate,
                                      timeSlot: slot.time,
                                      period: slot.period,
                                    })
                                  }
                                  className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                                    isAvail
                                      ? 'bg-white border border-[#00aecd]/40 text-[#00aecd] hover:bg-[#00aecd] hover:text-white'
                                      : 'bg-[#f1f1f1] border border-transparent text-[#aaaaaa] line-through cursor-not-allowed'
                                  }`}
                                >
                                  {slot.time}
                                </button>
                              );
                            })}
                          </div>
                        ) : (
                          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#f8fafb] rounded-xl px-3.5 py-2.5">
                            <span className="text-xs font-semibold text-[#868686] inline-flex items-center gap-1.5">
                              <Clock className="w-3.5 h-3.5" />
                              Not in OPD on {formatFriendlyDate(selectedDate)}
                              {periodFilter !== 'All' ? ` (${periodFilter})` : ''}
                            </span>
                            {nextAvail && (
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedDate(nextAvail.dateStr);
                                  setPeriodFilter('All');
                                }}
                                className="inline-flex items-center gap-1 text-xs font-bold text-[#00aecd] hover:underline"
                              >
                                <Sparkles className="w-3.5 h-3.5" />
                                Jump to Next Available ({formatFriendlyDate(nextAvail.dateStr)})
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  )
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick-Book Modal */}
      <AnimatePresence>
        {quickBook && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setQuickBook(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2, ease: SMOOTH_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-md w-full shadow-2xl overflow-hidden"
            >
              <div className="bg-[#00aecd] text-white px-5 py-4 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-white/85">
                    Instant Slot Reservation
                  </p>
                  <h3 className="text-base font-bold">{quickBook.doctor.name}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setQuickBook(null)}
                  aria-label="Close modal"
                  className="p-1.5 rounded-full hover:bg-white/20"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {confirmedAppt ? (
                <div className="p-6 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-[#00aecd] mx-auto" />
                  <h4 className="text-lg font-bold text-[#373435]">
                    Confirmed • {confirmedAppt.referenceId}
                  </h4>
                  <p className="text-xs text-[#666666] leading-relaxed">
                    Booked <strong>{confirmedAppt.timeSlot}</strong> on{' '}
                    <strong>{formatFriendlyDate(confirmedAppt.date)}</strong> ({confirmedAppt.mode})
                    with {confirmedAppt.doctorName}. This slot is now blocked on the live calendar.
                  </p>
                  <div className="pt-2 flex flex-wrap justify-center gap-2">
                    <Link
                      to="/book-an-appointment"
                      onClick={() => setQuickBook(null)}
                      className="px-4 py-2 rounded-full border border-[#00aecd] text-[#00aecd] text-xs font-bold"
                    >
                      View in My Bookings
                    </Link>
                    <button
                      type="button"
                      onClick={() => setQuickBook(null)}
                      className="px-5 py-2 rounded-full bg-[#00aecd] text-white text-xs font-bold"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleQuickBookSubmit} className="p-6 space-y-4">
                  <div className="bg-[#f8fafb] border border-black/6 rounded-2xl p-3.5 flex items-center justify-between text-xs">
                    <div>
                      <p className="font-bold text-[#373435]">
                        {formatFriendlyDate(quickBook.dateStr)} • {quickBook.timeSlot}
                      </p>
                      <p className="text-[#666666]">{quickBook.doctor.specialty}</p>
                    </div>
                    <span className="font-extrabold text-[#00aecd] text-sm">
                      ₹{quickBook.doctor.consultationFee}
                    </span>
                  </div>

                  {/* Consultation Mode */}
                  <div>
                    <label className="block text-xs font-bold text-[#373435] mb-1.5">
                      Consultation Mode
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {quickBook.doctor.consultationModes.map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setMode(m)}
                          className={`py-2 px-3 rounded-xl text-xs font-bold border transition-colors ${
                            mode === m
                              ? 'bg-[#00aecd]/10 border-[#00aecd] text-[#00aecd]'
                              : 'bg-white border-black/10 text-[#666666]'
                          }`}
                        >
                          {m}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#373435] mb-1">
                      Patient Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      placeholder="Full name"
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

                  <div className="flex items-center justify-between gap-3 pt-1">
                    <Link
                      to={`/book-an-appointment?doctor=${encodeURIComponent(quickBook.doctor.name)}&specialty=${encodeURIComponent(quickBook.doctor.specialty)}&date=${quickBook.dateStr}&slot=${encodeURIComponent(quickBook.timeSlot)}`}
                      className="text-xs font-bold text-[#666666] hover:text-[#00aecd] inline-flex items-center gap-1"
                    >
                      <UserRound className="w-3.5 h-3.5" />
                      Full Scheduler
                    </Link>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-[#00aecd] hover:bg-[#0197b3] text-white text-xs font-bold uppercase"
                    >
                      <CalendarCheck className="w-4 h-4" />
                      Confirm Slot
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
