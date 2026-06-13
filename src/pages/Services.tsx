import { Reveal } from "../components/Reveal";
import { Truck, BarChart3, Warehouse, MapPin, Package, RefreshCw } from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  {
    icon: Truck,
    title: "Freight Management",
    desc: "End-to-end road, rail and multimodal freight movement across India. We handle everything from pickup to delivery with real-time tracking and documentation.",
    features: ["Full Truckload (FTL)", "Less Than Truckload (LTL)", "Multimodal Transport", "Real-time Tracking"],
  },
  {
    icon: BarChart3,
    title: "Supply Chain Consulting",
    desc: "Data-driven strategy to optimise cost, speed and resilience. Our experts analyse your supply chain and design smarter, leaner processes.",
    features: ["Process Optimization", "Cost Reduction", "Risk Assessment", "Technology Integration"],
  },
  {
    icon: Warehouse,
    title: "Warehousing",
    desc: "Strategically located storage facilities with full inventory visibility and control. Modern infrastructure built for speed and accuracy.",
    features: ["Inventory Management", "Pick & Pack", "Cold Storage", "24/7 Security"],
  },
  {
    icon: MapPin,
    title: "Last-Mile Delivery",
    desc: "Fast, trackable last-mile execution to your customer's doorstep. We ensure the final leg of delivery is seamless and on time.",
    features: ["Same Day Delivery", "Proof of Delivery", "Customer Notifications", "Return Management"],
  },
  {
    icon: Package,
    title: "Customs & Compliance",
    desc: "Navigate complex regulations with ease. Our compliance team ensures your shipments move without delays or penalties.",
    features: ["Documentation Support", "Regulatory Compliance", "Audit Readiness", "GST Compliance"],
  },
  {
    icon: RefreshCw,
    title: "Reverse Logistics",
    desc: "Efficient returns management that reduces costs and improves customer satisfaction. We turn returns into opportunities.",
    features: ["Returns Processing", "Refurbishment", "Disposal Management", "Reporting"],
  },
];

export default function Services() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20" style={{ background: "var(--navy)" }}>
        <div className="container-x text-white">
          <Reveal>
            <p className="text-xs uppercase tracking-widest text-cyan-400 font-semibold mb-3">What We Do</p>
            <h1 className="font-display text-4xl md:text-5xl font-bold max-w-2xl leading-tight">
              Services that move your business forward
            </h1>
          </Reveal>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-white">
        <div className="container-x grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 80}>
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group h-full flex flex-col">
                <div className="p-6 flex-1">
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center mb-5 text-navy"
                    style={{ background: "var(--gradient-cyan)" }}
                  >
                    <s.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display font-bold text-navy text-lg mb-3">{s.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-5">{s.desc}</p>
                  <ul className="space-y-2">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" style={{ background: "var(--cyan)" }} />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gray-50">
        <div className="container-x text-center">
          <Reveal>
            <h2 className="font-display text-3xl font-bold text-navy mb-4">
              Need a custom logistics solution?
            </h2>
            <p className="text-gray-500 mb-8">Talk to our team and we'll design a plan that fits your exact needs.</p>
            <Link
              to="/contact"
              className="inline-flex items-center rounded-md px-8 py-4 font-semibold text-navy"
              style={{ background: "var(--gradient-cyan)", boxShadow: "var(--shadow-cyan)" }}
            >
              Contact Us
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
