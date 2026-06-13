import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { Truck, Lock } from "lucide-react";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    setLoading(true);
    setError("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setError("Invalid credentials. Please try again.");
      setLoading(false);
    } else {
      navigate("/admin");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ background: "var(--navy)" }}>
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">
        <div className="flex flex-col items-center mb-8">
          <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-4" style={{ background: "var(--gradient-cyan)" }}>
            <Truck className="h-7 w-7" style={{ color: "var(--navy)" }} />
          </div>
          <h1 className="font-display text-2xl font-bold" style={{ color: "var(--navy)" }}>Admin Login</h1>
          <p className="text-gray-500 text-sm mt-1">Suvishesh Yashom LLP</p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm text-center">{error}</div>
        )}

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@suvisheshyashom.in"
              className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm focus:outline-none"
              onFocus={(e) => e.target.style.borderColor = "var(--cyan)"}
              onBlur={(e) => e.target.style.borderColor = "#e5e7eb"}
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm focus:outline-none"
              onFocus={(e) => e.target.style.borderColor = "var(--cyan)"}
              onBlur={(e) => e.target.style.borderColor = "#e5e7eb"}
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            />
          </div>
          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full rounded-lg py-3.5 font-semibold flex items-center justify-center gap-2 transition disabled:opacity-60"
            style={{ background: "var(--gradient-cyan)", color: "var(--navy)", boxShadow: "var(--shadow-cyan)" }}
          >
            <Lock className="h-4 w-4" />
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </div>

        <p className="text-center text-xs text-gray-400 mt-6">
          Protected area · Suvishesh Yashom LLP Admin
        </p>
      </div>
    </div>
  );
}
