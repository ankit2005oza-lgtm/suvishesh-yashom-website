import { Reveal } from "../components/Reveal";
import { Shield, Users, Globe, Award } from "lucide-react";

const values = [
  { icon: Shield, title: "Trust & Integrity", desc: "We operate with complete transparency in every transaction and partnership." },
  { icon: Users, title: "Client First", desc: "Every decision we make is centred around delivering value to our clients." },
  { icon: Globe, title: "Pan-India Reach", desc: "Our network spans across India, ensuring seamless logistics nationwide." },
  { icon: Award, title: "Excellence", desc: "We hold ourselves to the highest standards in service quality and compliance." },
];

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20" style={{ background: "var(--navy)" }}>
        <div className="container-x text-white">
          <Reveal>
            <p className="text-xs uppercase tracking-widest text-cyan-400 font-semibold mb-3">About Us</p>
            <h1 className="font-display text-4xl md:text-5xl font-bold max-w-2xl leading-tight">
              Built on trust. Driven by precision.
            </h1>
          </Reveal>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 bg-white">
        <div className="container-x grid md:grid-cols-2 gap-16 items-center">
          <Reveal>
            <p className="text-xs uppercase tracking-widest text-cyan-400 font-semibold mb-3">Our Story</p>
            <h2 className="font-display text-3xl font-bold text-navy mb-6">
              Incorporated to serve India's growing logistics needs
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Suvishesh Yashom LLP was incorporated on July 3, 2025, under the Registrar of Companies,
              Delhi. From day one, our mission has been to bring reliability, technology, and
              operational excellence to India's logistics sector.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Led by Sugandh Gulati and a team of logistics professionals, we combine deep industry
              expertise with modern technology to deliver supply chain solutions that scale with your business.
            </p>
          </Reveal>

          <Reveal delay={150}>
            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
              <h3 className="font-display font-bold text-navy text-lg mb-6">Company Details</h3>
              <dl className="space-y-4 text-sm">
                {[
                  ["Entity Type", "Limited Liability Partnership (LLP)"],
                  ["Incorporated", "July 3, 2025"],
                  ["Registrar", "Registrar of Companies, Delhi"],
                  ["Status", "Active"],
                  ["Industry", "Logistics & Supply Chain"],
                  ["Headquarters", "Delhi, India"],
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4 border-b border-gray-200 pb-3">
                    <dt className="text-gray-500 font-medium">{label}</dt>
                    <dd className="text-navy font-semibold text-right">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="container-x grid md:grid-cols-2 gap-8">
          <Reveal>
            <div className="bg-white rounded-xl p-8 border border-gray-100 h-full">
              <h3 className="font-display text-xl font-bold text-navy mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To power India's supply chains with precision, reliability and technology —
                making world-class logistics accessible to businesses of every size.
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="bg-white rounded-xl p-8 border-l-4 h-full" style={{ borderColor: "var(--cyan)" }}>
              <h3 className="font-display text-xl font-bold text-navy mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To become India's most trusted logistics partner — known for integrity,
                innovation and the ability to deliver, every single time.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-white">
        <div className="container-x">
          <Reveal>
            <p className="text-xs uppercase tracking-widest text-cyan-400 font-semibold mb-2">What We Stand For</p>
            <h2 className="font-display text-3xl font-bold text-navy mb-12">Our Core Values</h2>
          </Reveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 100}>
                <div className="text-center p-6">
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 text-navy"
                    style={{ background: "var(--gradient-cyan)" }}
                  >
                    <v.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display font-bold text-navy mb-2">{v.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
