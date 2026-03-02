import { createElement } from "react";
import { Activity, ChevronLeft, ChevronRight, FileText, LayoutDashboard, Settings, Users, Wrench } from "lucide-react";
import PulseLogo from "../common/PulseLogo";

export default function Sidebar({ collapsed, onToggle, activePage, onNav }) {
  const mainNav = [
    { id: "dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { id: "staff", icon: Users, label: "Staff & Workload" },
    { id: "patients", icon: Activity, label: "Patient Flow" },
    { id: "ops", icon: Wrench, label: "Operations" },
  ];

  const bottomNav = [
    { id: "reports", icon: FileText, label: "Reports" },
    { id: "settings", icon: Settings, label: "Settings" },
  ];

  const NavItem = ({ id, icon, label }) => {
    const active = activePage === id;

    return (
      <li>
        <button
          title={collapsed ? label : ""}
          onClick={() => onNav(id)}
          className={`
            w-full flex items-center gap-3 text-sm font-semibold
            transition-all duration-200
            ${collapsed ? "justify-center px-2 py-3 rounded-xl" : "px-5 py-4 rounded-[22px]"}
            ${active ? "bg-orange-500 text-white shadow-[0_10px_20px_rgba(249,115,22,0.35)]" : "text-slate-500 hover:bg-orange-50 hover:text-orange-600"}
          `}
        >
          {createElement(icon, { size: 18, className: "shrink-0" })}
          {!collapsed && <span className="truncate">{label}</span>}
        </button>
      </li>
    );
  };

  return (
    <aside
      className={`
        flex flex-col h-screen bg-white border-r border-gray-100 flex-shrink-0
        transition-all duration-300 ease-in-out
        ${collapsed ? "w-16" : "w-60"}
      `}
    >
      <div className="flex items-center justify-between px-4 py-4 border-b border-gray-100">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <PulseLogo className="w-8 h-8 flex-shrink-0" />
            <span className="font-black text-gray-800 text-sm tracking-[0.08em]">VITALS</span>
          </div>
        )}
        <button onClick={onToggle} className="text-gray-400 hover:text-orange-500 p-1 rounded-lg hover:bg-orange-50 transition ml-auto">
          {collapsed ? <ChevronRight size={15} /> : <ChevronLeft size={15} />}
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-5">
        <ul className="space-y-3">{mainNav.map((item) => <NavItem key={item.id} {...item} />)}</ul>
      </nav>

      <nav className="px-3 pb-4 border-t border-gray-100 pt-4">
        <ul className="space-y-3">
          {bottomNav.map((item) => <NavItem key={item.id} {...item} />)}
        </ul>
      </nav>
    </aside>
  );
}
