
"use client";

import {
  LayoutDashboard,
  Users,
  BrainCircuit,
  Upload,
  ChartNoAxesCombined,
} from "lucide-react";

import type { Tab } from "@/app/page";

interface SidebarProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
}

const menuItems: {
  name: string;
  tab: Tab;
  icon: React.ElementType;
}[] = [
  {
    name: "Dashboard",
    tab: "dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Single Churn Prediction",
    tab: "single",
    icon: BrainCircuit,
  },
  {
    name: "Bulk Churn Prediction",
    tab: "bulk",
    icon: Upload,
  },
  {
    name: "Analytics",
    tab: "analytics",
    icon: Users,
  },
  {
    name: "Model Performance",
    tab: "performance",
    icon: ChartNoAxesCombined,
  },
];

export default function Sidebar({
  activeTab,
  setActiveTab,
}: SidebarProps) {
  return (
   <aside className="w-64 h-screen shrink-0 bg-slate-950 text-white p-5 overflow-y-auto">

      <h1 className="text-xl font-bold mb-10">
        Churn<span className="text-blue-400">SIGHT</span>
      </h1>

      <nav className="space-y-2">

        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.tab;

          return (
            <button
              key={item.tab}
              onClick={() => setActiveTab(item.tab)}
              className={`flex items-center gap-3 w-full p-3 rounded-lg text-sm transition-all duration-200 ${
                isActive
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-950/30"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <Icon size={19} />
              {item.name}
            </button>
          );
        })}

      </nav>
    </aside>
  );
}
