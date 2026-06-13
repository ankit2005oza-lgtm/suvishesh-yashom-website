import { useState } from "react";
import { Reveal } from "../components/Reveal";
import { supabase } from "../lib/supabase";
import { MapPin, Mail, Phone } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", company: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) return;
    setStatus("loading");
    const { error } = await supabase.from("leads").insert([{ ...form, status: "new" }]);
    if (error) { setStatus("error"); } 
    else { setStatus("success"); setForm({ name: "", company: "", email: "", phone: "", message: "" }); }
  };

  return (
    <>
      <section className="pt-32 pb-20" style={{ background: "var(--navy)" }}>
        <div className="container-x text-white">
          <Reveal>
            <p className="text-xs uppercase tracking-widest font-semibold mb-3" style={{ color: "var(--cyan)" }}>Contact</p>
            <h1 className="font-display text-4xl md:text-5xl font-bold max-w-2xl leading-tight">Let's talk logistics.</h1>
          </Reveal>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container-x grid md:grid-cols-2 gap-16">
          <Reveal>
            <h2 className="font-display text-2xl font-bold mb-8" style={{ color: "var(--navy)" }}>Send us a message</h2>

            {status === "success" && (
              <div className="mb-6 p-4 rounded-lg bg-cyan-50 border border-cyan-200 text-cyan-800 text-sm">
                ✅ Message sent! We'll get back to you within 24 hours.
              </div>
            )}
            {status === "error" && (
              <div className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
                ❌ Something went wrong. Please try again.
              </div>
            )}

            <div className="space-y-4">
              {[
                { name: "name", label: "Full Name *", placeholder: "Ravi Kumar" },
                { name: "company", label: "Company", placeholder: "Your Company Pvt. Ltd." },
                { name: "email", label: "Email *", placeholder: "ravi@company.com" },
                { name: "phone", label: "Phone", placeholder: "+91 98765 43210" },
              ].map((field) => (
                <div key={field.name}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{field.label}</label>
                  <input
                    type="text"
                    name={field.name}
                    value={form[field.name as keyof typeof form]}
                    onChange={handleChange}
                    placeholder={field.placeholder}
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm focus:outline-none transition"
                    style={{ outline: "none" }}
                    onFocus={(e) => e.target.style.borderColor = "var(--cyan)"}
                    onBlur={(e) => e.target.style.borderColor = "#e5e7eb"}
                  />
                </div>
              ))}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message *</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Tell us about your logistics requirements..."
                  className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm resize-none"
                  onFocus={(e) => e.target.style.borderColor = "var(--cyan)"}
                  onBlur={(e) => e.target.style.borderColor = "#e5e7eb"}
                />
              </div>
              <button
                onClick={handleSubmit}
                disabled={status === "loading"}
                className="w-full rounded-lg py-3.5 font-semibold transition disabled:opacity-60"
                style={{ background: "var(--gradient-cyan)", color: "var(--navy)", boxShadow: "var(--shadow-cyan)" }}
              >
                {status === "loading" ? "Sending..." : "Send Message"}
              </button>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <h2 className="font-display text-2xl font-bold mb-8" style={{ color: "var(--navy)" }}>Reach us directly</h2>
            <div className="space-y-6">
              {[
                { icon: MapPin, label: "Office", value: "Delhi, India" },
                { icon: Mail, label: "Email", value: "contact@suvisheshyashom.in" },
                { icon: Phone, label: "Phone", value: "+91 98765 43210" },
              ].map((item) => (
                <div key={item.label} className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ background: "var(--gradient-cyan)" }}>
                    <item.icon className="h-5 w-5" style={{ color: "var(--navy)" }} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wider mb-0.5">{item.label}</p>
                    <p className="font-medium" style={{ color: "var(--navy)" }}>{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-10 p-6 bg-gray-50 rounded-xl border border-gray-100">
              <p className="text-sm text-gray-500 leading-relaxed">
                <strong style={{ color: "var(--navy)" }}>Business Hours:</strong><br />
                Monday – Friday: 9:00 AM – 6:00 PM IST<br />
                Saturday: 10:00 AM – 2:00 PM IST<br />
                Sunday: Closed
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
