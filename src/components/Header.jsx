import React from "react";
import { BellIcon } from "@heroicons/react/24/outline";

export default function Header({ user }) {
  return (
    <header className="flex items-center justify-between p-4">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-300 to-brand-700 flex items-center justify-center text-white text-xl font-bold">DR</div>
        <div>
          <h1 className="text-lg font-semibold">Breakdown Reporting</h1>
          <p className="text-sm text-gray-500">Real-time maintenance dashboard</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button className="p-2 rounded-lg bg-white/60 hover:bg-white shadow">
          <BellIcon className="w-6 h-6 text-brand-700"/>
        </button>
        <div className="text-right">
          <div className="text-sm">{user?.displayName || user?.email || "Guest"}</div>
          <div className="text-xs text-gray-500">Role: {user?.role || "—"}</div>
        </div>
      </div>
    </header>
  );
}
