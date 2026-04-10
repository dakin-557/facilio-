import { useState, useEffect, useRef } from "react";
import {
  Wrench, Zap, Droplets, Thermometer, Lock, AlertTriangle,
  CheckCircle, ArrowRight, Phone, Mail, MapPin, Star,
  Users, Building2, Clock, Shield, Globe, Menu, X,
  TrendingUp, Award, Headphones, ChevronRight, BarChart3,
  Network, Target, Layers, Briefcase, Coffee, ShoppingBag,
  Home, Factory, ChevronDown, Send, Play, Plus, Minus
} from "lucide-react";

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Oswald:wght@300;400;500;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Barlow:wght@300;400;500;600;700&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --gold: #C9A84C;
    --gold-2: #E2C570;
    --gold-3: #9A7830;
    --gold-dim: rgba(201,168,76,0.12);
    --gold-border: rgba(201,168,76,0.22);
    --gold-glow: rgba(201,168,76,0.08);
    --black: #060606;
    --d1: #0D0D0D;
    --d2: #141414;
    --d3: #1C1C1C;
    --d4: #252525;
    --tp: #F2EDE2;
    --ts: rgba(242,237,226,0.62);
    --tm: rgba(242,237,226,0.32);
  }

  html { scroll-behavior: smooth; }

  body {
    background: var(--black);
    color: var(--tp);
    font-family: 'Barlow', sans-serif;
    line-height: 1.65;
    overflow-x: hidden;
  }

  .fd { font-family: 'Oswald', sans-serif; }
  .fs { font-family: 'Cormorant Garamond', serif; }

  .gold { color: var(--gold); }
  .gold-grad {
    background: linear-gradient(125deg, #C9A84C 0%, #E8D080 45%, #C9A84C 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(28px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  @keyframes slideRight {
    from { width: 0; }
    to { width: 100%; }
  }
  @keyframes goldPulse {
    0%,100% { box-shadow: 0 0 0 0 rgba(201,168,76,0); }
    50% { box-shadow: 0 0 24px 6px rgba(201,168,76,0.18); }
  }
  @keyframes bounce {
    0%,100% { transform: translateY(0); }
    50% { transform: translateY(7px); }
  }
  @keyframes rotateGold {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  @keyframes linePulse {
    0%,100% { opacity: 0.3; }
    50% { opacity: 1; }
  }
  @keyframes heroFloat {
    0%,100% { transform: translateY(0px) rotate(0deg); }
    50% { transform: translateY(-12px) rotate(2deg); }
  }

  .afu { animation: fadeUp 0.75s cubic-bezier(.22,1,.36,1) both; }
  .afi { animation: fadeIn 0.7s ease both; }
  .d1 { animation-delay: 0.1s; }
  .d2 { animation-delay: 0.2s; }
  .d3 { animation-delay: 0.35s; }
  .d4 { animation-delay: 0.5s; }
  .d5 { animation-delay: 0.65s; }
  .bounce { animation: bounce 2.2s ease-in-out infinite; }

  /* NAV */
  .nav-wrap {
    position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
    padding: 0 5%;
    display: flex; align-items: center; justify-content: space-between;
    height: 76px;
    transition: background 0.35s, border-color 0.35s, box-shadow 0.35s;
    border-bottom: 1px solid transparent;
  }
  .nav-scrolled {
    background: rgba(6,6,6,0.96) !important;
    backdrop-filter: blur(14px);
    border-bottom-color: var(--gold-border) !important;
    box-shadow: 0 4px 40px rgba(0,0,0,0.6);
  }
  .nav-link {
    font-size: 13px; font-weight: 500; letter-spacing: 0.06em;
    text-transform: uppercase; color: var(--ts); cursor: pointer;
    transition: color 0.25s; position: relative; padding-bottom: 3px;
  }
  .nav-link::after {
    content: ''; position: absolute; bottom: 0; left: 0;
    height: 1px; width: 0; background: var(--gold); transition: width 0.3s;
  }
  .nav-link:hover { color: var(--gold); }
  .nav-link:hover::after { width: 100%; }

  /* BUTTONS */
  .btn-gold {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 13px 28px; cursor: pointer;
    background: linear-gradient(135deg, #C9A84C 0%, #E2C570 100%);
    color: #0A0808; border: none;
    font-family: 'Oswald', sans-serif; font-size: 13px;
    font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase;
    transition: all 0.3s; position: relative; overflow: hidden;
  }
  .btn-gold::before {
    content: ''; position: absolute; top: 0; left: -100%;
    width: 100%; height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent);
    transition: left 0.5s;
  }
  .btn-gold:hover::before { left: 100%; }
  .btn-gold:hover { transform: translateY(-2px); box-shadow: 0 12px 32px rgba(201,168,76,0.45); }
  .btn-gold:active { transform: translateY(0); }

  .btn-ghost {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 12px 28px; cursor: pointer;
    background: transparent; color: var(--gold);
    border: 1px solid var(--gold);
    font-family: 'Oswald', sans-serif; font-size: 13px;
    font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase;
    transition: all 0.3s;
  }
  .btn-ghost:hover {
    background: rgba(201,168,76,0.1);
    box-shadow: 0 0 24px rgba(201,168,76,0.22), inset 0 0 24px rgba(201,168,76,0.05);
  }

  /* HERO */
  .hero-grid {
    position: absolute; inset: 0;
    background-image:
      linear-gradient(rgba(201,168,76,0.045) 1px, transparent 1px),
      linear-gradient(90deg, rgba(201,168,76,0.045) 1px, transparent 1px);
    background-size: 70px 70px;
  }

  /* SERVICE CARDS */
  .svc-card {
    background: var(--d2);
    border: 1px solid var(--gold-border);
    padding: 36px 30px 32px;
    transition: all 0.35s cubic-bezier(.22,1,.36,1);
    position: relative; overflow: hidden; cursor: default;
  }
  .svc-card::before {
    content: ''; position: absolute; top: 0; left: 0; right: 0;
    height: 2px; background: linear-gradient(90deg, transparent, var(--gold), transparent);
    transform: scaleX(0); transition: transform 0.4s;
  }
  .svc-card::after {
    content: ''; position: absolute; bottom: 0; right: 0;
    width: 80px; height: 80px;
    background: radial-gradient(circle, var(--gold-dim) 0%, transparent 70%);
    opacity: 0; transition: opacity 0.4s;
  }
  .svc-card:hover {
    background: var(--d3);
    border-color: rgba(201,168,76,0.45);
    transform: translateY(-5px);
    box-shadow: 0 24px 48px rgba(0,0,0,0.45), 0 0 40px rgba(201,168,76,0.07);
  }
  .svc-card:hover::before { transform: scaleX(1); }
  .svc-card:hover::after { opacity: 1; }

  /* PROCESS */
  .process-line {
    position: absolute; top: 24px; left: 60%; right: -40%;
    height: 1px;
    background: linear-gradient(90deg, var(--gold-border), transparent);
    animation: linePulse 3s ease-in-out infinite;
  }

  /* FORMS */
  .f-input {
    width: 100%; background: var(--d2);
    border: 1px solid rgba(201,168,76,0.18);
    color: var(--tp); padding: 14px 16px;
    font-family: 'Barlow', sans-serif; font-size: 14px;
    transition: all 0.3s;
  }
  .f-input:focus {
    outline: none; border-color: var(--gold);
    background: var(--d3); box-shadow: 0 0 0 3px rgba(201,168,76,0.1);
  }
  .f-input::placeholder { color: var(--tm); }

  /* TESTIMONIAL */
  .t-card {
    background: var(--d2); border: 1px solid var(--gold-border);
    padding: 36px 32px; transition: all 0.35s;
  }
  .t-card:hover { border-color: rgba(201,168,76,0.4); transform: translateY(-4px); box-shadow: 0 20px 48px rgba(0,0,0,0.4); }

  /* DIVIDER */
  .gold-divider { width: 48px; height: 2px; background: linear-gradient(90deg, var(--gold), transparent); }
  .section-tag {
    font-size: 11px; font-weight: 600; letter-spacing: 0.22em;
    text-transform: uppercase; color: var(--gold);
    font-family: 'Barlow', sans-serif;
  }

  /* CASE STUDY */
  .cs-card {
    background: var(--d2); border: 1px solid var(--gold-border);
    transition: all 0.35s; overflow: hidden;
  }
  .cs-card:hover { border-color: rgba(201,168,76,0.4); box-shadow: 0 20px 60px rgba(0,0,0,0.5); }
  .cs-tag {
    display: inline-block; padding: 4px 12px;
    background: var(--gold-dim); color: var(--gold);
    font-size: 10px; font-weight: 700; letter-spacing: 0.15em; text-transform: uppercase;
    font-family: 'Barlow', sans-serif;
  }

  /* INDUSTRY */
  .ind-card {
    background: var(--d2); border: 1px solid var(--gold-border);
    padding: 32px 24px; transition: all 0.35s; text-align: center;
  }
  .ind-card:hover {
    background: var(--d3); border-color: rgba(201,168,76,0.45);
    transform: translateY(-4px); box-shadow: 0 20px 40px rgba(0,0,0,0.4);
  }

  /* WHY CARD */
  .why-card {
    background: var(--d2); border-left: 2px solid var(--gold);
    padding: 32px 28px; transition: all 0.35s;
  }
  .why-card:hover { background: var(--d3); box-shadow: 0 16px 40px rgba(0,0,0,0.35); }

  /* FOOTER */
  .footer-link {
    font-size: 13px; color: var(--ts); cursor: pointer;
    transition: color 0.2s; text-decoration: none; display: block; margin-bottom: 10px;
  }
  .footer-link:hover { color: var(--gold); }

  /* SCROLLBAR */
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: var(--black); }
  ::-webkit-scrollbar-thumb { background: var(--gold-3); border-radius: 4px; }

  /* FAQ */
  .faq-item {
    border-bottom: 1px solid rgba(201,168,76,0.15);
    overflow: hidden; transition: all 0.3s;
  }

  @media (max-width: 768px) {
    .nav-desktop { display: none !important; }
    .hero-title-size { font-size: 3.8rem !important; }
    .stat-grid { grid-template-columns: repeat(2, 1fr) !important; }
  }
  @media (max-width: 480px) {
    .hero-title-size { font-size: 2.9rem !important; }
  }
`;

const SERVICES = [
  { icon: Thermometer, title: "HVAC Systems", desc: "Heating, cooling, and ventilation serviced by certified technicians. Preventive maintenance to emergency repairs — all climates, all building types." },
  { icon: Droplets, title: "Plumbing", desc: "From pipe bursts to full system installs. Our licensed plumbers respond fast and resolve right — no repeat visits, no shortcuts." },
  { icon: Zap, title: "Electrical", desc: "Commercial-grade electrical work: panels, wiring, lighting systems, and code compliance. Safety-certified, always documented." },
  { icon: Lock, title: "Locksmith & Security", desc: "Access control, commercial lock systems, rekeying, and emergency lockouts. Protecting your premises is non-negotiable." },
  { icon: Wrench, title: "General Maintenance", desc: "Doors, ceilings, fixtures, painting, and structural repairs. One call handles it all — no managing 10 different contractors." },
  { icon: AlertTriangle, title: "Emergency Repairs", desc: "24/7 rapid response. When something breaks and operations are at risk, our dispatch network mobilizes in under 2 hours." },
];

const WHY = [
  { icon: Clock, stat: "< 2HR", title: "Fastest Dispatch in the Industry", desc: "Our technician network is positioned nationwide. Average on-site time is under 2 hours from request — even on nights and weekends." },
  { icon: Globe, stat: "500+", title: "Nationwide Technician Network", desc: "With 500+ vetted, licensed technicians across all 50 states, we cover every building in your portfolio — no matter where it is." },
  { icon: Headphones, stat: "1", title: "One Point of Contact", desc: "One account manager. One number. One dashboard. No more juggling contractors, invoices, or follow-up calls. We own the outcome." },
  { icon: Layers, stat: "∞", title: "Built to Scale With You", desc: "Managing 5 locations or 500? Our infrastructure doesn't break. Multi-site clients get dedicated support, reporting, and SLA management." },
];

const STEPS = [
  { num: "01", title: "Submit Your Request", desc: "Use our portal, call us, or email — however works for you. Service requests are logged instantly." },
  { num: "02", title: "We Dispatch Immediately", desc: "Our operations team selects the nearest, most qualified technician and dispatches within minutes." },
  { num: "03", title: "Technician On-Site", desc: "A verified, licensed pro arrives, assesses the issue, and gets to work — no delays, no excuses." },
  { num: "04", title: "Issue Resolved & Reported", desc: "Work is completed, documented, and a full service report lands in your inbox. Job closed." },
];

const CASE_STUDIES = [
  {
    tag: "Retail Chain",
    company: "47-Location National Retailer",
    problem: "A national fashion retailer had HVAC failures averaging 3x/month across their portfolio. Local vendors were slow, inconsistent, and couldn't provide documentation for warranty claims.",
    action: "Facilio onboarded them in 72 hours. We mapped all 47 locations, assigned regional leads, and set up a dedicated portal with real-time job tracking and automated reporting.",
    result: "HVAC failure response time dropped from 18 hours to 90 minutes average. Maintenance costs reduced by 34% in Q1. Zero escalations since rollout.",
    stats: [{ label: "Faster Response", value: "87%" }, { label: "Cost Reduction", value: "34%" }, { label: "Locations Covered", value: "47" }],
  },
  {
    tag: "Restaurant Group",
    company: "Multi-Location Fast Casual Brand",
    problem: "An 80-location restaurant group was losing $4,000/day per location during equipment downtime. Kitchen equipment, plumbing, and electrical failures had no standard response protocol.",
    action: "We built a custom emergency escalation protocol. Every location got a dedicated on-call tech. Critical equipment failures trigger automatic dispatch — no human in the loop required.",
    result: "Downtime-related revenue loss reduced by 91%. Staff now spend 0 hours coordinating repairs. Their ops VP called it 'the single best vendor decision of the year.'",
    stats: [{ label: "Downtime Reduced", value: "91%" }, { label: "Locations Covered", value: "80" }, { label: "Daily Savings", value: "$4K+" }],
  },
  {
    tag: "Commercial Real Estate",
    company: "Class-A Office Portfolio Manager",
    problem: "A commercial real estate firm managing 12 Class-A office buildings had tenant complaints escalating. Maintenance SLAs were being missed 60% of the time.",
    action: "Facilio integrated with their property management software, implemented SLA-bound dispatch rules, and deployed quarterly preventive maintenance across all 12 buildings.",
    result: "SLA compliance went from 40% to 97%. Tenant satisfaction scores improved by 2.4 points on a 5-point scale. The firm renewed their contract for a second year at expanded scope.",
    stats: [{ label: "SLA Compliance", value: "97%" }, { label: "Tenant Score +", value: "2.4pts" }, { label: "Buildings", value: "12" }],
  },
];

const INDUSTRIES = [
  { icon: ShoppingBag, title: "Retail Chains", desc: "Multi-location retail with zero-downtime maintenance." },
  { icon: Coffee, title: "Restaurants & F&B", desc: "Kitchen-critical emergency response and compliance." },
  { icon: Building2, title: "Commercial Real Estate", desc: "Class-A building management and tenant SLA delivery." },
  { icon: Briefcase, title: "Corporate Offices", desc: "Workplace experience maintained to the highest standard." },
  { icon: Factory, title: "Industrial Facilities", desc: "Heavy infrastructure maintenance and safety compliance." },
  { icon: Home, title: "Multi-Location SMBs", desc: "Scalable coverage for growing regional businesses." },
];

const TESTIMONIALS = [
  { name: "Marcus R.", title: "VP of Operations", company: "TerraForm Retail Group", text: "Before Facilio, I was personally managing 12 vendor relationships. Now it's one call, one invoice, one dashboard. They've given me 6 hours a week back and our stores have never run cleaner.", stars: 5 },
  { name: "Dina K.", title: "Director of Facilities", company: "Solace Restaurant Holdings", text: "We had a grease trap emergency on a Friday night before a holiday weekend. Facilio had a plumber on-site in 74 minutes. We opened on time. That one response paid for an entire year of service.", stars: 5 },
  { name: "Jonathan T.", title: "COO", company: "Meridian Properties LLC", text: "Our tenant retention was suffering because maintenance was a mess. Since Facilio, we've had zero missed SLAs in 8 months. Tenants notice, and they stay. The ROI is not close.", stars: 5 },
  { name: "Priya M.", title: "Head of Real Estate", company: "Nexus Office Partners", text: "What separates Facilio is the accountability. Every job is documented. Every tech is vetted. Every promise is kept. In 20 years of facilities management, I've never worked with a vendor this professional.", stars: 5 },
];

const FAQS = [
  { q: "What geographic areas does Facilio cover?", a: "We operate nationwide with 500+ technicians across all 50 states. From metro areas to rural locations, if you have a facility, we can serve it." },
  { q: "How quickly can Facilio respond to emergencies?", a: "Our average emergency response time is under 2 hours nationwide. Critical situations — such as commercial kitchen failures or active water damage — often receive same-hour dispatch." },
  { q: "Can Facilio handle multi-location contracts?", a: "Absolutely. Multi-location management is our core strength. We offer centralized billing, a unified service portal, dedicated account management, and per-location SLA reporting." },
  { q: "What's the process to become a partner technician?", a: "Submit your credentials and service area through our partner portal. Our vetting team reviews licensing, insurance, and references. Approved partners gain immediate access to our job dispatch platform." },
];

export default function FacilioApp() {
  const [navScrolled, setNavScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [openFaq, setOpenFaq] = useState(null);
  const [formData, setFormData] = useState({ name: "", company: "", email: "", phone: "", service: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setMobileOpen(false); };

  const handleSubmit = () => {
    if (formData.name && formData.email) setSubmitted(true);
  };

  const NAV_LINKS = [
    { label: "Services", id: "services" },
    { label: "Why Facilio", id: "why" },
    { label: "How It Works", id: "process" },
    { label: "Case Studies", id: "cases" },
    { label: "Partners", id: "partners" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <div style={{ background: "var(--black)", color: "var(--tp)", minHeight: "100vh" }}>
      <style>{CSS}</style>

      {/* ── NAV ── */}
      <nav className={`nav-wrap ${navScrolled ? "nav-scrolled" : ""}`}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 34, height: 34, border: "1.5px solid var(--gold)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 16, height: 16, background: "var(--gold)" }} />
          </div>
          <div>
            <div className="fd" style={{ fontSize: 18, fontWeight: 700, letterSpacing: "0.06em", color: "var(--tp)", lineHeight: 1 }}>FACILIO</div>
            <div style={{ fontSize: 9, letterSpacing: "0.22em", color: "var(--gold)", textTransform: "uppercase", marginTop: 2 }}>by Manticore.tech</div>
          </div>
        </div>

        <div className="nav-desktop" style={{ display: "flex", alignItems: "center", gap: 32 }}>
          {NAV_LINKS.map(l => (
            <span key={l.id} className="nav-link" onClick={() => scrollTo(l.id)}>{l.label}</span>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button className="btn-gold nav-desktop" style={{ fontSize: 12, padding: "10px 22px" }} onClick={() => scrollTo("contact")}>
            Get Service
          </button>
          <button style={{ background: "none", border: "none", cursor: "pointer", color: "var(--tp)", display: "none" }} className="nav-mobile-btn" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {mobileOpen && (
          <div style={{ position: "fixed", top: 76, left: 0, right: 0, background: "rgba(6,6,6,0.97)", borderBottom: "1px solid var(--gold-border)", padding: "24px 5% 28px", zIndex: 999 }}>
            {NAV_LINKS.map(l => (
              <div key={l.id} onClick={() => scrollTo(l.id)} style={{ padding: "14px 0", borderBottom: "1px solid rgba(201,168,76,0.08)", color: "var(--ts)", fontSize: 14, cursor: "pointer", fontFamily: "Oswald, sans-serif", letterSpacing: "0.08em", textTransform: "uppercase" }}>{l.label}</div>
            ))}
            <button className="btn-gold" style={{ marginTop: 20, width: "100%", justifyContent: "center" }} onClick={() => scrollTo("contact")}>Get Service →</button>
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", paddingTop: 76, overflow: "hidden" }}>
        <div className="hero-grid" />
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80% 70% at 50% 10%, rgba(201,168,76,0.05) 0%, transparent 65%)" }} />
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 200, background: "linear-gradient(transparent, var(--black))" }} />

        {/* Decorative elements */}
        <div style={{ position: "absolute", right: "5%", top: "20%", width: 320, height: 320, border: "1px solid rgba(201,168,76,0.08)", borderRadius: "50%", animation: "rotateGold 40s linear infinite" }} />
        <div style={{ position: "absolute", right: "8%", top: "25%", width: 200, height: 200, border: "1px solid rgba(201,168,76,0.06)", borderRadius: "50%", animation: "rotateGold 25s linear infinite reverse" }} />

        <div style={{ position: "relative", zIndex: 1, padding: "80px 5%", maxWidth: 1200, margin: "0 auto", width: "100%" }}>
          {/* Trust badge row */}
          <div className="afu" style={{ display: "flex", alignItems: "center", gap: 24, marginBottom: 32, flexWrap: "wrap" }}>
            {["500+ Technicians", "Nationwide Coverage", "24/7 Response", "10K+ Jobs Completed"].map((b, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 7 }}>
                <CheckCircle size={13} color="var(--gold)" />
                <span style={{ fontSize: 12, color: "var(--ts)", letterSpacing: "0.08em", fontWeight: 500 }}>{b}</span>
              </div>
            ))}
          </div>

          <div className="section-tag afu d1" style={{ marginBottom: 20 }}>Facility Management · Redefined</div>

          <h1 className="fd hero-title-size afu d2" style={{ fontSize: "5.8rem", fontWeight: 700, lineHeight: 0.95, letterSpacing: "0.02em", marginBottom: 28, maxWidth: 820 }}>
            ONE CALL.<br />
            <span className="gold-grad">EVERY BUILDING.</span><br />
            NATIONWIDE.
          </h1>

          <p className="fs afu d3" style={{ fontSize: "1.35rem", color: "var(--ts)", maxWidth: 560, marginBottom: 14, lineHeight: 1.7, fontStyle: "italic" }}>
            Facilio connects multi-location businesses to a network of 500+ vetted technicians — delivering fast, reliable facility management without the chaos.
          </p>

          <p className="afu d4" style={{ fontSize: 13, color: "var(--tm)", maxWidth: 480, marginBottom: 44, letterSpacing: "0.04em" }}>
            No more juggling vendors. No more missed SLAs. No more surprises.
          </p>

          <div className="afu d5" style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <button className="btn-gold" onClick={() => scrollTo("contact")}>
              Get Service Now <ArrowRight size={15} />
            </button>
            <button className="btn-ghost" onClick={() => scrollTo("partners")}>
              Become a Partner <ChevronRight size={15} />
            </button>
          </div>

          {/* Stat row */}
          <div className="afu d5 stat-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 2, marginTop: 72, maxWidth: 680, borderTop: "1px solid rgba(201,168,76,0.15)", paddingTop: 36 }}>
            {[
              { val: "10K+", label: "Jobs Completed" },
              { val: "500+", label: "Technicians" },
              { val: "50", label: "States Covered" },
              { val: "<2hr", label: "Avg Response" },
            ].map((s, i) => (
              <div key={i} style={{ paddingRight: 24 }}>
                <div className="fd" style={{ fontSize: "2.4rem", fontWeight: 700, color: "var(--gold)", lineHeight: 1 }}>{s.val}</div>
                <div style={{ fontSize: 11, color: "var(--tm)", marginTop: 6, letterSpacing: "0.1em", textTransform: "uppercase" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bounce" style={{ position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)", color: "var(--gold)", opacity: 0.5 }}>
          <ChevronDown size={20} />
        </div>
      </section>

      {/* ── SOCIAL PROOF BAR ── */}
      <div style={{ background: "var(--d1)", borderTop: "1px solid var(--gold-border)", borderBottom: "1px solid var(--gold-border)", padding: "20px 5%" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
          <span style={{ fontSize: 10, letterSpacing: "0.18em", color: "var(--tm)", textTransform: "uppercase", marginRight: 8 }}>Trusted by operators at</span>
          {["NEXUS GROUP", "TERRAFORM RETAIL", "MERIDIAN PROPERTIES", "SOLACE F&B", "VANTAGE CRE", "ORBIS HOLDINGS"].map((name, i) => (
            <div key={i} style={{ padding: "8px 20px", background: "var(--d2)", border: "1px solid rgba(201,168,76,0.12)", color: "var(--ts)" }}>
              <span className="fd" style={{ fontSize: 11, letterSpacing: "0.12em" }}>{name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── SERVICES ── */}
      <section id="services" style={{ padding: "120px 5%", background: "var(--black)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ marginBottom: 64 }}>
            <div className="section-tag" style={{ marginBottom: 16 }}>What We Do</div>
            <div className="gold-divider" style={{ marginBottom: 24 }} />
            <h2 className="fd" style={{ fontSize: "3.6rem", fontWeight: 700, letterSpacing: "0.02em", lineHeight: 1, maxWidth: 560 }}>
              EVERY SERVICE YOUR BUILDING NEEDS
            </h2>
            <p style={{ fontSize: 15, color: "var(--ts)", maxWidth: 480, marginTop: 20, lineHeight: 1.8 }}>
              Six core service lines. One vendor. No gaps in coverage.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 1.5 }}>
            {SERVICES.map((s, i) => (
              <div key={i} className="svc-card">
                <div style={{ width: 48, height: 48, background: "var(--gold-dim)", border: "1px solid var(--gold-border)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 24 }}>
                  <s.icon size={22} color="var(--gold)" />
                </div>
                <h3 className="fd" style={{ fontSize: "1.3rem", fontWeight: 600, letterSpacing: "0.05em", marginBottom: 14, color: "var(--tp)" }}>{s.title}</h3>
                <p style={{ fontSize: 14, color: "var(--ts)", lineHeight: 1.8 }}>{s.desc}</p>
                <div style={{ marginTop: 24, display: "flex", alignItems: "center", gap: 6, color: "var(--gold)", fontSize: 12, fontWeight: 600, letterSpacing: "0.08em", cursor: "pointer" }}>
                  <span>Learn More</span>
                  <ArrowRight size={13} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY FACILIO ── */}
      <section id="why" style={{ padding: "120px 5%", background: "var(--d1)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
            <div>
              <div className="section-tag" style={{ marginBottom: 16 }}>The Facilio Advantage</div>
              <div className="gold-divider" style={{ marginBottom: 24 }} />
              <h2 className="fd" style={{ fontSize: "3.4rem", fontWeight: 700, letterSpacing: "0.02em", lineHeight: 1.05, marginBottom: 24 }}>
                WHY SERIOUS OPERATORS CHOOSE FACILIO
              </h2>
              <p style={{ fontSize: 15, color: "var(--ts)", lineHeight: 1.85, marginBottom: 36 }}>
                You didn't build a multi-location business to spend your days chasing down maintenance contractors. We built our infrastructure so you don't have to.
              </p>
              <button className="btn-gold" onClick={() => scrollTo("contact")}>
                See It In Action <ArrowRight size={15} />
              </button>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {WHY.map((w, i) => (
                <div key={i} className="why-card">
                  <div style={{ display: "flex", gap: 20, alignItems: "flex-start" }}>
                    <div style={{ minWidth: 48 }}>
                      <div className="fd" style={{ fontSize: "1.8rem", fontWeight: 700, color: "var(--gold)", lineHeight: 1 }}>{w.stat}</div>
                    </div>
                    <div>
                      <h3 className="fd" style={{ fontSize: "1.05rem", fontWeight: 600, letterSpacing: "0.05em", marginBottom: 8, color: "var(--tp)" }}>{w.title}</h3>
                      <p style={{ fontSize: 13, color: "var(--ts)", lineHeight: 1.75 }}>{w.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="process" style={{ padding: "120px 5%", background: "var(--black)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 72 }}>
            <div className="section-tag" style={{ marginBottom: 16 }}>The Process</div>
            <div className="gold-divider" style={{ margin: "0 auto 24px" }} />
            <h2 className="fd" style={{ fontSize: "3.4rem", fontWeight: 700, letterSpacing: "0.02em", lineHeight: 1 }}>
              FROM REQUEST TO RESOLVED<br />
              <span className="gold-grad">IN FOUR STEPS</span>
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 0, position: "relative" }}>
            {STEPS.map((s, i) => (
              <div key={i} style={{ position: "relative", padding: "0 24px 0 0" }}>
                <div style={{ background: "var(--d2)", border: "1px solid var(--gold-border)", padding: "40px 32px 36px", height: "100%", transition: "all 0.3s" }}>
                  <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 24 }}>
                    <span className="fd" style={{ fontSize: "3.8rem", fontWeight: 700, color: "rgba(201,168,76,0.15)", lineHeight: 1 }}>{s.num}</span>
                    <div style={{ flex: 1, height: 1, background: "var(--gold-border)" }} />
                  </div>
                  <h3 className="fd" style={{ fontSize: "1.15rem", fontWeight: 600, letterSpacing: "0.05em", marginBottom: 14, color: "var(--tp)" }}>{s.title}</h3>
                  <p style={{ fontSize: 13.5, color: "var(--ts)", lineHeight: 1.8 }}>{s.desc}</p>
                </div>
                {i < STEPS.length - 1 && (
                  <div style={{ position: "absolute", top: 32, right: -1, width: 1, height: "calc(100% - 64px)", background: "linear-gradient(180deg, var(--gold-border), transparent)", zIndex: 2 }} />
                )}
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: 56 }}>
            <button className="btn-gold" onClick={() => scrollTo("contact")}>
              Start Your First Request <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>

      {/* ── CASE STUDIES ── */}
      <section id="cases" style={{ padding: "120px 5%", background: "var(--d1)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ marginBottom: 64 }}>
            <div className="section-tag" style={{ marginBottom: 16 }}>Proof of Work</div>
            <div className="gold-divider" style={{ marginBottom: 24 }} />
            <h2 className="fd" style={{ fontSize: "3.4rem", fontWeight: 700, letterSpacing: "0.02em", lineHeight: 1, maxWidth: 620 }}>
              RESULTS THAT SPEAK.<br />NOT PROMISES.
            </h2>
          </div>

          {/* Tab selector */}
          <div style={{ display: "flex", gap: 0, marginBottom: 40, borderBottom: "1px solid rgba(201,168,76,0.15)", overflow: "auto" }}>
            {CASE_STUDIES.map((cs, i) => (
              <button key={i} onClick={() => setActiveTab(i)} style={{
                padding: "14px 28px", background: "none", border: "none", cursor: "pointer",
                fontFamily: "Oswald, sans-serif", fontSize: 13, fontWeight: 600,
                letterSpacing: "0.08em", textTransform: "uppercase",
                color: activeTab === i ? "var(--gold)" : "var(--ts)",
                borderBottom: activeTab === i ? "2px solid var(--gold)" : "2px solid transparent",
                marginBottom: -1, transition: "all 0.25s", whiteSpace: "nowrap"
              }}>{cs.tag}</button>
            ))}
          </div>

          {CASE_STUDIES.map((cs, i) => i === activeTab && (
            <div key={i} className="cs-card">
              <div style={{ padding: "48px 48px 0", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48 }}>
                <div>
                  <div className="cs-tag" style={{ marginBottom: 20 }}>{cs.tag}</div>
                  <h3 className="fd" style={{ fontSize: "1.6rem", fontWeight: 600, marginBottom: 28, lineHeight: 1.2 }}>{cs.company}</h3>

                  <div style={{ marginBottom: 24 }}>
                    <div style={{ fontSize: 11, color: "var(--gold)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 10, fontWeight: 600 }}>The Problem</div>
                    <p style={{ fontSize: 14.5, color: "var(--ts)", lineHeight: 1.85 }}>{cs.problem}</p>
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: "var(--gold)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 10, fontWeight: 600 }}>What We Did</div>
                    <p style={{ fontSize: 14.5, color: "var(--ts)", lineHeight: 1.85 }}>{cs.action}</p>
                  </div>
                </div>

                <div>
                  <div style={{ marginBottom: 28 }}>
                    <div style={{ fontSize: 11, color: "var(--gold)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 10, fontWeight: 600 }}>The Outcome</div>
                    <p style={{ fontSize: 14.5, color: "var(--ts)", lineHeight: 1.85 }}>{cs.result}</p>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
                    {cs.stats.map((st, j) => (
                      <div key={j} style={{ background: "var(--d3)", border: "1px solid var(--gold-border)", padding: "20px 16px" }}>
                        <div className="fd" style={{ fontSize: "2rem", fontWeight: 700, color: "var(--gold)", lineHeight: 1 }}>{st.value}</div>
                        <div style={{ fontSize: 11, color: "var(--ts)", marginTop: 8, lineHeight: 1.4 }}>{st.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div style={{ padding: "28px 48px 36px", borderTop: "1px solid rgba(201,168,76,0.1)", marginTop: 40 }}>
                <button className="btn-ghost" onClick={() => scrollTo("contact")}>
                  Get Similar Results <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── INDUSTRIES ── */}
      <section style={{ padding: "120px 5%", background: "var(--black)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <div className="section-tag" style={{ marginBottom: 16 }}>Who We Serve</div>
            <div className="gold-divider" style={{ margin: "0 auto 24px" }} />
            <h2 className="fd" style={{ fontSize: "3.2rem", fontWeight: 700, letterSpacing: "0.02em" }}>BUILT FOR YOUR INDUSTRY</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 1.5 }}>
            {INDUSTRIES.map((ind, i) => (
              <div key={i} className="ind-card">
                <div style={{ width: 52, height: 52, background: "var(--gold-dim)", border: "1px solid var(--gold-border)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
                  <ind.icon size={22} color="var(--gold)" />
                </div>
                <h3 className="fd" style={{ fontSize: "1.05rem", fontWeight: 600, letterSpacing: "0.06em", marginBottom: 10, color: "var(--tp)" }}>{ind.title}</h3>
                <p style={{ fontSize: 13, color: "var(--ts)", lineHeight: 1.7 }}>{ind.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section style={{ padding: "120px 5%", background: "var(--d1)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ marginBottom: 64 }}>
            <div className="section-tag" style={{ marginBottom: 16 }}>Client Voice</div>
            <div className="gold-divider" style={{ marginBottom: 24 }} />
            <h2 className="fd" style={{ fontSize: "3.2rem", fontWeight: 700, letterSpacing: "0.02em" }}>WHAT OPERATORS SAY</h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="t-card">
                <div style={{ display: "flex", gap: 2, marginBottom: 20 }}>
                  {Array.from({ length: t.stars }).map((_, j) => (
                    <Star key={j} size={14} fill="var(--gold)" color="var(--gold)" />
                  ))}
                </div>
                <p className="fs" style={{ fontSize: "1.08rem", color: "var(--tp)", lineHeight: 1.8, marginBottom: 24, fontStyle: "italic" }}>"{t.text}"</p>
                <div style={{ borderTop: "1px solid rgba(201,168,76,0.15)", paddingTop: 20 }}>
                  <div style={{ fontWeight: 600, fontSize: 14, color: "var(--tp)" }}>{t.name}</div>
                  <div style={{ fontSize: 12, color: "var(--gold)", marginTop: 3 }}>{t.title}</div>
                  <div style={{ fontSize: 12, color: "var(--tm)", marginTop: 2 }}>{t.company}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PARTNERS ── */}
      <section id="partners" style={{ padding: "120px 5%", background: "var(--black)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(201,168,76,0.04) 0%, transparent 70%)" }} />
        <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <div style={{ textAlign: "center", marginBottom: 72 }}>
            <div className="section-tag" style={{ marginBottom: 16 }}>Grow With Us</div>
            <div className="gold-divider" style={{ margin: "0 auto 24px" }} />
            <h2 className="fd" style={{ fontSize: "3.4rem", fontWeight: 700, letterSpacing: "0.02em", lineHeight: 1.05, marginBottom: 20 }}>
              JOIN THE FACILIO NETWORK
            </h2>
            <p style={{ fontSize: 15, color: "var(--ts)", maxWidth: 520, margin: "0 auto", lineHeight: 1.85 }}>
              Whether you're a licensed technician or a regional service company — we have work for you. Our platform dispatches jobs directly to your phone.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }}>
            {[
              {
                tag: "For Technicians",
                title: "Join Our Technician Network",
                desc: "Get steady work dispatched to your area. No cold calling, no bidding, no chasing clients. We send the jobs, you show up and do great work.",
                perks: ["Consistent job flow in your area", "Same-week payment", "Dedicated tech support", "Performance-based bonuses"],
                cta: "Apply as a Technician",
              },
              {
                tag: "For Service Companies",
                title: "Become a Service Partner",
                desc: "Scale your business through our enterprise client network. We connect you to multi-location operators who need reliable, vetted vendors — now.",
                perks: ["Access to enterprise contracts", "White-label service delivery", "Dedicated partner manager", "Co-marketing opportunities"],
                cta: "Apply as a Partner",
              },
            ].map((p, i) => (
              <div key={i} style={{ background: "var(--d2)", border: "1px solid var(--gold-border)", padding: "48px 44px 44px" }}>
                <div className="cs-tag" style={{ marginBottom: 20 }}>{p.tag}</div>
                <h3 className="fd" style={{ fontSize: "1.7rem", fontWeight: 600, letterSpacing: "0.04em", marginBottom: 16, lineHeight: 1.2 }}>{p.title}</h3>
                <p style={{ fontSize: 14.5, color: "var(--ts)", lineHeight: 1.85, marginBottom: 28 }}>{p.desc}</p>
                <div style={{ marginBottom: 36 }}>
                  {p.perks.map((perk, j) => (
                    <div key={j} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                      <CheckCircle size={14} color="var(--gold)" />
                      <span style={{ fontSize: 13.5, color: "var(--ts)" }}>{perk}</span>
                    </div>
                  ))}
                </div>
                <button className="btn-gold" onClick={() => scrollTo("contact")}>
                  {p.cta} <ArrowRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section style={{ padding: "100px 5%", background: "var(--d1)" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div className="section-tag" style={{ marginBottom: 16 }}>Common Questions</div>
            <h2 className="fd" style={{ fontSize: "2.8rem", fontWeight: 700, letterSpacing: "0.02em" }}>FREQUENTLY ASKED</h2>
          </div>
          {FAQS.map((faq, i) => (
            <div key={i} className="faq-item">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "22px 0", background: "none", border: "none", cursor: "pointer", color: "var(--tp)", textAlign: "left" }}
              >
                <span className="fd" style={{ fontSize: "1.05rem", fontWeight: 500, letterSpacing: "0.04em" }}>{faq.q}</span>
                <div style={{ color: "var(--gold)", flexShrink: 0, marginLeft: 16 }}>
                  {openFaq === i ? <Minus size={16} /> : <Plus size={16} />}
                </div>
              </button>
              {openFaq === i && (
                <div style={{ paddingBottom: 22 }}>
                  <p style={{ fontSize: 14.5, color: "var(--ts)", lineHeight: 1.85 }}>{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section style={{ padding: "120px 5%", background: "var(--black)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 90% 80% at 50% 50%, rgba(201,168,76,0.06) 0%, transparent 70%)" }} />
        <div className="hero-grid" style={{ opacity: 0.4 }} />
        <div style={{ position: "relative", zIndex: 1, textAlign: "center", maxWidth: 700, margin: "0 auto" }}>
          <div className="section-tag" style={{ marginBottom: 20 }}>Ready?</div>
          <h2 className="fd" style={{ fontSize: "4rem", fontWeight: 700, letterSpacing: "0.02em", lineHeight: 1, marginBottom: 24 }}>
            SIMPLIFY YOUR<br />
            <span className="gold-grad">FACILITY OPERATIONS</span><br />
            TODAY.
          </h2>
          <p style={{ fontSize: 16, color: "var(--ts)", marginBottom: 48, lineHeight: 1.85 }}>
            Join hundreds of operators who've replaced the chaos of managing multiple vendors with a single, powerful solution.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <button className="btn-gold" style={{ fontSize: 14, padding: "16px 36px" }} onClick={() => scrollTo("contact")}>
              Get Service Now <ArrowRight size={16} />
            </button>
            <button className="btn-ghost" style={{ fontSize: 14, padding: "15px 36px" }} onClick={() => scrollTo("contact")}>
              Talk to Our Team <Phone size={15} />
            </button>
          </div>
        </div>
      </section>

      {/* ── CONTACT FORM ── */}
      <section id="contact" style={{ padding: "120px 5%", background: "var(--d1)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 80, alignItems: "start" }}>
          <div>
            <div className="section-tag" style={{ marginBottom: 16 }}>Contact Us</div>
            <div className="gold-divider" style={{ marginBottom: 24 }} />
            <h2 className="fd" style={{ fontSize: "3rem", fontWeight: 700, letterSpacing: "0.02em", lineHeight: 1.05, marginBottom: 24 }}>
              LET'S TALK<br />OPERATIONS.
            </h2>
            <p style={{ fontSize: 15, color: "var(--ts)", lineHeight: 1.85, marginBottom: 48 }}>
              Whether you're managing 3 locations or 300, we'll assess your needs and build a coverage plan within 48 hours.
            </p>

            {[
              { icon: Phone, label: "Call Us", val: "+1 (800) FACILIO" },
              { icon: Mail, label: "Email Us", val: "hello@facilio.com" },
              { icon: Globe, label: "Coverage", val: "All 50 States, 24/7" },
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", gap: 16, alignItems: "center", marginBottom: 24 }}>
                <div style={{ width: 44, height: 44, background: "var(--gold-dim)", border: "1px solid var(--gold-border)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <item.icon size={18} color="var(--gold)" />
                </div>
                <div>
                  <div style={{ fontSize: 11, color: "var(--tm)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 3 }}>{item.label}</div>
                  <div style={{ fontSize: 15, color: "var(--tp)", fontWeight: 500 }}>{item.val}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ background: "var(--d2)", border: "1px solid var(--gold-border)", padding: "48px 44px" }}>
            {submitted ? (
              <div style={{ textAlign: "center", padding: "40px 0" }}>
                <CheckCircle size={56} color="var(--gold)" style={{ marginBottom: 24 }} />
                <h3 className="fd" style={{ fontSize: "2rem", fontWeight: 700, marginBottom: 12, color: "var(--tp)" }}>REQUEST RECEIVED</h3>
                <p style={{ color: "var(--ts)", lineHeight: 1.8 }}>Our team will contact you within 2 business hours with a tailored service plan.</p>
              </div>
            ) : (
              <>
                <h3 className="fd" style={{ fontSize: "1.5rem", fontWeight: 600, letterSpacing: "0.05em", marginBottom: 32, borderBottom: "1px solid rgba(201,168,76,0.15)", paddingBottom: 20 }}>
                  REQUEST SERVICE OR PARTNERSHIP
                </h3>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                  {[
                    { key: "name", label: "Full Name", placeholder: "Your name" },
                    { key: "company", label: "Company", placeholder: "Company name" },
                    { key: "email", label: "Email Address", placeholder: "your@email.com" },
                    { key: "phone", label: "Phone Number", placeholder: "+1 (000) 000-0000" },
                  ].map(f => (
                    <div key={f.key}>
                      <label style={{ fontSize: 11, color: "var(--gold)", letterSpacing: "0.12em", textTransform: "uppercase", display: "block", marginBottom: 8 }}>{f.label}</label>
                      <input className="f-input" placeholder={f.placeholder} value={formData[f.key]} onChange={e => setFormData({ ...formData, [f.key]: e.target.value })} />
                    </div>
                  ))}
                </div>
                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 11, color: "var(--gold)", letterSpacing: "0.12em", textTransform: "uppercase", display: "block", marginBottom: 8 }}>Service Type</label>
                  <select className="f-input" value={formData.service} onChange={e => setFormData({ ...formData, service: e.target.value })}
                    style={{ appearance: "none", cursor: "pointer" }}>
                    <option value="" style={{ background: "#141414" }}>Select a service</option>
                    {["HVAC Systems", "Plumbing", "Electrical", "Locksmith", "General Maintenance", "Emergency Repair", "Partnership Inquiry"].map(opt => (
                      <option key={opt} value={opt} style={{ background: "#141414" }}>{opt}</option>
                    ))}
                  </select>
                </div>
                <div style={{ marginBottom: 28 }}>
                  <label style={{ fontSize: 11, color: "var(--gold)", letterSpacing: "0.12em", textTransform: "uppercase", display: "block", marginBottom: 8 }}>Message</label>
                  <textarea className="f-input" rows={4} placeholder="Tell us about your facilities and what you need..." value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })} style={{ resize: "none" }} />
                </div>
                <button className="btn-gold" style={{ width: "100%", justifyContent: "center", padding: "16px" }} onClick={handleSubmit}>
                  Submit Request <Send size={15} />
                </button>
                <p style={{ fontSize: 11, color: "var(--tm)", textAlign: "center", marginTop: 16, lineHeight: 1.7 }}>We respond within 2 business hours. No spam, no fluff.</p>
              </>
            )}
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: "var(--black)", borderTop: "1px solid var(--gold-border)", padding: "64px 5% 40px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48, marginBottom: 56 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
                <div style={{ width: 34, height: 34, border: "1.5px solid var(--gold)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <div style={{ width: 16, height: 16, background: "var(--gold)" }} />
                </div>
                <div>
                  <div className="fd" style={{ fontSize: 18, fontWeight: 700, letterSpacing: "0.06em", color: "var(--tp)", lineHeight: 1 }}>FACILIO</div>
                  <div style={{ fontSize: 9, letterSpacing: "0.22em", color: "var(--gold)", textTransform: "uppercase", marginTop: 2 }}>by Manticore.tech</div>
                </div>
              </div>
              <p style={{ fontSize: 13.5, color: "var(--ts)", lineHeight: 1.85, maxWidth: 280, marginBottom: 24 }}>
                Nationwide facility management built for multi-location businesses that demand reliability, speed, and accountability.
              </p>
              <div style={{ fontSize: 12, color: "var(--tm)" }}>© 2025 Facilio · Manticore.tech · All rights reserved.</div>
            </div>
            {[
              { head: "Services", links: ["HVAC", "Plumbing", "Electrical", "Locksmith", "Maintenance", "Emergency"] },
              { head: "Company", links: ["About Facilio", "Manticore.tech", "Case Studies", "Industries", "Careers"] },
              { head: "Partners", links: ["Join as Technician", "Service Partners", "Enterprise", "Contact Us", "Support"] },
            ].map((col, i) => (
              <div key={i}>
                <div className="fd" style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.15em", color: "var(--gold)", textTransform: "uppercase", marginBottom: 20 }}>{col.head}</div>
                {col.links.map(l => <span key={l} className="footer-link">{l}</span>)}
              </div>
            ))}
          </div>
          <div style={{ borderTop: "1px solid rgba(201,168,76,0.1)", paddingTop: 28, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
            <div style={{ fontSize: 12, color: "var(--tm)" }}>Privacy Policy · Terms of Service · Cookie Policy</div>
            <div style={{ display: "flex", gap: 12 }}>
              <button className="btn-gold" style={{ fontSize: 11, padding: "9px 20px" }} onClick={() => scrollTo("contact")}>Get Service</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
