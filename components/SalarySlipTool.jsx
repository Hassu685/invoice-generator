"use client";

import { useEffect, useState } from "react";

const CURRENCIES = { PKR: "Rs", INR: "₹", BDT: "৳", USD: "$", EUR: "€", GBP: "£", AED: "AED", SAR: "SAR" };

let uid = 0;
const row = (label = "", amount = 0) => ({ id: ++uid, label, amount });

const initial = () => ({
  currency: "PKR",
  companyName: "",
  companyAddress: "",
  month: "",
  employeeName: "",
  employeeId: "",
  designation: "",
  department: "",
  payDate: "",
  earnings: [row("Basic Salary", 0), row("House Rent Allowance", 0), row("Medical Allowance", 0), row("Transport Allowance", 0)],
  deductions: [row("Income Tax", 0), row("Provident Fund", 0)],
  notes: "This is a computer-generated salary slip.",
});

const num = (v) => (Number.isFinite(Number(v)) ? Number(v) : 0);

export default function SalarySlipTool() {
  const [d, setD] = useState(initial);

  // Month is filled in the browser only, so server and browser HTML match.
  useEffect(() => {
    setD((p) => {
      if (p.month) return p;
      const n = new Date();
      return { ...p, month: `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}` };
    });
  }, []);

  const set = (k, v) => setD((p) => ({ ...p, [k]: v }));
  const setRow = (list, id, patch) =>
    setD((p) => ({ ...p, [list]: p[list].map((r) => (r.id === id ? { ...r, ...patch } : r)) }));
  const addRow = (list) => setD((p) => ({ ...p, [list]: [...p[list], row("", 0)] }));
  const removeRow = (list, id) =>
    setD((p) => ({ ...p, [list]: p[list].length > 1 ? p[list].filter((r) => r.id !== id) : p[list] }));

  const gross = d.earnings.reduce((s, r) => s + num(r.amount), 0);
  const totalDed = d.deductions.reduce((s, r) => s + num(r.amount), 0);
  const net = gross - totalDed;
  const sym = CURRENCIES[d.currency];
  const money = (n) => `${sym} ${n.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;

  const monthLabel = (() => {
    if (!d.month) return "";
    const [y, m] = d.month.split("-");
    const names = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    return `${names[Number(m) - 1] || ""} ${y}`;
  })();

  const renderRows = (list, title) => (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <p className="sst-label">{title}</p>
        <button type="button" onClick={() => addRow(list)} className="sst-link">+ Add</button>
      </div>
      {d[list].map((r) => (
        <div key={r.id} className="flex gap-2">
          <input className="sst-input flex-1 min-w-0" placeholder="Description" value={r.label}
            onChange={(e) => setRow(list, r.id, { label: e.target.value })} />
          <input type="number" min={0} className="sst-input" style={{ width: "7.5rem" }} placeholder="Amount"
            value={r.amount} onChange={(e) => setRow(list, r.id, { amount: e.target.value })} />
          <button type="button" aria-label="Remove" onClick={() => removeRow(list, r.id)} className="sst-x">✕</button>
        </div>
      ))}
    </div>
  );

  return (
    <div className="sst-wrap">
      <div className="grid lg:grid-cols-2 gap-8">
        {/* FORM */}
        <div className="sst-form space-y-6">
          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="sst-label">Currency</span>
              <select className="sst-input" value={d.currency} onChange={(e) => set("currency", e.target.value)}>
                {Object.keys(CURRENCIES).map((c) => <option key={c}>{c}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="sst-label">Salary month</span>
              <input type="month" className="sst-input" value={d.month} onChange={(e) => set("month", e.target.value)} />
            </label>
          </div>

          <div className="space-y-2">
            <p className="sst-label">Company</p>
            <input className="sst-input" placeholder="Company name" value={d.companyName} onChange={(e) => set("companyName", e.target.value)} />
            <textarea className="sst-input" rows={2} placeholder="Company address" value={d.companyAddress} onChange={(e) => set("companyAddress", e.target.value)} />
          </div>

          <div className="space-y-2">
            <p className="sst-label">Employee</p>
            <input className="sst-input" placeholder="Employee name" value={d.employeeName} onChange={(e) => set("employeeName", e.target.value)} />
            <div className="grid grid-cols-2 gap-2">
              <input className="sst-input" placeholder="Employee ID" value={d.employeeId} onChange={(e) => set("employeeId", e.target.value)} />
              <input className="sst-input" placeholder="Designation" value={d.designation} onChange={(e) => set("designation", e.target.value)} />
              <input className="sst-input" placeholder="Department" value={d.department} onChange={(e) => set("department", e.target.value)} />
              <input type="date" className="sst-input" value={d.payDate} onChange={(e) => set("payDate", e.target.value)} aria-label="Payment date" />
            </div>
          </div>

          {renderRows("earnings", "Earnings")}
          {renderRows("deductions", "Deductions")}

          <label className="block">
            <span className="sst-label">Note</span>
            <textarea className="sst-input" rows={2} value={d.notes} onChange={(e) => set("notes", e.target.value)} />
          </label>

          <button type="button" onClick={() => window.print()} className="sst-btn">
            Download / Print PDF
          </button>
          <p className="text-xs" style={{ color: "#6b7280" }}>
            In the print window, choose &ldquo;Save as PDF&rdquo; as the destination. Nothing is uploaded; everything stays in your browser.
          </p>
        </div>

        {/* PREVIEW */}
        <div>
          <div id="salary-slip" className="sst-slip">
            <div className="sst-head">
              <div>
                <h2 className="sst-company">{d.companyName || "Company Name"}</h2>
                <p className="sst-small" style={{ whiteSpace: "pre-line" }}>{d.companyAddress || "Company address"}</p>
              </div>
              <div style={{ textAlign: "right" }}>
                <p className="sst-title">SALARY SLIP</p>
                <p className="sst-small">{monthLabel}</p>
              </div>
            </div>

            <div className="sst-grid">
              <p><b>Employee:</b> {d.employeeName || "—"}</p>
              <p><b>Employee ID:</b> {d.employeeId || "—"}</p>
              <p><b>Designation:</b> {d.designation || "—"}</p>
              <p><b>Department:</b> {d.department || "—"}</p>
              <p><b>Payment date:</b> {d.payDate || "—"}</p>
            </div>

            <div className="sst-cols">
              <table className="sst-table">
                <thead><tr><th>Earnings</th><th style={{ textAlign: "right" }}>Amount</th></tr></thead>
                <tbody>
                  {d.earnings.map((r) => (
                    <tr key={r.id}><td>{r.label || "—"}</td><td style={{ textAlign: "right" }}>{money(num(r.amount))}</td></tr>
                  ))}
                </tbody>
                <tfoot><tr><td><b>Gross Salary</b></td><td style={{ textAlign: "right" }}><b>{money(gross)}</b></td></tr></tfoot>
              </table>
              <table className="sst-table">
                <thead><tr><th>Deductions</th><th style={{ textAlign: "right" }}>Amount</th></tr></thead>
                <tbody>
                  {d.deductions.map((r) => (
                    <tr key={r.id}><td>{r.label || "—"}</td><td style={{ textAlign: "right" }}>{money(num(r.amount))}</td></tr>
                  ))}
                </tbody>
                <tfoot><tr><td><b>Total Deductions</b></td><td style={{ textAlign: "right" }}><b>{money(totalDed)}</b></td></tr></tfoot>
              </table>
            </div>

            <div className="sst-net">
              <span>Net Salary</span>
              <span>{money(net)}</span>
            </div>

            <p className="sst-small" style={{ marginTop: "1rem" }}>{d.notes}</p>
            <div className="sst-sign">
              <span>Employee signature</span>
              <span>Authorised signature</span>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .sst-wrap { color: #1c2541; }
        .sst-label { display:block; font-size:0.75rem; font-weight:600; text-transform:uppercase; letter-spacing:0.08em; color:#6b7280; margin-bottom:0.25rem; }
        .sst-input { width:100%; background:#fff; border:1px solid rgba(28,37,65,0.2); border-radius:6px; padding:0.5rem 0.7rem; font-size:0.9rem; color:#1c2541; }
        .sst-input:focus { outline:none; border-color:#2e7d6b; }
        .sst-link { font-size:0.85rem; font-weight:600; color:#2e7d6b; background:none; border:0; cursor:pointer; }
        .sst-x { padding:0 0.5rem; color:#9ca3af; background:none; border:0; cursor:pointer; }
        .sst-x:hover { color:#ef4444; }
        .sst-btn { width:100%; background:#2e7d6b; color:#fff; font-weight:600; padding:0.75rem 1rem; border-radius:8px; border:0; cursor:pointer; }
        .sst-btn:hover { background:#256a5b; }
        .sst-slip { background:#fff; border:1px solid rgba(28,37,65,0.15); border-radius:8px; padding:1.5rem; font-size:0.85rem; }
        .sst-head { display:flex; justify-content:space-between; gap:1rem; border-bottom:2px solid #1c2541; padding-bottom:0.75rem; }
        .sst-company { font-size:1.15rem; font-weight:700; }
        .sst-title { font-weight:700; letter-spacing:0.12em; color:#2e7d6b; }
        .sst-small { font-size:0.78rem; color:#6b7280; }
        .sst-grid { display:grid; grid-template-columns:1fr 1fr; gap:0.35rem 1rem; padding:0.9rem 0; }
        .sst-cols { display:grid; grid-template-columns:1fr 1fr; gap:1rem; align-items:start; }
        @media (max-width: 520px) { .sst-cols, .sst-grid { grid-template-columns:1fr; } }
        .sst-table { width:100%; border-collapse:collapse; }
        .sst-table th, .sst-table td { padding:0.4rem 0.5rem; border-bottom:1px solid #e5e7eb; text-align:left; }
        .sst-table th { background:#f3f4f6; font-size:0.75rem; text-transform:uppercase; letter-spacing:0.06em; }
        .sst-net { display:flex; justify-content:space-between; margin-top:1rem; padding:0.75rem 1rem; background:#1c2541; color:#fff; font-weight:700; border-radius:6px; }
        .sst-sign { display:flex; justify-content:space-between; margin-top:2.5rem; font-size:0.75rem; color:#6b7280; }
        .sst-sign span { border-top:1px solid #9ca3af; padding-top:0.3rem; min-width:9rem; text-align:center; }
        @media print {
          body * { visibility: hidden !important; }
          #salary-slip, #salary-slip * { visibility: visible !important; }
          #salary-slip { position:absolute; left:0; top:0; width:100%; border:0; border-radius:0; }
        }
      `}</style>
    </div>
  );
}