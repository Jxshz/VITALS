import { createElement } from "react";

export default function SectionHeader({ icon, title, subtitle }) {
  return (
    <div className="mb-4">
      <div className="flex items-center gap-2">
        <span className="p-2 rounded-xl bg-orange-50 text-orange-500">{createElement(icon, { size: 16 })}</span>
        <h2 className="text-sm font-bold text-gray-800">{title}</h2>
      </div>
      {subtitle && <p className="text-xs text-gray-400 mt-1">{subtitle}</p>}
    </div>
  );
}
