import { useState } from "react";

const styles = `
.nexamed-root{
  --bg:#F6F7F4; --bg-alt:#ECEEE8; --paper:#FFFFFF; --ink:#16231F; --ink-soft:#46524C;
  --teal:#123A3D; --teal-deep:#0B2426; --brass:#B08D57; --brass-soft:#D9C39B;
  --sage:#6C8478; --line:#D8DCD2; --good:#2F6B4F; --bad:#9A3E32;
  --display:'Fraunces', serif; --body:'IBM Plex Sans', sans-serif; --mono:'IBM Plex Mono', monospace;
  background:var(--bg); color:var(--ink); font-family:var(--body); line-height:1.55;
}
.nexamed-root *{box-sizing:border-box;}
.nexamed-root a{color:inherit;}
.nexamed-root img{max-width:100%; display:block;}
.nexamed-root .wrap{max-width:1180px; margin:0 auto; padding:0 32px;}
@media (max-width:640px){ .nexamed-root .wrap{padding:0 20px;} }

/* NAV */
.nexamed-root header.site{position:sticky; top:0; z-index:50; background:rgba(246,247,244,0.92); backdrop-filter:blur(6px); border-bottom:1px solid var(--line);}
.nexamed-root .nav{display:flex; align-items:center; justify-content:space-between; padding:18px 0; position:relative;}
.nexamed-root .brand{display:flex; align-items:center; gap:10px; font-family:var(--display); font-weight:600; font-size:1.25rem; letter-spacing:0.01em;}
.nexamed-root .brand .mark{width:34px; height:34px; border-radius:50%; background:var(--teal); display:flex; align-items:center; justify-content:center; color:var(--brass-soft); font-family:var(--display); font-size:0.95rem; font-weight:700; flex:none;}
.nexamed-root nav.links{display:flex; gap:28px; font-size:0.92rem; font-weight:500;}
.nexamed-root nav.links a{text-decoration:none; color:var(--ink-soft); border-bottom:1px solid transparent; padding-bottom:2px; transition:border-color .15s, color .15s; cursor:pointer;}
.nexamed-root nav.links a:hover{color:var(--teal); border-color:var(--brass);}
.nexamed-root .nav-cta{background:var(--teal); color:#fff; border:none; padding:10px 20px; border-radius:3px; font-size:0.88rem; font-weight:600; cursor:pointer; font-family:var(--body); letter-spacing:0.01em;}
.nexamed-root .nav-cta:hover{background:var(--teal-deep);}
.nexamed-root .menu-toggle{display:none; background:none; border:none; font-size:1.4rem; cursor:pointer; color:var(--teal);}
.nexamed-root .mobile-nav{display:none; flex-direction:column; gap:2px; padding:10px 0 18px;}
.nexamed-root .mobile-nav.open{display:flex;}
.nexamed-root .mobile-nav a{padding:10px 4px; text-decoration:none; color:var(--ink-soft); font-weight:500; border-top:1px solid var(--line); cursor:pointer;}
@media (max-width:820px){
  .nexamed-root nav.links{display:none;}
  .nexamed-root .menu-toggle{display:block;}
}

/* HERO */
.nexamed-root .hero{padding:88px 0 72px; position:relative; overflow:hidden;}
.nexamed-root .hero-grid{display:grid; grid-template-columns:1.15fr 0.85fr; gap:56px; align-items:center;}
@media (max-width:900px){ .nexamed-root .hero-grid{grid-template-columns:1fr;} }
.nexamed-root .eyebrow{font-family:var(--mono); font-size:0.78rem; letter-spacing:0.14em; text-transform:uppercase; color:var(--brass); display:flex; align-items:center; gap:10px; margin-bottom:18px;}
.nexamed-root .eyebrow::before{content:''; width:22px; height:1px; background:var(--brass);}
.nexamed-root h1{font-family:var(--display); font-weight:600; font-size:clamp(2.3rem, 4.2vw, 3.4rem); line-height:1.08; margin:0 0 22px; color:var(--teal-deep); letter-spacing:-0.01em;}
.nexamed-root h1 em{font-style:italic; color:var(--brass); font-weight:500;}
.nexamed-root .hero p.lede{font-size:1.12rem; color:var(--ink-soft); max-width:52ch; margin:0 0 30px;}
.nexamed-root .hero-ctas{display:flex; gap:14px; flex-wrap:wrap; margin-bottom:34px;}
.nexamed-root .btn-primary{background:var(--teal); color:#fff; padding:14px 26px; border-radius:3px; text-decoration:none; font-weight:600; font-size:0.95rem; display:inline-flex; align-items:center; gap:8px; border:1px solid var(--teal); transition:background .15s; cursor:pointer;}
.nexamed-root .btn-primary:hover{background:var(--teal-deep);}
.nexamed-root .btn-ghost{padding:14px 26px; border-radius:3px; border:1px solid var(--line); text-decoration:none; color:var(--ink); font-weight:600; font-size:0.95rem; background:var(--paper); transition:border-color .15s; cursor:pointer;}
.nexamed-root .btn-ghost:hover{border-color:var(--brass);}
.nexamed-root .trust-strip{display:flex; gap:26px; flex-wrap:wrap; font-family:var(--mono); font-size:0.78rem; color:var(--ink-soft);}
.nexamed-root .trust-strip span{display:flex; align-items:center; gap:6px;}
.nexamed-root .trust-strip .dot{width:6px; height:6px; border-radius:50%; background:var(--good);}

.nexamed-root .seal-card{background:var(--paper); border:1px solid var(--line); border-radius:6px; padding:34px; position:relative;}
.nexamed-root .seal-card::before{content:''; position:absolute; inset:10px; border:1px dashed var(--brass-soft); border-radius:4px; pointer-events:none;}
.nexamed-root .seal-top{display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:22px;}
.nexamed-root .seal-label{font-family:var(--mono); font-size:0.7rem; letter-spacing:0.1em; text-transform:uppercase; color:var(--sage);}
.nexamed-root .seal-ring{width:64px; height:64px; border-radius:50%; border:2px solid var(--brass); display:flex; align-items:center; justify-content:center; text-align:center; font-family:var(--display); font-size:0.62rem; line-height:1.15; color:var(--teal); font-weight:600; padding:6px;}
.nexamed-root .seal-row{display:flex; justify-content:space-between; padding:11px 0; border-top:1px solid var(--line); font-size:0.86rem;}
.nexamed-root .seal-row:first-of-type{border-top:none;}
.nexamed-root .seal-row .k{color:var(--ink-soft);}
.nexamed-root .seal-row .v{font-family:var(--mono); font-weight:500; color:var(--teal-deep);}
.nexamed-root .seal-status{margin-top:18px; padding:12px 14px; background:var(--bg-alt); border-radius:4px; font-family:var(--mono); font-size:0.76rem; color:var(--good); display:flex; align-items:center; gap:8px;}
.nexamed-root .seal-status .dot{width:6px; height:6px; border-radius:50%; background:var(--good);}

/* SECTION HEADERS */
.nexamed-root section{padding:78px 0;}
.nexamed-root .sec-head{max-width:640px; margin:0 0 48px;}
.nexamed-root .sec-eyebrow{font-family:var(--mono); font-size:0.75rem; letter-spacing:0.13em; text-transform:uppercase; color:var(--sage); margin-bottom:12px;}
.nexamed-root h2{font-family:var(--display); font-size:clamp(1.7rem,2.8vw,2.3rem); font-weight:600; color:var(--teal-deep); margin:0 0 14px; letter-spacing:-0.01em;}
.nexamed-root .sec-head p{color:var(--ink-soft); font-size:1.02rem; margin:0;}

/* LEDGER */
.nexamed-root .ledger{background:var(--teal-deep); color:#EFEFEA;}
.nexamed-root .ledger .sec-head p{color:#B9C6C2;}
.nexamed-root .ledger .sec-eyebrow{color:var(--brass-soft);}
.nexamed-root .ledger h2{color:#fff;}
.nexamed-root .ledger-card{background:var(--teal); border:1px solid rgba(255,255,255,0.12); border-radius:6px; overflow:hidden;}
.nexamed-root .ledger-cols{display:grid; grid-template-columns:1fr 1px 1fr;}
@media (max-width:760px){ .nexamed-root .ledger-cols{grid-template-columns:1fr;} }
.nexamed-root .ledger-divider{background:rgba(255,255,255,0.12);}
@media (max-width:760px){ .nexamed-root .ledger-divider{display:none;} }
.nexamed-root .ledger-col{padding:36px 34px;}
.nexamed-root .ledger-col h3{font-family:var(--display); font-size:1.15rem; font-weight:600; margin:0 0 20px; display:flex; align-items:center; gap:10px;}
.nexamed-root .ledger-col.do h3{color:#BFE3CE;}
.nexamed-root .ledger-col.dont h3{color:#E8B9AE;}
.nexamed-root .ledger-col ul{list-style:none; margin:0; padding:0;}
.nexamed-root .ledger-col li{display:flex; gap:12px; padding:9px 0; font-size:0.95rem; color:#E4E7E2; border-top:1px solid rgba(255,255,255,0.08);}
.nexamed-root .ledger-col li:first-child{border-top:none;}
.nexamed-root .ledger-col.do li::before{content:'✓'; color:var(--good); font-weight:700; flex:none;}
.nexamed-root .ledger-col.dont li::before{content:'✕'; color:#E38C7A; font-weight:700; flex:none;}
.nexamed-root .ledger-foot{padding:20px 34px; background:rgba(0,0,0,0.18); font-family:var(--mono); font-size:0.8rem; color:#C9D2CD; border-top:1px solid rgba(255,255,255,0.1);}

/* TIMELINE */
.nexamed-root .timeline{display:flex; flex-direction:column; gap:0;}
.nexamed-root .tl-item{display:grid; grid-template-columns:64px 1fr; gap:26px; position:relative; padding-bottom:44px;}
.nexamed-root .tl-item:last-child{padding-bottom:0;}
.nexamed-root .tl-marker{position:relative; display:flex; flex-direction:column; align-items:center;}
.nexamed-root .tl-num{width:44px; height:44px; border-radius:50%; background:var(--paper); border:1.5px solid var(--teal); display:flex; align-items:center; justify-content:center; font-family:var(--mono); font-weight:500; color:var(--teal); flex:none; z-index:2; font-size:0.92rem;}
.nexamed-root .tl-line{flex:1; width:1px; background:var(--line); margin-top:4px;}
.nexamed-root .tl-item:last-child .tl-line{display:none;}
.nexamed-root .tl-body{background:var(--paper); border:1px solid var(--line); border-radius:6px; padding:24px 26px; margin-bottom:2px;}
.nexamed-root .tl-body h4{font-family:var(--display); font-size:1.12rem; font-weight:600; margin:0 0 8px; color:var(--teal-deep);}
.nexamed-root .tl-body p{margin:0 0 10px; color:var(--ink-soft); font-size:0.95rem;}
.nexamed-root .tl-tag{display:inline-flex; font-family:var(--mono); font-size:0.72rem; color:var(--sage); background:var(--bg-alt); padding:3px 9px; border-radius:3px; margin-top:2px;}

/* ELIGIBILITY */
.nexamed-root .elig-grid{display:grid; grid-template-columns:repeat(3,1fr); gap:20px;}
@media (max-width:820px){ .nexamed-root .elig-grid{grid-template-columns:1fr 1fr;} }
@media (max-width:560px){ .nexamed-root .elig-grid{grid-template-columns:1fr;} }
.nexamed-root .elig-card{background:var(--paper); border:1px solid var(--line); border-radius:6px; padding:24px;}
.nexamed-root .elig-card .num{font-family:var(--mono); font-size:0.75rem; color:var(--brass); margin-bottom:10px; display:block;}
.nexamed-root .elig-card h4{font-family:var(--display); font-size:1.02rem; font-weight:600; margin:0 0 8px; color:var(--teal-deep);}
.nexamed-root .elig-card p{margin:0; color:var(--ink-soft); font-size:0.9rem;}

/* SERVICES */
.nexamed-root .serv-grid{display:grid; grid-template-columns:repeat(4,1fr); gap:1px; background:var(--line); border:1px solid var(--line); border-radius:6px; overflow:hidden;}
@media (max-width:900px){ .nexamed-root .serv-grid{grid-template-columns:repeat(2,1fr);} }
@media (max-width:560px){ .nexamed-root .serv-grid{grid-template-columns:1fr;} }
.nexamed-root .serv-card{background:var(--paper); padding:28px 24px;}
.nexamed-root .serv-card .ic{font-family:var(--display); font-size:1.3rem; color:var(--brass); margin-bottom:14px;}
.nexamed-root .serv-card h4{font-family:var(--body); font-weight:600; font-size:0.98rem; margin:0 0 8px; color:var(--teal-deep);}
.nexamed-root .serv-card p{margin:0; font-size:0.88rem; color:var(--ink-soft);}

/* FAQ */
.nexamed-root .faq{max-width:800px;}
.nexamed-root details{border-bottom:1px solid var(--line); padding:20px 0;}
.nexamed-root summary{cursor:pointer; font-family:var(--body); font-weight:600; font-size:1rem; color:var(--teal-deep); display:flex; justify-content:space-between; align-items:center; list-style:none;}
.nexamed-root summary::-webkit-details-marker{display:none;}
.nexamed-root summary::after{content:'+'; font-family:var(--mono); font-size:1.2rem; color:var(--brass); flex:none; margin-left:16px;}
.nexamed-root details[open] summary::after{content:'\\2013';}
.nexamed-root details p{margin:14px 0 0; color:var(--ink-soft); font-size:0.94rem; max-width:64ch;}

/* CONTACT */
.nexamed-root .contact{background:var(--bg-alt);}
.nexamed-root .contact-grid{display:grid; grid-template-columns:1fr 1fr; gap:56px; align-items:start;}
@media (max-width:860px){ .nexamed-root .contact-grid{grid-template-columns:1fr;} }
.nexamed-root .form-card{background:var(--paper); border:1px solid var(--line); border-radius:6px; padding:32px;}
.nexamed-root .field{margin-bottom:18px;}
.nexamed-root label{display:block; font-size:0.82rem; font-weight:600; color:var(--ink-soft); margin-bottom:6px;}
.nexamed-root input, .nexamed-root select, .nexamed-root textarea{width:100%; padding:11px 13px; border:1px solid var(--line); border-radius:4px; font-family:var(--body); font-size:0.94rem; background:var(--bg); color:var(--ink);}
.nexamed-root textarea{resize:vertical; min-height:90px;}
.nexamed-root input:focus, .nexamed-root select:focus, .nexamed-root textarea:focus{outline:2px solid var(--brass); outline-offset:1px; border-color:var(--brass);}
.nexamed-root .submit-btn{width:100%; background:var(--teal); color:#fff; border:none; padding:14px; border-radius:4px; font-weight:600; font-size:0.95rem; cursor:pointer; font-family:var(--body);}
.nexamed-root .submit-btn:hover{background:var(--teal-deep);}
.nexamed-root .contact-side h3{font-family:var(--display); font-size:1.3rem; color:var(--teal-deep); margin:0 0 14px;}
.nexamed-root .contact-side p{color:var(--ink-soft); margin:0 0 22px; max-width:44ch;}
.nexamed-root .contact-list{list-style:none; padding:0; margin:0 0 24px;}
.nexamed-root .contact-list li{display:flex; gap:12px; padding:10px 0; border-top:1px solid var(--line); font-size:0.92rem;}
.nexamed-root .contact-list li:first-child{border-top:none;}
.nexamed-root .contact-list .lab{font-family:var(--mono); font-size:0.72rem; color:var(--sage); min-width:70px;}

/* FOOTER */
.nexamed-root footer{background:var(--teal-deep); color:#C9D2CD; padding:52px 0 28px;}
.nexamed-root .foot-grid{display:grid; grid-template-columns:1.4fr 1fr 1fr; gap:40px; margin-bottom:36px;}
@media (max-width:700px){ .nexamed-root .foot-grid{grid-template-columns:1fr;} }
.nexamed-root footer .brand{color:#fff;}
.nexamed-root footer .brand .mark{background:var(--brass); color:var(--teal-deep);}
.nexamed-root footer p.tag{font-size:0.9rem; margin:14px 0 0; max-width:38ch; color:#9DAFA8;}
.nexamed-root footer h5{font-family:var(--mono); font-size:0.74rem; letter-spacing:0.1em; text-transform:uppercase; color:var(--brass-soft); margin:0 0 14px;}
.nexamed-root footer ul{list-style:none; padding:0; margin:0;}
.nexamed-root footer li{margin-bottom:9px; font-size:0.9rem;}
.nexamed-root footer a{text-decoration:none; color:#C9D2CD; cursor:pointer;}
.nexamed-root footer a:hover{color:#fff;}
.nexamed-root .foot-disclaimer{border-top:1px solid rgba(255,255,255,0.12); padding-top:24px; font-size:0.82rem; color:#8FA19A; line-height:1.6;}
.nexamed-root .foot-disclaimer strong{color:#C9D2CD;}
.nexamed-root .foot-bottom{margin-top:22px; display:flex; justify-content:space-between; flex-wrap:wrap; gap:10px; font-size:0.78rem; color:#6E8078;}

@media (prefers-reduced-motion: reduce){ .nexamed-root{scroll-behavior:auto;} }
`;

const NAV_LINKS = [
  { href: "#process", label: "DHA Process" },
  { href: "#eligibility", label: "Eligibility" },
  { href: "#services", label: "Services" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

const LEDGER_DO = [
  "Review your qualifications against current DHA eligibility criteria",
  "Prepare and organise your DataFlow verification documents",
  "Guide you through Sheryan portal registration, step by step",
  "Help you understand the Prometric exam structure and requirements",
  "Track your application status and flag issues early",
  "Explain fees, timelines, and next steps in plain language",
];

const LEDGER_DONT = [
  "Guarantee that you will pass the DHA exam",
  "Guarantee that you will be issued a DHA license",
  "Guarantee or arrange a job offer in Dubai",
  "Take exams or assessments on your behalf",
  "Bypass DHA eligibility rules through \"shortcuts\"",
  "Charge success-fee commissions tied to job placement",
];

const TIMELINE = [
  {
    title: "Self-Assessment & Eligibility Review",
    body: "We check your degree, license status, clinical experience, and category (Registered Nurse, Assistant Nurse, etc.) against DHA's current Professional Qualification Requirements before you spend a rupee on fees.",
    tag: "Outcome: eligible / not yet eligible, and why",
  },
  {
    title: "Document Preparation & DataFlow Verification",
    body: "We help you compile your degree certificates, license, experience letters, and Good Standing Certificate, and file your Primary Source Verification (PSV) case with DataFlow Group correctly the first time.",
    tag: "Typical PSV turnaround: ~3 weeks",
  },
  {
    title: "Prometric Exam Preparation",
    body: "Once verified, we walk you through booking your DHA exam via Prometric and point you to structured study resources for your specialty. The exam itself is administered independently by DHA/Prometric.",
    tag: "Up to 3 attempts permitted by DHA",
  },
  {
    title: "Eligibility Letter",
    body: "After you clear the exam, DHA issues an eligibility letter confirming you meet licensing requirements. We help you gather any supporting documents this stage requires.",
    tag: "Issued by DHA directly",
  },
  {
    title: "Sheryan Registration & Activation Support",
    body: "We guide you through submitting your eligibility letter, malpractice insurance, and fees on the Sheryan portal. Final license activation is completed once you have an approving healthcare facility, per DHA rules.",
    tag: "This is where our role ends",
  },
];

const ELIGIBILITY = [
  { title: "Recognised nursing qualification", body: "A diploma or degree in nursing from an institution DHA recognises, matching your intended license category." },
  { title: "Valid home-country license", body: "An active nursing registration or license from your country of graduation or last employment." },
  { title: "Relevant clinical experience", body: "Experience requirements vary by role and specialty; some fresh-graduate pathways may apply under current rules." },
  { title: "Good Standing Certificate", body: "A certificate from your regulatory body confirming you're in good professional standing — valid for six months from issue." },
  { title: "Basic Life Support certification", body: "A current BLS certificate, or equivalent as required for your scope of practice." },
  { title: "English proficiency", body: "Depending on your qualifying pathway, an English proficiency certificate may be required alongside your documents." },
];

const SERVICES = [
  { tag: "§1", title: "Eligibility Screening", body: "An honest first read of your documents against current DHA criteria, before any fees are paid." },
  { tag: "§2", title: "Document Compilation", body: "Getting certificates, experience letters, and licenses formatted and attested the way DataFlow expects." },
  { tag: "§3", title: "DataFlow Filing Support", body: "Help completing your PSV case correctly the first time, to avoid delays from resubmission." },
  { tag: "§4", title: "Exam Orientation", body: "A walkthrough of the Prometric booking process and what the DHA exam structure covers for your specialty." },
  { tag: "§5", title: "Sheryan Portal Guidance", body: "Step-by-step help registering and submitting your eligibility letter and fees on the Sheryan system." },
  { tag: "§6", title: "Status Tracking", body: "We keep an eye on where your file stands and flag anything DHA or DataFlow needs from you, early." },
  { tag: "§7", title: "Fee & Timeline Clarity", body: "A plain breakdown of expected costs and processing time at each stage, so there are no surprises." },
  { tag: "§8", title: "Query Resolution", body: "A point of contact when DHA or DataFlow raises a document query, so it gets resolved quickly." },
];

const FAQS = [
  { q: "Will NexaMed guarantee me a job in Dubai?", a: "No. We do not offer, arrange, or guarantee job placements. Our role is limited to helping you prepare and file a correct DHA license application. Hiring decisions rest entirely with individual healthcare employers.", open: true },
  { q: "Will you guarantee I pass the DHA exam?", a: "No. The DHA exam is administered independently, and results depend on your own preparation and performance. We help you understand the format and requirements, but the outcome is not something we or anyone else can guarantee." },
  { q: "What exactly am I paying NexaMed for?", a: "You're paying for guidance and hands-on support through the application process — document preparation, DataFlow filing assistance, and Sheryan portal navigation. You are not paying for a license, an exam pass, or a job." },
  { q: "Can I apply if I'm still in India?", a: "Yes. DHA allows the licensing process, including DataFlow verification and exam registration, to begin remotely from outside the UAE." },
  { q: "How long does the process typically take?", a: "It varies by individual case, but applicants commonly see the combined verification, exam, and registration stages take several weeks to a few months, depending on document readiness and DHA/DataFlow processing times." },
];

function scrollToId(id) {
  const el = document.getElementById(id.replace("#", ""));
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

export default function NexaMedSite() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleNavClick = (href) => {
    setMenuOpen(false);
    scrollToId(href);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="nexamed-root">
      <style>{styles}</style>

      <header className="site">
        <div className="wrap nav">
          <div className="brand">
            <span className="mark">NM</span>NexaMed Consultancy
          </div>
          <nav className="links">
            {NAV_LINKS.map((l) => (
              <a key={l.href} onClick={() => handleNavClick(l.href)}>{l.label}</a>
            ))}
          </nav>
          <button className="nav-cta" onClick={() => scrollToId("#contact")}>
            Start Eligibility Check
          </button>
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
        <div className={`wrap mobile-nav ${menuOpen ? "open" : ""}`}>
          {NAV_LINKS.map((l) => (
            <a key={l.href} onClick={() => handleNavClick(l.href)}>{l.label}</a>
          ))}
        </div>
      </header>

      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <div className="eyebrow">Application guidance, not job placement</div>
            <h1>
              Get your DHA licensing paperwork right, <em>the first time.</em>
            </h1>
            <p className="lede">
              NexaMed Consultancy helps nurses across India prepare and file their Dubai
              Health Authority (DHA) license application — DataFlow verification,
              documentation, and Sheryan registration — so you can pursue eligible work
              in Dubai with a clean, correctly-filed application.
            </p>
            <div className="hero-ctas">
              <a className="btn-primary" onClick={() => scrollToId("#contact")}>
                Check My Eligibility →
              </a>
              <a className="btn-ghost" onClick={() => scrollToId("#process")}>
                See the Process
              </a>
            </div>
            <div className="trust-strip">
              <span><span className="dot"></span>No job-guarantee claims</span>
              <span><span className="dot"></span>No exam-result guarantee</span>
              <span><span className="dot"></span>Application &amp; documentation support only</span>
            </div>
          </div>
          <div className="seal-card">
            <div className="seal-top">
              <div className="seal-label">Application Snapshot</div>
              <div className="seal-ring">DHA<br />FILE</div>
            </div>
            <div className="seal-row"><span className="k">Applicant category</span><span className="v">Registered Nurse</span></div>
            <div className="seal-row"><span className="k">Verification route</span><span className="v">DataFlow PSV</span></div>
            <div className="seal-row"><span className="k">Exam channel</span><span className="v">Prometric CBT</span></div>
            <div className="seal-row"><span className="k">Portal</span><span className="v">Sheryan</span></div>
            <div className="seal-status"><span className="dot"></span>Documents reviewed — ready for submission</div>
          </div>
        </div>
      </section>

      <section className="ledger">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-eyebrow">Our Terms of Engagement</div>
            <h2>What we do — and what we deliberately don't</h2>
            <p>This industry has a trust problem. We'd rather lose a client who wants a guarantee than make you a promise we can't keep.</p>
          </div>
          <div className="ledger-card">
            <div className="ledger-cols">
              <div className="ledger-col do">
                <h3>What NexaMed does</h3>
                <ul>
                  {LEDGER_DO.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
              <div className="ledger-divider"></div>
              <div className="ledger-col dont">
                <h3>What NexaMed does not do</h3>
                <ul>
                  {LEDGER_DONT.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            </div>
            <div className="ledger-foot">
              Eligibility, exam results, and license issuance are determined solely by the
              Dubai Health Authority and DataFlow Group — not by NexaMed Consultancy.
            </div>
          </div>
        </div>
      </section>

      <section id="process">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-eyebrow">How It Works</div>
            <h2>The DHA application journey, in order</h2>
            <p>This is a real regulatory sequence — each stage depends on the one before it. We support you through each one.</p>
          </div>
          <div className="timeline">
            {TIMELINE.map((step, i) => (
              <div className="tl-item" key={step.title}>
                <div className="tl-marker">
                  <div className="tl-num">{String(i + 1).padStart(2, "0")}</div>
                  <div className="tl-line"></div>
                </div>
                <div className="tl-body">
                  <h4>{step.title}</h4>
                  <p>{step.body}</p>
                  <span className="tl-tag">{step.tag}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="eligibility" style={{ background: "var(--bg-alt)" }}>
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-eyebrow">Before You Start</div>
            <h2>General eligibility signals we check first</h2>
            <p>Final eligibility is always determined by DHA's official self-assessment tool. These are the common criteria we review with you upfront.</p>
          </div>
          <div className="elig-grid">
            {ELIGIBILITY.map((item, i) => (
              <div className="elig-card" key={item.title}>
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                <h4>{item.title}</h4>
                <p>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-eyebrow">Where We Help</div>
            <h2>Application support, stage by stage</h2>
            <p>Every service below is about preparing and filing your application correctly — not about promising an outcome DHA alone controls.</p>
          </div>
          <div className="serv-grid">
            {SERVICES.map((s) => (
              <div className="serv-card" key={s.title}>
                <div className="ic">{s.tag}</div>
                <h4>{s.title}</h4>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" style={{ background: "var(--bg-alt)" }}>
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-eyebrow">Questions We Get Often</div>
            <h2>Frequently asked questions</h2>
          </div>
          <div className="faq">
            {FAQS.map((item) => (
              <details key={item.q} open={item.open || undefined}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="contact">
        <div className="wrap contact-grid">
          <div className="contact-side">
            <div className="sec-eyebrow">Get Started</div>
            <h3>Start with a free eligibility review</h3>
            <p>Share a few details and we'll tell you honestly where you stand against current DHA requirements — before you spend anything on fees.</p>
            <ul className="contact-list">
              <li><span className="lab">Email</span> hello@nexamedconsultancy.com</li>
              <li><span className="lab">Phone</span> +91 XX-XXXX-XXXX</li>
              <li><span className="lab">Hours</span> Mon–Sat, 10:00–18:00 IST</li>
              <li><span className="lab">Office</span> India (remote consultations available nationwide)</li>
            </ul>
          </div>
          <form className="form-card" onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="name">Full name</label>
              <input id="name" type="text" placeholder="As on your nursing certificate" required />
            </div>
            <div className="field">
              <label htmlFor="qual">Nursing qualification</label>
              <select id="qual" defaultValue="B.Sc Nursing">
                <option>B.Sc Nursing</option>
                <option>GNM Diploma</option>
                <option>Post Basic B.Sc Nursing</option>
                <option>M.Sc Nursing</option>
                <option>Other</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="exp">Years of clinical experience</label>
              <input id="exp" type="number" min="0" placeholder="e.g. 3" />
            </div>
            <div className="field">
              <label htmlFor="msg">Anything else we should know?</label>
              <textarea id="msg" placeholder="Current license status, specialty, target timeline…"></textarea>
            </div>
            <button className="submit-btn" type="submit">
              {submitted ? "Request received ✓" : "Request Eligibility Review"}
            </button>
          </form>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <div className="foot-grid">
            <div>
              <div className="brand"><span className="mark">NM</span>NexaMed Consultancy</div>
              <p className="tag">Application and documentation guidance for nurses pursuing DHA licensing in Dubai. Based in India.</p>
            </div>
            <div>
              <h5>Navigate</h5>
              <ul>
                {NAV_LINKS.map((l) => (
                  <li key={l.href}><a onClick={() => handleNavClick(l.href)}>{l.label}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h5>Contact</h5>
              <ul>
                <li>hello@nexamedconsultancy.com</li>
                <li>+91 XX-XXXX-XXXX</li>
                <li>Mon–Sat, 10:00–18:00 IST</li>
              </ul>
            </div>
          </div>
          <div className="foot-disclaimer">
            <strong>Disclaimer:</strong> NexaMed Consultancy provides guidance and
            administrative support for the Dubai Health Authority (DHA) license
            application process only. We are not affiliated with, and do not act on
            behalf of, the Dubai Health Authority, DataFlow Group, or Prometric. We do
            not guarantee DHA exam results, license issuance, or employment/job
            placement in Dubai or the UAE. All eligibility decisions, exam outcomes, and
            licensing approvals rest solely with the Dubai Health Authority and its
            designated partners.
            <div className="foot-bottom">
              <span>© 2026 NexaMed Consultancy. All rights reserved.</span>
              <span>Made in India</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
