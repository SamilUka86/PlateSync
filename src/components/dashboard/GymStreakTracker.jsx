import React from 'react';
import {
  Flame,
  Trophy,
  Dumbbell,
  Calendar,
  CalendarCheck2,
  CheckCircle2,
  ChevronRight,
  Loader2,
} from 'lucide-react';
import { useWorkout } from '../../context/WorkoutContext';
import { useNotification } from '../../context/NotificationContext';
import { getTodayIST } from '../../utils/attendanceUtils';

export const GymStreakTracker = ({ onOpenAttendance }) => {
  const {
    attendanceRecords,
    attendanceStreaks,
    savingAttendance,
    markTodayAttended,
  } = useWorkout();
  const { addNotification } = useNotification();

  const todayStr = getTodayIST();
  const todayRecord = attendanceRecords.find((r) => r.attendance_date === todayStr);
  const isTodayAttended = todayRecord?.status === 'attended';
  const isTodayMissed = todayRecord?.status === 'missed';

  const handleQuickMarkToday = async () => {
    try {
      const res = await markTodayAttended();
      if (!res) return;
      if (res.result === 'already_attended') {
        addNotification(res.message, 'info');
      } else {
        addNotification(res.message, 'success');
      }
    } catch (err) {
      addNotification(err?.message || 'Could not record today’s gym attendance.', 'error');
    }
  };

  const dayLabel = (n) => (n === 1 ? 'Day' : 'Days');

  return (
    <div className="bg-midnight-card border border-midnight-border rounded-3xl p-6 relative overflow-hidden shadow-xl hover:border-emerald-500/40 transition">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
            <Flame className="w-6 h-6" />
          </div>

          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-black uppercase text-emerald-400 font-mono tracking-wider">
                Consistency &bull; Attendance Streaks
              </span>
              <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-300 text-[10px] font-bold border border-emerald-500/30">
                IST Calendar
              </span>
            </div>

            <h3 className="text-lg font-black text-white">
              Gym Streak Tracker
            </h3>

            <p className="text-xs text-slate-400">
              {attendanceRecords.length === 0
                ? 'Start your streak today by marking your first gym session.'
                : isTodayAttended
                  ? 'Great job! Today’s gym attendance is locked in.'
                  : 'Don’t break the chain — mark today’s gym session in one click.'}
            </p>
          </div>
        </div>

        {/* One-Click Shortcut Button */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            disabled={savingAttendance}
            onClick={handleQuickMarkToday}
            className={`px-4 py-2.5 rounded-xl text-xs font-black transition active:scale-95 flex items-center gap-2 cursor-pointer disabled:opacity-60 ${
              isTodayAttended
                ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/25'
                : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/25'
            }`}
          >
            {savingAttendance ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : isTodayAttended ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            ) : (
              <CalendarCheck2 className="w-4 h-4" />
            )}
            <span>
              {isTodayAttended
                ? 'Today Attended'
                : isTodayMissed
                  ? 'Switch Today to Attended'
                  : 'Mark Today as Gym Attended'}
            </span>
          </button>

          {onOpenAttendance && (
            <button
              type="button"
              onClick={onOpenAttendance}
              className="p-2.5 rounded-xl bg-midnight-bg hover:bg-midnight-elevated border border-midnight-border text-neon-cyan hover:text-white transition cursor-pointer"
              title="Open Gym Attendance Calendar"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* 4 Streak & Attendance Stats */}
      <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="px-4 py-3 rounded-2xl bg-midnight-bg border border-emerald-500/30">
          <span className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1.5 font-mono">
            <Flame className="w-3.5 h-3.5 text-amber-400" />
            Current Streak
          </span>
          <span className="text-xl font-black font-mono text-white mt-1 block">
            {attendanceStreaks.currentStreak}{' '}
            <span className="text-xs font-bold text-emerald-400">
              {dayLabel(attendanceStreaks.currentStreak)}
            </span>
          </span>
        </div>

        <div className="px-4 py-3 rounded-2xl bg-midnight-bg border border-midnight-border">
          <span className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1.5 font-mono">
            <Trophy className="w-3.5 h-3.5 text-neon-gold" />
            Longest Streak
          </span>
          <span className="text-xl font-black font-mono text-white mt-1 block">
            {attendanceStreaks.longestStreak}{' '}
            <span className="text-xs font-bold text-neon-gold">
              {dayLabel(attendanceStreaks.longestStreak)}
            </span>
          </span>
        </div>

        <div className="px-4 py-3 rounded-2xl bg-midnight-bg border border-midnight-border">
          <span className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1.5 font-mono">
            <Dumbbell className="w-3.5 h-3.5 text-neon-cyan" />
            Total Gym Days
          </span>
          <span className="text-xl font-black font-mono text-neon-cyan mt-1 block">
            {attendanceStreaks.totalGymDays}
          </span>
        </div>

        <div className="px-4 py-3 rounded-2xl bg-midnight-bg border border-midnight-border">
          <span className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1.5 font-mono">
            <Calendar className="w-3.5 h-3.5 text-neon-violet" />
            This Month
          </span>
          <span className="text-xl font-black font-mono text-white mt-1 block">
            {attendanceStreaks.thisMonthDays}{' '}
            <span className="text-xs font-bold text-neon-violet">
              {dayLabel(attendanceStreaks.thisMonthDays)}
            </span>
          </span>
        </div>
      </div>

      {onOpenAttendance && (
        <div className="mt-4 pt-3 border-t border-midnight-border/60 flex items-center justify-between text-xs text-slate-400">
          <span className="text-[11px] font-mono">
            {attendanceRecords.length > 0
              ? `${attendanceRecords.length} attendance ${attendanceRecords.length === 1 ? 'record' : 'records'} synced`
              : 'No attendance history recorded yet'}
          </span>
          <button
            type="button"
            onClick={onOpenAttendance}
            className="text-xs font-bold text-emerald-400 hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>Open Gym Attendance Calendar</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};
