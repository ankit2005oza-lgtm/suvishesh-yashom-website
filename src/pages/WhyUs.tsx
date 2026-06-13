import { Reveal } from "../components/Reveal";
import { ShieldCheck, Network, Users, FileCheck, Clock, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";

const reasons = [
  { icon: ShieldCheck, title: "Reliability You Can Count On", desc: "We don't just promise — we deliver. Our operations are built around SLA adherence and consistent performance metrics." },
  { icon: Network, title: "Pan-India Network", desc: "From metros to tier-3 cities, our logistics network covers every corner of India for seamless nationwide movement." },
  { icon: Users, title: "Expert Team", desc: "Led by industry veterans with decades of logistics experience, our team brings expertise to every shipment." },
  { icon: FileCheck, title: "Fully Compliant", desc: "We operate in full compliance with Indian logistics regulations, GST norms and industry standards — zero liability for you." },
  { icon: Clock, title: "On-Time Every Time", desc: "Punctuality is non-negotiable. We track every shipment in real time and proactively manage exceptions." },
  { icon: TrendingUp, title: "Scalable Solutions", desc: "Whether you ship 10 parcels or 10,000, our infrastructure scales with your business needs without compromise." },
];

export default function WhyUs() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20" style={{ background: "var(--navy)" }}>
        <div className="container-x text-white">
          <Reveal>
            <p className="text-xs uppercase tracking-widest text-cyan-400 font-semibold mb-3">Why Choose Us</p>
            <h1 className="font-display text-4xl md:text-5xl font-bold max-w-2xl leading-tight">
              The logistics partner that delivers — always.
            </h1>
          </Reveal>
        </div>
      </section>

      {/* Reasons */}
      <section className="py-24 bg-white">
        <div className="container-x grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={i * 80}>
              <div className="flex gap-5 p-6 rounded-xl border border-gray-100 hover:shadow-md transition">
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center shrink-0 text-navy"
                  style={{ background: "var(--gradient-cyan)" }}
                >
                  <r.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-navy mb-2">{r.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{r.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="py-20" style={{ background: "var(--navy)" }}>
        <div className="container-x grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
          {[
            { value: "Pan-India", label: "Coverage" },
            { value: "100%", label: "Compliance" },
            { value: "24/7", label: "Support" },
            { value: "2025", label: "Incorporated" },
          ].map((s) => (
            <Reveal key={s.label}>
              <div className="text-cyan-400 font-display text-4xl font-bold mb-2">{s.value}</div>
              <div className="text-white/60 text-sm uppercase tracking-wider">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gray-50">
        <div className="container-x text-center">
          <Reveal>
            <h2 className="font-display text-3xl font-bold text-navy mb-4">
              Ready to experience the difference?
            </h2>
            <p className="text-gray-500 mb-8">Let's discuss how we can optimise your supply chain today.</p>
            <Link
              to="/contact"
              className="inline-flex items-center rounded-md px-8 py-4 font-semibold text-navy"
              style={{ background: "var(--gradient-cyan)", boxShadow: "var(--shadow-cyan)" }}
            >
              Get in Touch
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
