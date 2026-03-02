import { FileText, Monitor } from "lucide-react";
import { Bar, CartesianGrid, ComposedChart, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { TIP } from "../constants/dashboard";
import MiniMetric from "../components/shared/MiniMetric";
import SectionHeader from "../components/shared/SectionHeader";

export default function ReportsPage({ data }) {
  const { finance, alerts, workload } = data;
  const totalRevenue = finance.weekly.reduce((sum, row) => sum + row.revenue, 0);
  const openRisk = alerts.filter((item) => item.status === "Pending").length;

  const reportRows = [
    { name: "Daily Census", owner: "Operations", cadence: "Every 6 hours", status: "Ready", updated: "Today, 06:30 AM" },
    { name: "Staff Utilization", owner: "HR Ops", cadence: "Daily", status: "Ready", updated: "Today, 07:10 AM" },
    { name: "Claims and Billing", owner: "Finance", cadence: "Daily", status: "Generating", updated: "Today, 07:25 AM" },
    { name: "Critical Incident Log", owner: "Admin", cadence: "Live", status: "Ready", updated: "2 mins ago" },
  ];

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5 bg-gray-50/60">
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <MiniMetric label="Weekly Revenue (₹00s)" value={totalRevenue} />
        <MiniMetric label="Open Risk Alerts" value={openRisk} tone={openRisk > 0 ? "red" : "green"} />
        <MiniMetric label="Departments Reporting" value={workload.length} tone="slate" />
        <MiniMetric label="Export Status" value="Healthy" tone="green" />
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2 bg-white rounded-2xl border border-gray-100 p-5">
          <SectionHeader icon={FileText} title="Scheduled Reports" subtitle="Generate, download, and monitor operational report packs" />
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-gray-100">
                  {["Report", "Owner", "Cadence", "Status", "Updated", "Action"].map((col) => (
                    <th key={col} className="py-2.5 px-3 text-left text-gray-400 font-bold uppercase tracking-wider">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {reportRows.map((row) => (
                  <tr key={row.name} className="border-b border-gray-50 hover:bg-orange-50/20 transition">
                    <td className="py-2.5 px-3 font-bold text-gray-700">{row.name}</td>
                    <td className="py-2.5 px-3 text-gray-600">{row.owner}</td>
                    <td className="py-2.5 px-3 text-gray-600">{row.cadence}</td>
                    <td className="py-2.5 px-3">
                      <span
                        className={`inline-flex rounded-full border px-2 py-0.5 font-bold ${
                          row.status === "Ready" ? "text-emerald-600 bg-emerald-50 border-emerald-100" : "text-orange-600 bg-orange-50 border-orange-100"
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-gray-600">{row.updated}</td>
                    <td className="py-2.5 px-3">
                      <button className="rounded-lg border border-orange-200 bg-orange-50 px-2.5 py-1 font-bold text-orange-600 hover:bg-orange-100 transition">
                        Export
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <SectionHeader icon={Monitor} title="Finance Snapshot" subtitle="Weekly revenue and claims trend reference" />
          <ResponsiveContainer width="100%" height={250}>
            <ComposedChart data={finance.weekly} margin={{ top: 4, right: 8, bottom: 0, left: -10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
              <XAxis dataKey="day" tick={{ fill: "#9ca3af", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis yAxisId="l" tick={{ fill: "#9ca3af", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis yAxisId="r" orientation="right" tick={{ fill: "#9ca3af", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip {...TIP} />
              <Bar yAxisId="l" dataKey="revenue" fill="#fed7aa" radius={[4, 4, 0, 0]} />
              <Line yAxisId="r" type="monotone" dataKey="claims" stroke="#f97316" strokeWidth={2} dot={{ r: 3, fill: "#f97316" }} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </section>
    </main>
  );
}
