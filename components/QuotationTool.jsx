"use client";

import { useEffect, useState } from "react";

const CURRENCIES = { PKR: "Rs", INR: "₹", BDT: "৳", USD: "$", EUR: "€", GBP: "£", AED: "AED", SAR: "SAR" };

let uid = 0;
const item = (description = "", quantity = 1, rate = 0) => ({ id: ++uid, description, quantity, rate });

const initial = () => ({
  currency: "PKR",
  quoteNumber: "QT-0001",
  quoteDate: "",
  validUntil: "",
  projectTitle: "",
  fromName: "",
  fromEmail: "",
  fromPhone: "",
  fromAddress: "",
  toName: "",
  toEmail: "",
  toAddress: "",
  items: [item("", 1, 0)],
  discountPercent: 0,
  taxPercent: 0,
  terms: "50% advance to start the work. Balance on delivery. Prices are valid until the date above.",
  notes: "",
});

const num = (v) => (Number.isFinite(Number(v)) ? Number(v) : 0);

const fmtLocal = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

const prettyDate = (iso) => {
  if (!iso) return "—";
  const [y, m, d] = iso.split("-");
  const names = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  if (!y || !m || !d) return iso;
  return `${d} ${names[Number(m) - 1] || ""} ${y}`;
};

export default function QuotationTool() {
  const [q, setQ] = useState(initial);

  // Dates are filled in the browser only, so server and browser HTML match.
  useEffect(() => {
    setQ((p) => {
      if (p.quoteDate || p.validUntil) return p;
      const today = new Date();
      const valid = new Date(today);
      valid.setDate(valid.getDate() + 15);
      return { ...p, quoteDate: fmtLocal(today), validUntil: fmtLocal(valid) };
    });
  }, []);

  const set = (k, v) => setQ((p) => ({ ...p, [k]: v }));
  const setItem = (id, patch) =>
    setQ((p) => ({ ...p, items: p.items.map((it) => (it.id === id ? { ...it, ...patch } : it)) }));
  const addItem = () => setQ((p) => ({ ...p, items: [...p.items, item("", 1, 0)] }));
  const removeItem = (id) =>
    setQ((p) => ({ ...p, items: p.items.length > 1 ? p.items.filter((it) => it.id !== id) : p.items }));

  const subtotal = q.items.reduce((s, it) => s + num(it.quantity) * num(it.rate), 0);
  const discountAmt = (subtotal * num(q.discountPercent)) / 100;
  const taxable = subtotal - discountAmt;
  const taxAmt = (taxable * num(q.taxPercent)) / 100;
  const total = taxable + taxAmt;

  const sym = CURRENCIES[q.currency];
  const money = (n) =>
    `${sym} ${n.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;

  return (
    <div className="qmt-wrap">
      <div className="grid lg:grid-cols-2 gap-8">
        {/* FORM */}
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="qmt-label">Currency</span>
              <select className="qmt-input" value={q.currency} onChange={(e) => set("currency", e.target.value)}>
                {Object.keys(CURRENCIES).map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="qmt-label">Quotation number</span>
              <input className="qmt-input" value={q.quoteNumber} onChange={(e) => set("quoteNumber", e.target.value)} />
            </label>
            <label className="block">
              <span className="qmt-label">Date</span>
              <input type="date" className="qmt-input" value={q.quoteDate} onChange={(e) => set("quoteDate", e.target.value)} />
            </label>
            <label className="block">
              <span className="qmt-label">Valid until</span>
              <input type="date" className="qmt-input" value={q.validUntil} onChange={(e) => set("validUntil", e.target.value)} />
            </label>
          </div>

          <label className="block">
            <span className="qmt-label">Project / quotation title</span>
            <input
              className="qmt-input"
              placeholder="e.g. Website design for Ali Traders"
              value={q.projectTitle}
              onChange={(e) => set("projectTitle", e.target.value)}
            />
          </label>

          <div className="space-y-2">
            <p className="qmt-label">From (your business)</p>
            <input className="qmt-input" placeholder="Business / your name" value={q.fromName} onChange={(e) => set("fromName", e.target.value)} />
            <div className="grid grid-cols-2 gap-2">
              <input className="qmt-input" placeholder="Email" value={q.fromEmail} onChange={(e) => set("fromEmail", e.target.value)} />
              <input className="qmt-input" placeholder="Phone" value={q.fromPhone} onChange={(e) => set("fromPhone", e.target.value)} />
            </div>
            <textarea className="qmt-input" rows={2} placeholder="Address" value={q.fromAddress} onChange={(e) => set("fromAddress", e.target.value)} />
          </div>

          <div className="space-y-2">
            <p className="qmt-label">Prepared for (client)</p>
            <input className="qmt-input" placeholder="Client name / company" value={q.toName} onChange={(e) => set("toName", e.target.value)} />
            <input className="qmt-input" placeholder="Client email" value={q.toEmail} onChange={(e) => set("toEmail", e.target.value)} />
            <textarea className="qmt-input" rows={2} placeholder="Client address" value={q.toAddress} onChange={(e) => set("toAddress", e.target.value)} />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <p className="qmt-label">Items</p>
              <button type="button" onClick={addItem} className="qmt-link">+ Add item</button>
            </div>
            {q.items.map((it) => (
              <div key={it.id} className="flex flex-wrap sm:flex-nowrap gap-2 items-start">
                <input
                  className="qmt-input flex-1 min-w-[140px]"
                  placeholder="Description"
                  value={it.description}
                  onChange={(e) => setItem(it.id, { description: e.target.value })}
                />
                <input
                  type="number"
                  min={0}
                  className="qmt-input"
                  style={{ width: "5rem" }}
                  placeholder="Qty"
                  value={it.quantity}
                  onChange={(e) => setItem(it.id, { quantity: e.target.value })}
                />
                <input
                  type="number"
                  min={0}
                  className="qmt-input"
                  style={{ width: "7rem" }}
                  placeholder="Rate"
                  value={it.rate}
                  onChange={(e) => setItem(it.id, { rate: e.target.value })}
                />
                <button type="button" aria-label="Remove item" onClick={() => removeItem(it.id)} className="qmt-x">✕</button>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="qmt-label">Discount %</span>
              <input type="number" min={0} className="qmt-input" value={q.discountPercent} onChange={(e) => set("discountPercent", e.target.value)} />
            </label>
            <label className="block">
              <span className="qmt-label">Tax %</span>
              <input type="number" min={0} className="qmt-input" value={q.taxPercent} onChange={(e) => set("taxPercent", e.target.value)} />
            </label>
          </div>

          <label className="block">
            <span className="qmt-label">Terms and conditions</span>
            <textarea className="qmt-input" rows={3} value={q.terms} onChange={(e) => set("terms", e.target.value)} />
          </label>
          <label className="block">
            <span className="qmt-label">Notes (optional)</span>
            <textarea className="qmt-input" rows={2} value={q.notes} onChange={(e) => set("notes", e.target.value)} />
          </label>

          <button type="button" onClick={() => window.print()} className="qmt-btn">
            Download / Print PDF
          </button>
          <p className="text-xs" style={{ color: "#6b7280" }}>
            In the print window, choose &ldquo;Save as PDF&rdquo; as the destination. Nothing is uploaded; everything stays in your browser.
          </p>
        </div>

        {/* PREVIEW */}
        <div>
          <div id="quotation-doc" className="qmt-doc">
            <div className="qmt-head">
              <div>
                <p className="qmt-title">QUOTATION</p>
                <p className="qmt-small">{q.quoteNumber || "—"}</p>
              </div>
              <div style={{ textAlign: "right" }}>
                <p className="qmt-small">Date: {prettyDate(q.quoteDate)}</p>
                <p className="qmt-small">Valid until: {prettyDate(q.validUntil)}</p>
              </div>
            </div>

            {q.projectTitle && <p className="qmt-project">{q.projectTitle}</p>}

            <div className="qmt-parties">
              <div>
                <p className="qmt-tag">From</p>
                <p className="qmt-name">{q.fromName || "Your Business Name"}</p>
                <p className="qmt-small" style={{ whiteSpace: "pre-line" }}>
                  {[q.fromEmail, q.fromPhone, q.fromAddress].filter(Boolean).join("\n")}
                </p>
              </div>
              <div>
                <p className="qmt-tag">Prepared for</p>
                <p className="qmt-name">{q.toName || "Client Name"}</p>
                <p className="qmt-small" style={{ whiteSpace: "pre-line" }}>
                  {[q.toEmail, q.toAddress].filter(Boolean).join("\n")}
                </p>
              </div>
            </div>

            <table className="qmt-table">
              <thead>
                <tr>
                  <th>Description</th>
                  <th style={{ textAlign: "right" }}>Qty</th>
                  <th style={{ textAlign: "right" }}>Rate</th>
                  <th style={{ textAlign: "right" }}>Amount</th>
                </tr>
              </thead>
              <tbody>
                {q.items.map((it) => (
                  <tr key={it.id}>
                    <td>{it.description || "—"}</td>
                    <td style={{ textAlign: "right" }}>{num(it.quantity)}</td>
                    <td style={{ textAlign: "right" }}>{money(num(it.rate))}</td>
                    <td style={{ textAlign: "right" }}>{money(num(it.quantity) * num(it.rate))}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="qmt-totals">
              <div><span>Subtotal</span><span>{money(subtotal)}</span></div>
              {num(q.discountPercent) > 0 && (
                <div><span>Discount ({num(q.discountPercent)}%)</span><span>− {money(discountAmt)}</span></div>
              )}
              {num(q.taxPercent) > 0 && (
                <div><span>Tax ({num(q.taxPercent)}%)</span><span>{money(taxAmt)}</span></div>
              )}
              <div className="qmt-grand"><span>Total</span><span>{money(total)}</span></div>
            </div>

            {q.terms && (
              <div className="qmt-block">
                <p className="qmt-tag">Terms and conditions</p>
                <p className="qmt-small" style={{ whiteSpace: "pre-line" }}>{q.terms}</p>
              </div>
            )}
            {q.notes && (
              <div className="qmt-block">
                <p className="qmt-tag">Notes</p>
                <p className="qmt-small" style={{ whiteSpace: "pre-line" }}>{q.notes}</p>
              </div>
            )}

            <div className="qmt-sign">
              <span>Prepared by</span>
              <span>Accepted by (client signature and date)</span>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .qmt-wrap { color: #1c2541; }
        .qmt-label { display:block; font-size:0.75rem; font-weight:600; text-transform:uppercase; letter-spacing:0.08em; color:#6b7280; margin-bottom:0.25rem; }
        .qmt-input { width:100%; background:#fff; border:1px solid rgba(28,37,65,0.2); border-radius:6px; padding:0.5rem 0.7rem; font-size:0.9rem; color:#1c2541; }
        .qmt-input:focus { outline:none; border-color:#2e7d6b; }
        .qmt-link { font-size:0.85rem; font-weight:600; color:#2e7d6b; background:none; border:0; cursor:pointer; }
        .qmt-x { padding:0 0.5rem; color:#9ca3af; background:none; border:0; cursor:pointer; align-self:center; }
        .qmt-x:hover { color:#ef4444; }
        .qmt-btn { width:100%; background:#2e7d6b; color:#fff; font-weight:600; padding:0.75rem 1rem; border-radius:8px; border:0; cursor:pointer; }
        .qmt-btn:hover { background:#256a5b; }
        .qmt-doc { background:#fff; border:1px solid rgba(28,37,65,0.15); border-radius:8px; padding:1.5rem; font-size:0.85rem; }
        .qmt-head { display:flex; justify-content:space-between; gap:1rem; border-bottom:2px solid #1c2541; padding-bottom:0.75rem; }
        .qmt-title { font-size:1.4rem; font-weight:700; letter-spacing:0.12em; color:#2e7d6b; }
        .qmt-small { font-size:0.78rem; color:#6b7280; }
        .qmt-project { margin-top:0.9rem; font-weight:600; font-size:1rem; }
        .qmt-parties { display:grid; grid-template-columns:1fr 1fr; gap:1rem; padding:1rem 0; }
        @media (max-width: 520px) { .qmt-parties { grid-template-columns:1fr; } }
        .qmt-tag { font-size:0.7rem; text-transform:uppercase; letter-spacing:0.12em; color:#6b7280; margin-bottom:0.2rem; font-weight:600; }
        .qmt-name { font-weight:700; }
        .qmt-table { width:100%; border-collapse:collapse; }
        .qmt-table th, .qmt-table td { padding:0.45rem 0.5rem; border-bottom:1px solid #e5e7eb; text-align:left; vertical-align:top; }
        .qmt-table th { background:#f3f4f6; font-size:0.72rem; text-transform:uppercase; letter-spacing:0.06em; }
        .qmt-totals { margin-left:auto; width:min(100%, 18rem); margin-top:0.9rem; }
        .qmt-totals > div { display:flex; justify-content:space-between; padding:0.25rem 0; }
        .qmt-grand { margin-top:0.35rem; padding:0.6rem 0.8rem !important; background:#1c2541; color:#fff; font-weight:700; border-radius:6px; }
        .qmt-block { margin-top:1rem; }
        .qmt-sign { display:flex; justify-content:space-between; gap:1rem; margin-top:2.5rem; font-size:0.72rem; color:#6b7280; }
        .qmt-sign span { border-top:1px solid #9ca3af; padding-top:0.3rem; min-width:9rem; text-align:center; flex:1; }
        @media print {
          body * { visibility: hidden !important; }
          #quotation-doc, #quotation-doc * { visibility: visible !important; }
          #quotation-doc { position:absolute; left:0; top:0; width:100%; border:0; border-radius:0; }
        }
      `}</style>
    </div>
  );
}
