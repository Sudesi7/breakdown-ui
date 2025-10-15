import React, { useState } from "react";
import { ref as dbRef, push, set } from "firebase/database";
import { ref as storageRef, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage, auth } from "../firebase/firebase";

export default function ReportForm() {
  const [message, setMessage] = useState("");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const submitReport = async (e) => {
    e.preventDefault();
    if (!auth.currentUser) return alert("Login first");
    setLoading(true);
    try {
      let imageUrl = null;
      if (file) {
        const sRef = storageRef(storage, `reports/${auth.currentUser.uid}/${Date.now()}_${file.name}`);
        const snap = await uploadBytes(sRef, file);
        imageUrl = await getDownloadURL(sRef);
      }
      const newRef = push(dbRef(db, "breakdowns"));
      const now = Date.now();
      await set(newRef, {
        reporterUid: auth.currentUser.uid,
        reporterName: auth.currentUser.displayName || auth.currentUser.email,
        message,
        imageUrl,
        status: "pending",
        assignedTechnicianUid: null,
        fixDetails: null,
        timestamps: { created: now, updated: now }
      });
      setMessage("");
      setFile(null);
      alert("Report submitted!");
    } catch (err) {
      console.error(err);
      alert("Error submitting report");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submitReport} className="space-y-3">
      <textarea required value={message} onChange={e => setMessage(e.target.value)} placeholder="Describe the issue..." className="w-full p-3 rounded-lg border" />
      <div className="flex items-center gap-3">
        <label className="cursor-pointer inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-white/80 shadow">
          <input type="file" accept="image/*" onChange={e => setFile(e.target.files[0])} className="hidden" />
          <svg className="w-5 h-5 text-brand-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3 7v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V7"/></svg>
          <span className="text-sm">Attach photo</span>
        </label>
        <button type="submit" disabled={loading} className="ml-auto px-4 py-2 rounded-lg bg-brand-500 text-white shadow hover:scale-105 transition">
          {loading ? "Submitting..." : "Submit"}
        </button>
      </div>
      {file && <div className="text-sm">Selected: {file.name}</div>}
    </form>
  );
}
