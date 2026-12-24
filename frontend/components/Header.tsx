import { Bell, Search } from "lucide-react";

export default function Header() {
  return (
    <header className="flex justify-between items-center border-b bg-slate-950 px-8 py-5">

      <div>
        <h2 className="text-xl font-semibold text-slate-200">
          Customer Dashboard
        </h2>

        <p className="text-sm text-slate-500">
          Monitor customer behaviour and churn risk
        </p>
      </div>

      <div className="flex items-center gap-5">

        <Search className="text-slate-500" />

        <Bell className="text-slate-500" />

        <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-semibold">
          A
        </div>

      </div>
    </header>
  );
}