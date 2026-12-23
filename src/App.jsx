import React, { useEffect, useMemo, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import {
  ArrowRight, ArrowUpRight, Bot, Braces, Check, ChevronDown, Code2,
  Globe, Instagram, LayoutDashboard, Mail, Menu, MessageCircle, Monitor,
  Phone, Send, ShieldCheck, Sparkles, Workflow, X, Zap, LogOut,
  RefreshCw, Search, ExternalLink, Clock3, CircleDollarSign, Users,
  BriefcaseBusiness, TrendingUp, FileText, CheckCircle2
} from "lucide-react";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

const services = [
  { icon: Monitor, number: "01", title: "Website Development", desc: "Fast, responsive websites that make your business look credible and turn visitors into enquiries.", tags: ["Business websites", "Restaurant websites", "Landing pages"] },
  { icon: Braces, number: "02", title: "Website Edits & Support", desc: "Improve an existing website, fix issues, add features or keep your digital presence up to date.", tags: ["Redesigns", "Bug fixes", "Maintenance"] },
  { icon: Bot, number: "03", title: "AI Agents", desc: "Practical AI assistants that answer common questions, qualify leads and support your customers.", tags: ["AI chat assistants", "Lead qualification", "Voice agents"] },
  { icon: Workflow, number: "04", title: "Business Automation", desc: "Connect the tools you already use and reduce repetitive manual work with smart workflows.", tags: ["n8n workflows", "Notifications", "CRM automation"] },
  { icon: Globe, number: "05", title: "E-commerce Solutions", desc: "Sell online with product catalogues, cart, order management and secure payment integrations.", tags: ["Online stores", "Order management", "Payment integration"] },
  { icon: Sparkles, number: "06", title: "Branding & Creative", desc: "Build a consistent first impression with logos, visual assets and digital brand direction.", tags: ["Logo design", "Social creatives", "Brand identity"] }
];

const projects = [
  { name: "Alpha Food Court", type: "Restaurant Website", desc: "A restaurant ordering experience with a digital menu, categories and customer-friendly ordering flow.", tag: "Food & Hospitality", color: "project-orange", initials: "AF" },
  { name: "VELZO Store", type: "E-commerce", desc: "A streetwear storefront concept focused on product presentation, shopping and order management.", tag: "Retail", color: "project-blue", initials: "VZ" },
  { name: "AI Support Assistant", type: "AI Automation Concept", desc: "A customer-support assistant concept designed to handle routine questions and route useful enquiries.", tag: "AI & Automation", color: "project-purple", initials: "AI" }
];

const team = [
  { role: "Founder & Project Lead", title: "Jayanth", initials: "JK", desc: "Client communication, project planning and delivery coordination." },
  { role: "Web Development", title: "Team Member 02", initials: "WD", desc: "Website development, integrations and technical implementation." },
  { role: "Design & AI Automation", title: "Team Member 03", initials: "DA", desc: "UI design, creative assets and automation workflows." }
];

const emptyForm = { name: "", email: "", phone: "", business: "", service: "Website Development", budget: "₹2,000–₹5,000", details: "" };
const statuses = ["New", "Contacted", "Quotation Sent", "In Progress", "Won", "Lost"];

function Header({ onEnquire }) {
  const [open, setOpen] = useState(false);
  const links = [["Services", "#services"], ["Work", "#work"], ["About", "#about"], ["Contact", "#contact"]];
  return <header className="site-header">
    <div className="container nav-wrap">
      <a className="brand" href="#" aria-label="VELZO DIGITAL home"><span className="brand-mark">V<span>.</span></span><span>VELZO <b>DIGITAL</b></span></a>
      <nav className={open ? "nav-links open" : "nav-links"}>
        {links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        <button className="btn btn-small btn-primary mobile-cta" onClick={() => { setOpen(false); onEnquire(); }}>Start a project <ArrowUpRight size={15}/></button>
      </nav>
      <div className="nav-actions">
        <a className="nav-admin" href="/admin">Team login</a>
        <button className="btn btn-small btn-primary desktop-cta" onClick={onEnquire}>Start a project <ArrowUpRight size={15}/></button>
        <button className="menu-toggle" aria-label="Toggle menu" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      </div>
    </div>
  </header>;
}

function SectionHeading({ eyebrow, title, text, center = false }) {
  return <div className={`section-heading ${center ? "center" : ""}`}>
    <div className="eyebrow"><span></span>{eyebrow}</div>
    <h2>{title}</h2>
    {text && <p>{text}</p>}
  </div>;
}

function EnquiryModal({ open, onClose }) {
  const [form, setForm] = useState(emptyForm);
  const [state, setState] = useState("idle");
  const [error, setError] = useState("");
  useEffect(() => {
    if (!open) { setState("idle"); setError(""); }
  }, [open]);
  if (!open) return null;

  const update = (key, value) => setForm(current => ({ ...current, [key]: value }));
  const submit = async (event) => {
    event.preventDefault();
    setError("");
    if (!supabase) {
      setError("The enquiry system is not configured yet. Please contact us through WhatsApp or email.");
      return;
    }
    setState("loading");
    const { error: insertError } = await supabase.from("leads").insert([{
      name: form.name.trim(),
      email: form.email.trim() || null,
      phone: form.phone.trim(),
      business: form.business.trim() || null,
      service: form.service,
      budget: form.budget,
      details: form.details.trim(),
      status: "New"
    }]);
    if (insertError) {
      setState("idle");
      setError("We couldn't submit your enquiry. Please try again or contact us directly.");
      console.error(insertError);
      return;
    }
    setState("success");
    setForm(emptyForm);
  };

  return <div className="modal-backdrop" role="presentation" onMouseDown={e => e.target === e.currentTarget && onClose()}>
    <div className="modal-card" role="dialog" aria-modal="true" aria-labelledby="enquiry-title">
      <button className="modal-close" onClick={onClose} aria-label="Close"><X/></button>
      {state === "success" ? <div className="success-state">
        <div className="success-icon"><Check size={30}/></div>
        <div className="eyebrow">ENQUIRY RECEIVED</div>
        <h2>Thanks for reaching out.</h2>
        <p>Your project enquiry has been submitted. The VELZO DIGITAL team will review it and contact you.</p>
        <button className="btn btn-primary" onClick={onClose}>Done <ArrowRight size={16}/></button>
      </div> : <>
        <div className="eyebrow">LET'S BUILD SOMETHING</div>
        <h2 id="enquiry-title">Tell us about your project.</h2>
        <p className="modal-intro">Share a few details. We'll get back to you with the next steps.</p>
        <form className="enquiry-form" onSubmit={submit}>
          <div className="form-grid">
            <label>Your name *<input required maxLength="100" value={form.name} onChange={e => update("name", e.target.value)} placeholder="Full name"/></label>
            <label>Business name<input maxLength="150" value={form.business} onChange={e => update("business", e.target.value)} placeholder="Your business"/></label>
            <label>WhatsApp number *<input required maxLength="30" value={form.phone} onChange={e => update("phone", e.target.value)} placeholder="+91 00000 00000"/></label>
            <label>Email address<input type="email" maxLength="254" value={form.email} onChange={e => update("email", e.target.value)} placeholder="you@example.com"/></label>
            <label>Service needed<select value={form.service} onChange={e => update("service", e.target.value)}>{services.map(s => <option key={s.title}>{s.title}</option>)}</select></label>
            <label>Estimated budget<select value={form.budget} onChange={e => update("budget", e.target.value)}>{["Below ₹2,000", "₹2,000–₹5,000", "₹5,000–₹10,000", "₹10,000+", "Not decided"].map(x => <option key={x}>{x}</option>)}</select></label>
          </div>
          <label>Tell us what you need *<textarea required minLength="10" maxLength="3000" rows="4" value={form.details} onChange={e => update("details", e.target.value)} placeholder="Describe your website, edits, AI agent or automation idea..."/></label>
          {error && <div className="form-error">{error}</div>}
          <button className="btn btn-primary submit-btn" disabled={state === "loading"}>{state === "loading" ? "Submitting..." : "Send project enquiry"} <Send size={16}/></button>
          <small className="privacy-note"><ShieldCheck size={13}/> Your information is used only to respond to your enquiry.</small>
        </form>
      </>}
    </div>
  </div>;
}

function LandingPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const openModal = () => setModalOpen(true);
  return <>
    <Header onEnquire={openModal}/>
    <main>
      <section className="hero">
        <div className="hero-grid"></div>
        <div className="container hero-content">
          <div className="hero-copy">
            <div className="availability"><span className="pulse-dot"></span> DIGITAL PARTNER FOR AMBITIOUS BUSINESSES</div>
            <h1>We build digital.<br/><span>We automate.</span><br/>You grow.</h1>
            <p className="hero-description">Websites that work harder. AI solutions that save time. Digital experiences that help your business move forward.</p>
            <div className="hero-buttons">
              <button className="btn btn-primary btn-large" onClick={openModal}>Start your project <ArrowUpRight size={18}/></button>
              <a className="btn btn-ghost btn-large" href="#work">Explore our work <ArrowRight size={17}/></a>
            </div>
            <div className="hero-proof"><div className="proof-avatars"><span>W</span><span>A</span><span>D</span></div><p><b>Web • AI • Automation</b><br/>One team for your digital needs</p></div>
          </div>
          <div className="hero-visual" aria-label="Digital services illustration">
            <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
            <div className="visual-glow"></div>
            <div className="visual-card main-visual-card">
              <div className="visual-top"><span className="window-dots"><i></i><i></i><i></i></span><span>VELZO / DIGITAL</span><span className="live-label">LIVE</span></div>
              <div className="visual-main"><div className="visual-kicker">DIGITAL EXPERIENCE</div><div className="visual-title">Ideas into<br/><em>impact.</em></div><div className="visual-lines"><i></i><i></i><i></i></div><div className="visual-button"></div></div>
              <div className="visual-bottom"><span><Code2 size={14}/> DEVELOPMENT</span><span><Bot size={14}/> AI SYSTEMS</span></div>
            </div>
            <div className="floating-card floating-ai"><span className="float-icon purple"><Bot size={18}/></span><div><b>AI Assistant</b><small>Ready to help</small></div><span className="float-status"></span></div>
            <div className="floating-card floating-web"><span className="float-icon orange"><Zap size={18}/></span><div><b>Website launch</b><small>Built for growth</small></div><CheckCircle2 size={17} className="float-check"/></div>
            <div className="hero-index">01 <span>/</span> 05</div>
          </div>
        </div>
        <div className="container hero-bottom"><span>WHAT WE DO</span><div className="hero-bottom-line"></div><span>WEB DEVELOPMENT</span><span>AI AGENTS</span><span>AUTOMATION</span><span>BRANDING</span></div>
      </section>

      <section className="trust-strip"><div className="container trust-inner"><span>BUILT FOR LOCAL BUSINESSES & GROWING BRANDS</span><b>THINK BIGGER.</b><b>BUILD SMARTER.</b><b>MOVE FASTER.</b></div></section>

      <section className="section services-section" id="services">
        <div className="container">
          <SectionHeading eyebrow="OUR SERVICES" title={<>Digital tools for your<br/><span className="text-gradient">next stage of growth.</span></>} text="From your first website to connected AI workflows, we help turn business needs into useful digital solutions."/>
          <div className="services-grid">{services.map((s) => {
            const Icon = s.icon;
            return <article className="service-card" key={s.number}><div className="service-top"><span>{s.number} / 06</span><Icon size={23}/></div><h3>{s.title}</h3><p>{s.desc}</p><div className="service-tags">{s.tags.map(t => <span key={t}>{t}</span>)}</div><button className="text-link" onClick={openModal}>Discuss this service <ArrowUpRight size={15}/></button></article>;
          })}</div>
        </div>
      </section>

      <section className="section work-section" id="work">
        <div className="container">
          <div className="work-heading"><SectionHeading eyebrow="SELECTED WORK" title={<>Ideas made <span className="text-gradient">real.</span></>} text="A look at projects and concepts from our digital workbench."/ ><button className="btn btn-outline" onClick={openModal}>Have a project? <ArrowUpRight size={16}/></button></div>
          <div className="projects-grid">{projects.map((p, i) => <article className="project-card" key={p.name}><div className={`project-art ${p.color}`}><div className="project-art-top"><span>{p.tag}</span><ArrowUpRight size={18}/></div><div className="project-art-center"><div className="project-monogram">{p.initials}</div><span>{p.name}</span></div><div className="project-art-bottom"><span>VELZO DIGITAL</span><span>0{i+1}</span></div></div><div className="project-info"><div><span className="project-type">{p.type}</span><h3>{p.name}</h3><p>{p.desc}</p></div><button aria-label={`Enquire about ${p.name}`} onClick={openModal}><ArrowUpRight/></button></div></article>)}</div>
          <p className="portfolio-note">Portfolio note: selected items include project examples and concepts. Ask us for a live walkthrough and current project references.</p>
        </div>
      </section>

      <section className="section process-section">
        <div className="container process-layout"><div><SectionHeading eyebrow="HOW WE WORK" title={<>Clear process.<br/><span className="text-gradient">No guesswork.</span></>} text="A simple, collaborative process that keeps your project moving."/><button className="btn btn-primary" onClick={openModal}>Let's talk about your idea <ArrowUpRight size={16}/></button></div><div className="process-list">{[["01","Discover","We understand your business, goals, audience and must-have features."],["02","Plan & Design","We agree on the scope, timeline and direction before development."],["03","Build & Review","We develop, share progress and refine the work with your feedback."],["04","Launch & Support","We test, launch and explain the handover and support options."]].map(x => <div className="process-item" key={x[0]}><span className="process-number">{x[0]}</span><div><h3>{x[1]}</h3><p>{x[2]}</p></div><ArrowUpRight size={17}/></div>)}</div></div>
      </section>

      <section className="section about-section" id="about">
        <div className="container about-layout"><div className="about-visual"><div className="about-orb"></div><div className="about-label"><span className="pulse-dot"></span> SMALL TEAM. BIG IDEAS.</div><div className="about-big">V<span>.</span></div><div className="about-caption">DIGITAL BY DESIGN<br/>BUILT WITH PURPOSE</div></div><div className="about-copy"><SectionHeading eyebrow="ABOUT VELZO DIGITAL" title={<>Your ideas deserve<br/><span className="text-gradient">a capable team.</span></>} text="VELZO DIGITAL is a three-person digital studio focused on helping businesses build a stronger online presence and work smarter with technology."/><p>We bring together project coordination, web development, design and AI automation. We keep communication clear, explain the options and build around the real needs of each business.</p><div className="team-grid">{team.map(t => <div className="team-card" key={t.role}><div className="team-avatar">{t.initials}</div><div><b>{t.title}</b><span>{t.role}</span></div></div>)}</div><small className="team-edit-note">Replace the placeholder team names with your friends' names before launch.</small></div></div>
      </section>

      <section className="cta-section" id="contact"><div className="container cta-inner"><div className="cta-glow"></div><div className="eyebrow"><span></span> HAVE AN IDEA?</div><h2>Let's make your next<br/><span className="text-gradient">move a digital one.</span></h2><p>Tell us what you're trying to build. We'll help you figure out the next step.</p><button className="btn btn-primary btn-large" onClick={openModal}>Start a project <ArrowUpRight size={18}/></button><div className="cta-decoration">V<span>.</span></div></div></section>
    </main>
    <footer className="footer"><div className="container footer-main"><div><a className="brand" href="#"><span className="brand-mark">V<span>.</span></span><span>VELZO <b>DIGITAL</b></span></a><p>We build. We automate. We grow.</p></div><div className="footer-links"><a href="#services">Services</a><a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact</a><a href="/admin">Team login</a></div><div className="footer-contact"><a href="mailto:hello@velzodigital.com"><Mail size={15}/> hello@velzodigital.com</a><a href="https://wa.me/" target="_blank" rel="noreferrer"><MessageCircle size={15}/> WhatsApp us</a></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} VELZO DIGITAL. All rights reserved.</span><span>Designed to move businesses forward.</span></div></footer>
    <EnquiryModal open={modalOpen} onClose={() => setModalOpen(false)}/>
  </>;
}

function AdminLogin({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const submit = async e => {
    e.preventDefault(); setBusy(true); setError("");
    if (!supabase) { setError("Supabase is not configured. Add your VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY."); setBusy(false); return; }
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setError("Login failed. Check your email, password and admin account setup.");
    else onLogin();
    setBusy(false);
  };
  return <div className="admin-login-page"><div className="login-glow"></div><a className="brand login-brand" href="/"><span className="brand-mark">V<span>.</span></span><span>VELZO <b>DIGITAL</b></span></a><form className="login-card" onSubmit={submit}><div className="login-icon"><ShieldCheck/></div><div className="eyebrow">TEAM ACCESS</div><h1>Welcome back.</h1><p>Sign in to manage agency enquiries and projects.</p><label>Email address<input required type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="team@youragency.com"/></label><label>Password<input required type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Your password"/></label>{error && <div className="form-error">{error}</div>}<button className="btn btn-primary submit-btn" disabled={busy}>{busy ? "Signing in..." : "Sign in"} <ArrowRight size={16}/></button><a className="back-home" href="/">← Back to website</a></form><span className="login-footer">PRIVATE TEAM DASHBOARD · VELZO DIGITAL</span></div>;
}

function AdminDashboard({ session, onLogout }) {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const [saving, setSaving] = useState(false);

  const loadLeads = async () => {
    if (!supabase) return;
    setLoading(true); setError("");
    const { data, error } = await supabase.from("leads").select("*").order("created_at", { ascending: false });
    if (error) setError("Unable to load enquiries. Confirm the SQL setup and that this user is an approved admin.");
    else setLeads(data || []);
    setLoading(false);
  };
  useEffect(() => { loadLeads(); }, []);

  const filtered = useMemo(() => leads.filter(l => {
    const matchesStatus = filter === "All" || l.status === filter;
    const q = search.toLowerCase();
    const matchesSearch = !q || [l.name, l.business, l.email, l.phone, l.service].filter(Boolean).some(v => v.toLowerCase().includes(q));
    return matchesStatus && matchesSearch;
  }), [leads, filter, search]);

  const updateLead = async (id, updates) => {
    setSaving(true); setError("");
    const { data, error } = await supabase.from("leads").update(updates).eq("id", id).select().single();
    if (error) setError("Could not save changes. Check admin permissions and try again.");
    else {
      setLeads(current => current.map(l => l.id === id ? data : l));
      setSelected(data);
    }
    setSaving(false);
  };

  const stats = [
    { label: "Total enquiries", value: leads.length, icon: Users, tone: "blue" },
    { label: "New enquiries", value: leads.filter(l => l.status === "New").length, icon: Zap, tone: "orange" },
    { label: "In progress", value: leads.filter(l => l.status === "In Progress").length, icon: BriefcaseBusiness, tone: "purple" },
    { label: "Won projects", value: leads.filter(l => l.status === "Won").length, icon: TrendingUp, tone: "green" }
  ];

  return <div className="dashboard-shell">
    <aside className="admin-sidebar"><a className="brand" href="/"><span className="brand-mark">V<span>.</span></span><span>VELZO <b>DIGITAL</b></span></a><div className="sidebar-label">WORKSPACE</div><a className="sidebar-link active" href="/admin"><LayoutDashboard size={17}/> Overview</a><a className="sidebar-link" href="/#services"><Code2 size={17}/> Services</a><div className="sidebar-bottom"><div className="admin-user"><div className="user-avatar">{(session.user.email || "A").slice(0,1).toUpperCase()}</div><div><b>Agency admin</b><small>{session.user.email}</small></div></div><button className="sidebar-logout" onClick={onLogout}><LogOut size={16}/> Sign out</button><a className="sidebar-home" href="/">← View public website</a></div></aside>
    <main className="dashboard-main"><div className="dashboard-top"><div><div className="eyebrow">AGENCY WORKSPACE</div><h1>Enquiry overview</h1><p>Manage incoming project requests and keep your pipeline moving.</p></div><button className="btn btn-outline" onClick={loadLeads}><RefreshCw size={15}/> Refresh</button></div>
      <div className="stats-grid">{stats.map(s => { const Icon = s.icon; return <div className="stat-card" key={s.label}><div className={`stat-icon ${s.tone}`}><Icon size={19}/></div><span>{s.label}</span><strong>{s.value}</strong></div>; })}</div>
      <div className="leads-panel"><div className="panel-heading"><div><h2>Project enquiries</h2><p>Review, update and follow up with potential clients.</p></div><span className="lead-count">{leads.length} total</span></div>
        <div className="lead-toolbar"><div className="search-box"><Search size={16}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search name, business, service..."/></div><select value={filter} onChange={e => setFilter(e.target.value)}><option>All</option>{statuses.map(s => <option key={s}>{s}</option>)}</select></div>
        {error && <div className="form-error dashboard-error">{error}</div>}
        {loading ? <div className="empty-state"><RefreshCw className="spin"/> Loading enquiries...</div> : filtered.length === 0 ? <div className="empty-state"><FileText size={30}/><b>No enquiries found</b><span>New project enquiries will appear here.</span></div> :
          <div className="table-wrap"><table className="leads-table"><thead><tr><th>CLIENT</th><th>SERVICE</th><th>BUDGET</th><th>STATUS</th><th>RECEIVED</th><th></th></tr></thead><tbody>{filtered.map(l => <tr key={l.id}><td><b>{l.name}</b><small>{l.business || l.email || l.phone}</small></td><td>{l.service}</td><td>{l.budget || "—"}</td><td><span className={`status-pill status-${(l.status || "New").toLowerCase().replaceAll(" ", "-")}`}>{l.status}</span></td><td>{new Date(l.created_at).toLocaleDateString("en-IN")}</td><td><button className="view-lead" onClick={() => setSelected(l)}>View <ArrowUpRight size={14}/></button></td></tr>)}</tbody></table></div>}
      </div>
      <div className="dashboard-footnote"><ShieldCheck size={15}/> Enquiries are private and visible only to approved agency admins.</div>
    </main>
    {selected && <div className="detail-backdrop" onMouseDown={e => e.target === e.currentTarget && setSelected(null)}><aside className="lead-detail"><div className="detail-header"><div><div className="eyebrow">ENQUIRY DETAILS</div><h2>{selected.name}</h2></div><button className="icon-button" onClick={() => setSelected(null)}><X/></button></div><div className="detail-contact"><span><Phone size={15}/>{selected.phone}</span>{selected.email && <span><Mail size={15}/>{selected.email}</span>}{selected.business && <span><BriefcaseBusiness size={15}/>{selected.business}</span>}</div><div className="detail-field"><label>Requested service</label><b>{selected.service}</b></div><div className="detail-field"><label>Estimated budget</label><b>{selected.budget || "Not specified"}</b></div><div className="detail-field"><label>Project details</label><p>{selected.details}</p></div><div className="detail-field"><label>Pipeline status</label><select value={selected.status} onChange={e => updateLead(selected.id, { status: e.target.value })}>{statuses.map(s => <option key={s}>{s}</option>)}</select></div><div className="detail-field"><label>Assigned team member</label><input value={selected.assigned_to || ""} onChange={e => setSelected(v => ({ ...v, assigned_to: e.target.value }))} placeholder="e.g. Jayanth / Developer"/></div><div className="detail-field"><label>Internal notes</label><textarea rows="4" value={selected.admin_notes || ""} onChange={e => setSelected(v => ({ ...v, admin_notes: e.target.value }))} placeholder="Follow-up date, quotation, requirements..."/></div><button className="btn btn-primary submit-btn" disabled={saving} onClick={() => updateLead(selected.id, { assigned_to: selected.assigned_to || null, admin_notes: selected.admin_notes || null })}>{saving ? "Saving..." : "Save changes"} <Check size={16}/></button><div className="detail-actions"><a href={`https://wa.me/${(selected.phone || "").replace(/\D/g, "")}`} target="_blank" rel="noreferrer"><MessageCircle size={15}/> WhatsApp client</a>{selected.email && <a href={`mailto:${selected.email}`}><Mail size={15}/> Email client</a>}</div></aside></div>}
  </div>;
}

function AdminApp() {
  const [session, setSession] = useState(null);
  const [checking, setChecking] = useState(true);
  useEffect(() => {
    if (!supabase) { setChecking(false); return; }
    supabase.auth.getSession().then(({ data }) => { setSession(data.session); setChecking(false); });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => setSession(nextSession));
    return () => listener.subscription.unsubscribe();
  }, []);
  const logout = async () => { await supabase?.auth.signOut(); setSession(null); };
  if (checking) return <div className="loading-screen"><div className="brand-mark">V<span>.</span></div><p>Loading secure workspace...</p></div>;
  return session ? <AdminDashboard session={session} onLogout={logout}/> : <AdminLogin onLogin={async () => { const { data } = await supabase.auth.getSession(); setSession(data.session); }}/>;
}

export default function App() {
  const isAdmin = window.location.pathname.startsWith("/admin");
  return isAdmin ? <AdminApp/> : <LandingPage/>;
}
