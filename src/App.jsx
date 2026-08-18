import React, { useState, useEffect, useRef } from "react";
import {
  HardHat, Ruler, Sofa, Lightbulb, Building2, PencilRuler, Palette,
  Wrench, ArrowRight, MapPin, Mail, Phone, Menu, X, ChevronRight,
  Layers, Hammer, ArrowUpRight
} from "lucide-react";

/* ------------------------------------------------------------------
   FUTURE INFRA — construction + interior design studio
   Design system:
   - graphite  #1C1E1F  structural / dark
   - concrete  #EDE9E1  warm light background
   - paper     #FAF8F4  near-white surface
   - blueprint #2E4B66  construction accent
   - brass     #AD8452  interior accent
   Type: 'Big Shoulders Display' (structural display),
         'Fraunces' (interior serif accent),
         'Inter' (body / utility)
------------------------------------------------------------------- */

const PROJECTS = [
  { name: "Meridian Business Park", place: "Sector 82, Mohali", tag: "Turnkey", pattern: "grid" },
  { name: "Whitepine Residences", place: "Model Town, Ludhiana", tag: "Interior", pattern: "weave" },
  { name: "Anvil Logistics Hub", place: "GT Road, Ludhiana", tag: "Construction", pattern: "grid" },
  { name: "The Copperleaf Loft", place: "Sarabha Nagar, Ludhiana", tag: "Interior", pattern: "weave" },
  { name: "Northbank Corporate Tower", place: "Chandigarh Rd, Ludhiana", tag: "Construction", pattern: "grid" },
  { name: "Ferro & Co. Showroom", place: "Ferozepur Rd, Ludhiana", tag: "Turnkey", pattern: "weave" },
];

const SERVICES_BUILD = [
  { icon: HardHat, title: "Site Development & Civil Works", copy: "Land survey, excavation, grading and civil groundwork engineered for the soil you actually have." },
  { icon: Building2, title: "Structural & RCC Framing", copy: "Columns, beams and slabs detailed for load, seismic zone and a fifty-year service life." },
  { icon: Wrench, title: "MEP Coordination", copy: "Electrical, plumbing and HVAC routed before the walls close, so nothing gets chased later." },
  { icon: PencilRuler, title: "Turnkey Construction Management", copy: "One schedule, one site office, one point of accountability from permit to possession." },
];

const SERVICES_DESIGN = [
  { icon: Ruler, title: "Space Planning & Design", copy: "Layouts drawn around how the space is actually used, not how it looks in a render." },
  { icon: Sofa, title: "Custom Millwork & Furniture", copy: "Joinery, wardrobes and fixed furniture built to the room, not ordered from a catalogue." },
  { icon: Lightbulb, title: "Lighting & Materials Curation", copy: "Layered lighting plans and material palettes sourced, sampled and approved before install." },
  { icon: Palette, title: "Full Interior Fit-Out", copy: "Flooring to final styling — a single crew carries the space from shell to move-in ready." },
];

const PROCESS = [
  { n: "01", title: "Survey & Brief", copy: "We walk the site, take the client through requirements, and write down what success looks like." },
  { n: "02", title: "Design & Engineering", copy: "Architectural drawings, structural calculations and interior concepts developed in parallel." },
  { n: "03", title: "Construction", copy: "Foundation to finishing works, run against a published schedule with weekly site reports." },
  { n: "04", title: "Interior Fit-Out", copy: "Millwork, lighting, flooring and furnishing installed by the same team that built the shell." },
  { n: "05", title: "Handover & Aftercare", copy: "Snag list closed out, documentation handed over, twelve-month defect-liability support." },
];

const STATS = [
  { label: "Years Practising", value: "18" },
  { label: "Projects Delivered", value: "246" },
  { label: "Sq. Ft. Built", value: "3.1M" },
  { label: "Cities Served", value: "9" },
];

const TESTIMONIALS = [
  { quote: "They handed the site over on the date printed in the original contract. In this industry that alone is worth writing about.", name: "R. Kapoor", role: "Director, Northbank Developers" },
  { quote: "Our showroom went from bare shell to opening day with the same crew end to end. No handoffs, no lost context.", name: "S. Bhalla", role: "Founder, Ferro & Co." },
  { quote: "The structural team and the interior team actually talk to each other before the drawings are final. That's rarer than it should be.", name: "A. Mehta", role: "Whitepine Residences, Owners' Committee" },
];

function useReveal() {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setShown(true); obs.disconnect(); } },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, shown];
}

function Reveal({ children, delay = 0, className = "" }) {
  const [ref, shown] = useReveal();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function SectionTag({ children, tone = "blueprint" }) {
  const color = tone === "blueprint" ? "var(--blueprint)" : "var(--brass)";
  return (
    <div className="flex items-center gap-3 mb-4">
      <span style={{ width: 28, height: 2, background: color }} />
      <span className="ff-body text-xs tracking-[0.25em] uppercase" style={{ color }}>
        {children}
      </span>
    </div>
  );
}

function ProjectThumb({ pattern, tag }) {
  const isGrid = pattern === "grid";
  return (
    <div
      className="w-full h-full relative overflow-hidden"
      style={{
        background: isGrid
          ? "linear-gradient(135deg, #223A4F 0%, #2E4B66 100%)"
          : "linear-gradient(135deg, #C9A876 0%, #AD8452 100%)",
      }}
    >
      {isGrid ? (
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, rgba(255,255,255,0.14) 0px, rgba(255,255,255,0.14) 1px, transparent 1px, transparent 24px), repeating-linear-gradient(90deg, rgba(255,255,255,0.14) 0px, rgba(255,255,255,0.14) 1px, transparent 1px, transparent 24px)",
          }}
        />
      ) : (
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, rgba(28,30,31,0.10) 0px, rgba(28,30,31,0.10) 2px, transparent 2px, transparent 16px)",
          }}
        />
      )}
      <span
        className="ff-body absolute top-3 left-3 text-[10px] tracking-[0.2em] uppercase px-2 py-1"
        style={{ background: "rgba(250,248,244,0.92)", color: "#1C1E1F" }}
      >
        {tag}
      </span>
    </div>
  );
}

export default function FutureInfraSite() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", type: "Construction", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email) return;
    setSent(true);
  };

  return (
    <div className="ff-body" style={{ background: "var(--paper)", color: "var(--graphite)" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@600;700;900&family=Fraunces:ital,wght@0,500;1,500&family=Inter:wght@400;500;600&display=swap');
        :root {
          --graphite: #1C1E1F;
          --concrete: #EDE9E1;
          --paper: #FAF8F4;
          --blueprint: #2E4B66;
          --brass: #AD8452;
        }
        .ff-display { font-family: 'Big Shoulders Display', sans-serif; }
        .ff-serif { font-family: 'Fraunces', serif; }
        .ff-body { font-family: 'Inter', sans-serif; }
        .bg-graphite { background-color: var(--graphite); }
        .bg-concrete { background-color: var(--concrete); }
        .bg-paper { background-color: var(--paper); }
        .bg-blueprint { background-color: var(--blueprint); }
        .bg-brass { background-color: var(--brass); }
        .text-graphite { color: var(--graphite); }
        .text-concrete { color: var(--concrete); }
        .text-paper { color: var(--paper); }
        .text-blueprint { color: var(--blueprint); }
        .text-brass { color: var(--brass); }
        .border-brass { border-color: var(--brass); }
        .border-blueprint { border-color: var(--blueprint); }
        .seam-tick {
          background-image: repeating-linear-gradient(180deg, rgba(46,75,102,0.55) 0px, rgba(46,75,102,0.55) 2px, transparent 2px, transparent 18px);
        }
        .brass-fade {
          background: linear-gradient(180deg, rgba(173,132,82,0.05) 0%, rgba(173,132,82,0.55) 60%, rgba(173,132,82,0.9) 100%);
        }
        .card-hover { transition: transform 0.35s ease, box-shadow 0.35s ease; }
        .card-hover:hover { transform: translateY(-6px); box-shadow: 0 18px 40px rgba(28,30,31,0.16); }
        input, textarea, select { font-family: 'Inter', sans-serif; }
        input:focus, textarea:focus, select:focus { outline: 2px solid var(--brass); outline-offset: 2px; }
        a:focus-visible, button:focus-visible { outline: 2px solid var(--brass); outline-offset: 2px; }
        @media (prefers-reduced-motion: reduce) {
          * { animation: none !important; transition: none !important; }
        }
      `}</style>

      {/* NAV */}
      <header className="sticky top-0 z-50 w-full border-b border-black/[0.06] bg-paper/90 backdrop-blur-xl">
  <div className="max-w-7xl mx-auto px-6 lg:px-8">
    <div className="flex items-center justify-between h-[72px]">

      {/* Logo */}
      <a
        href="#home"
        className="group flex items-center gap-3"
      >
        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-blueprint text-paper shadow-lg shadow-blueprint/20 transition-all duration-300 group-hover:scale-105 group-hover:rotate-3">
          <Layers size={20} strokeWidth={2.2} />
        </div>

        <div className="flex flex-col leading-none">
          <span
            className="ff-display text-[21px] tracking-wide"
            style={{ letterSpacing: "0.04em" }}
          >
            FUTURE{" "}
            <span className="text-brass">
              INFRA
            </span>
          </span>

          <span className="text-[9px] tracking-[0.22em] text-black/40 mt-1 uppercase">
            Build Beyond Tomorrow
          </span>
        </div>
      </a>


      {/* Desktop Navigation */}
      <nav className="hidden lg:flex items-center">
        <div className="flex items-center gap-1 rounded-full border border-black/[0.06] bg-white/60 p-1.5 shadow-sm">
          {["Services", "Process", "Projects", "About", "Contact"].map(
            (item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="
                  relative px-4 py-2
                  text-sm ff-body
                  text-graphite/70
                  rounded-full
                  transition-all duration-300
                  hover:text-blueprint
                  hover:bg-blueprint/[0.06]
                "
              >
                {item}
              </a>
            )
          )}
        </div>
      </nav>


      {/* CTA */}
      <a
        href="#contact"
        className="
          hidden lg:inline-flex
          items-center gap-2
          ff-body text-sm font-medium
          px-5 py-2.5
          rounded-full
          bg-graphite text-paper
          shadow-lg shadow-black/10
          transition-all duration-300
          hover:bg-blueprint
          hover:-translate-y-0.5
          hover:shadow-xl
          active:translate-y-0
        "
      >
        Get a Quote

        <span className="flex items-center justify-center w-5 h-5 rounded-full bg-paper/10 transition-transform duration-300 group-hover:translate-x-1">
          <ArrowRight size={14} />
        </span>
      </a>


      {/* Mobile Menu Button */}
      <button
        className="
          lg:hidden
          flex items-center justify-center
          w-11 h-11
          rounded-xl
          border border-black/[0.08]
          bg-white
          shadow-sm
          transition-all duration-300
          hover:bg-blueprint
          hover:text-paper
        "
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        {menuOpen ? (
          <X size={21} />
        ) : (
          <Menu size={21} />
        )}
      </button>

    </div>
  </div>


  {/* Mobile Navigation */}
  {menuOpen && (
    <div className="lg:hidden border-t border-black/[0.06] bg-paper/95 backdrop-blur-xl">
      <div className="px-6 py-6 flex flex-col gap-2">

        {["Services", "Process", "Projects", "About", "Contact"].map(
          (item, index) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className="
                group flex items-center justify-between
                px-4 py-3.5
                rounded-xl
                ff-body text-sm
                text-graphite/80
                transition-all duration-300
                hover:bg-blueprint/[0.07]
                hover:text-blueprint
              "
            >
              <span>
                0{index + 1}. {item}
              </span>

              <ArrowRight
                size={16}
                className="
                  opacity-0
                  -translate-x-2
                  transition-all duration-300
                  group-hover:opacity-100
                  group-hover:translate-x-0
                "
              />
            </a>
          )
        )}

        <a
          href="#contact"
          onClick={() => setMenuOpen(false)}
          className="
            mt-3
            flex items-center justify-center gap-2
            px-5 py-3.5
            rounded-xl
            bg-graphite
            text-paper
            ff-body text-sm font-medium
            transition-all duration-300
            hover:bg-blueprint
          "
        >
          Get a Quote
          <ArrowRight size={16} />
        </a>

      </div>
    </div>
  )}
</header>

      {/* HERO */}
      <section className="relative overflow-hidden bg-paper">

  {/* ================= BACKGROUND DESIGN ================= */}

  {/* Soft architectural grid */}
  <div
    className="
      absolute inset-0 opacity-[0.035]
      pointer-events-none
      bg-[linear-gradient(to_right,#1C1E1F_1px,transparent_1px),linear-gradient(to_bottom,#1C1E1F_1px,transparent_1px)]
      bg-[size:70px_70px]
    "
  />

  {/* Large decorative circle */}
  <div
    className="
      absolute -top-32 -right-32
      w-[420px] h-[420px]
      rounded-full
      border border-brass/20
      pointer-events-none
    "
  />

  <div
    className="
      absolute -top-20 -right-20
      w-[300px] h-[300px]
      rounded-full
      border border-graphite/[0.06]
      pointer-events-none
    "
  />


  {/* ================= HERO CONTENT ================= */}

  <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-20 pb-20 md:pt-28 md:pb-28">

    {/* Top Label */}
    <Reveal>
      <div className="flex items-center gap-4 mb-8">

        <span className="w-10 h-px bg-brass" />

        <p className="ff-body text-[10px] md:text-xs tracking-[0.28em] uppercase text-brass">
          Construction & Interior Design
        </p>

        <span className="hidden sm:block text-[10px] tracking-[0.18em] uppercase text-graphite/35">
          Est. 2026
        </span>

      </div>
    </Reveal>


    {/* ================= MAIN HEADING ================= */}

    <div className="relative">

      <Reveal delay={80}>
        <h1
          className="
            ff-display
            uppercase
            leading-[0.78]
            tracking-[-0.04em]
            relative z-10
          "
          style={{
            fontSize: "clamp(4.5rem, 12vw, 10.5rem)",
          }}
        >

          {/* BUILD */}
          <span className="block text-graphite">
            BUILD
          </span>


          {/* DESIGN ROW */}
          <div className="relative">

            <span
              className="
                block
                text-transparent
                select-none
              "
              style={{
                WebkitTextStroke: "1.5px #1C1E1F",
              }}
            >
              DESIGN
            </span>


            {/* Brass architectural line */}
            <span
              className="
                absolute
                left-[42%]
                top-[52%]
                -translate-y-1/2
                w-[28%]
                h-[3px]
                bg-brass
              "
            />

          </div>

        </h1>
      </Reveal>


      {/* Vertical architectural marker */}
      <div
        className="
          hidden lg:flex
          absolute
          right-[8%]
          top-4
          bottom-4
          flex-col
          items-center
          gap-4
        "
      >

        <span className="text-[9px] tracking-[0.3em] uppercase text-graphite/40 [writing-mode:vertical-rl] rotate-180">
          Future Infrastructure
        </span>

        <span className="w-px flex-1 bg-graphite/15" />

        <span className="w-2 h-2 bg-brass rotate-45" />

      </div>

    </div>


    {/* ================= CONTENT AREA ================= */}

    <div className="relative mt-14 grid lg:grid-cols-[1.3fr_0.7fr] gap-12 lg:gap-20 items-end">


      {/* Description */}
      <Reveal delay={160}>

        <div>

          <p className="ff-serif italic max-w-2xl text-xl md:text-2xl leading-relaxed text-graphite/75">

            From the first line on the blueprint to the final detail
            inside your space — we manage construction and interior
            design as one seamless process.

          </p>


          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mt-10">


            {/* Primary Button */}
            <a
              href="#contact"
              className="
                group
                relative
                inline-flex
                items-center
                gap-5
                px-7 py-4
                overflow-hidden
                bg-graphite
                text-paper
                ff-body
                text-[11px]
                uppercase
                tracking-[0.15em]
                transition-all
                duration-500
                hover:-translate-y-1
                hover:shadow-[0_15px_35px_rgba(0,0,0,0.18)]
              "
            >

              <span className="relative z-10">
                Start Your Project
              </span>

              <span
                className="
                  relative z-10
                  w-7 h-7
                  flex items-center justify-center
                  border border-paper/20
                  transition-all duration-500
                  group-hover:bg-brass
                  group-hover:border-brass
                  group-hover:rotate-[-45deg]
                "
              >
                <ArrowUpRight size={15} />
              </span>

              {/* Hover background */}
              <span
                className="
                  absolute
                  inset-0
                  bg-blueprint
                  translate-y-full
                  transition-transform
                  duration-500
                  group-hover:translate-y-0
                "
              />

            </a>


            {/* Secondary Button */}
            <a
              href="#projects"
              className="
                group
                inline-flex
                items-center
                gap-3
                px-7 py-4
                border
                border-graphite/20
                ff-body
                text-[11px]
                uppercase
                tracking-[0.15em]
                text-graphite
                transition-all
                duration-300
                hover:border-graphite
                hover:bg-graphite
                hover:text-paper
              "
            >

              View Selected Work

              <ArrowRight
                size={15}
                className="
                  transition-transform
                  duration-300
                  group-hover:translate-x-1
                "
              />

            </a>

          </div>

        </div>

      </Reveal>


      {/* Right Side Project Info */}
      <Reveal delay={240}>

        <div
          className="
            border-l
            border-graphite/15
            pl-6 md:pl-8
            pb-2
          "
        >

          <span className="text-[10px] uppercase tracking-[0.2em] text-brass">
            Our Approach
          </span>

          <p className="mt-4 text-sm leading-7 text-graphite/60 max-w-xs">
            One experienced team. One streamlined process.
            From planning and construction to interiors
            and final handover.
          </p>


          <div className="mt-7 flex items-center gap-3">

            <div className="w-8 h-px bg-brass" />

            <span className="text-[10px] tracking-[0.15em] uppercase text-graphite/45">
              End-to-End Execution
            </span>

          </div>

        </div>

      </Reveal>

    </div>

  </div>



  {/* ================= PREMIUM STATS ================= */}

  <Reveal delay={100}>

    <div className="relative border-t border-graphite/10 bg-concrete/60">

      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="grid grid-cols-2 md:grid-cols-4">

          {STATS.map((s, i) => (

            <div
              key={s.label}
              className="
                group
                relative
                py-9 md:py-11
                px-5 md:px-8
                transition-colors
                duration-500
                hover:bg-paper
              "
            >

              {/* Border */}
              {i !== STATS.length - 1 && (
                <div className="absolute right-0 top-7 bottom-7 w-px bg-graphite/10 hidden md:block" />
              )}


              {/* Number */}
              <div
                className="
                  ff-display
                  text-5xl md:text-6xl
                  leading-none
                  text-blueprint
                  transition-transform
                  duration-500
                  group-hover:-translate-y-1
                "
              >
                {s.value}
              </div>


              {/* Accent */}
              <div className="w-8 h-[2px] bg-brass mt-5 transition-all duration-500 group-hover:w-14" />


              {/* Label */}
              <div className="ff-body text-[10px] md:text-[11px] tracking-[0.16em] uppercase mt-3 text-graphite/60">
                {s.label}
              </div>

            </div>

          ))}

        </div>

      </div>

    </div>

  </Reveal>

</section>

      {/* SERVICES */}
      {/* ================= SERVICES ================= */}

<section
  id="services"
  className="relative overflow-hidden bg-paper py-24 md:py-32"
>
  {/* ================= ANIMATED BACKGROUND ================= */}

  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    {/* Moving blueprint grid */}
    <div className="absolute inset-0 premium-grid" />

    {/* Floating blueprint glow */}
    <div
      className="
        absolute
        top-[10%]
        left-[5%]
        w-[350px]
        h-[350px]
        rounded-full
        bg-blueprint/10
        blur-[120px]
        animate-floatGlow
      "
    />

    {/* Floating brass glow */}
    <div
      className="
        absolute
        bottom-[5%]
        right-[5%]
        w-[320px]
        h-[320px]
        rounded-full
        bg-brass/10
        blur-[120px]
        animate-floatGlowSlow
      "
    />

    {/* Animated vertical lines */}
    <div
      className="
        absolute
        left-[15%]
        top-0
        w-px
        h-full
        bg-gradient-to-b
        from-transparent
        via-brass/30
        to-transparent
        animate-lineMove
      "
    />

    <div
      className="
        absolute
        right-[20%]
        top-0
        w-px
        h-full
        bg-gradient-to-b
        from-transparent
        via-blueprint/25
        to-transparent
        animate-lineMoveSlow
      "
    />

    {/* Floating architectural square */}
    <div
      className="
        absolute
        top-[18%]
        right-[8%]
        w-32
        h-32
        border
        border-brass/20
        rotate-45
        animate-rotateSlow
      "
    />

    {/* Small floating square */}
    <div
      className="
        absolute
        bottom-[15%]
        left-[8%]
        w-20
        h-20
        border
        border-blueprint/20
        animate-floatShape
      "
    />
  </div>


  {/* ================= CONTENT ================= */}

  <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">


    {/* ================= SECTION HEADER ================= */}

    <Reveal>
      <div className="grid lg:grid-cols-[0.7fr_1.3fr] gap-8 lg:gap-16 items-end mb-16 md:mb-20">

        <div>
          <SectionTag tone="blueprint">
            What We Deliver
          </SectionTag>

          <div className="flex items-center gap-3 mt-5">
            <span className="w-10 h-px bg-brass" />

            <span className="ff-body text-[10px] uppercase tracking-[0.22em] text-graphite/40">
              End-to-End Execution
            </span>
          </div>
        </div>


        <div>
          <h2
            className="
              ff-display
              text-5xl
              md:text-6xl
              lg:text-7xl
              uppercase
              leading-[0.9]
              tracking-[-0.03em]
            "
          >
            Two disciplines.

            <span className="block mt-2 text-brass">
              One vision.
            </span>
          </h2>

          <p className="ff-body text-sm md:text-base leading-7 text-graphite/60 max-w-xl mt-7">
            From structural foundations to the smallest interior detail,
            our team takes responsibility for the complete journey.
          </p>
        </div>

      </div>
    </Reveal>


    {/* ================= SERVICES PANELS ================= */}

    <div className="grid lg:grid-cols-2 border border-graphite/10">


      {/* ================= CONSTRUCTION ================= */}

      <div
        className="
          group
          relative
          overflow-hidden
          bg-paper/80
          backdrop-blur-sm
          p-8
          sm:p-10
          md:p-14
          border-b
          lg:border-b-0
          lg:border-r
          border-graphite/10
        "
      >

        {/* Large Background Number */}

        <div
          className="
            absolute
            -top-12
            -right-4
            ff-display
            text-[14rem]
            leading-none
            text-graphite/[0.035]
            pointer-events-none
            transition-transform
            duration-700
            group-hover:translate-x-4
          "
        >
          01
        </div>


        {/* Top */}

        <div className="relative flex items-start justify-between mb-14">

          <div>
            <div className="flex items-center gap-4">

              <div
                className="
                  w-12
                  h-12
                  flex
                  items-center
                  justify-center
                  bg-blueprint
                  text-paper
                  transition-all
                  duration-500
                  group-hover:-translate-y-1
                  group-hover:shadow-xl
                "
              >
                <HardHat size={21} strokeWidth={1.8} />
              </div>


              <div>
                <span className="text-[10px] tracking-[0.22em] uppercase text-graphite/40">
                  Discipline 01
                </span>

                <h3 className="ff-display text-3xl md:text-4xl uppercase text-blueprint mt-1">
                  Construction
                </h3>
              </div>

            </div>
          </div>


          <span className="hidden sm:block ff-display text-sm text-brass">
            / BUILD
          </span>

        </div>


        {/* Construction Services */}

        <div className="relative">

          {SERVICES_BUILD.map((s, i) => (

            <Reveal key={s.title} delay={i * 70}>

              <div
                className="
                  group/item
                  grid
                  grid-cols-[32px_1fr_auto]
                  gap-4
                  py-6
                  border-t
                  border-graphite/10
                  transition-all
                  duration-300
                  hover:pl-3
                "
              >

                <span className="ff-body text-[10px] tracking-widest text-brass pt-1">
                  0{i + 1}
                </span>


                <div>

                  <div className="flex items-center gap-3">

                    <s.icon
                      size={17}
                      className="
                        text-blueprint
                        transition-transform
                        duration-300
                        group-hover/item:scale-110
                      "
                    />

                    <h4 className="ff-body font-semibold text-sm uppercase tracking-[0.05em]">
                      {s.title}
                    </h4>

                  </div>


                  <p className="ff-body text-sm text-graphite/60 leading-7 mt-3 max-w-md">
                    {s.copy}
                  </p>

                </div>


                <ArrowUpRight
                  size={17}
                  className="
                    mt-1
                    text-graphite/30
                    transition-all
                    duration-300
                    group-hover/item:text-brass
                    group-hover/item:-translate-y-1
                    group-hover/item:translate-x-1
                  "
                />

              </div>

            </Reveal>

          ))}

        </div>


        {/* Footer */}

        <div className="relative mt-10 pt-7 border-t border-graphite/10">

          <a
            href="#contact"
            className="
              group/link
              inline-flex
              items-center
              gap-4
              ff-body
              text-[11px]
              uppercase
              tracking-[0.18em]
              text-blueprint
            "
          >
            Discuss Your Construction Project

            <span className="w-8 h-px bg-blueprint transition-all duration-300 group-hover/link:w-14" />

          </a>

        </div>

      </div>



      {/* ================= INTERIOR DESIGN ================= */}

      <div
        className="
          group
          relative
          overflow-hidden
          bg-concrete/80
          backdrop-blur-sm
          p-8
          sm:p-10
          md:p-14
        "
      >

        {/* Large Background Number */}

        <div
          className="
            absolute
            -top-12
            -right-4
            ff-display
            text-[14rem]
            leading-none
            text-brass/[0.06]
            pointer-events-none
            transition-transform
            duration-700
            group-hover:translate-x-4
          "
        >
          02
        </div>


        {/* Top */}

        <div className="relative flex items-start justify-between mb-14">

          <div>

            <div className="flex items-center gap-4">

              <div
                className="
                  w-12
                  h-12
                  flex
                  items-center
                  justify-center
                  bg-brass
                  text-paper
                  transition-all
                  duration-500
                  group-hover:-translate-y-1
                  group-hover:shadow-xl
                "
              >
                <Sofa size={21} strokeWidth={1.8} />
              </div>


              <div>

                <span className="text-[10px] tracking-[0.22em] uppercase text-graphite/40">
                  Discipline 02
                </span>

                <h3 className="ff-display text-3xl md:text-4xl uppercase text-brass mt-1">
                  Interior Design
                </h3>

              </div>

            </div>

          </div>


          <span className="hidden sm:block ff-display text-sm text-blueprint">
            / DESIGN
          </span>

        </div>


        {/* Interior Services */}

        <div className="relative">

          {SERVICES_DESIGN.map((s, i) => (

            <Reveal key={s.title} delay={i * 70}>

              <div
                className="
                  group/item
                  grid
                  grid-cols-[32px_1fr_auto]
                  gap-4
                  py-6
                  border-t
                  border-graphite/10
                  transition-all
                  duration-300
                  hover:pl-3
                "
              >

                <span className="ff-body text-[10px] tracking-widest text-blueprint pt-1">
                  0{i + 1}
                </span>


                <div>

                  <div className="flex items-center gap-3">

                    <s.icon
                      size={17}
                      className="
                        text-brass
                        transition-transform
                        duration-300
                        group-hover/item:scale-110
                      "
                    />

                    <h4 className="ff-body font-semibold text-sm uppercase tracking-[0.05em]">
                      {s.title}
                    </h4>

                  </div>


                  <p className="ff-body text-sm text-graphite/60 leading-7 mt-3 max-w-md">
                    {s.copy}
                  </p>

                </div>


                <ArrowUpRight
                  size={17}
                  className="
                    mt-1
                    text-graphite/30
                    transition-all
                    duration-300
                    group-hover/item:text-blueprint
                    group-hover/item:-translate-y-1
                    group-hover/item:translate-x-1
                  "
                />

              </div>

            </Reveal>

          ))}

        </div>


        {/* Footer */}

        <div className="relative mt-10 pt-7 border-t border-graphite/10">

          <a
            href="#contact"
            className="
              group/link
              inline-flex
              items-center
              gap-4
              ff-body
              text-[11px]
              uppercase
              tracking-[0.18em]
              text-brass
            "
          >
            Discuss Your Interior Project

            <span className="w-8 h-px bg-brass transition-all duration-300 group-hover/link:w-14" />

          </a>

        </div>

      </div>

    </div>

  </div>

</section>



{/* ================= PROCESS ================= */}

<section
  id="process"
  className="relative overflow-hidden bg-graphite text-paper py-24 md:py-32"
>

  {/* ================= ANIMATED DARK BACKGROUND ================= */}

  <div className="absolute inset-0 overflow-hidden pointer-events-none">

    {/* Moving dark grid */}

    <div className="absolute inset-0 dark-grid" />


    {/* Animated Brass Glow */}

    <div
      className="
        absolute
        top-[10%]
        left-[10%]
        w-[420px]
        h-[420px]
        rounded-full
        bg-brass/10
        blur-[150px]
        animate-darkGlow
      "
    />


    {/* Animated Blueprint Glow */}

    <div
      className="
        absolute
        bottom-[0%]
        right-[5%]
        w-[380px]
        h-[380px]
        rounded-full
        bg-blueprint/20
        blur-[150px]
        animate-darkGlowReverse
      "
    />


    {/* Moving Light Lines */}

    <div
      className="
        absolute
        top-0
        left-[25%]
        h-full
        w-px
        bg-gradient-to-b
        from-transparent
        via-brass/40
        to-transparent
        animate-lineMove
      "
    />

    <div
      className="
        absolute
        top-0
        right-[20%]
        h-full
        w-px
        bg-gradient-to-b
        from-transparent
        via-paper/15
        to-transparent
        animate-lineMoveSlow
      "
    />

  </div>


  {/* ================= CONTENT ================= */}

  <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">


    {/* ================= PROCESS HEADER ================= */}

    <Reveal>

      <div className="grid lg:grid-cols-[0.7fr_1.3fr] gap-8 lg:gap-16 mb-20 md:mb-24">

        <div>

          <SectionTag tone="brass">
            How A Project Runs
          </SectionTag>


          <div className="mt-7 flex items-center gap-4">

            <span className="w-10 h-px bg-brass" />

            <span className="text-[10px] uppercase tracking-[0.22em] text-paper/40">
              Clear. Controlled. Accountable.
            </span>

          </div>

        </div>


        <div>

          <h2
            className="
              ff-display
              text-5xl
              md:text-6xl
              lg:text-7xl
              uppercase
              leading-[0.9]
              tracking-[-0.03em]
            "
          >
            Five stages.

            <span className="block mt-2 text-brass">
              One direction.
            </span>

          </h2>


          <p className="ff-body text-sm md:text-base leading-7 text-paper/55 max-w-xl mt-8">

            Every project follows a clearly defined path —
            from the first site conversation to final handover.

          </p>

        </div>

      </div>

    </Reveal>



    {/* ================= PROCESS TIMELINE ================= */}

    <div className="relative">


      {/* Horizontal Timeline */}

      <div
        className="
          hidden
          md:block
          absolute
          top-[46px]
          left-0
          right-0
          h-px
          bg-paper/15
        "
      />

      <div
        className="
          hidden
          md:block
          absolute
          top-[46px]
          left-0
          w-full
          h-px
          bg-gradient-to-r
          from-brass/80
          via-brass/30
          to-transparent
        "
      />


      <div className="grid md:grid-cols-5 gap-10 md:gap-5">


        {PROCESS.map((p, i) => (

          <Reveal key={p.n} delay={i * 100}>

            <div
              className="
                group
                relative
                md:min-h-[300px]
              "
            >


              {/* Timeline Number */}

              <div
                className="
                  relative
                  z-10
                  w-[92px]
                  h-[92px]
                  flex
                  items-center
                  justify-center
                  bg-graphite
                  border
                  border-paper/15
                  transition-all
                  duration-500
                  group-hover:border-brass
                  group-hover:-translate-y-2
                  group-hover:shadow-[0_15px_40px_rgba(0,0,0,0.35)]
                "
              >

                <span className="ff-display text-4xl text-brass">
                  {p.n}
                </span>

              </div>


              {/* Content */}

              <div className="mt-9 pr-3">

                <div className="flex items-center gap-3 mb-4">

                  <span className="w-7 h-px bg-brass transition-all duration-300 group-hover:w-12" />

                  <span className="text-[9px] tracking-[0.2em] uppercase text-paper/35">
                    Stage {i + 1}
                  </span>

                </div>


                <h3 className="ff-display text-xl uppercase tracking-wide text-paper">
                  {p.title}
                </h3>


                <p className="ff-body text-sm leading-7 text-paper/55 mt-4">
                  {p.copy}
                </p>

              </div>


              {/* Bottom Hover Line */}

              <div
                className="
                  absolute
                  left-0
                  bottom-0
                  w-0
                  h-[2px]
                  bg-brass
                  transition-all
                  duration-500
                  group-hover:w-full
                "
              />

            </div>

          </Reveal>

        ))}

      </div>

    </div>



    {/* ================= PROCESS FOOTER ================= */}

    <Reveal delay={500}>

      <div
        className="
          mt-20
          md:mt-24
          pt-8
          border-t
          border-paper/10
          flex
          flex-col
          md:flex-row
          md:items-center
          md:justify-between
          gap-6
        "
      >

        <p className="ff-serif italic text-lg text-paper/65">
          No surprises. No disconnected teams. Just one accountable process.
        </p>


        <a
          href="#contact"
          className="
            group
            inline-flex
            items-center
            gap-4
            ff-body
            text-[11px]
            uppercase
            tracking-[0.18em]
            text-brass
          "
        >

          Start Your Project


          <span
            className="
              flex
              items-center
              justify-center
              w-9
              h-9
              border
              border-brass/40
              transition-all
              duration-300
              group-hover:bg-brass
              group-hover:text-graphite
              group-hover:rotate-[-45deg]
            "
          >
            <ArrowUpRight size={16} />
          </span>

        </a>

      </div>

    </Reveal>

  </div>

</section>

      {/* PROJECTS */}
      <section id="projects" className="max-w-6xl mx-auto px-6 py-20 md:py-28">
        <Reveal>
          <SectionTag tone="blueprint">Selected Work</SectionTag>
          <h2 className="ff-display text-4xl md:text-5xl uppercase max-w-2xl mb-14">
            From site plan to snag list
          </h2>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.name} delay={i * 60}>
              <div className="card-hover bg-paper border" style={{ borderColor: "rgba(28,30,31,0.12)" }}>
                <div className="h-44">
                  <ProjectThumb pattern={p.pattern} tag={p.tag} />
                </div>
                <div className="p-5">
                  <h3 className="ff-body font-semibold text-base mb-1">{p.name}</h3>
                  <p className="ff-body text-sm text-graphite/60 flex items-center gap-1">
                    <MapPin size={13} /> {p.place}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="bg-concrete py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">
          <Reveal>
            <SectionTag tone="brass">About The Studio</SectionTag>
            <h2 className="ff-display text-4xl md:text-5xl uppercase mb-6">
              Founded on-site, <span className="text-brass">not in a boardroom</span>
            </h2>
            <p className="ff-body text-graphite/75 leading-relaxed mb-4">
              Future Infra started as a civil contracting crew in 2007. Clients kept asking the same
              question at handover: <em className="ff-serif italic">"who's doing the interiors?"</em> We
              stopped answering with a referral and built that team ourselves.
            </p>
            <p className="ff-body text-graphite/75 leading-relaxed">
              Today the same project manager who signs off your structural inspection also signs off
              your furniture install — because it's easier to keep a promise when one team is
              holding it.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-graphite text-paper p-6 aspect-square flex flex-col justify-end">
                <Hammer size={22} className="text-brass mb-3" />
                <p className="ff-body text-sm">Licensed structural &amp; civil contracting since 2007</p>
              </div>
              <div className="bg-blueprint text-paper p-6 aspect-square flex flex-col justify-end mt-8">
                <PencilRuler size={22} className="text-paper mb-3" />
                <p className="ff-body text-sm">In-house design team, no outsourced drawings</p>
              </div>
              <div className="bg-brass text-graphite p-6 aspect-square flex flex-col justify-end -mt-8">
                <Palette size={22} className="mb-3" />
                <p className="ff-body text-sm">Material library of 400+ sampled finishes</p>
              </div>
              <div className="bg-paper border border-graphite p-6 aspect-square flex flex-col justify-end">
                <Building2 size={22} className="text-blueprint mb-3" />
                <p className="ff-body text-sm">Residential, commercial &amp; industrial delivery</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="max-w-6xl mx-auto px-6 py-20 md:py-28">
        <Reveal>
          <SectionTag tone="blueprint">Client Notes</SectionTag>
          <h2 className="ff-display text-4xl md:text-5xl uppercase max-w-2xl mb-14">
            What handover day sounds like
          </h2>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 80}>
              <div className="bg-paper border p-6 h-full flex flex-col" style={{ borderColor: "rgba(28,30,31,0.12)" }}>
                <p className="ff-serif italic text-graphite/85 leading-relaxed mb-6">"{t.quote}"</p>
                <div className="mt-auto pt-4 border-t" style={{ borderColor: "rgba(28,30,31,0.1)" }}>
                  <p className="ff-body text-sm font-semibold">{t.name}</p>
                  <p className="ff-body text-xs text-graphite/60">{t.role}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-graphite text-paper py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-14">
          <Reveal>
            <SectionTag tone="brass">Start A Project</SectionTag>
            <h2 className="ff-display text-4xl md:text-5xl uppercase mb-6">
              Tell us what you're building
            </h2>
            <p className="ff-body text-paper/70 leading-relaxed mb-8 max-w-md">
              Send a few lines about the site, the space, or the problem you're solving.
              We reply within one business day with next steps and, where useful, a site visit date.
            </p>
            <div className="flex flex-col gap-4 ff-body text-sm">
              <a href="tel:+911615550142" className="flex items-center gap-3 hover:text-brass transition-colors">
                <Phone size={16} /> +91 9915190908, +91 8264847184
              </a>
              <a href="mailto:studio@futureinfra.in" className="flex items-center gap-3 hover:text-brass transition-colors">
                <Mail size={16} /> studio@futureinfra.in
              </a>
              <span className="flex items-center gap-3 text-paper/70">
                <MapPin size={16} />  629 Block D & E CCC VIP Road Zirakpur, Punjab
              </span>
            </div>
          </Reveal>

          <Reveal delay={100}>
            {sent ? (
              <div className="border border-brass p-8 h-full flex flex-col justify-center">
                <p className="ff-display text-2xl uppercase text-brass mb-2">Message received</p>
                <p className="ff-body text-paper/75 text-sm">
                  Thanks, {form.name.split(" ")[0] || "there"}. Someone from the studio will reply to{" "}
                  {form.email} within one business day.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <label className="ff-body text-xs tracking-[0.15em] uppercase text-paper/60 block mb-1.5">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-transparent border border-paper/30 px-4 py-3 text-sm text-paper placeholder:text-paper/40"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className="ff-body text-xs tracking-[0.15em] uppercase text-paper/60 block mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-transparent border border-paper/30 px-4 py-3 text-sm text-paper placeholder:text-paper/40"
                    placeholder="you@company.com"
                  />
                </div>
                <div>
                  <label className="ff-body text-xs tracking-[0.15em] uppercase text-paper/60 block mb-1.5">
                    Project Type
                  </label>
                  <select
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value })}
                    className="w-full bg-transparent border border-paper/30 px-4 py-3 text-sm text-paper"
                  >
                    <option className="text-graphite">Construction</option>
                    <option className="text-graphite">Interior Design</option>
                    <option className="text-graphite">Turnkey (Both)</option>
                  </select>
                </div>
                <div>
                  <label className="ff-body text-xs tracking-[0.15em] uppercase text-paper/60 block mb-1.5">
                    Project Details
                  </label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-transparent border border-paper/30 px-4 py-3 text-sm text-paper placeholder:text-paper/40 resize-none"
                    placeholder="Site location, approximate size, timeline..."
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 bg-brass text-graphite ff-body text-sm font-semibold px-6 py-3 mt-2 hover:bg-paper transition-colors"
                >
                  Send Message <ArrowRight size={16} />
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-paper py-10 border-t" style={{ borderColor: "rgba(28,30,31,0.12)" }}>
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Layers size={18} className="text-blueprint" />
            <span className="ff-display text-base tracking-wide">
              FUTURE <span className="text-brass">INFRA</span>
            </span>
          </div>
          <p className="ff-body text-xs text-graphite/55">
            © {new Date().getFullYear()} Future Infra Pvt. Ltd. Construction &amp; Interior Design, Ludhiana.
          </p>
        </div>
      </footer>
    </div>
  );
}
