import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { LogOut, Trash2, Download, CheckCircle, Clock, RefreshCw, Users, Mail, Phone, Building2 } from "lucide-react";

type Lead = {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  message: string;
  status: string;
  created_at: string;
};

export default function Admin() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Lead | null>(null);
  const [filter, setFilter] = useState("all");
  const navigate = useNavigate();

  useEffect(() => {
    checkAuth();
    fetchLeads();
  }, []);

  const checkAuth = async () => {
    const { data } = await supabase.auth.getSession();
    if (!data.session) navigate("/admin/login");
  };

  const fetchLeads = async () => {
    setLoading(true);
    const { data } = await supabase.from("leads").select("*").order("created_at", { ascending: false });
    setLeads(data || []);
    setLoading(false);
  };

  const updateStatus = async (id: string, status: string) => {
    await supabase.from("leads").update({ status }).eq("id", id);
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
    if (selected?.id === id) setSelected((prev) => prev ? { ...prev, status } : null);
  };

  const deleteLead = async (id: string) => {
    if (!confirm("Delete this lead?")) return;
    await supabase.from("leads").delete().eq("id", id);
    setLeads((prev) => prev.filter((l) => l.id !== id));
    if (selected?.id === id) setSelected(null);
  };

  const exportCSV = () => {
    const headers = ["Name", "Company", "Email", "Phone", "Message", "Status", "Date"];
    const rows = leads.map((l) => [
      l.name, l.company, l.email, l.phone,
      `"${l.message?.replace(/"/g, '""')}"`,
      l.status, new Date(l.created_at).toLocaleDateString("en-IN"),
    ]);
    const csv = [headers, ...rows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "suvishesh-leads.csv"; a.click();
  };

  const logout = async () => {
    await supabase.auth.signOut();
    navigate("/admin/login");
  };

  const filtered = filter === "all" ? leads : leads.filter((l) => l.status === filter);
  const stats = {
    total: leads.length,
    new: leads.filter((l) => l.status === "new" || !l.status).length,
    contacted: leads.filter((l) => l.status === "contacted").length,
    closed: leads.filter((l) => l.status === "closed").length,
  };

  const statusColor: Record<string, string> = {
    new: "#06B6D4",
    contacted: "#F59E0B",
    closed: "#10B981",
  };

  return (
    <div className="min-h-screen" style={{ background: "#F1F5F9" }}>
      {/* Top bar */}
      <div className="sticky top-0 z-40 border-b border-white/10 shadow-sm" style={{ background: "var(--navy)" }}>
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div>
            <span className="font-display font-bold text-white text-lg">Admin Dashboard</span>
            <span className="ml-3 text-xs text-white/50">Suvishesh Yashom LLP</span>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={fetchLeads} className="p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition">
              <RefreshCw className="h-4 w-4" />
            </button>
            <button onClick={exportCSV} className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition" style={{ background: "var(--gradient-cyan)", color: "var(--navy)" }}>
              <Download className="h-4 w-4" /> Export CSV
            </button>
            <button onClick={logout} className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-white/70 hover:text-white border border-white/20 hover:border-white/40 transition">
              <LogOut className="h-4 w-4" /> Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total Leads", value: stats.total, icon: Users, color: "var(--navy)" },
            { label: "New", value: stats.new, icon: Mail, color: "#06B6D4" },
            { label: "Contacted", value: stats.contacted, icon: Phone, color: "#F59E0B" },
            { label: "Closed", value: stats.closed, icon: CheckCircle, color: "#10B981" },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-3">
                <span className="text-gray-500 text-sm">{s.label}</span>
                <s.icon className="h-5 w-5" style={{ color: s.color }} />
              </div>
              <div className="font-display text-3xl font-bold" style={{ color: "var(--navy)" }}>{s.value}</div>
            </div>
          ))}
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 mb-6">
          {["all", "new", "contacted", "closed"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className="px-4 py-2 rounded-lg text-sm font-medium capitalize transition"
              style={filter === f
                ? { background: "var(--gradient-cyan)", color: "var(--navy)" }
                : { background: "white", color: "#64748b", border: "1px solid #e2e8f0" }
              }
            >
              {f === "all" ? `All (${stats.total})` : f}
            </button>
          ))}
        </div>

        {/* Table + Detail */}
        <div className="flex gap-6">
          {/* Table */}
          <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            {loading ? (
              <div className="flex items-center justify-center h-64 text-gray-400">Loading leads...</div>
            ) : filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-64 text-gray-400">
                <Building2 className="h-10 w-10 mb-3 opacity-30" />
                <p>No leads found</p>
              </div>
            ) : (
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100" style={{ background: "#F8FAFC" }}>
                    {["Name", "Company", "Email", "Status", "Date", "Actions"].map((h) => (
                      <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((lead) => (
                    <tr
                      key={lead.id}
                      onClick={() => setSelected(lead)}
                      className="border-b border-gray-50 hover:bg-cyan-50/40 cursor-pointer transition"
                      style={selected?.id === lead.id ? { background: "#ECFEFF" } : {}}
                    >
                      <td className="px-4 py-3 font-medium" style={{ color: "var(--navy)" }}>{lead.name}</td>
                      <td className="px-4 py-3 text-gray-500">{lead.company || "—"}</td>
                      <td className="px-4 py-3 text-gray-500">{lead.email}</td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-1 rounded-full text-xs font-semibold text-white capitalize"
                          style={{ background: statusColor[lead.status] || "#94A3B8" }}>
                          {lead.status || "new"}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-400 text-xs">
                        {new Date(lead.created_at).toLocaleDateString("en-IN")}
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={(e) => { e.stopPropagation(); deleteLead(lead.id); }}
                          className="p-1.5 rounded-lg text-red-400 hover:bg-red-50 hover:text-red-600 transition"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          {/* Detail panel */}
          {selected && (
            <div className="w-80 shrink-0 bg-white rounded-xl shadow-sm border border-gray-100 p-6 h-fit sticky top-24">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-display font-bold" style={{ color: "var(--navy)" }}>Lead Detail</h3>
                <button onClick={() => setSelected(null)} className="text-gray-400 hover:text-gray-600 text-xl leading-none">×</button>
              </div>

              <div className="space-y-4 text-sm mb-6">
                {[
                  { label: "Name", value: selected.name },
                  { label: "Company", value: selected.company || "—" },
                  { label: "Email", value: selected.email },
                  { label: "Phone", value: selected.phone || "—" },
                  { label: "Date", value: new Date(selected.created_at).toLocaleString("en-IN") },
                ].map((f) => (
                  <div key={f.label}>
                    <p className="text-gray-400 text-xs uppercase tracking-wider mb-0.5">{f.label}</p>
                    <p className="font-medium" style={{ color: "var(--navy)" }}>{f.value}</p>
                  </div>
                ))}
                <div>
                  <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">Message</p>
                  <p className="text-gray-600 leading-relaxed bg-gray-50 rounded-lg p-3 text-xs">{selected.message}</p>
                </div>
              </div>

              {/* Status update */}
              <div className="mb-4">
                <p className="text-gray-400 text-xs uppercase tracking-wider mb-2">Update Status</p>
                <div className="flex flex-col gap-2">
                  {["new", "contacted", "closed"].map((s) => (
                    <button
                      key={s}
                      onClick={() => updateStatus(selected.id, s)}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm capitalize transition border"
                      style={selected.status === s
                        ? { background: statusColor[s], color: "white", borderColor: statusColor[s] }
                        : { background: "white", color: "#64748b", borderColor: "#e2e8f0" }
                      }
                    >
                      {s === "new" ? <Clock className="h-4 w-4" /> : s === "contacted" ? <Phone className="h-4 w-4" /> : <CheckCircle className="h-4 w-4" />}
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => deleteLead(selected.id)}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm text-red-500 border border-red-200 hover:bg-red-50 transition"
              >
                <Trash2 className="h-4 w-4" /> Delete Lead
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
