import React, { useState, useMemo, useEffect } from 'react';
import {
  CalendarCheck2,
  ChevronLeft,
  ChevronRight,
  Flame,
  Trophy,
  Dumbbell,
  Calendar,
  CheckCircle2,
  XCircle,
  Trash2,
  RotateCcw,
  Loader2,
  AlertCircle,
  Info,
  Coffee
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useWorkout } from '../../context/WorkoutContext';
import { useNotification } from '../../context/NotificationContext';
import {
  getTodayIST,
  getCurrentYearMonthIST,
  formatMonthYear,
  formatDisplayDateIST,
  getMonthCalendarGrid,
  isSundayIST,
} from '../../utils/attendanceUtils';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const GymAttendancePage = () => {
  const { userProfile, updateProfile } = useAuth();
  const {
    attendanceRecords,
    loadingAttendance,
    savingAttendance,
    attendanceError,
    attendanceStreaks,
    markTodayAttended,
    setAttendanceForDate,
    removeAttendanceForDate,
  } = useWorkout();
  const { addNotification } = useNotification();

  const todayStr = getTodayIST();
  const currentYM = getCurrentYearMonthIST();

  const [viewYear, setViewYear] = useState(currentYM.year);
  const [viewMonth, setViewMonth] = useState(currentYM.month);
  const [selectedDate, setSelectedDate] = useState(todayStr);

  // Ensure page starts scrolled at top
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  // Map YYYY-MM-DD -> attendance record
  const recordByDate = useMemo(() => {
    const map = new Map();
    for (const rec of attendanceRecords) {
      if (rec?.attendance_date) {
        map.set(rec.attendance_date, rec);
      }
    }
    return map;
  }, [attendanceRecords]);

  const calendarCells = useMemo(
    () => getMonthCalendarGrid(viewYear, viewMonth, todayStr),
    [viewYear, viewMonth, todayStr]
  );

  const todayRecord = recordByDate.get(todayStr);
  const isTodayAttended = todayRecord?.status === 'attended';
  const isTodayMissed = todayRecord?.status === 'missed';

  const selectedRecord = recordByDate.get(selectedDate);
  const isSelectedFuture = selectedDate > todayStr;
  const isSelectedDefaultSundayRest =
    Boolean(userProfile?.sundayRestDay) &&
    !selectedRecord &&
    isSundayIST(selectedDate);
  const isViewingCurrentMonth =
    viewYear === currentYM.year && viewMonth === currentYM.month;

  const handlePrevMonth = () => {
    if (viewMonth === 1) {
      setViewYear((y) => y - 1);
      setViewMonth(12);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 12) {
      setViewYear((y) => y + 1);
      setViewMonth(1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleReturnToCurrentMonth = () => {
    setViewYear(currentYM.year);
    setViewMonth(currentYM.month);
    setSelectedDate(todayStr);
  };

  const handleOneClickToday = async () => {
    try {
      const res = await markTodayAttended();
      if (!res) return;
      setViewYear(currentYM.year);
      setViewMonth(currentYM.month);
      setSelectedDate(todayStr);

      if (res.result === 'already_attended') {
        addNotification(res.message, 'info');
      } else {
        addNotification(res.message, 'success');
      }
    } catch (err) {
      addNotification(err?.message || 'Failed to record today’s attendance.', 'error');
    }
  };

  const handleSetSelectedStatus = async (status) => {
    if (isSelectedFuture) {
      addNotification('Future dates cannot be marked.', 'error');
      return;
    }
    try {
      await setAttendanceForDate(selectedDate, status);
      const label =
        status === 'attended'
          ? 'Present (Gym Attended)'
          : status === 'missed'
            ? 'Absent (Missed)'
            : 'Rest Day';
      addNotification(`Marked ${formatDisplayDateIST(selectedDate)} as ${label}`, 'success');
    } catch (err) {
      addNotification(err?.message || 'Could not update attendance.', 'error');
    }
  };

  const handleRemoveSelected = async () => {
    if (!selectedRecord) return;
    try {
      await removeAttendanceForDate(selectedDate);
      addNotification(`Removed attendance entry for ${formatDisplayDateIST(selectedDate)}`, 'info');
    } catch (err) {
      addNotification(err?.message || 'Could not remove attendance entry.', 'error');
    }
  };

  const dayLabel = (n) => (n === 1 ? 'Day' : 'Days');

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* 1. Header & Prominent One-Click Attendance Shortcut */}
      <div className="bg-midnight-card border border-midnight-border rounded-3xl p-6 md:p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 bg-emerald-500/10 rounded-full blur-[90px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-neon-cyan/10 rounded-full blur-[90px] pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold font-mono">
                <CalendarCheck2 className="w-3.5 h-3.5" />
                <span>GYM ATTENDANCE &amp; STREAKS (IST)</span>
              </div>
              {userProfile?.sundayRestDay && (
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-amber-400/10 border border-amber-400/30 text-amber-300 text-[11px] font-bold">
                  <Coffee className="w-3.5 h-3.5" />
                  <span>Sunday Rest Day: ON</span>
                </div>
              )}
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight">
              Gym Attendance Tracker
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 max-w-xl">
              Track every gym session, monitor your consecutive day streaks, and log today’s workout attendance in a single click.
            </p>
          </div>

          <div className="flex flex-col items-stretch sm:items-end gap-2 shrink-0">
            <button
              type="button"
              disabled={savingAttendance}
              onClick={handleOneClickToday}
              className={`px-6 py-3.5 rounded-2xl text-sm font-black transition active:scale-95 flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-60 ${
                isTodayAttended
                  ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/25'
                  : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/30'
              }`}
            >
              {savingAttendance ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : isTodayAttended ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              ) : (
                <CalendarCheck2 className="w-5 h-5" />
              )}
              <span>
                {isTodayAttended
                  ? "Today's Attendance Recorded"
                  : isTodayMissed
                    ? 'Update Today to Gym Attended'
                    : 'Mark Today as Gym Attended'}
              </span>
            </button>
            <span className="text-[11px] font-mono text-slate-400 text-center sm:text-right">
              Today (IST): {formatDisplayDateIST(todayStr)}
            </span>
          </div>
        </div>
      </div>

      {/* Error Banner */}
      {attendanceError && (
        <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-semibold flex items-center gap-2.5">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{attendanceError}</span>
        </div>
      )}

      {/* 2. Streak Statistics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-midnight-card border border-emerald-500/30 rounded-3xl p-5 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-amber-400/10 border border-amber-400/30 text-amber-400 flex items-center justify-center shrink-0">
            <Flame className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] uppercase font-bold text-slate-400 font-mono block">
              Current Streak
            </span>
            <span className="text-2xl font-black font-mono text-white">
              {attendanceStreaks.currentStreak}{' '}
              <span className="text-xs text-emerald-400 font-bold">
                {dayLabel(attendanceStreaks.currentStreak)}
              </span>
            </span>
          </div>
        </div>

        <div className="bg-midnight-card border border-midnight-border rounded-3xl p-5 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-neon-gold/10 border border-neon-gold/30 text-neon-gold flex items-center justify-center shrink-0">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] uppercase font-bold text-slate-400 font-mono block">
              Longest Streak
            </span>
            <span className="text-2xl font-black font-mono text-white">
              {attendanceStreaks.longestStreak}{' '}
              <span className="text-xs text-neon-gold font-bold">
                {dayLabel(attendanceStreaks.longestStreak)}
              </span>
            </span>
          </div>
        </div>

        <div className="bg-midnight-card border border-midnight-border rounded-3xl p-5 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-neon-cyan/10 border border-neon-cyan/30 text-neon-cyan flex items-center justify-center shrink-0">
            <Dumbbell className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] uppercase font-bold text-slate-400 font-mono block">
              Total Gym Days
            </span>
            <span className="text-2xl font-black font-mono text-neon-cyan">
              {attendanceStreaks.totalGymDays}
            </span>
          </div>
        </div>

        <div className="bg-midnight-card border border-midnight-border rounded-3xl p-5 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-neon-violet/10 border border-neon-violet/30 text-neon-violet flex items-center justify-center shrink-0">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] uppercase font-bold text-slate-400 font-mono block">
              This Month
            </span>
            <span className="text-2xl font-black font-mono text-white">
              {attendanceStreaks.thisMonthDays}{' '}
              <span className="text-xs text-neon-violet font-bold">
                {dayLabel(attendanceStreaks.thisMonthDays)}
              </span>
            </span>
          </div>
        </div>
      </div>

      {/* Empty State Guidance for New Users */}
      {!loadingAttendance && attendanceRecords.length === 0 && (
        <div className="p-4 sm:p-5 rounded-3xl bg-midnight-card border border-neon-cyan/30 flex items-start sm:items-center gap-3.5">
          <div className="w-10 h-10 rounded-2xl bg-neon-cyan/10 border border-neon-cyan/30 text-neon-cyan flex items-center justify-center shrink-0">
            <Info className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">
              No Attendance History Yet
            </h4>
            <p className="text-xs text-slate-400 mt-0.5">
              Click <strong>Mark Today as Gym Attended</strong> above or tap any past/current date on the calendar below to start building your streak.
            </p>
          </div>
        </div>
      )}

      {/* 3. Monthly Calendar + Selected Date Details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar Card (2 columns on desktop) */}
        <div className="lg:col-span-2 bg-midnight-card border border-midnight-border rounded-3xl p-5 sm:p-6 space-y-5">
          {/* Calendar Header & Month Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrevMonth}
                className="p-2 rounded-xl bg-midnight-bg hover:bg-midnight-elevated border border-midnight-border text-slate-300 hover:text-white transition cursor-pointer"
                aria-label="Previous month"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <h2 className="text-base sm:text-lg font-black text-white min-w-[165px] text-center">
                {formatMonthYear(viewYear, viewMonth)}
              </h2>

              <button
                type="button"
                onClick={handleNextMonth}
                className="p-2 rounded-xl bg-midnight-bg hover:bg-midnight-elevated border border-midnight-border text-slate-300 hover:text-white transition cursor-pointer"
                aria-label="Next month"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {!isViewingCurrentMonth && (
              <button
                type="button"
                onClick={handleReturnToCurrentMonth}
                className="px-3 py-1.5 rounded-xl bg-neon-cyan/10 hover:bg-neon-cyan/20 border border-neon-cyan/30 text-neon-cyan text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Current Month</span>
              </button>
            )}
          </div>

          {/* Weekday Labels */}
          <div className="grid grid-cols-7 gap-2 text-center">
            {WEEKDAYS.map((wd) => (
              <div
                key={wd}
                className="text-[11px] font-bold uppercase font-mono text-slate-400 py-1"
              >
                {wd}
              </div>
            ))}
          </div>

          {/* Calendar Grid */}
          {loadingAttendance ? (
            <div className="py-16 flex flex-col items-center justify-center gap-2 text-slate-400 text-xs font-mono">
              <Loader2 className="w-6 h-6 animate-spin text-neon-cyan" />
              <span>Loading attendance calendar...</span>
            </div>
          ) : (
            <div className="grid grid-cols-7 gap-2">
              {calendarCells.map((cell, idx) => {
                if (!cell) {
                  return <div key={`empty_${idx}`} className="aspect-square" />;
                }

                const rec = recordByDate.get(cell.dateStr);
                const status = rec?.status;
                const isDefaultSundayRest =
                  Boolean(userProfile?.sundayRestDay) && cell.isSunday && !status;
                const effectiveStatus = status || (isDefaultSundayRest ? 'rest' : null);
                const isSelected = selectedDate === cell.dateStr;

                let cellStyle =
                  'bg-midnight-bg border-midnight-border text-slate-300 hover:border-slate-500';
                if (effectiveStatus === 'attended') {
                  cellStyle =
                    'bg-emerald-500/20 border-emerald-500/60 text-emerald-200 hover:bg-emerald-500/30';
                } else if (effectiveStatus === 'missed') {
                  cellStyle =
                    'bg-rose-500/20 border-rose-500/60 text-rose-200 hover:bg-rose-500/30';
                } else if (effectiveStatus === 'rest') {
                  cellStyle = cell.isFuture
                    ? 'bg-amber-400/15 border-amber-400/40 text-amber-300/80 cursor-not-allowed'
                    : 'bg-amber-400/20 border-amber-400/60 text-amber-200 hover:bg-amber-400/30';
                } else if (cell.isFuture) {
                  cellStyle =
                    'bg-midnight-bg/40 border-midnight-border/40 text-slate-600 cursor-not-allowed';
                }

                const todayRing = cell.isToday
                  ? 'ring-2 ring-neon-cyan ring-offset-1 ring-offset-midnight-card'
                  : '';
                const selectedRing = isSelected
                  ? 'outline outline-2 outline-white/80'
                  : '';

                return (
                  <button
                    key={cell.dateStr}
                    type="button"
                    disabled={cell.isFuture}
                    onClick={() => setSelectedDate(cell.dateStr)}
                    title={
                      cell.isFuture
                        ? isDefaultSundayRest
                          ? `${cell.dateStr} (Sunday Rest Day)`
                          : `${cell.dateStr} (Future date)`
                        : effectiveStatus === 'attended'
                          ? `${cell.dateStr}: Present`
                          : effectiveStatus === 'missed'
                            ? `${cell.dateStr}: Absent`
                            : effectiveStatus === 'rest'
                              ? `${cell.dateStr}: Rest Day`
                              : `${cell.dateStr}: Not recorded`
                    }
                    className={`aspect-square rounded-2xl border flex flex-col items-center justify-center relative transition active:scale-95 ${cellStyle} ${todayRing} ${selectedRing}`}
                  >
                    <span className="text-xs sm:text-sm font-black font-mono">
                      {cell.day}
                    </span>

                    {/* Status dot */}
                    {effectiveStatus === 'attended' && (
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-0.5" />
                    )}
                    {effectiveStatus === 'missed' && (
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-0.5" />
                    )}
                    {effectiveStatus === 'rest' && (
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-0.5" />
                    )}
                    {!effectiveStatus && cell.isToday && (
                      <span className="text-[8px] font-bold text-neon-cyan uppercase leading-none mt-0.5">
                        Today
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* Legend */}
          <div className="pt-4 border-t border-midnight-border/60 flex flex-wrap items-center gap-4 text-[11px] text-slate-300">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-md bg-emerald-500/30 border border-emerald-500" />
              <span>Present</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-md bg-rose-500/30 border border-rose-500" />
              <span>Absent</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-md bg-amber-400/30 border border-amber-400" />
              <span>Rest Day</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-md bg-midnight-bg border border-midnight-border" />
              <span>Not Recorded</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-md bg-midnight-bg ring-2 ring-neon-cyan" />
              <span>Today (IST)</span>
            </div>
          </div>
        </div>

        {/* Selected Date Details & Actions Panel */}
        <div className="bg-midnight-card border border-midnight-border rounded-3xl p-5 sm:p-6 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div>
              <span className="text-[10px] uppercase font-bold font-mono text-neon-cyan tracking-wider">
                Selected Date Details
              </span>
              <h3 className="text-lg font-black text-white mt-1">
                {formatDisplayDateIST(selectedDate)}
              </h3>
              <p className="text-[11px] font-mono text-slate-400 mt-0.5">
                {selectedDate === todayStr ? 'Current Day (IST)' : selectedDate}
              </p>
            </div>

            {/* Current Status Card */}
            <div className="p-4 rounded-2xl bg-midnight-bg border border-midnight-border space-y-1.5">
              <span className="text-[10px] uppercase font-bold font-mono text-slate-400 block">
                Recorded Status
              </span>

              {selectedRecord?.status === 'attended' ? (
                <div className="flex items-center gap-2 text-emerald-400 font-black text-sm">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Present (Gym Attended)</span>
                </div>
              ) : selectedRecord?.status === 'missed' ? (
                <div className="flex items-center gap-2 text-rose-400 font-black text-sm">
                  <XCircle className="w-4 h-4 shrink-0" />
                  <span>Absent (Missed)</span>
                </div>
              ) : selectedRecord?.status === 'rest' ? (
                <div className="flex items-center gap-2 text-amber-300 font-black text-sm">
                  <Coffee className="w-4 h-4 shrink-0" />
                  <span>Rest Day (Streak Kept)</span>
                </div>
              ) : isSelectedDefaultSundayRest ? (
                <div className="flex items-center gap-2 text-amber-300 font-black text-sm">
                  <Coffee className="w-4 h-4 shrink-0" />
                  <span>Rest Day (Sunday Default)</span>
                </div>
              ) : (
                <div className="flex items-center gap-2 text-slate-400 font-bold text-sm">
                  <Calendar className="w-4 h-4 shrink-0" />
                  <span>Not Recorded</span>
                </div>
              )}
            </div>

            {/* Three Action Buttons: Present, Absent, Rest Day */}
            {!isSelectedFuture ? (
              <div className="space-y-2.5">
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    disabled={savingAttendance || selectedRecord?.status === 'attended'}
                    onClick={() => handleSetSelectedStatus('attended')}
                    className="py-2.5 px-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 disabled:cursor-not-allowed text-slate-950 font-black text-xs transition flex flex-col items-center justify-center gap-1 cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Present</span>
                  </button>

                  <button
                    type="button"
                    disabled={savingAttendance || selectedRecord?.status === 'missed'}
                    onClick={() => handleSetSelectedStatus('missed')}
                    className="py-2.5 px-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 disabled:opacity-50 disabled:cursor-not-allowed border border-rose-500/50 text-rose-300 font-black text-xs transition flex flex-col items-center justify-center gap-1 cursor-pointer"
                  >
                    <XCircle className="w-4 h-4" />
                    <span>Absent</span>
                  </button>

                  <button
                    type="button"
                    disabled={savingAttendance || selectedRecord?.status === 'rest'}
                    onClick={() => handleSetSelectedStatus('rest')}
                    className="py-2.5 px-2 rounded-xl bg-amber-400/20 hover:bg-amber-400/30 disabled:opacity-50 disabled:cursor-not-allowed border border-amber-400/50 text-amber-300 font-black text-xs transition flex flex-col items-center justify-center gap-1 cursor-pointer"
                  >
                    <Coffee className="w-4 h-4" />
                    <span>Rest Day</span>
                  </button>
                </div>

                {selectedRecord && (
                  <button
                    type="button"
                    disabled={savingAttendance}
                    onClick={handleRemoveSelected}
                    className="w-full py-2.5 px-4 rounded-xl bg-midnight-bg hover:bg-midnight-elevated border border-midnight-border text-slate-300 hover:text-rose-300 font-semibold text-xs transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Remove Entry</span>
                  </button>
                )}

                {/* Sunday Rest Day Toggle */}
                <div className="pt-2">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={Boolean(userProfile?.sundayRestDay)}
                    onClick={() => {
                      const next = !Boolean(userProfile?.sundayRestDay);
                      updateProfile({ sundayRestDay: next });
                      addNotification(
                        next
                          ? 'Sunday Rest Day enabled — all unmarked Sundays are now yellow Rest Days!'
                          : 'Sunday Rest Day disabled.',
                        'success'
                      );
                    }}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-xs font-bold transition cursor-pointer ${
                      userProfile?.sundayRestDay
                        ? 'bg-amber-400/15 border-amber-400/50 text-amber-300'
                        : 'bg-midnight-bg border-midnight-border text-slate-300 hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Coffee className="w-4 h-4 text-amber-400" />
                      <span>Sunday as Rest Day</span>
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-black ${
                        userProfile?.sundayRestDay
                          ? 'bg-amber-400 text-slate-950'
                          : 'bg-midnight-elevated text-slate-400'
                      }`}
                    >
                      {userProfile?.sundayRestDay ? 'ON' : 'OFF'}
                    </span>
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-500 font-mono">
                Future dates cannot be logged in advance.
              </p>
            )}
          </div>

          <div className="pt-4 border-t border-midnight-border/60 text-[11px] text-slate-400 leading-relaxed">
            Unrecorded past dates remain neutral and are not automatically marked as missed. Only explicit missed/rest entries break or reset tracking logic alongside unrecorded gaps.
          </div>
        </div>
      </div>
    </div>
  );
};
