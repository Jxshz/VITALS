import { useMemo } from "react";
import { AlertTriangle, BedDouble, Clock, Cpu, CreditCard, DollarSign, FileSignature, UserPlus, Zap } from "lucide-react";
import { Bar, BarChart, CartesianGrid, ComposedChart, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { FALLBACK_DASHBOARD_DATA, STATUS_COLORS, TIP } from "../constants/dashboard";
import AlertsTable from "../components/dashboard/AlertsTable";
import AmbulancePanel from "../components/dashboard/AmbulancePanel";
import EquipmentDonut from "../components/dashboard/EquipmentDonut";
import InventoryPanel from "../components/dashboard/InventoryPanel";
import KPICard from "../components/dashboard/KPICard";
import SatisfactionPanel from "../components/dashboard/SatisfactionPanel";

export default function DashboardPage({ data, loading, error, onReload }) {
  const { kpis, workload, resolution, inventory, ambulances, equipment, finance, satisfaction, alerts } = data;

  const kpiCards = useMemo(
    () => [
      { icon: BedDouble, label: "Bed Occupancy", ...(kpis?.bedOccupancy || FALLBACK_DASHBOARD_DATA.kpis.bedOccupancy) },
      { icon: UserPlus, label: "Active Staff on Duty", ...(kpis?.activeStaff || FALLBACK_DASHBOARD_DATA.kpis.activeStaff) },
      { icon: Clock, label: "Avg. ER Wait Time", ...(kpis?.erWaitTime || FALLBACK_DASHBOARD_DATA.kpis.erWaitTime) },
      {
        icon: AlertTriangle,
        label: "Open Facility Tickets",
        ...(kpis?.openTickets || FALLBACK_DASHBOARD_DATA.kpis.openTickets),
        accent: "text-red-500",
      },
    ],
    [kpis],
  );

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5 bg-gray-50/60">
      {error && (
        <div className="bg-amber-50 border border-amber-200 text-amber-800 text-sm rounded-xl px-4 py-3 flex items-center justify-between">
          <span>{error}</span>
          <button onClick={onReload} className="font-semibold underline underline-offset-2 hover:text-amber-900">
            Retry
          </button>
        </div>
      )}

      {!error && loading && (
        <div className="bg-orange-50 border border-orange-100 text-orange-700 text-sm rounded-xl px-4 py-3">Loading latest dashboard data...</div>
      )}

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiCards.map((card) => (
          <KPICard key={card.label} {...card} />
        ))}
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 p-5">
          <h2 className="text-sm font-bold text-gray-800">Workload Distribution</h2>
          <p className="text-xs text-gray-400 mt-0.5 mb-4">Staff assigned vs Patients admitted by department</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={workload} margin={{ top: 4, right: 8, bottom: 0, left: -10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
              <XAxis dataKey="dept" tick={{ fill: "#9ca3af", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#9ca3af", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip {...TIP} />
              <Legend wrapperStyle={{ fontSize: 12, color: "#9ca3af", paddingTop: 8 }} />
              <Bar dataKey="staff" name="Staff Assigned" stackId="a" fill="#fed7aa" radius={[0, 0, 0, 0]} />
              <Bar dataKey="patients" name="Patients Admitted" stackId="a" fill="#f97316" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <h2 className="text-sm font-bold text-gray-800">Issue Resolution Trends</h2>
          <p className="text-xs text-gray-400 mt-0.5 mb-4">Ticket volume - last 7 days</p>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={resolution} margin={{ top: 4, right: 8, bottom: 0, left: -10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
              <XAxis dataKey="day" tick={{ fill: "#9ca3af", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#9ca3af", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip {...TIP} />
              <Legend wrapperStyle={{ fontSize: 12, color: "#9ca3af", paddingTop: 8 }} />
              <Line type="monotone" dataKey="newTickets" name="New Tickets Raised" stroke="#ef4444" strokeWidth={2} dot={{ r: 3, fill: "#ef4444" }} activeDot={{ r: 5 }} />
              <Line type="monotone" dataKey="resolved" name="Tickets Resolved" stroke="#22c55e" strokeWidth={2} dot={{ r: 3, fill: "#22c55e" }} activeDot={{ r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <InventoryPanel inventory={inventory} />
        <AmbulancePanel ambulances={ambulances} />
      </section>

      <section>
        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <div className="flex items-center gap-2 mb-1">
            <Cpu size={15} className="text-orange-500" />
            <h2 className="text-sm font-bold text-gray-800">Smart Equipment & IoT Health</h2>
          </div>
          <p className="text-xs text-gray-400 mb-4">Real-time uptime monitoring, power draw & maintenance schedule</p>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-5">
            {equipment.map((eq) => (
              <EquipmentDonut key={eq.name} uptime={eq.uptime} name={eq.name} status={eq.status} />
            ))}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-gray-100">
                  {["Equipment", "Status", "Power Draw", "Next Maintenance"].map((h) => (
                    <th key={h} className="py-2 px-3 text-left text-gray-400 font-bold uppercase tracking-wider">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {equipment.map((eq) => {
                  const sc = STATUS_COLORS[eq.status] || STATUS_COLORS.Online;
                  return (
                    <tr key={eq.name} className="border-b border-gray-50 hover:bg-orange-50/20 transition">
                      <td className="py-2.5 px-3 font-bold text-gray-700">{eq.name}</td>
                      <td className="py-2.5 px-3">
                        <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border font-bold ${sc.badge}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${sc.dot}`} />
                          {eq.status}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-gray-500 flex items-center gap-1">
                        <Zap size={10} className="text-amber-400" />
                        {eq.power}
                      </td>
                      <td className={`py-2.5 px-3 font-bold ${eq.maint === "Today" ? "text-red-500" : "text-gray-600"}`}>{eq.maint}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 p-5">
          <div className="flex items-center gap-2 mb-1">
            <DollarSign size={15} className="text-orange-500" />
            <h2 className="text-sm font-bold text-gray-800">Financial & Billing Health</h2>
          </div>
          <p className="text-xs text-gray-400 mb-4">Revenue trends, claim acceptance & pending approvals</p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
            {[
              { label: "Daily Revenue", value: finance.dailyRevenue, Icon: DollarSign },
              { label: "Claim Acceptance", value: finance.claimRate, Icon: CreditCard },
              { label: "Pending Claims", value: finance.pendingClaims, Icon: FileSignature },
            ].map((f) => (
              <div key={f.label} className="bg-orange-50/60 rounded-xl p-3 border border-orange-100">
                <div className="flex items-center gap-1.5 mb-1">
                  <f.Icon size={12} className="text-orange-500" />
                  <span className="text-xs text-gray-500">{f.label}</span>
                </div>
                <p className="text-lg font-black text-gray-800">{f.value}</p>
              </div>
            ))}
          </div>

          <ResponsiveContainer width="100%" height={195}>
            <ComposedChart data={finance.weekly} margin={{ top: 4, right: 8, bottom: 0, left: -10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
              <XAxis dataKey="day" tick={{ fill: "#9ca3af", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis yAxisId="l" tick={{ fill: "#9ca3af", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis yAxisId="r" orientation="right" tick={{ fill: "#9ca3af", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip {...TIP} />
              <Legend wrapperStyle={{ fontSize: 12, color: "#9ca3af", paddingTop: 6 }} />
              <Bar yAxisId="l" dataKey="revenue" name="Revenue (₹00s)" fill="#fed7aa" radius={[4, 4, 0, 0]} />
              <Line yAxisId="r" type="monotone" dataKey="claims" name="Claims Processed" stroke="#f97316" strokeWidth={2} dot={{ r: 3, fill: "#f97316" }} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        <SatisfactionPanel satisfaction={satisfaction} />
      </section>

      <section>
        <AlertsTable alerts={alerts} />
      </section>
    </main>
  );
}
