"use client";

import { useState } from "react";

export default function Home() {
  const [form, setForm] = useState({
    projectType: "", projectScale: "", location: "", gridConnectivity: "",
    landUse: "", fundingSource: "", offtakeAgreement: "", environmentalPermits: "",
  });
  const [report, setReport] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setReport("");
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const data = await res.json();
      if (!res.ok) setError(data.error || "Failed");
      else setReport(data.report);
    } catch { setError("An error occurred"); }
    finally { setLoading(false); }
  };

  const isValid = Object.values(form).every((v) => v);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-amber-400 mb-2">AI Renewable Energy Feasibility Report</h1>
          <p className="text-slate-400">Generate feasibility studies for renewable energy projects</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-slate-800 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: "Project Type", name: "projectType", options: ["Solar PV", "Wind (Onshore)", "Wind (Offshore)", "Hydroelectric", "Geothermal", "Biomass", "Hybrid"] },
              { label: "Project Scale", name: "projectScale", options: ["Residential (<10kW)", "Commercial (10-500kW)", "Industrial (500kW-10MW)", "Utility (>10MW)"] },
              { label: "Grid Connectivity", name: "gridConnectivity", options: ["On-grid", "Off-grid", "Hybrid"] },
              { label: "Land Use", name: "landUse", options: ["Brownfield", "Greenfield agricultural", "Greenfield unused", "Rooftop", "Water"] },
            ].map((s) => (
              <div key={s.name}>
                <label className="block text-sm font-medium text-slate-300 mb-1">{s.label}</label>
                <select name={s.name} value={form[s.name as keyof typeof form]} onChange={handleChange}
                  className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500">
                  <option value="">Select</option>
                  {s.options.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
            ))}
            {[
              { label: "Location", name: "location", placeholder: "City, State, Country" },
              { label: "Funding Source", name: "fundingSource", placeholder: "Private equity, debt, government grant, PPA..." },
              { label: "Offtake Agreement", name: "offtakeAgreement", placeholder: "None, PPA signed, utility contract..." },
            ].map((f: any) => (
              <div key={f.name} className={f.name === "location" ? "" : "sm:col-span-2"}>
                <label className="block text-sm font-medium text-slate-300 mb-1">{f.label}</label>
                <input name={f.name} type="text" placeholder={f.placeholder} value={form[f.name as keyof typeof form]} onChange={handleChange}
                  className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500" />
              </div>
            ))}
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-slate-300 mb-1">Environmental Permits Status</label>
              <textarea name="environmentalPermits" placeholder="Describe current permit status, pending approvals..." value={form.environmentalPermits} onChange={handleChange}
                className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500" rows={2} />
            </div>
          </div>

          <button type="submit" disabled={!isValid || loading}
            className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors ${isValid && !loading ? "bg-amber-500 hover:bg-amber-600 text-slate-900" : "bg-slate-700 text-slate-500 cursor-not-allowed"}`}>
            {loading ? "Generating Feasibility Report..." : "Generate Feasibility Report"}
          </button>
        </form>

        {error && <div className="mt-6 p-4 bg-red-900/30 border border-red-700 rounded-lg text-red-300">{error}</div>}

        {report && (
          <div className="mt-8 bg-slate-900 rounded-xl p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-green-400 mb-4">Feasibility Study Report</h2>
            <div className="text-slate-300 whitespace-pre-wrap">{report}</div>
          </div>
        )}
      </div>
    </div>
  );
}