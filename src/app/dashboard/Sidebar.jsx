"use client";

import { LayoutDashboard, Calendar, Target, BarChart2 } from "lucide-react";

export default function Sidebar() {
  const menu = [
    { id: "tasks", label: "Tasks", icon: LayoutDashboard },
    { id: "calendar", label: "Calendar", icon: Calendar },
    { id: "goals", label: "Goals", icon: Target },
    { id: "analytics", label: "Analytics", icon: BarChart2 }
  ];

  return (
    <aside className="w-64 border-r bg-white hidden md:block">
      <div className="p-6 font-bold text-xl">Dashboard</div>

      <nav className="space-y-1 px-3">
        {menu.map(item => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100"
            >
              <Icon className="w-4 h-4" />
              {item.label}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}