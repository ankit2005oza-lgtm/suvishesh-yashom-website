import { Link } from "react-router-dom";
import { Reveal } from "../components/Reveal";
import { Truck, BarChart3, Warehouse, MapPin } from "lucide-react";
import heroImg from "../assets/hero-logistics.jpg";

const services = [
  { icon: Truck, title: "Freight Management", desc: "End-to-end road, rail and multimodal freight movement across India." },
  { icon: BarChart3, title: "Supply Chain Consulting", desc: "Data-driven strategy to optimise cost, speed and resilience." },
  { icon: Warehouse, title: "Warehousing", desc: "Strategically located storage with inventory visibility and control." },
  { icon: MapPin, title: "Last-Mile Delivery", desc: "Fast, trackable last-mile execution to your customer's doorstep." },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center" style={{ background: "var(--navy)" }}>
        <img src={heroImg} alt="Logistics hub" className="absolute inset-0 w-full h-full object-cover opacity-10" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(15,23,42,0.95) 60%, rgba(6,182,212,0.15))" }} />
        <div className="container-x relative z-10 py-32 text-white">
          <Reveal>
            <p className="text-sm uppercase tracking-[0.25em] font-semibold mb-4" style={{ color: "var(--cyan)" }}>
              Logistics & Supply Chain · India
            </p>
            <h1 className="font-display text-4xl md:text-6xl font-bold leading-tight max-w-3xl mb-6">
              Delivering Reliability{" "}
              <span style={{ color: "var(--cyan)" }}>Across Every Mile.</span>
            </h1>
            <p className="text-white/70 text-lg max-w-2xl mb-10 leading-relaxed">
              Suvishesh Yashom LLP powers India's supply chains with precision freight,
              intelligent warehousing and last-mile execution — built on trust, technology and pan-India reach.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center rounded-md px-7 py-3.5 text-sm font-semibold"
                style={{ background: "var(--gradient-cyan)", color: "var(--navy)", boxShadow: "var(--shadow-cyan)" }}
              >
                Get in Touch
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center rounded-md border px-7 py-3.5 text-sm font-semibold text-white hover:border-cyan-400 transition"
                style={{ borderColor: "rgba(255,255,255,0.3)" }}
              >
                Explore Services
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* About strip */}
      <section className="py-24 bg-white">
        <div className="container-x">
          <Reveal>
            <p className="text-xs uppercase tracking-widest font-semibold mb-2" style={{ color: "var(--cyan)" }}>Who We Are</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-6 max-w-2xl" style={{ color: "var(--navy)" }}>
              A new-generation logistics partner, built for modern India.
            </h2>
            <p className="text-gray-600 max-w-2xl leading-relaxed mb-8">
              Incorporated in July 2025 and registered under the Registrar of Companies, Delhi,
              Suvishesh Yashom LLP brings operational rigour and technology together to deliver
              dependable logistics outcomes — from a single shipment to enterprise-scale supply chains.
            </p>
            <Link to="/about" className="font-semibold hover:underline" style={{ color: "var(--cyan)" }}>
              Learn about us →
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section className="py-24" style={{ background: "#F8FAFC" }}>
        <div className="container-x">
          <Reveal>
            <p className="text-xs uppercase tracking-widest font-semibold mb-2" style={{ color: "var(--cyan)" }}>What We Do</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-12" style={{ color: "var(--navy)" }}>
              Services that move your business forward
            </h2>
          </Reveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 100}>
                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300 h-full">
                  <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4" style={{ background: "var(--gradient-cyan)" }}>
                    <s.icon className="h-6 w-6" style={{ color: "var(--navy)" }} />
                  </div>
                  <h3 className="font-display font-bold mb-2" style={{ color: "var(--navy)" }}>{s.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20" style={{ background: "var(--navy)" }}>
        <div className="container-x text-center text-white">
          <Reveal>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Ready to move smarter?{" "}
              <span style={{ color: "var(--cyan)" }}>Let's talk logistics.</span>
            </h2>
            <p className="text-white/60 mb-8">Tell us about your supply chain — we'll build a plan that delivers.</p>
            <Link
              to="/contact"
              className="inline-flex items-center rounded-md px-8 py-4 font-semibold"
              style={{ background: "var(--gradient-cyan)", color: "var(--navy)", boxShadow: "var(--shadow-cyan)" }}
            >
              Get in Touch
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
