"use client";

import React, { useState } from "react";

export interface PilotPatientPayload {
  cardId: string;
  fullName: string;
  age: string;
  bloodGroup: string;
  allergies: string;
  conditions: string;
  emergencyPhone: string;
}

interface Props {
  originUrl?: string;
  onRegisterPilotCard: (payload: PilotPatientPayload) => Promise<void> | void;
}

function formatCardId(num: number): string {
  return `HV-JK-${String(num).padStart(4, "0")}`;
}

export default function PilotCardsAdminTab({ originUrl, onRegisterPilotCard }: Props) {
  const [startNum, setStartNum] = useState(1001);
  const [count, setCount] = useState(24);
  const [pdfNotice, setPdfNotice] = useState<string | null>(null);

  const [cardId, setCardId] = useState("HV-JK-1001");
  const [fullName, setFullName] = useState("");
  const [age, setAge] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");
  const [allergies, setAllergies] = useState("");
  const [conditions, setConditions] = useState("");
  const [emergencyPhone, setEmergencyPhone] = useState("");
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  const baseUrl =
    originUrl || (typeof window !== "undefined" ? window.location.origin : "https://hayavox.vercel.app");

  const handleGeneratePdfSheet = () => {
    setPdfNotice(null);
    const safeCount = Math.max(1, Math.min(200, Number(count) || 1));
    const safeStart = Math.max(1, Number(startNum) || 1);

    const cards = Array.from({ length: safeCount }, (_, i) => {
      const id = formatCardId(safeStart + i);
      const target = `${baseUrl}/?id=${encodeURIComponent(id)}`;
      const qrApi = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(target)}`;
      return { id, target, qrApi };
    });

    let win: Window | null = null;

    
    const chunkedPages = [];
    for (let i = 0; i < cards.length; i += 8) {
      chunkedPages.push(cards.slice(i, i + 8));
    }

    const html = `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>HayaVox Pilot Cards (${formatCardId(safeStart)} - ${formatCardId(safeStart + safeCount - 1)})</title>
  <style>
    @page { size: A4 portrait; margin: 6mm; }
    * { box-sizing: border-box; }
    body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, sans-serif; color: #0f172a; }
    .grid { display: block; width: 100%; }
    .card {
      width: 85.6mm;
      height: 54mm;
      border: 1.6mm solid #0f766e;
      outline: 0.6mm dashed #059669;
      outline-offset: -2.4mm;
      border-radius: 3.2mm;
      padding: 4mm 4.5mm;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 3mm;
      page-break-inside: avoid;
      break-inside: avoid;
      background: #fff;
    }
    .brand { font-size: 10px; letter-spacing: 0.14em; text-transform: uppercase; color: #0f766e; font-weight: 700; }
    .id { font-size: 16px; font-weight: 800; margin: 4px 0; font-family: ui-monospace, SFMono-Regular, monospace; }
    .sub { font-size: 10px; color: #475569; line-height: 1.35; }
    img { width: 92px; height: 92px; border: 1px solid #e2e8f0; border-radius: 6px; }
    @media print { .no-print { display: none; } }
  
    .brand-row { display: flex; align-items: flex-start; gap: 6px; }
    .logo { width: 18px; height: 18px; border-radius: 4px; object-fit: contain; flex-shrink: 0; margin-top: 1px; }
    .brand { font-size: 9px; letter-spacing: 0.14em; text-transform: uppercase; color: #0f766e; font-weight: 800; }
    .tagline { font-size: 7px; color: #334155; font-weight: 600; margin-top: 1px; line-height: 1.2; max-width: 45mm; }

    .page {
      width: 198mm;
      display: grid;
      grid-template-columns: repeat(2, 85.6mm);
      justify-content: space-between;
      align-content: start;
      row-gap: 5.5mm;
      column-gap: 4mm;
      page-break-after: always;
      break-after: page;
    }
    .page:last-child {
      page-break-after: auto;
      break-after: auto;
    }
    .card, .row {
      break-inside: avoid;
      page-break-inside: avoid;
    }
</style>
</head>
<body>
  <div class="no-print" style="padding:10px 0;display:flex;gap:8px;align-items:center;">
    <button onclick="window.print()" style="padding:8px 14px;font-weight:600;cursor:pointer;">Print / Save as PDF</button>
    <span style="font-size:12px;color:#475569;">Blank pre-printed pilot cards (assign patient details in Admin only).</span>
  </div>
  <div class="grid">
    ${cards
      .map(
        (c) => `
      <div class="card">
        <div>
          <div class="brand-row">
            <img class="logo" src="${baseUrl}/icon.png" alt="HayaVox" />
            <div>
              <div class="brand">HayaVox</div>
              <div class="tagline">Your Medical Identity when Your Voice is Absent</div>
            </div>
          </div>
          <div class="id">${c.id}</div>
          <div class="sub">Emergency QR ID<br/>GMC Doda Pilot</div>
        </div>
        <img class="qr" src="${c.qrApi}" alt="QR ${c.id}" />
      </div>`
      )
      .join("")}
  </div>
</body>
</html>`;

    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener,noreferrer";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 15000);
    void win;
    setPdfNotice(`Opened A4 sheet for ${formatCardId(safeStart)} to ${formatCardId(safeStart + safeCount - 1)}.`);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);
    const cleanId = cardId.trim().toUpperCase();
    if (!cleanId || !fullName.trim()) {
      setStatus("Enter both the pre-printed Card ID and patient full name.");
      return;
    }
    setSaving(true);
    try {
      await onRegisterPilotCard({
        cardId: cleanId,
        fullName: fullName.trim(),
        age: age.trim(),
        bloodGroup: bloodGroup.trim(),
        allergies: allergies.trim(),
        conditions: conditions.trim(),
        emergencyPhone: emergencyPhone.trim(),
      });
      setStatus(`Linked ${cleanId} to ${fullName.trim()} without changing the printed QR ID.`);
      setFullName("");
      setAge("");
      setBloodGroup("");
      setAllergies("");
      setConditions("");
      setEmergencyPhone("");
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "Failed to link pilot card.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 space-y-3">
        <h3 className="text-sm font-semibold text-white">1. Generate Blank Pilot Cards (A4 PDF Sheet)</h3>
        <p className="text-xs text-slate-400">
          Prints unassigned QR cards with sequential IDs so you can laminate them before the GMC Doda pilot.
        </p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <label className="text-xs text-slate-300">
            Start # (HV-JK-)
            <input
              type="number"
              value={startNum}
              onChange={(e) => setStartNum(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            />
          </label>
          <label className="text-xs text-slate-300">
            Card Count
            <input
              type="number"
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            />
          </label>
          <div className="flex items-end col-span-2 sm:col-span-1">
            <button
              type="button"
              onClick={handleGeneratePdfSheet}
              className="w-full rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400"
            >
              Open A4 PDF Sheet
            </button>
          </div>
        </div>
        {pdfNotice && <p className="text-xs text-emerald-300">{pdfNotice}</p>}
      </div>

      <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 space-y-3">
        <h3 className="text-sm font-semibold text-white">2. Register Patient on Pre-Printed Card (Admin Only)</h3>
        <p className="text-xs text-slate-400">
          Keeps the printed Card ID & QR intact. Public self-registration remains unchanged.
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <input
            required
            value={cardId}
            onChange={(e) => setCardId(e.target.value)}
            placeholder="Pre-printed ID (e.g. HV-JK-1001)"
            className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
          />
          <input
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Patient Full Name"
            className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
          />
          <input
            value={age}
            onChange={(e) => setAge(e.target.value)}
            placeholder="Age"
            className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
          />
          <input
            value={bloodGroup}
            onChange={(e) => setBloodGroup(e.target.value)}
            placeholder="Blood Group (e.g. O+)"
            className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
          />
          <input
            value={allergies}
            onChange={(e) => setAllergies(e.target.value)}
            placeholder="Critical Allergies"
            className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
          />
          <input
            value={emergencyPhone}
            onChange={(e) => setEmergencyPhone(e.target.value)}
            placeholder="Emergency Contact Phone"
            className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
          />
        </div>
        <input
          value={conditions}
          onChange={(e) => setConditions(e.target.value)}
          placeholder="Key Conditions / Regular Meds"
          className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
        />
        <button
          type="submit"
          disabled={saving}
          className="rounded-xl bg-rose-500 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-400 disabled:opacity-60"
        >
          {saving ? "Linking Card..." : "Link Patient to Pre-Printed ID"}
        </button>
        {status && <p className="text-xs text-emerald-300">{status}</p>}
      </form>
    </div>
  );
}
