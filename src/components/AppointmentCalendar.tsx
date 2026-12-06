import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Doctor } from '../data/doctors';
import {
  DemoAppointment,
  formatDateKey,
  getDoctorDaySchedule,
  parseDateKey,
} from '../utils/appointmentStorage';
import { SMOOTH_EASE } from './MotionPrimitives';

interface AppointmentCalendarProps {
  doctor: Doctor;
  selectedDate: string;
  onSelectDate: (dateStr: string) => void;
  appointments: DemoAppointment[];
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const AppointmentCalendar: React.FC<AppointmentCalendarProps> = ({
  doctor,
  selectedDate,
  onSelectDate,
  appointments,
}) => {
  const todayStr = formatDateKey(new Date());
  const initialMonth = parseDateKey(selectedDate || todayStr);

  const [viewYear, setViewYear] = useState(initialMonth.getFullYear());
  const [viewMonth, setViewMonth] = useState(initialMonth.getMonth());

  const monthLabel = useMemo(() => {
    return new Date(viewYear, viewMonth, 1).toLocaleDateString('en-IN', {
      month: 'long',
      year: 'numeric',
    });
  }, [viewYear, viewMonth]);

  const calendarDays = useMemo(() => {
    const firstDay = new Date(viewYear, viewMonth, 1);
    const startWeekday = firstDay.getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

    const cells: Array<{
      dateStr: string | null;
      dayNum: number | null;
      isPast: boolean;
      isToday: boolean;
      isWorking: boolean;
      openCount: number;
    }> = [];

    for (let i = 0; i < startWeekday; i++) {
      cells.push({
        dateStr: null,
        dayNum: null,
        isPast: false,
        isToday: false,
        isWorking: false,
        openCount: 0,
      });
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const d = new Date(viewYear, viewMonth, day);
      const dateStr = formatDateKey(d);
      const isPast = dateStr < todayStr;
      const isToday = dateStr === todayStr;
      const schedule = isPast
        ? { isWorkingDay: false, openCount: 0 }
        : getDoctorDaySchedule(doctor, dateStr, appointments);

      cells.push({
        dateStr,
        dayNum: day,
        isPast,
        isToday,
        isWorking: schedule.isWorkingDay,
        openCount: schedule.openCount,
      });
    }

    return cells;
  }, [viewYear, viewMonth, todayStr, doctor, appointments]);

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const todayObj = new Date();
  const isAtCurrentMonth =
    viewYear === todayObj.getFullYear() && viewMonth === todayObj.getMonth();

  return (
    <div className="bg-white rounded-2xl border border-black/8 p-4 sm:p-5">
      {/* Month Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm sm:text-base font-bold text-[#004448]">{monthLabel}</h3>
          <p className="text-[11px] text-[#868686]">
            Showing OPD availability for <strong className="text-[#004448]">{doctor.name}</strong>
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handlePrevMonth}
            disabled={isAtCurrentMonth}
            aria-label="Previous month"
            className="w-8 h-8 rounded-full border border-black/10 flex items-center justify-center text-[#004448] hover:border-[#006c28] hover:text-[#006c28] disabled:opacity-35 disabled:pointer-events-none transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleNextMonth}
            aria-label="Next month"
            className="w-8 h-8 rounded-full border border-black/10 flex items-center justify-center text-[#004448] hover:border-[#006c28] hover:text-[#006c28] transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Weekday Headers */}
      <div className="grid grid-cols-7 gap-1 mb-1.5 text-center">
        {WEEKDAYS.map((w) => (
          <div key={w} className="text-[10px] font-bold uppercase tracking-wider text-[#868686] py-1">
            {w}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${viewYear}-${viewMonth}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.18, ease: SMOOTH_EASE }}
          className="grid grid-cols-7 gap-1.5"
        >
          {calendarDays.map((cell, idx) => {
            if (!cell.dateStr || cell.dayNum === null) {
              return <div key={`empty-${idx}`} className="h-11" />;
            }

            const isSelected = cell.dateStr === selectedDate;
            const hasSlots = !cell.isPast && cell.isWorking && cell.openCount > 0;
            const isOffOrFull = !cell.isPast && !hasSlots;

            return (
              <button
                key={cell.dateStr}
                type="button"
                disabled={cell.isPast}
                onClick={() => onSelectDate(cell.dateStr!)}
                title={
                  cell.isPast
                    ? 'Past date'
                    : hasSlots
                    ? `${cell.openCount} slots available`
                    : 'Doctor off / no open slots'
                }
                className={`relative h-11 rounded-xl flex flex-col items-center justify-center text-xs font-bold transition-all ${
                  cell.isPast
                    ? 'text-[#cccccc] cursor-not-allowed'
                    : isSelected
                    ? 'bg-[#006c28] text-white shadow-sm'
                    : hasSlots
                    ? 'bg-[#006c28]/8 text-[#004448] hover:bg-[#006c28]/18 border border-[#006c28]/20'
                    : 'bg-[#f8fafb] text-[#999999] hover:bg-[#f1f1f1] line-through decoration-[#cccccc]'
                }`}
              >
                <span>{cell.dayNum}</span>
                {!cell.isPast && hasSlots && (
                  <span
                    className={`w-1.5 h-1.5 rounded-full mt-0.5 ${
                      isSelected ? 'bg-white' : 'bg-[#006c28]'
                    }`}
                  />
                )}
                {cell.isToday && !isSelected && (
                  <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-[#f1624b]" />
                )}
                {isOffOrFull && !isSelected && (
                  <span className="sr-only">Unavailable</span>
                )}
              </button>
            );
          })}
        </motion.div>
      </AnimatePresence>

      {/* Legend */}
      <div className="mt-4 pt-3 border-t border-black/5 flex flex-wrap items-center justify-between gap-3 text-[11px] text-[#666666]">
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#006c28]" />
            Selected / OPD Open
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#f1624b]" />
            Today
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded bg-[#f1f1f1] border border-black/10" />
            Doctor Off / Full
          </span>
        </div>
      </div>
    </div>
  );
};
