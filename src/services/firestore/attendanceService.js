import {
  doc,
  getDoc,
  setDoc,
  collection,
  getDocs,
  deleteDoc,
  query,
  orderBy,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../firebase/config';
import { isValidDateStr } from '../../utils/attendanceUtils';

const LOCAL_CACHE_PREFIX = 'platesync_v2_attendance_';

const readLocalAttendanceCache = (userId) => {
  if (!userId) return [];
  try {
    const raw = localStorage.getItem(`${LOCAL_CACHE_PREFIX}${userId}`);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const writeLocalAttendanceCache = (userId, records) => {
  if (!userId) return;
  try {
    localStorage.setItem(`${LOCAL_CACHE_PREFIX}${userId}`, JSON.stringify(records));
  } catch {}
};

/**
 * Validates that an authenticated, non-demo user session exists.
 */
export const assertAuthenticatedUser = (currentUser, isDemoMode) => {
  if (!currentUser || !currentUser.uid || isDemoMode || currentUser.isDemo) {
    throw new Error('Authentication required to access Gym Attendance.');
  }
  return currentUser.uid;
};

/**
 * Fetches all gym attendance records for the authenticated user from Firestore.
 * Collection: users/{userId}/gym_attendance
 */
export const getUserAttendance = async (userId) => {
  if (!userId) return [];
  const localRecords = readLocalAttendanceCache(userId);

  if (!isFirebaseConfigured() || !db) {
    return localRecords;
  }

  try {
    const colRef = collection(db, 'users', userId, 'gym_attendance');
    let snap;
    try {
      const q = query(colRef, orderBy('attendance_date', 'desc'));
      snap = await getDocs(q);
    } catch {
      snap = await getDocs(colRef);
    }

    if (snap.empty) {
      return localRecords;
    }

    const records = snap.docs
      .map((d) => {
        const data = d.data() || {};
        return {
          id: d.id,
          user_id: data.user_id || userId,
          attendance_date: data.attendance_date || d.id,
          status: data.status,
          created_at: data.created_at || null,
          updated_at: data.updated_at || null,
        };
      })
      .sort((a, b) => b.attendance_date.localeCompare(a.attendance_date));

    writeLocalAttendanceCache(userId, records);
    return records;
  } catch (err) {
    console.warn('Notice reading gym_attendance from Firestore, using local cache:', err);
    return localRecords;
  }
};

/**
 * Creates or updates an attendance record for (userId, attendanceDate).
 * Using attendance_date (YYYY-MM-DD) as the Firestore document ID guarantees
 * uniqueness on (user_id, attendance_date) and makes writes idempotent.
 */
export const upsertAttendanceRecord = async (userId, attendanceDate, status) => {
  if (!userId) throw new Error('Authenticated user ID is required.');
  if (!isValidDateStr(attendanceDate)) throw new Error('Invalid attendance date.');
  if (status !== 'attended' && status !== 'missed' && status !== 'rest') {
    throw new Error('Status must be "attended", "missed", or "rest".');
  }

  const nowIso = new Date().toISOString();
  const cached = readLocalAttendanceCache(userId);
  const existingLocal = cached.find((r) => r.attendance_date === attendanceDate);

  const payload = {
    id: attendanceDate,
    user_id: userId,
    attendance_date: attendanceDate,
    status,
    created_at: existingLocal?.created_at || nowIso,
    updated_at: nowIso,
  };

  // 1. Immediately update local cache so UI & offline resilience stay instant
  const nextCache = [
    payload,
    ...cached.filter((r) => r.attendance_date !== attendanceDate),
  ].sort((a, b) => b.attendance_date.localeCompare(a.attendance_date));
  writeLocalAttendanceCache(userId, nextCache);

  if (!isFirebaseConfigured() || !db) {
    return payload;
  }

  // 2. Persist to Cloud Firestore (gracefully fallback if Firestore rules/network block)
  try {
    const docRef = doc(db, 'users', userId, 'gym_attendance', attendanceDate);
    try {
      const existingSnap = await getDoc(docRef);
      if (existingSnap.exists()) {
        const existingData = existingSnap.data();
        if (existingData?.created_at) {
          payload.created_at = existingData.created_at;
        }
      }
    } catch {}
    await setDoc(docRef, payload, { merge: true });
    return payload;
  } catch (err) {
    console.warn('Firestore gym_attendance save notice, saved locally:', err);
    return payload;
  }
};

/**
 * Deletes an attendance record for (userId, attendanceDate).
 */
export const deleteAttendanceRecord = async (userId, attendanceDate) => {
  if (!userId) throw new Error('Authenticated user ID is required.');
  if (!isValidDateStr(attendanceDate)) throw new Error('Invalid attendance date.');

  const cached = readLocalAttendanceCache(userId);
  const nextCache = cached.filter((r) => r.attendance_date !== attendanceDate);
  writeLocalAttendanceCache(userId, nextCache);

  if (!isFirebaseConfigured() || !db) {
    return true;
  }

  try {
    const docRef = doc(db, 'users', userId, 'gym_attendance', attendanceDate);
    await deleteDoc(docRef);
    return true;
  } catch (err) {
    console.warn('Firestore gym_attendance delete notice, removed locally:', err);
    return true;
  }
};
