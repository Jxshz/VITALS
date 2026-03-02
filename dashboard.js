export const VITALS_LOGO = "/PULSE.png";

export const FALLBACK_DASHBOARD_DATA = {
  kpis: {
    bedOccupancy: { value: "82%", trend: "- 2% from yesterday", good: true },
    activeStaff: { value: "145", trend: "+ 3 since last shift", good: true },
    erWaitTime: { value: "24 mins", trend: "+ 4 mins from yesterday", good: false },
    openTickets: { value: "12 Critical", trend: "+ 2 new today", good: false },
  },
  workload: [
    { dept: "ER", staff: 42, patients: 58 },
    { dept: "ICU", staff: 35, patients: 27 },
    { dept: "Pediatrics", staff: 28, patients: 34 },
    { dept: "Surgery", staff: 40, patients: 22 },
    { dept: "Radiology", staff: 18, patients: 31 },
    { dept: "Oncology", staff: 22, patients: 19 },
  ],
  resolution: [
    { day: "Mon", newTickets: 14, resolved: 9 },
    { day: "Tue", newTickets: 18, resolved: 14 },
    { day: "Wed", newTickets: 12, resolved: 16 },
    { day: "Thu", newTickets: 20, resolved: 11 },
    { day: "Fri", newTickets: 16, resolved: 18 },
    { day: "Sat", newTickets: 9, resolved: 13 },
    { day: "Sun", newTickets: 11, resolved: 8 },
  ],
  inventory: [
    { item: "Blood O-", icon: "droplet", pct: 20, color: "#ef4444" },
    { item: "Blood A+", icon: "droplet", pct: 65, color: "#f97316" },
    { item: "Blood B+", icon: "droplet", pct: 78, color: "#22c55e" },
    { item: "Oxygen Cylinders", icon: "wind", pct: 85, color: "#3b82f6" },
    { item: "Surgical Kits", icon: "package", pct: 55, color: "#f97316" },
    { item: "N95 Respirators", icon: "package", pct: 30, color: "#ef4444" },
  ],
  ambulances: [
    { id: "AMB-01", eta: "4 mins", type: "Cardiac", sev: "Critical", from: "Anna Nagar" },
    { id: "AMB-03", eta: "9 mins", type: "Trauma", sev: "High", from: "T. Nagar" },
    { id: "AMB-07", eta: "14 mins", type: "Stroke", sev: "Critical", from: "Velachery" },
    { id: "AMB-11", eta: "21 mins", type: "Fracture", sev: "Medium", from: "Chrompet" },
    { id: "AMB-14", eta: "28 mins", type: "Burns", sev: "High", from: "Tambaram" },
  ],
  equipment: [
    { name: "MRI Scanner 1", uptime: 98, status: "Online", power: "42 kW", maint: "Mar 15" },
    { name: "CT Scanner", uptime: 94, status: "Online", power: "38 kW", maint: "Mar 22" },
    { name: "Backup Generator", uptime: 100, status: "Standby", power: "0 kW", maint: "Apr 01" },
    { name: "Ventilator Bank A", uptime: 87, status: "Maintenance", power: "6 kW", maint: "Today" },
    { name: "X-Ray Unit B", uptime: 99, status: "Online", power: "12 kW", maint: "Apr 10" },
    { name: "Lab Analyzer", uptime: 92, status: "Online", power: "8 kW", maint: "Mar 28" },
  ],
  finance: {
    dailyRevenue: "₹18.4L",
    claimRate: "76%",
    pendingClaims: "₹4.2L",
    weekly: [
      { day: "Mon", revenue: 1600, claims: 12 },
      { day: "Tue", revenue: 2100, claims: 18 },
      { day: "Wed", revenue: 1850, claims: 14 },
      { day: "Thu", revenue: 2400, claims: 22 },
      { day: "Fri", revenue: 2700, claims: 25 },
      { day: "Sat", revenue: 1900, claims: 16 },
      { day: "Sun", revenue: 1840, claims: 11 },
    ],
  },
  satisfaction: {
    score: 4.2,
    nps: 68,
    reviews: [
      { name: "Priya S.", dept: "Maternity", rating: 5, comment: "Excellent care, very attentive staff." },
      { name: "Arjun K.", dept: "ER", rating: 4, comment: "Wait time was long but treatment was great." },
      { name: "Meena R.", dept: "Oncology", rating: 5, comment: "Doctors explained everything clearly." },
      { name: "Ravi T.", dept: "Surgery", rating: 3, comment: "Room was a bit noisy overnight." },
    ],
  },
  alerts: [
    { id: 1, time: "10:45 AM", dept: "ICU", issue: "Ventilator Maintenance Required", status: "Pending" },
    { id: 2, time: "09:30 AM", dept: "ER", issue: "Overflow Staffing Needed", status: "Solved" },
    { id: 3, time: "08:15 AM", dept: "Surgery", issue: "Sterilization Protocol Delay", status: "Pending" },
    { id: 4, time: "07:50 AM", dept: "Pharmacy", issue: "Low Medication Stock - Insulin", status: "Solved" },
    { id: 5, time: "07:10 AM", dept: "Radiology", issue: "MRI Scanner 2 Offline", status: "Pending" },
    { id: 6, time: "06:40 AM", dept: "Lab", issue: "Centrifuge Calibration Due", status: "Pending" },
  ],
};

export const TIP = {
  contentStyle: {
    background: "#fff",
    border: "1px solid #f3f4f6",
    borderRadius: 10,
    boxShadow: "0 4px 12px rgba(0,0,0,.07)",
    fontSize: 12,
  },
  labelStyle: { color: "#374151", fontWeight: 700 },
};

export const STATUS_COLORS = {
  Online: { dot: "bg-emerald-500", badge: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  Standby: { dot: "bg-amber-400", badge: "bg-amber-50 text-amber-700 border-amber-200" },
  Maintenance: { dot: "bg-red-500", badge: "bg-red-50 text-red-700 border-red-200" },
};

export const AMBULANCE_SEVERITY = {
  Critical: "bg-red-100 text-red-600 border-red-200",
  High: "bg-orange-100 text-orange-600 border-orange-200",
  Medium: "bg-amber-100 text-amber-700 border-amber-200",
};
