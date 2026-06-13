import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Menu, X, Truck } from "lucide-react";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/why-us", label: "Why Us" },
  { to: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "shadow-lg" : ""
      }`}
      style={{ background: scrolled ? "rgba(15,23,42,0.97)" : "rgba(15,23,42,0.80)", backdropFilter: "blur(12px)" }}
    >
      <div className="container-x flex h-16 md:h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-md flex items-center justify-center text-[var(--navy)]" style={{ background: "var(--gradient-cyan)", boxShadow: "var(--shadow-cyan)" }}>
            <Truck className="h-5 w-5" strokeWidth={2.5} />
          </div>
          <div className="leading-tight">
            <div className="font-display text-sm md:text-base font-bold text-white tracking-wide">SUVISHESH YASHOM</div>
            <div className="text-[10px] md:text-xs tracking-[0.2em] uppercase" style={{ color: "var(--cyan)" }}>LLP</div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="px-4 py-2 text-sm font-medium transition-colors"
              style={{ color: location.pathname === item.to ? "var(--cyan)" : "rgba(255,255,255,0.8)" }}
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/contact"
            className="ml-3 inline-flex items-center rounded-md px-5 py-2.5 text-sm font-semibold text-[var(--navy)] transition"
            style={{ background: "var(--gradient-cyan)", boxShadow: "var(--shadow-cyan)" }}
          >
            Get in Touch
          </Link>
        </nav>

        <button className="lg:hidden text-white p-2" onClick={() => setOpen((v) => !v)}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-white/10" style={{ background: "var(--navy)" }}>
          <nav className="container-x py-4 flex flex-col gap-1">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="px-3 py-3 rounded-md text-sm transition"
                style={{ color: location.pathname === item.to ? "var(--cyan)" : "rgba(255,255,255,0.85)" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
