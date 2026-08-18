import React, { useState, useRef, useEffect } from "react";
import {
  Search,
  Phone,
  LogIn,
  Smartphone,
  Droplet,
  FlaskConical,
  ScanLine,
  Users,
  Stethoscope,
  Globe2,
  Award,
  MapPin,
  ChevronRight,
  Star,
  CheckCircle2,
  Menu,
  X,
  Clock,
  ShieldCheck,
  FileText,
  Truck,
  ClipboardCheck,
  PackageCheck,
} from "lucide-react";

/* ---------------------------------------------------------
   Tokens
   bg        #F7F9FB  pale clinical blue-white
   ink       #0F1B2D  near-black navy
   navy      #1C2B4A  primary
   teal      #2FBF9F  accent / action
   amber     #F2A93B  price / highlight
   line      #DCE4EC  hairline
   card      #EAF1F8  soft card fill
--------------------------------------------------------- */

const journey = [
  { icon: Droplet, label: "Sample collected", note: "At home or center" },
  { icon: Truck, label: "In transit", note: "Cold-chain courier" },
  { icon: FlaskConical, label: "Tested in lab", note: "NABL-accredited" },
  { icon: ClipboardCheck, label: "Verified", note: "Pathologist sign-off" },
  { icon: PackageCheck, label: "Report ready", note: "Sent to your app" },
];

function SampleJourney() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setInView(true),
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative">
      <style>{`
        @keyframes travel {
          0% { left: 0%; opacity: 0; }
          8% { opacity: 1; }
          92% { opacity: 1; }
          100% { left: 100%; opacity: 0; }
        }
        .journey-dot {
          animation: travel 4.5s cubic-bezier(0.45,0,0.55,1) infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .journey-dot { animation: none; opacity: 0; }
        }
      `}</style>
      <div className="relative h-[2px] bg-[#DCE4EC] mx-6 md:mx-10 mb-8">
        <div
          className="absolute top-0 h-[2px]"
          style={{
            width: inView ? "100%" : "0%",
            backgroundColor: "#2FBF9F",
            transition: "width 1.6s ease 0.2s",
          }}
        />
        {inView && (
          <div
            className="journey-dot absolute -top-[5px] w-3 h-3 rounded-full shadow"
            style={{ backgroundColor: "#F2A93B" }}
          />
        )}
      </div>
      <div className="grid grid-cols-5 gap-2 px-2">
        {journey.map(({ icon: Icon, label, note }) => (
          <div key={label} className="flex flex-col items-center text-center">
            <div className="w-11 h-11 rounded-full flex items-center justify-center mb-3 bg-white border-2" style={{ borderColor: "#2FBF9F" }}>
              <Icon size={18} color="#1C2B4A" />
            </div>
            <div className="text-[11px] sm:text-xs font-medium leading-tight">{label}</div>
            <div className="hidden sm:block font-mono text-[10px] text-[#0F1B2D]/50 mt-1">{note}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

const packages = [
  { name: "Basic Health Checkup", tests: 45, price: "₹799", copy: "CBC, lipid profile, liver & kidney function." },
  { name: "Full Body Checkup", tests: 72, price: "₹1,499", copy: "Complete screening incl. thyroid & vitamins.", popular: true },
  { name: "Women's Wellness Panel", tests: 58, price: "₹1,299", copy: "Hormonal, bone health & anemia screening." },
  { name: "Senior Citizen Panel", tests: 65, price: "₹1,699", copy: "Cardiac risk, diabetes & bone density." },
  { name: "Diabetes Screening", tests: 12, price: "₹499", copy: "HbA1c, fasting & post-meal glucose." },
  { name: "Cardiac Risk Panel", tests: 20, price: "₹899", copy: "Lipid profile, troponin & ECG review." },
];

const services = [
  { icon: Droplet, title: "Home Sample Collection", copy: "Free phlebotomy visit within 60 minutes, any address." },
  { icon: FlaskConical, title: "Pathology Testing", copy: "3,000+ tests across biochemistry, hematology & microbiology." },
  { icon: ScanLine, title: "Radiology & Imaging", copy: "X-ray, ultrasound, CT & MRI at partner imaging centers." },
  { icon: Users, title: "Corporate Wellness", copy: "Bulk health checkups for teams, billed monthly." },
  { icon: Stethoscope, title: "Doctor Teleconsultation", copy: "Discuss abnormal results with a physician same day." },
  { icon: Globe2, title: "Travel & Visa Testing", copy: "PCR, fitness-to-fly & visa medical certificates." },
];

const cities = [
  ["Mumbai", 62], ["Bengaluru", 54], ["Delhi NCR", 71], ["Pune", 38],
  ["Hyderabad", 45], ["Chennai", 41], ["Kolkata", 29], ["Ahmedabad", 26],
];

const testimonials = [
  { quote: "Got my father's reports online before we even reached home.", name: "Ananya R.", tag: "Full Body Checkup" },
  { quote: "Home collection nurse was on time and gentle with my kid.", name: "Rohit S.", tag: "Home Collection" },
  { quote: "Corporate checkup for our 80-person team took one afternoon.", name: "HR Lead, Finlytics", tag: "Corporate Wellness" },
];

export default function MedistroLab() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [reportSubmitted, setReportSubmitted] = useState(false);

  const suggestions = ["CBC", "Thyroid Profile", "HbA1c", "Vitamin D", "Full Body Checkup", "Lipid Profile"];

  return (
    <div className="min-h-screen text-[#0F1B2D]" style={{ backgroundColor: "#F7F9FB", fontFamily: "'Inter', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap');
        .font-display { font-family: 'Sora', sans-serif; }
        .font-mono { font-family: 'IBM Plex Mono', monospace; }
      `}</style>

      {/* UTILITY BAR */}
      <div className="text-white text-xs" style={{ backgroundColor: "#0F1B2D" }}>
        <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Phone size={12} />
            <span className="font-mono">1800-123-4560</span>
            <span className="text-white/40 hidden sm:inline">· 24/7 support</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#reports" className="hidden sm:flex items-center gap-1 hover:text-[#2FBF9F] transition">
              <LogIn size={12} /> Login / Register
            </a>
            <a href="#app" className="flex items-center gap-1 hover:text-[#2FBF9F] transition">
              <Smartphone size={12} /> Get the app
            </a>
          </div>
        </div>
      </div>

      {/* NAV */}
      <header className="sticky top-0 z-40 bg-white border-b border-[#DCE4EC] shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-6">
          <div className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 rounded-md flex items-center justify-center" style={{ backgroundColor: "#1C2B4A" }}>
              <FlaskConical size={16} color="#2FBF9F" />
            </div>
            <span className="font-display text-lg font-bold tracking-tight">Medistro<span style={{ color: "#2FBF9F" }}>Lab</span></span>
          </div>

          <nav className="hidden lg:flex items-center gap-7 text-[13px] font-medium text-[#0F1B2D]/75">
            <a href="#packages" className="hover:text-[#1C2B4A]">Health Packages</a>
            <a href="#services" className="hover:text-[#1C2B4A]">Services</a>
            <a href="#centers" className="hover:text-[#1C2B4A]">Find a Center</a>
            <a href="#reports" className="hover:text-[#1C2B4A]">Download Reports</a>
            <a href="#about" className="hover:text-[#1C2B4A]">Why Medistro</a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a href="#packages" className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold px-5 py-2.5 rounded-md text-white hover:opacity-90 transition" style={{ backgroundColor: "#2FBF9F" }}>
              Book a Test
            </a>
            <button className="lg:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="lg:hidden px-6 pb-4 flex flex-col gap-3 text-sm border-t border-[#DCE4EC]">
            {[["Health Packages", "#packages"], ["Services", "#services"], ["Find a Center", "#centers"], ["Download Reports", "#reports"], ["Why Medistro", "#about"]].map(([l, h]) => (
              <a key={l} href={h} onClick={() => setMenuOpen(false)} className="py-1">{l}</a>
            ))}
            <a href="#packages" onClick={() => setMenuOpen(false)} className="py-2 text-center rounded-md text-white font-semibold" style={{ backgroundColor: "#2FBF9F" }}>Book a Test</a>
          </div>
        )}
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden" style={{ background: "linear-gradient(180deg, #EAF1F8 0%, #F7F9FB 65%)" }}>
        <div className="max-w-7xl mx-auto px-6 pt-14 pb-10 md:pt-20 md:pb-16">
          <p className="font-mono text-xs tracking-widest uppercase mb-4" style={{ color: "#2FBF9F" }}>
            NABL &amp; CAP Accredited Diagnostics
          </p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-[3.4rem] font-bold leading-[1.08] max-w-2xl">
            Lab-accurate answers, delivered to your door.
          </h1>
          <p className="mt-5 max-w-xl text-base sm:text-lg text-[#0F1B2D]/70 leading-relaxed">
            Book a test, get sampled at home, and read your verified report online —
            usually the same day.
          </p>

          {/* Search */}
          <div className="mt-8 max-w-xl">
            <div className="flex items-center bg-white rounded-full border border-[#DCE4EC] shadow-sm pl-5 pr-1.5 py-1.5">
              <Search size={17} className="text-[#0F1B2D]/40 shrink-0" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search tests or packages — e.g. CBC, Thyroid, Full Body"
                className="flex-1 bg-transparent px-3 py-2 text-sm focus:outline-none"
              />
              <button className="text-sm font-semibold px-5 py-2.5 rounded-full text-white shrink-0" style={{ backgroundColor: "#1C2B4A" }}>
                Search
              </button>
            </div>
            <div className="flex flex-wrap gap-2 mt-3">
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => setQuery(s)}
                  className="text-xs px-3 py-1.5 rounded-full border border-[#DCE4EC] bg-white hover:border-[#2FBF9F] transition"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-2xl font-mono">
            {[["500+", "collection centers"], ["42", "cities served"], ["6 hr", "avg. report TAT"], ["3,000+", "tests offered"]].map(([n, l]) => (
              <div key={l}>
                <div className="text-xl font-semibold" style={{ color: "#1C2B4A" }}>{n}</div>
                <div className="text-[11px] text-[#0F1B2D]/55 leading-tight mt-1">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SAMPLE JOURNEY */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-10">From sample to report, tracked every step</h2>
        <SampleJourney />
      </section>

      {/* PACKAGES */}
      <section id="packages" className="py-20" style={{ backgroundColor: "#EAF1F8" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
            <h2 className="font-display text-3xl md:text-4xl font-bold">Popular health checkup packages</h2>
            <p className="text-sm text-[#0F1B2D]/60 max-w-xs">Fasting not required for most panels. Reports in your app within 24 hours.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {packages.map((p) => (
              <div key={p.name} className={`relative bg-white rounded-2xl p-6 border ${p.popular ? "border-[#2FBF9F]" : "border-[#DCE4EC]"}`}>
                {p.popular && (
                  <span className="absolute -top-3 left-6 text-[10px] font-mono font-semibold px-2.5 py-1 rounded-full text-white" style={{ backgroundColor: "#2FBF9F" }}>
                    MOST BOOKED
                  </span>
                )}
                <h3 className="font-display text-lg font-semibold mb-1">{p.name}</h3>
                <p className="font-mono text-xs text-[#0F1B2D]/50 mb-3">{p.tests} tests included</p>
                <p className="text-sm text-[#0F1B2D]/65 leading-relaxed mb-5">{p.copy}</p>
                <div className="flex items-center justify-between">
                  <span className="font-display text-xl font-bold" style={{ color: "#1C2B4A" }}>{p.price}</span>
                  <button className="text-xs font-semibold px-4 py-2 rounded-full text-white hover:opacity-90 transition" style={{ backgroundColor: "#1C2B4A" }}>
                    Book Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-10">Everything under one lab network</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map(({ icon: Icon, title, copy }) => (
            <div key={title} className="p-6 rounded-2xl border border-[#DCE4EC] hover:border-[#2FBF9F] transition bg-white">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-4" style={{ backgroundColor: "#EAF1F8" }}>
                <Icon size={18} color="#1C2B4A" />
              </div>
              <h3 className="font-display text-lg font-semibold mb-1.5">{title}</h3>
              <p className="text-sm text-[#0F1B2D]/65 leading-relaxed">{copy}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WHY US */}
      <section id="about" className="py-20 text-white" style={{ backgroundColor: "#1C2B4A" }}>
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-10">Why patients trust Medistro Lab</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              [ShieldCheck, "NABL & CAP accredited", "Every panel run under dual international quality standards."],
              [Clock, "Same-day turnaround", "92% of routine tests report back within 6 hours."],
              [Award, "15-year track record", "Trusted by 2M+ patients and 400+ corporate clients."],
              [FileText, "Reports that travel", "Share instantly with any doctor via the Medistro app."],
            ].map(([Icon, title, copy]) => (
              <div key={title}>
                <Icon size={22} color="#2FBF9F" className="mb-3" />
                <h3 className="font-display font-semibold mb-1.5">{title}</h3>
                <p className="text-sm text-white/65 leading-relaxed">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CENTERS */}
      <section id="centers" className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <h2 className="font-display text-3xl md:text-4xl font-bold">Find a center near you</h2>
          <p className="text-sm text-[#0F1B2D]/60 max-w-xs">500+ collection centers across 42 cities and counting.</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {cities.map(([city, count]) => (
            <div key={city} className="p-5 rounded-xl border border-[#DCE4EC] bg-white flex items-start justify-between">
              <div>
                <div className="font-medium text-sm">{city}</div>
                <div className="font-mono text-xs text-[#0F1B2D]/50 mt-1">{count} centers</div>
              </div>
              <MapPin size={16} color="#2FBF9F" className="shrink-0 mt-0.5" />
            </div>
          ))}
        </div>
      </section>

      {/* REPORT PORTAL */}
      <section id="reports" className="py-20" style={{ backgroundColor: "#EAF1F8" }}>
        <div className="max-w-3xl mx-auto px-6">
          <div className="bg-white rounded-2xl p-8 md:p-10 border border-[#DCE4EC] grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="font-display text-2xl font-bold mb-2">Download your report</h2>
              <p className="text-sm text-[#0F1B2D]/65 leading-relaxed">
                Enter your registration ID and date of birth to view or download a verified report.
              </p>
            </div>
            {reportSubmitted ? (
              <div className="text-center py-4">
                <CheckCircle2 size={28} color="#2FBF9F" className="mx-auto mb-2" />
                <p className="text-sm text-[#0F1B2D]/70">If that ID matches our records, your report link has been sent by SMS and email.</p>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setReportSubmitted(true); }} className="space-y-3">
                <input required placeholder="Registration ID" className="w-full border border-[#DCE4EC] rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#2FBF9F]" />
                <input required type="date" className="w-full border border-[#DCE4EC] rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#2FBF9F]" />
                <button type="submit" className="w-full py-2.5 rounded-lg text-white text-sm font-semibold hover:opacity-90 transition" style={{ backgroundColor: "#1C2B4A" }}>
                  View Report
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-10">What patients are saying</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="p-6 rounded-2xl border border-[#DCE4EC] bg-white">
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={13} fill="#F2A93B" color="#F2A93B" />)}
              </div>
              <p className="text-sm text-[#0F1B2D]/80 leading-relaxed">"{t.quote}"</p>
              <div className="mt-5 flex items-center justify-between font-mono text-[11px] text-[#0F1B2D]/50">
                <span>{t.name}</span>
                <span>{t.tag}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* APP BANNER */}
      <section id="app" className="py-16 text-white" style={{ backgroundColor: "#0F1B2D" }}>
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-2">Get the Medistro Lab app</h2>
            <p className="text-sm text-white/65 max-w-md">Book tests, track your sample, and read reports the moment they're ready.</p>
          </div>
          <div className="flex gap-3">
            <a href="#" className="px-5 py-2.5 rounded-lg border border-white/25 text-sm font-medium hover:bg-white/10 transition">App Store</a>
            <a href="#" className="px-5 py-2.5 rounded-lg border border-white/25 text-sm font-medium hover:bg-white/10 transition">Google Play</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-white border-t border-[#DCE4EC]">
        <div className="max-w-7xl mx-auto px-6 py-14 grid sm:grid-cols-2 lg:grid-cols-5 gap-8 text-sm">
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-md flex items-center justify-center" style={{ backgroundColor: "#1C2B4A" }}>
                <FlaskConical size={14} color="#2FBF9F" />
              </div>
              <span className="font-display font-bold">Medistro<span style={{ color: "#2FBF9F" }}>Lab</span></span>
            </div>
            <p className="text-xs text-[#0F1B2D]/55 leading-relaxed">NABL &amp; CAP accredited diagnostics network, serving 42 cities.</p>
          </div>
          {[
            ["Services", ["Home Collection", "Pathology", "Radiology", "Corporate Wellness", "Teleconsultation"]],
            ["Popular Tests", ["CBC", "Thyroid Profile", "HbA1c", "Vitamin D", "Lipid Profile"]],
            ["Company", ["About Us", "Careers", "Accreditations", "Press", "Contact"]],
            ["Legal", ["Privacy Policy", "Terms of Service", "Report Accuracy", "Refunds"]],
          ].map(([title, links]) => (
            <div key={title}>
              <h4 className="font-display font-semibold text-xs uppercase tracking-wide mb-3 text-[#0F1B2D]/70">{title}</h4>
              <ul className="space-y-2 text-[#0F1B2D]/60">
                {links.map((l) => <li key={l}><a href="#" className="hover:text-[#1C2B4A]">{l}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-[#DCE4EC]">
          <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] text-[#0F1B2D]/45">
            <span>© 2026 Medistro Lab Diagnostics Pvt. Ltd.</span>
            <span>1800-123-4560 · hello@medistrolab.example</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
