import { useState } from "react";
import { Bell, Settings } from "lucide-react";
import SectionHeader from "../components/shared/SectionHeader";

export default function SettingsPage() {
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [refreshWindow, setRefreshWindow] = useState("60");
  const [timezone, setTimezone] = useState("Asia/Kolkata");

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5 bg-gray-50/60">
      <section className="bg-white rounded-2xl border border-gray-100 p-5">
        <SectionHeader icon={Settings} title="Platform Preferences" subtitle="Configure alerts, update cycles, and dashboard behavior" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="rounded-xl border border-gray-100 bg-gray-50 px-4 py-3 flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-gray-700">Email Alerts</p>
              <p className="text-xs text-gray-400">Send pending critical alerts to admin inbox</p>
            </div>
            <button onClick={() => setEmailAlerts((prev) => !prev)} className={`h-7 w-14 rounded-full p-1 transition ${emailAlerts ? "bg-orange-500" : "bg-gray-300"}`}>
              <span className={`block h-5 w-5 rounded-full bg-white transition ${emailAlerts ? "translate-x-7" : "translate-x-0"}`} />
            </button>
          </div>

          <div className="rounded-xl border border-gray-100 bg-gray-50 px-4 py-3 flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-gray-700">SMS Alerts</p>
              <p className="text-xs text-gray-400">Notify emergency coordinator for high-severity tickets</p>
            </div>
            <button onClick={() => setSmsAlerts((prev) => !prev)} className={`h-7 w-14 rounded-full p-1 transition ${smsAlerts ? "bg-orange-500" : "bg-gray-300"}`}>
              <span className={`block h-5 w-5 rounded-full bg-white transition ${smsAlerts ? "translate-x-7" : "translate-x-0"}`} />
            </button>
          </div>

          <div className="rounded-xl border border-gray-100 bg-gray-50 px-4 py-3 flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-gray-700">Auto Refresh</p>
              <p className="text-xs text-gray-400">Auto-sync dashboard data from backend API</p>
            </div>
            <button
              onClick={() => setAutoRefresh((prev) => !prev)}
              className={`h-7 w-14 rounded-full p-1 transition ${autoRefresh ? "bg-orange-500" : "bg-gray-300"}`}
            >
              <span className={`block h-5 w-5 rounded-full bg-white transition ${autoRefresh ? "translate-x-7" : "translate-x-0"}`} />
            </button>
          </div>

          <div className="rounded-xl border border-gray-100 bg-gray-50 px-4 py-3">
            <label className="text-sm font-bold text-gray-700 block mb-2">Refresh Window (seconds)</label>
            <select
              value={refreshWindow}
              onChange={(e) => setRefreshWindow(e.target.value)}
              className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-400"
            >
              <option value="30">30 seconds</option>
              <option value="60">60 seconds</option>
              <option value="120">120 seconds</option>
              <option value="300">5 minutes</option>
            </select>
          </div>
        </div>
      </section>

      <section className="bg-white rounded-2xl border border-gray-100 p-5">
        <SectionHeader icon={Bell} title="Regional and Access Controls" subtitle="Set timezone and role defaults for dashboard sessions" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="rounded-xl border border-gray-100 bg-gray-50 px-4 py-3">
            <label className="text-sm font-bold text-gray-700 block mb-2">Timezone</label>
            <select
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
              className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-400"
            >
              <option value="Asia/Kolkata">Asia/Kolkata</option>
              <option value="America/New_York">America/New_York</option>
              <option value="Europe/London">Europe/London</option>
              <option value="Asia/Singapore">Asia/Singapore</option>
            </select>
          </div>

          <div className="rounded-xl border border-gray-100 bg-gray-50 px-4 py-3 flex items-end">
            <button className="w-full rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold py-2.5 transition">Save Settings</button>
          </div>
        </div>
      </section>
    </main>
  );
}
