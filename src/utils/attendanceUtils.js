/**
 * Gym Attendance & Streak Utilities
 * All dates are handled consistently in Asia/Kolkata (IST) timezone (YYYY-MM-DD).
 */

export const IST_TIMEZONE = 'Asia/Kolkata';

/**
 * Returns today's date string (YYYY-MM-DD) in Asia/Kolkata (IST).
 */
export const getTodayIST = () => {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: IST_TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
  return formatter.format(new Date());
};

/**
 * Returns { year, month } (1-indexed month 1..12) for today in IST.
 */
export const getCurrentYearMonthIST = () => {
  const [y, m] = getTodayIST().split('-').map(Number);
  return { year: y, month: m };
};

/**
 * Validates a YYYY-MM-DD calendar date string (including leap-year Feb 29).
 */
export const isValidDateStr = (dateStr) => {
  if (typeof dateStr !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    return false;
  }
  const [y, m, d] = dateStr.split('-').map(Number);
  if (m < 1 || m > 12 || d < 1 || d > 31) return false;
  const dt = new Date(Date.UTC(y, m - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d
  );
};

/**
 * Pure calendar arithmetic: adds deltaDays to a YYYY-MM-DD string.
 * Uses UTC noon internally to avoid any DST/timezone edge cases.
 */
export const addDaysToDateStr = (dateStr, deltaDays) => {
  if (!isValidDateStr(dateStr)) return dateStr;
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + deltaDays, 12, 0, 0));
  const yy = dt.getUTCFullYear();
  const mm = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(dt.getUTCDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
};

/**
 * Formats YYYY-MM-DD for display (e.g., "Wed, 30 Dec 2026").
 */
export const formatDisplayDateIST = (dateStr) => {
  if (!isValidDateStr(dateStr)) return dateStr || '';
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'UTC',
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(dt);
};

/**
 * Formats Year & Month title (e.g., "December 2026").
 */
export const formatMonthYear = (year, month) => {
  const dt = new Date(Date.UTC(year, month - 1, 1, 12, 0, 0));
  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'UTC',
    month: 'long',
    year: 'numeric',
  }).format(dt);
};

/**
 * Builds a Sunday-first (Sun..Sat) 7-column monthly calendar grid.
 * Marks isToday and isFuture strictly against IST today.
 */
export const getMonthCalendarGrid = (year, month, todayStr = getTodayIST()) => {
  const firstDayWeekday = new Date(Date.UTC(year, month - 1, 1)).getUTCDay(); // 0=Sun..6=Sat
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();

  const cells = [];

  // Leading empty slots before day 1
  for (let i = 0; i < firstDayWeekday; i++) {
    cells.push(null);
  }

  const mm = String(month).padStart(2, '0');
  for (let day = 1; day <= daysInMonth; day++) {
    const dd = String(day).padStart(2, '0');
    const dateStr = `${year}-${mm}-${dd}`;
    cells.push({
      dateStr,
      day,
      isToday: dateStr === todayStr,
      isFuture: dateStr > todayStr,
      isSunday: new Date(Date.UTC(year, month - 1, day, 12, 0, 0)).getUTCDay() === 0,
    });
  }

  return cells;
};

/**
 * Returns true if YYYY-MM-DD falls on Sunday.
 */
export const isSundayIST = (dateStr) => {
  if (!isValidDateStr(dateStr)) return false;
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d, 12, 0, 0)).getUTCDay() === 0;
};

/**
 * Calculates accurate gym streaks and totals purely from actual attendance records.
 *
 * Rules:
 * - Statuses: 'attended' (Present), 'missed' (Absent), 'rest' (Rest Day).
 * - 'rest' days and (when sundayRestDay is true) unmarked Sundays bridge consecutive
 *   'attended' days without breaking the streak and without inflating Total Gym Days.
 * - Any 'missed' day or unrecorded non-rest day breaks a consecutive-day streak.
 * - Current streak: consecutive 'attended' days ending today (IST), or yesterday (IST)
 *   if today is not yet recorded (or bridging across rest/Sunday). If today is 'missed', streak is 0.
 * - Longest streak: maximum consecutive 'attended' days across complete attendance history.
 * - Total Gym Days: total count of records with status === 'attended'.
 * - Attendance This Month: count of 'attended' records in today's IST YYYY-MM.
 */
export const calculateAttendanceStreaks = (
  records = [],
  todayStr = getTodayIST(),
  options = {}
) => {
  const sundayRestDay = Boolean(options?.sundayRestDay);

  if (!Array.isArray(records) || records.length === 0) {
    return {
      currentStreak: 0,
      longestStreak: 0,
      totalGymDays: 0,
      thisMonthDays: 0,
    };
  }

  const statusByDate = new Map();
  for (const rec of records) {
    const d = rec?.attendance_date;
    if (!isValidDateStr(d)) continue;
    if (rec.status === 'attended' || rec.status === 'missed' || rec.status === 'rest') {
      statusByDate.set(d, rec.status);
    }
  }

  const attendedDates = [];
  const currentMonthPrefix = todayStr.slice(0, 7); // YYYY-MM
  let thisMonthDays = 0;

  statusByDate.forEach((status, dateStr) => {
    if (status === 'attended') {
      attendedDates.push(dateStr);
      if (dateStr.startsWith(currentMonthPrefix)) {
        thisMonthDays += 1;
      }
    }
  });

  const totalGymDays = attendedDates.length;
  if (totalGymDays === 0) {
    return {
      currentStreak: 0,
      longestStreak: 0,
      totalGymDays: 0,
      thisMonthDays: 0,
    };
  }

  const isRestBridge = (dateStr) => {
    const st = statusByDate.get(dateStr);
    if (st === 'rest') return true;
    if (!st && sundayRestDay && isSundayIST(dateStr)) return true;
    return false;
  };

  // Longest streak across complete history (bridging across rest days & unmarked Sundays if enabled)
  attendedDates.sort();
  const minDate = attendedDates[0];
  const maxDate = attendedDates[attendedDates.length - 1];

  let longestStreak = 0;
  let running = 0;
  let iter = minDate;
  while (iter <= maxDate) {
    const st = statusByDate.get(iter);
    if (st === 'attended') {
      running += 1;
      if (running > longestStreak) longestStreak = running;
    } else if (isRestBridge(iter)) {
      // Bridge without incrementing or resetting
    } else {
      running = 0;
    }
    iter = addDaysToDateStr(iter, 1);
  }

  // Current streak ending today, or yesterday if today is unrecorded
  let currentStreak = 0;
  const todayStatus = statusByDate.get(todayStr);

  if (todayStatus !== 'missed') {
    let cursor = todayStr;
    // If today has no record yet (or is a rest day), allow starting from yesterday
    if (!todayStatus || isRestBridge(todayStr)) {
      cursor = addDaysToDateStr(todayStr, -1);
      // Skip consecutive rest/Sunday-rest days right before today
      while (cursor >= minDate && isRestBridge(cursor)) {
        cursor = addDaysToDateStr(cursor, -1);
      }
    }

    while (cursor >= minDate) {
      const st = statusByDate.get(cursor);
      if (st === 'attended') {
        currentStreak += 1;
      } else if (isRestBridge(cursor)) {
        // Bridge across rest day / unmarked Sunday
      } else {
        break;
      }
      cursor = addDaysToDateStr(cursor, -1);
    }
  }

  return {
    currentStreak,
    longestStreak,
    totalGymDays,
    thisMonthDays,
  };
};
