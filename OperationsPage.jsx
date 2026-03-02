import { Cpu } from "lucide-react";
import { STATUS_COLORS } from "../constants/dashboard";
import AlertsTable from "../components/dashboard/AlertsTable";
import AmbulancePanel from "../components/dashboard/AmbulancePanel";
import InventoryPanel from "../components/dashboard/InventoryPanel";
import MiniMetric from "../components/shared/MiniMetric";
import SectionHeader from "../components/shared/SectionHeader";

export default function OperationsPage({ data }) {
  const { inventory, equipment, alerts, ambulances } = data;
  const maintenanceDue = equipment.filter((eq) => eq.status === "Maintenance" || eq.maint === "Today").length;
  const pendingAlerts = alerts.filter((a) => a.status === "Pending").length;

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5 bg-gray-50/60">
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <MiniMetric label="Items in Critical Inventory" value={inventory.length} />
        <MiniMetric label="Maintenance Actions Due" value={maintenanceDue} tone={maintenanceDue > 0 ? "red" : "green"} />
        <MiniMetric label="Pending Operations Alerts" value={pendingAlerts} tone={pendingAlerts > 0 ? "red" : "green"} />
        <MiniMetric label="Active Dispatch Routes" value={ambulances.length} tone="slate" />
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <InventoryPanel inventory={inventory} />
        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <SectionHeader icon={Cpu} title="Equipment Readiness Board" subtitle="Current state of critical machines and support systems" />
          <div className="space-y-2.5">
            {equipment.map((eq) => {
              const sc = STATUS_COLORS[eq.status] || STATUS_COLORS.Online;
              return (
                <div key={eq.name} className="rounded-xl border border-gray-100 bg-gray-50 px-3 py-2.5 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-gray-700">{eq.name}</p>
                    <p className="text-xs text-gray-400">Power: {eq.power} • Maintenance: {eq.maint}</p>
                  </div>
                  <span className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full border font-bold ${sc.badge}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${sc.dot}`} />
                    {eq.status}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <AmbulancePanel ambulances={ambulances} />
        <AlertsTable alerts={alerts} />
      </section>
    </main>
  );
}
