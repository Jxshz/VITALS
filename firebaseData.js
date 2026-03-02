import { collection, getDocs } from "firebase/firestore";
import { FALLBACK_DASHBOARD_DATA } from "../constants/dashboard";
import { db, firebaseMissingKeys, firebaseReady } from "./firebase";

const ACTIVE_PATIENT_STATUS = new Set([
  "admitted",
  "in surgery",
  "in treatment",
  "under observation",
  "waiting",
]);

const OPEN_TICKET_STATUS = new Set([
  "open",
  "pending",
  "in progress",
]);

/* ------------------------------------------------ */
/* Utility Functions */
/* ------------------------------------------------ */

function toSafeNumber(value, fallback = 0) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function toDate(value) {
  if (!value) return null;

  if (value instanceof Date) return value;

  if (typeof value?.toDate === "function") {
    return value.toDate();
  }

  if (typeof value === "number" || typeof value === "string") {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? null : date;
  }

  if (typeof value?.seconds === "number") {
    return new Date(value.seconds * 1000);
  }

  return null;
}

function normalizeText(value) {
  return String(value || "").trim();
}

function toStatusKey(value) {
  return normalizeText(value).toLowerCase();
}

function formatDelta(value, unit) {
  if (!Number.isFinite(value) || value === 0) {
    return `0 ${unit}`;
  }

  const prefix = value > 0 ? "↑" : "↓";
  return `${prefix} ${Math.abs(value)} ${unit}`;
}

function formatTime(date) {
  if (!date) return "--";

  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatDay(date) {
  if (!date) return "";

  return date.toLocaleDateString("en-US", {
    weekday: "short",
  });
}

/* ------------------------------------------------ */
/* Firebase Validation */
/* ------------------------------------------------ */

function ensureFirebaseConfigured() {
  if (firebaseReady && db) {
    return;
  }

  const detail =
    firebaseMissingKeys && firebaseMissingKeys.length > 0
      ? ` Missing: ${firebaseMissingKeys.join(", ")}`
      : "";

  throw new Error(`Firebase is not configured properly.${detail}`);
}

/* ------------------------------------------------ */
/* Firestore Read */
/* ------------------------------------------------ */

async function readCollection(collectionName) {
  try {
    const snapshot = await getDocs(collection(db, collectionName));
    return snapshot.docs.map((item) => ({
      id: item.id,
      ...item.data(),
    }));
  } catch (error) {
    console.error(`Error reading ${collectionName}:`, error);
    return [];
  }
}

/* ------------------------------------------------ */
/* Computation Functions */
/* ------------------------------------------------ */

function computeWorkload(departments, staffRows, patientRows) {
  return departments
    .map((department) => ({
      dept: department,
      staff: staffRows.filter(
        (row) =>
          normalizeText(row.department) === department &&
          row.is_on_duty !== false
      ).length,
      patients: patientRows.filter(
        (row) => normalizeText(row.department) === department
      ).length,
    }))
    .filter((row) => row.staff > 0 || row.patients > 0);
}

function computeAlerts(tickets) {
  const rows = tickets
    .map((ticket) => ({
      ...ticket,
      createdDate: toDate(ticket.created_at),
    }))
    .sort((a, b) => {
      const aTime = a.createdDate ? a.createdDate.getTime() : 0;
      const bTime = b.createdDate ? b.createdDate.getTime() : 0;
      return bTime - aTime;
    })
    .slice(0, 6)
    .map((ticket, index) => ({
      id: ticket.id || index + 1,
      time: formatTime(ticket.createdDate),
      dept: normalizeText(ticket.department) || "General",
      issue: normalizeText(ticket.issue_title) || "Untitled issue",
      status: OPEN_TICKET_STATUS.has(toStatusKey(ticket.status))
        ? "Pending"
        : "Solved",
    }));

  return rows.length > 0
    ? rows
    : FALLBACK_DASHBOARD_DATA.alerts;
}

/* ------------------------------------------------ */
/* Main Dashboard Loader */
/* ------------------------------------------------ */

export async function loadDashboardDataFromFirestore() {
  ensureFirebaseConfigured();

  const [
    staffRowsRaw,
    patientRowsRaw,
    ticketRowsRaw,
    dailyRowsRaw,
  ] = await Promise.all([
    readCollection("staff"),
    readCollection("patients"),
    readCollection("tickets"),
    readCollection("daily_metrics"),
  ]);

  const staffRows = staffRowsRaw || [];

  const patientRows = (patientRowsRaw || []).filter((patient) => {
    const statusKey = toStatusKey(patient.status);

    if (!statusKey) return true;
    if (ACTIVE_PATIENT_STATUS.has(statusKey)) return true;

    return !statusKey.includes("discharged");
  });

  const ticketRows = ticketRowsRaw || [];

  /* Departments */
  const departments = Array.from(
    new Set([
      ...FALLBACK_DASHBOARD_DATA.workload.map((row) => row.dept),
      ...staffRows.map((row) => normalizeText(row.department)).filter(Boolean),
      ...patientRows.map((row) => normalizeText(row.department)).filter(Boolean),
    ])
  );

  const workload =
    computeWorkload(departments, staffRows, patientRows);

  /* Daily Metrics */
  const dailyRows = (dailyRowsRaw || [])
    .map((row) => ({
      ...row,
      dateValue: toDate(row.date) || toDate(row.created_at),
    }))
    .filter((row) => row.dateValue)
    .sort((a, b) => a.dateValue - b.dateValue);

  const dailyLastSeven = dailyRows.slice(-7);

  const resolution =
    dailyLastSeven.length > 0
      ? dailyLastSeven.map((row) => ({
          day: formatDay(row.dateValue),
          newTickets: toSafeNumber(row.new_tickets),
          resolved: toSafeNumber(row.resolved_tickets),
        }))
      : FALLBACK_DASHBOARD_DATA.resolution;

  const latestDaily = dailyLastSeven.at(-1) || null;
  const previousDaily =
    dailyLastSeven.length > 1
      ? dailyLastSeven.at(-2)
      : null;

  /* KPIs */
  const activeStaffCount = staffRows.filter(
    (row) => row.is_on_duty !== false
  ).length;

  const admittedPatientsCount = patientRows.length;

  const openTicketRows = ticketRows.filter((row) =>
    OPEN_TICKET_STATUS.has(toStatusKey(row.status))
  );

  const criticalOpenTicketRows = openTicketRows.filter(
    (row) => toStatusKey(row.priority) === "critical"
  );

  const bedCapacity = Math.max(
    1,
    toSafeNumber(import.meta.env.VITE_BED_CAPACITY, 180)
  );

  const bedOccupancyPct = Math.min(
    100,
    Math.round((admittedPatientsCount / bedCapacity) * 100)
  );

  const erWaitMinutes = latestDaily
    ? toSafeNumber(latestDaily.avg_wait_time_mins, 24)
    : 24;

  const waitDelta =
    latestDaily && previousDaily
      ? toSafeNumber(latestDaily.avg_wait_time_mins) -
        toSafeNumber(previousDaily.avg_wait_time_mins)
      : 0;

  const openDelta =
    latestDaily && previousDaily
      ? (toSafeNumber(latestDaily.new_tickets) -
          toSafeNumber(latestDaily.resolved_tickets)) -
        (toSafeNumber(previousDaily.new_tickets) -
          toSafeNumber(previousDaily.resolved_tickets))
      : 0;

  const kpis = {
    bedOccupancy: {
      value: `${bedOccupancyPct}%`,
      trend: `${admittedPatientsCount}/${bedCapacity} beds occupied`,
      good: bedOccupancyPct <= 90,
    },
    activeStaff: {
      value: String(activeStaffCount),
      trend: `${activeStaffCount} on duty now`,
      good: activeStaffCount > 0,
    },
    erWaitTime: {
      value: `${erWaitMinutes} mins`,
      trend: `${formatDelta(waitDelta, "mins")} vs previous day`,
      good: waitDelta <= 0,
    },
    openTickets: {
      value: `${criticalOpenTicketRows.length} Critical`,
      trend: `${formatDelta(openDelta, "net tickets")} vs previous day`,
      good: criticalOpenTicketRows.length <= 5,
    },
  };

  return {
    ...FALLBACK_DASHBOARD_DATA,
    kpis,
    workload:
      workload.length > 0
        ? workload
        : FALLBACK_DASHBOARD_DATA.workload,
    resolution,
    alerts: computeAlerts(ticketRows),
  };
}