import React, { useEffect, useState } from "react";
import { ref, onValue } from "firebase/database";
import { db } from "../firebase/firebase";

function StatusPill({ status }) {
  const map = {
    pending: "bg-yellow-100 text-yellow-800",
    approved: "bg-blue-100 text-blue-800",
    in_progress: "bg-indigo-100 text-indigo-800",
    resolved: "bg-green-100 text-green-800",
    rejected: "bg-red-100 text-red-800"
  };
  return <span className={`px-2 py-1 rounded-full text-xs ${map[status] || "bg-gray-100 text-gray-700"}`}>{status}</span>;
}

export default function ReportsList() {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    const rRef = ref(db, "breakdowns");
    const unsub = onValue(rRef, snap => {
      const val = snap.val() || {};
      const arr = Object.entries(val).map(([id, v]) => ({ id, ...v })).sort((a,b) => b.timestamps.created - a.timestamps.created);
      setReports(arr);
    });
    return () => unsub();
  }, []);

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {reports.map(r => (
        <div key={r.id} className="card flex gap-4 items-start">
          <div className="w-12 h-12 rounded-lg bg-brand-100 flex items-center justify-center text-brand-700 font-semibold">
            {r.reporterName?.charAt(0) ?? "U"}
          </div>
          <div className="flex-1">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-semibold">{r.message}</h3>
                <div className="text-xs text-gray-500">By {r.reporterName} • {new Date(r.timestamps.created).toLocaleString()}</div>
              </div>
              <StatusPill status={r.status} />
            </div>

            {r.imageUrl && <img src={r.imageUrl} alt="report" className="mt-3 rounded-lg max-h-48 object-cover w-full" />}
            {r.fixDetails && <div className="mt-2 text-sm text-gray-700">Fix: {r.fixDetails}</div>}
          </div>
        </div>
      ))}
    </div>
  );
}
