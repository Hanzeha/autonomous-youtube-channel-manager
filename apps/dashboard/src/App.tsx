import { useMemo, useState } from "react";
import {
  Activity, ArrowUpRight, BarChart3, BookOpen, Check, ChevronRight,
  Clapperboard, Command, Compass, Copy, FileText, Gauge, Lightbulb,
  ListVideo, Menu, Search, Settings2, ShieldCheck, Sparkles, WandSparkles,
  X, Youtube,
} from "lucide-react";

type SectionId = "overview" | "research" | "ideas" | "scripts" | "production" | "publishing" | "analytics" | "settings";

type Section = {
  id: SectionId;
  label: string;
  description: string;
  icon: typeof Gauge;
};

const sections: Section[] = [
  { id: "overview", label: "Overview", description: "Your channel command centre", icon: Gauge },
  { id: "research", label: "Niche research", description: "Validate opportunities with evidence", icon: Compass },
  { id: "ideas", label: "Video ideas", description: "Find repeatable, original topics", icon: Lightbulb },
  { id: "scripts", label: "Script studio", description: "Turn an approved idea into a story", icon: FileText },
  { id: "production", label: "Production", description: "Plan scenes, assets and editing", icon: Clapperboard },
  { id: "publishing", label: "SEO & publishing", description: "Package and review each release", icon: ListVideo },
  { id: "analytics", label: "Analytics", description: "Learn from verified channel data", icon: BarChart3 },
  { id: "settings", label: "Channel setup", description: "Set your goals and working rules", icon: Settings2 },
];

const workflowCards = [
  { id: "research" as const, title: "Research a niche", detail: "Compare demand, competition and production fit.", icon: Compass },
  { id: "ideas" as const, title: "Generate video ideas", detail: "Build a ranked backlog with evidence and hooks.", icon: Lightbulb },
  { id: "scripts" as const, title: "Write a script", detail: "Create an original, fact-checkable story.", icon: FileText },
  { id: "production" as const, title: "Plan production", detail: "Map scenes, voice, visuals and edit steps.", icon: Clapperboard },
  { id: "publishing" as const, title: "Prepare a release", detail: "Create metadata and a pre-publish checklist.", icon: Youtube },
  { id: "analytics" as const, title: "Review performance", detail: "Turn real metrics into the next experiment.", icon: Activity },
];

function App() {
  const [active, setActive] = useState<SectionId>("overview");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [channelName, setChannelName] = useState(() => localStorage.getItem("channel-os:name") ?? "");
  const [audience, setAudience] = useState(() => localStorage.getItem("channel-os:audience") ?? "Global English-speaking audience");
  const [budget, setBudget] = useState(() => localStorage.getItem("channel-os:budget") ?? "zero");
  const [brief, setBrief] = useState("");
  const [prompt, setPrompt] = useState("");
  const [copied, setCopied] = useState(false);

  const current = useMemo(() => sections.find((item) => item.id === active) ?? sections[0], [active]);

  function navigate(id: SectionId) {
    setActive(id);
    setMobileOpen(false);
    setPrompt("");
  }

  function saveProfile() {
    localStorage.setItem("channel-os:name", channelName.trim());
    localStorage.setItem("channel-os:audience", audience.trim());
    localStorage.setItem("channel-os:budget", budget);
  }

  function buildPrompt() {
    const task = {
      research: "Research and score viable YouTube niches using current, dated evidence. Compare demand, competition, small-channel outliers, repeatability, originality, risks and production feasibility. Return a shortlist and a low-cost validation experiment.",
      ideas: "Generate original video ideas from current demand, audience questions and competitor gaps. For each, include viewer promise, unique angle, evidence, hook, format, effort and risk. Rank transparently; do not promise virality.",
      scripts: "Develop an original, voiceover-ready script. Include three hooks, a clear promise, structured story beats, visual directions, transitions, ending, fact-check checklist and source links. Never invent facts or imitate another creator.",
      production: "Create a production plan with scene-by-scene shots, timestamps, narration, visual prompts, on-screen text, sound design, asset rights, editing notes and a realistic free-first workflow.",
      publishing: "Prepare accurate YouTube packaging: title options, recommended title, description, chapters only when timestamps exist, relevant tags, thumbnail concepts and a complete pre-publish checklist. Do not upload or schedule.",
      analytics: "Analyze only the metrics supplied or available through an authorized integration. State the time range, data limitations and likely bottleneck. Recommend three measurable experiments; never invent missing data.",
      overview: "Review the channel plan and identify the highest-value next action.",
      settings: "Help complete the channel operating brief without asking for information already provided.",
    }[active];

    setPrompt([
      "Use the Autonomous YouTube Channel Manager skill.",
      `Channel: ${channelName.trim() || "not yet named"}.`,
      `Audience: ${audience.trim() || "not specified"}.`,
      `Budget: ${budget === "zero" ? "zero cash; do not use paid services or credits" : budget}.`,
      `Working brief: ${brief.trim() || "Use only established context; identify genuinely blocking unknowns."}`,
      task,
      "Research current claims and cite sources with dates. Separate facts, estimates and hypotheses. Do not request secrets. Ask for explicit approval before spending money, publishing, scheduling, deleting content or changing channel settings. Never claim an integration or action succeeded unless verified.",
    ].join("\n\n"));
  }

  async function copyPrompt() {
    if (!prompt) return;
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><Youtube size={19} /></div>
          <div><strong>CHANNEL OS</strong><span>Autonomous YouTube Manager</span></div>
          <button className="icon-button close-menu" onClick={() => setMobileOpen(false)} aria-label="Close navigation"><X size={18} /></button>
        </div>
        <div className="workspace-label">WORKSPACE</div>
        <nav className="navigation" aria-label="Main navigation">
          {sections.map((section) => {
            const Icon = section.icon;
            return <button key={section.id} className={active === section.id ? "nav-item active" : "nav-item"} onClick={() => navigate(section.id)}>
              <Icon size={17} /><span>{section.label}</span>{active === section.id && <ChevronRight size={15} className="nav-chevron" />}
            </button>;
          })}
        </nav>
        <div className="sidebar-bottom">
          <div className="safety-note"><ShieldCheck size={17} /><div><strong>Safety first</strong><span>Free-first mode. No spending or publishing without approval.</span></div></div>
          <div className="version">FOUNDATION PREVIEW · 0.2.0</div>
        </div>
      </aside>

      {mobileOpen && <button className="scrim" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />}
      <main className="main-area">
        <header className="topbar">
          <button className="icon-button mobile-menu" onClick={() => setMobileOpen(true)} aria-label="Open navigation"><Menu size={20} /></button>
          <div className="breadcrumb"><span>Workspace</span><ChevronRight size={14} /><strong>{current.label}</strong></div>
          <div className="topbar-right"><span className="connection-dot" /> <span>Local preview</span><button className="avatar" onClick={() => navigate("settings")} aria-label="Open channel settings">{channelName.trim().slice(0, 1).toUpperCase() || "Y"}</button></div>
        </header>

        <div className="content">
          <section className="page-heading">
            <div><div className="eyebrow">YOUR CREATOR WORKSPACE</div><h1>{active === "overview" ? "Make every upload more intentional." : current.label}</h1><p>{current.description}. Evidence-led workflows, clear approvals and a free-first approach.</p></div>
            <div className="heading-chip"><Sparkles size={15} /> AI-assisted workflow</div>
          </section>

          {active === "overview" ? <>
            <section className="hero-card">
              <div className="hero-copy"><span className="hero-kicker">THE CREATOR OPERATING SYSTEM</span><h2>From channel strategy<br />to your next release.</h2><p>Research opportunities, shape original stories and learn from real performance data — with your preferred AI assistant in control.</p><button className="primary-button" onClick={() => navigate("research")}>Start with research <ArrowUpRight size={16} /></button></div>
              <div className="hero-art"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="hero-play"><Youtube size={42} /></div><div className="floating-card"><Activity size={15} /><span>Evidence-led decisions</span><Check size={14} /></div></div>
            </section>
            <div className="section-title"><div><h2>Choose your next workflow</h2><p>Each workflow creates a structured brief for your AI Skill.</p></div><span className="section-count">06 WORKFLOWS</span></div>
            <section className="workflow-grid">
              {workflowCards.map((card, index) => {
                const Icon = card.icon;
                return <button className="workflow-card" key={card.id} onClick={() => navigate(card.id)}><div className="workflow-top"><span className="workflow-icon"><Icon size={19} /></span><span className="workflow-index">0{index + 1}</span></div><h3>{card.title}</h3><p>{card.detail}</p><span className="workflow-link">Open workflow <ArrowUpRight size={14} /></span></button>;
              })}
            </section>
            <section className="bottom-grid"><div className="surface-card"><div className="surface-heading"><div><span className="eyebrow">CHANNEL PROFILE</span><h3>{channelName.trim() || "Your channel starts here"}</h3></div><button className="text-button" onClick={() => navigate("settings")}>Edit profile <ArrowUpRight size={14} /></button></div><div className="profile-row"><span>Target audience</span><strong>{audience}</strong></div><div className="profile-row"><span>Budget mode</span><strong>{budget === "zero" ? "Zero cash · Free-first" : budget}</strong></div></div><div className="surface-card insight-card"><span className="insight-icon"><ShieldCheck size={18} /></span><h3>No fake metrics. No surprise actions.</h3><p>Analytics remain empty until connected data is available. Publishing and paid actions always require your approval.</p></div></section>
          </> : <>
            <section className="workspace-layout">
              <div className="surface-card form-card">
                <div className="surface-heading"><div><span className="eyebrow">WORKFLOW BRIEF</span><h2>Give your AI the context</h2></div><span className="step-pill">STEP 01</span></div>
                <label className="field-label" htmlFor="brief">What are we working on?</label>
                <textarea id="brief" value={brief} onChange={(event) => setBrief(event.target.value)} placeholder="Describe your channel, topic, video idea, goals, constraints or paste relevant notes..." rows={8} />
                <div className="field-hint">Do not paste passwords, API keys, access tokens or private credentials.</div>
                <button className="primary-button generate-button" onClick={buildPrompt}><WandSparkles size={16} /> Build AI task prompt</button>
              </div>
              <div className="surface-card output-card">
                <div className="surface-heading"><div><span className="eyebrow">AI HANDOFF</span><h2>Ready-to-use instruction</h2></div><span className="output-status">{prompt ? "GENERATED" : "WAITING"}</span></div>
                {prompt ? <><pre className="prompt-output">{prompt}</pre><button className="primary-button copy-button" onClick={copyPrompt}><Copy size={15} /> {copied ? "Copied" : "Copy prompt"}</button></> : <div className="empty-output"><div className="empty-icon"><Command size={23} /></div><strong>Your prompt will appear here</strong><span>Build a task brief, then copy it into the AI host where the Skill is installed.</span></div>}
              </div>
            </section>
            <div className="notice"><ShieldCheck size={16} /><p>This dashboard prepares instructions; it does not yet connect to YouTube or execute AI tasks itself. Real integrations are being added in stages and will be clearly labelled.</p></div>
          </>}

          {active === "settings" && <section className="surface-card settings-card"><div className="surface-heading"><div><span className="eyebrow">YOUR CHANNEL</span><h2>Channel operating brief</h2></div><span className="step-pill">LOCAL ONLY</span></div><div className="settings-grid"><label className="field-label">Channel name<input value={channelName} onChange={(event) => setChannelName(event.target.value)} placeholder="Your channel name" /></label><label className="field-label">Target audience<input value={audience} onChange={(event) => setAudience(event.target.value)} placeholder="Country, language and audience" /></label><label className="field-label">Budget mode<select value={budget} onChange={(event) => setBudget(event.target.value)}><option value="zero">Zero cash / free-first</option><option value="limited">Limited budget (ask before spending)</option><option value="flexible">Flexible (ask before every paid action)</option></select></label></div><div className="settings-actions"><button className="primary-button" onClick={saveProfile}><Check size={16} /> Save profile on this device</button><span>Saved only in this browser. No server sync.</span></div></section>}

          <footer className="footer"><span>CHANNEL OS</span><span>Built for creators · Evidence over hype · Human approval stays in control</span><a href="https://github.com/Nadeemahmadbc/autonomous-youtube-channel-manager" target="_blank" rel="noreferrer">Open source repository <ArrowUpRight size={12} /></a></footer>
        </div>
      </main>
    </div>
  );
}

export default App;
