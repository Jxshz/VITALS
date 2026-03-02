import { Activity, BedDouble } from "lucide-react";
import { Bar, CartesianGrid, ComposedChart, Legend, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { TIP } from "../constants/dashboard";
import MiniMetric from "../components/shared/MiniMetric";
import SectionHeader from "../components/shared/SectionHeader";

export default function PatientFlowPage({ data }) {
  const { kpis, resolution, workload, ambulances } = data;
  const flowTrend = resolution.map((day) => ({
    day: day.day,
    admissions: day.newTickets * 4 + 10,
    discharges: day.resolved * 3 + 8,
    wait: Math.max(8, 20 + day.newTickets - day.resolved),
  }));

  const queueRows = workload.map((row) => ({
    dept: row.dept,
    inQueue: Math.max(0, row.patients - row.staff + 6),
    avgWait: `${Math.max(8, Math.round((row.patients / Math.max(row.staff, 1)) * 14))} mins`,
  }));

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5 bg-gray-50/60">
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <MiniMetric label="Current Bed Occupancy" value={kpis.bedOccupancy.value} />
        <MiniMetric label="Average ER Wait" value={kpis.erWaitTime.value} tone="red" />
        <MiniMetric label="En-route Ambulances" value={ambulances.length} tone="slate" />
        <MiniMetric label="Critical Arrivals" value={ambulances.filter((a) => a.sev === "Critical").length} tone="green" />
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2 bg-white rounded-2xl border border-gray-100 p-5">
          <SectionHeader icon={Activity} title="Admission and Discharge Flow" subtitle="Daily patient movement with wait-time trend overlay" />
          <ResponsiveContainer width="100%" height={275}>
            <ComposedChart data={flowTrend} margin={{ top: 4, right: 8, bottom: 0, left: -10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
              <XAxis dataKey="day" tick={{ fill: "#9ca3af", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis yAxisId="left" tick={{ fill: "#9ca3af", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis yAxisId="right" orientation="right" tick={{ fill: "#9ca3af", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip {...TIP} />
              <Legend wrapperStyle={{ fontSize: 12, color: "#9ca3af", paddingTop: 8 }} />
              <Bar yAxisId="left" dataKey="admissions" name="Admissions" fill="#f97316" radius={[4, 4, 0, 0]} />
              <Bar yAxisId="left" dataKey="discharges" name="Discharges" fill="#fed7aa" radius={[4, 4, 0, 0]} />
              <Line yAxisId="right" type="monotone" dataKey="wait" name="Avg Wait (mins)" stroke="#ef4444" strokeWidth={2} dot={{ r: 3 }} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <SectionHeader icon={BedDouble} title="Department Queue Overview" subtitle="Current queue depth and estimated wait by unit" />
          <div className="space-y-2.5">
            {queueRows.map((row) => (
              <div key={row.dept} className="rounded-xl border border-gray-100 bg-gray-50 px-3 py-2.5 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-gray-700">{row.dept}</p>
                  <p className="text-xs text-gray-400">Avg wait: {row.avgWait}</p>
                </div>
                <span className="text-xs font-black text-orange-600 bg-orange-50 border border-orange-100 rounded-lg px-2.5 py-0.5">{row.inQueue} waiting</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
