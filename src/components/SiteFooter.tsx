import { Link } from "react-router-dom";
import { Truck, Mail, MapPin, Phone } from "lucide-react";

export function SiteFooter() {
  return (
    <footer style={{ background: "var(--navy)" }} className="text-white/80 mt-20">
      <div className="container-x py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-md flex items-center justify-center" style={{ background: "var(--gradient-cyan)" }}>
              <Truck className="h-5 w-5 text-[var(--navy)]" strokeWidth={2.5} />
            </div>
            <div>
              <div className="font-display font-bold text-white">SUVISHESH YASHOM LLP</div>
              <div className="text-xs tracking-[0.2em] uppercase" style={{ color: "var(--cyan)" }}>Logistics & Supply Chain</div>
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-white/65">
            Delivering reliability across every mile. A registered Limited Liability Partnership
            committed to powering India's supply chains with precision, technology and trust.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {["/", "/about", "/services", "/why-us", "/contact"].map((path, i) => (
              <li key={path}>
                <Link to={path} className="hover:text-cyan-400 transition-colors" style={{}}>
                  {["Home", "About Us", "Services", "Why Choose Us", "Contact"][i]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Reach Us</h4>
          <ul className="space-y-3 text-sm text-white/70">
            <li className="flex gap-2"><MapPin className="h-4 w-4 mt-0.5 shrink-0" style={{ color: "var(--cyan)" }} /> Delhi, India</li>
            <li className="flex gap-2"><Mail className="h-4 w-4 mt-0.5 shrink-0" style={{ color: "var(--cyan)" }} /> contact@suvisheshyashom.in</li>
            <li className="flex gap-2"><Phone className="h-4 w-4 mt-0.5 shrink-0" style={{ color: "var(--cyan)" }} /> +91 98765 43210</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x py-5 text-xs text-white/50 flex flex-col md:flex-row justify-between gap-2">
          <p>© {new Date().getFullYear()} Suvishesh Yashom LLP. All rights reserved.</p>
          <p>Incorporated July 2025 · Registered under the Registrar of Companies, Delhi</p>
        </div>
      </div>
    </footer>
  );
}
