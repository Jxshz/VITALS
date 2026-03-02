import { Activity, Clock, Users } from "lucide-react";
import { Bar, BarChart, CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { TIP } from "../constants/dashboard";
import MiniMetric from "../components/shared/MiniMetric";
import SectionHeader from "../components/shared/SectionHeader";

export default function StaffWorkloadPage({ data }) {
  const { workload, resolution } = data;
  const totalStaff = workload.reduce((sum, row) => sum + row.staff, 0);
  const totalPatients = workload.reduce((sum, row) => sum + row.patients, 0);
  const overloaded = workload.filter((row) => row.patients > row.staff).length;
  const loadRatio = (totalPatients / Math.max(totalStaff, 1)).toFixed(2);

  const leads = ["A. Kumar", "P. Rao", "M. Singh", "R. Iyer", "S. Nair", "D. Patel"];
  const staffTable = workload.map((row, idx) => ({
    ...row,
    lead: `Dr ${leads[idx % leads.length]}`,
    shift: idx % 3 === 0 ? "Morning" : idx % 3 === 1 ? "Evening" : "Night",
    status: row.patients > row.staff ? "Needs Support" : "Balanced",
  }));

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5 bg-gray-50/60">
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <MiniMetric label="Total Active Staff" value={totalStaff} />
        <MiniMetric label="Current Patient Load" value={totalPatients} tone="slate" />
        <MiniMetric label="Overloaded Departments" value={overloaded} tone={overloaded > 0 ? "red" : "green"} />
        <MiniMetric label="Patients / Staff Ratio" value={loadRatio} tone="green" />
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2 bg-white rounded-2xl border border-gray-100 p-5">
          <SectionHeader icon={Users} title="Department Staffing Heatmap" subtitle="Live view of assigned staff vs admitted patients" />
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={workload} margin={{ top: 4, right: 8, bottom: 0, left: -10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
              <XAxis dataKey="dept" tick={{ fill: "#9ca3af", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#9ca3af", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip {...TIP} />
              <Legend wrapperStyle={{ fontSize: 12, color: "#9ca3af", paddingTop: 8 }} />
              <Bar dataKey="staff" name="Staff Assigned" fill="#fed7aa" radius={[4, 4, 0, 0]} />
              <Bar dataKey="patients" name="Patients Admitted" fill="#f97316" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <SectionHeader icon={Clock} title="Shift Ticket Resolution" subtitle="Issue handling output by day" />
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={resolution} margin={{ top: 4, right: 8, bottom: 0, left: -10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
              <XAxis dataKey="day" tick={{ fill: "#9ca3af", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#9ca3af", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip {...TIP} />
              <Line type="monotone" dataKey="resolved" name="Resolved Tickets" stroke="#22c55e" strokeWidth={2} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="bg-white rounded-2xl border border-gray-100 p-5">
        <SectionHeader icon={Activity} title="Staff Deployment Matrix" subtitle="Lead ownership, shift allocation, and support status" />
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-gray-100">
                {["Department", "Lead", "Shift", "Staff", "Patients", "Status"].map((col) => (
                  <th key={col} className="py-2.5 px-3 text-left text-gray-400 font-bold uppercase tracking-wider">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {staffTable.map((row) => (
                <tr key={row.dept} className="border-b border-gray-50 hover:bg-orange-50/20 transition">
                  <td className="py-2.5 px-3 font-bold text-gray-700">{row.dept}</td>
                  <td className="py-2.5 px-3 text-gray-600">{row.lead}</td>
                  <td className="py-2.5 px-3 text-gray-600">{row.shift}</td>
                  <td className="py-2.5 px-3 text-gray-600">{row.staff}</td>
                  <td className="py-2.5 px-3 text-gray-600">{row.patients}</td>
                  <td className="py-2.5 px-3">
                    <span
                      className={`inline-flex rounded-full border px-2 py-0.5 font-bold ${
                        row.status === "Balanced" ? "text-emerald-600 bg-emerald-50 border-emerald-100" : "text-red-600 bg-red-50 border-red-100"
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
