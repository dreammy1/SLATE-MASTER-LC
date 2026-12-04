'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronRight,
  CircleDot,
  Code2,
  Database,
  FileCode2,
  GitBranch,
  KeyRound,
  Layers3,
  LockKeyhole,
  Menu,
  Network,
  Play,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  X,
  Zap,
} from 'lucide-react';

const features = [
  { icon: Network, kicker: '01 / ORCHESTRATE', title: 'A control plane for the whole delivery chain', copy: 'Connect a target, provision its database, package the right release, install it, and keep the evidence in one command center.', tone: 'cyan' },
  { icon: GitBranch, kicker: '02 / SCAFFOLD', title: 'From archive to a working GitHub repository', copy: 'Upload a project archive, filter the noise, generate CI/CD, stream the push, and register the destination in a single observable flow.', tone: 'violet' },
  { icon: Database, kicker: '03 / DATA', title: 'Database reuse, repair, and migration', copy: 'Probe before provisioning, repair cPanel credentials when needed, move SQL safely, and verify the destination before reporting ready.', tone: 'blue' },
  { icon: KeyRound, kicker: '04 / LICENSE', title: 'Licensing that survives the lifecycle', copy: 'Issue, activate, validate, suspend, renew, and migrate entitlements while keeping the target application useful and the data intact.', tone: 'amber' },
  { icon: Terminal, kicker: '05 / OPERATE', title: 'Terminal-grade visibility for every run', copy: 'Inspect health, logs, telemetry, and CLI-style diagnostics without leaving the operator workspace.', tone: 'mint' },
  { icon: ShieldCheck, kicker: '06 / TRUST', title: 'Proof-oriented operations', copy: 'Every critical journey is designed around checkpoints: handshake, database probe, install completion, liveness, and audit history.', tone: 'rose' },
];

const journeys = [
  { id: 'admin', label: 'ADMIN JOURNEY', title: 'Control the system without losing the plot', steps: ['Open the master dashboard', 'Enroll a target site', 'Connect GitHub and cPanel', 'Run health + database checks', 'Deploy and inspect evidence'], color: 'cyan' },
  { id: 'customer', label: 'CUSTOMER JOURNEY', title: 'A guided path from package to a live site', steps: ['Choose a package', 'Submit destination details', 'Complete payment or review', 'Activate on the target', 'Enter the Slate workspace'], color: 'violet' },
  { id: 'license', label: 'LICENSE LIFECYCLE', title: 'A license is a living operational contract', steps: ['Issue once', 'Bind to a domain', 'Heartbeat + validate', 'Expire into graceful limits', 'Renew, replace, or revoke'], color: 'amber' },
  { id: 'migration', label: 'MIGRATION SYSTEM', title: 'Move a system with visible checkpoints', steps: ['Connect + diagnose', 'Provision or reuse DB', 'Upload the filtered release', 'Write config + import SQL', 'Verify liveness'], color: 'blue' },
];

const docs = [
  { slug: 'architecture', icon: Layers3, title: 'System architecture', copy: 'Master control plane, remote PHP agent, target runtime, storage, and evidence boundaries.' },
  { slug: 'features', icon: Sparkles, title: 'Feature map', copy: 'A route-by-route tour of sites, scaffolding, databases, deployments, terminal, licenses, and settings.' },
  { slug: 'workflows', icon: Play, title: 'Workflow playbooks', copy: 'Animated mental models for bootstrap, activation, migration, renewal, and CLI operations.' },
  { slug: 'developer-guide', icon: Code2, title: 'Developer guide', copy: 'Where to extend the codebase, how contracts are shaped, and what to verify before shipping.' },
  { slug: 'agent-guide', icon: Zap, title: 'Agent guidelines', copy: 'A safe operating contract for AI agents working inside Slate: inspect, plan, patch, verify.' },
  { slug: 'security', icon: LockKeyhole, title: 'Trust & security notes', copy: 'What is source-verified, what needs runtime evidence, and the security posture to preserve.' },
];

function classNames(...values: Array<string | false | null | undefined>) { return values.filter(Boolean).join(' '); }

export default function SlateVisitorShell({ docsOnly = false }: { docsOnly?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeJourney, setActiveJourney] = useState('admin');
  const [activeSection, setActiveSection] = useState('overview');
  const navItems = useMemo(() => (docsOnly ? [{ href: '#overview', label: 'Overview' }, { href: '#features', label: 'Feature map' }, { href: '#journeys', label: 'Journeys' }, { href: '#developer', label: 'Developer guide' }] : [{ href: '#platform', label: 'Platform' }, { href: '#features', label: 'Capabilities' }, { href: '#journeys', label: 'Journeys' }, { href: '/docs', label: 'Documentation' }]), [docsOnly]);

  useEffect(() => {
    const ids = ['overview', 'platform', 'features', 'journeys', 'developer'].filter((id) => document.getElementById(id));
    const observer = new IntersectionObserver((entries) => { const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]; if (visible) setActiveSection(visible.target.id); }, { rootMargin: '-18% 0px -65% 0px', threshold: [0.1, 0.4] });
    ids.forEach((id) => observer.observe(document.getElementById(id)!));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="slate-visitor">
      <div className="visitor-noise" aria-hidden="true" />
      <header className="visitor-nav">
        <Link className="visitor-brand" href="/" aria-label="Slate home"><span className="brand-mark"><span /></span><span>SLATE<span className="brand-dot">.</span></span><small>DEVOPS OS</small></Link>
        <nav className={classNames('visitor-nav-links', menuOpen && 'is-open')} aria-label="Primary navigation">
          {navItems.map((item) => <Link key={item.href} className={activeSection === item.href.slice(1) ? 'is-active' : ''} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</Link>)}
          <Link className="nav-operator" href="/admin/login">Open operator <ArrowRight size={15} /></Link>
        </nav>
        <button className="menu-button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen((value) => !value)}>{menuOpen ? <X size={19} /> : <Menu size={19} />}</button>
      </header>

      {!docsOnly && <section id="overview" className="visitor-hero section-pad"><div className="hero-copy"><div className="eyebrow"><span className="eyebrow-pulse" /> MASTER CONTROL / v2.4.0</div><h1>Ship the whole system.<br /><em>See every signal.</em></h1><p className="hero-lede">SLATE is the zero-touch DevOps operating system for deploying, migrating, licensing, and operating modern PHP applications across real-world hosting.</p><div className="hero-actions"><Link className="button button-primary" href="/docs">Explore the system <ArrowRight size={16} /></Link><Link className="button button-quiet" href="/pricing">View packages <ChevronRight size={16} /></Link></div><div className="hero-proof"><span><Check size={14} /> Next.js control plane</span><span><Check size={14} /> PHP target agent</span><span><Check size={14} /> Streaming progress</span></div></div><div className="hero-visual" aria-label="Animated Slate system topology" role="img"><svg className="hero-lines" viewBox="0 0 600 520" fill="none" aria-hidden="true"><path d="M300 260L120 130M300 260L480 130M300 260L120 390M300 260L480 390" /><circle cx="300" cy="260" r="126" /><circle cx="300" cy="260" r="180" /></svg><div className="topology-node topology-master"><span className="node-icon"><Network size={19} /></span><b>MASTER</b><small>control plane</small><i>LIVE</i></div><div className="topology-node topology-github"><GitBranch size={16} /><b>GitHub</b><small>source + CI</small></div><div className="topology-node topology-cpanel"><Server size={16} /><b>cPanel</b><small>target host</small></div><div className="topology-node topology-db"><Database size={16} /><b>MySQL</b><small>data layer</small></div><div className="topology-node topology-agent"><FileCode2 size={16} /><b>auth.php</b><small>remote agent</small></div><div className="hero-readout"><span>RUN 00842</span><strong>deployment graph stable</strong><small>latency 184ms · 5 checkpoints verified</small></div></div></section>}

      <section id={docsOnly ? 'overview' : 'platform'} className="platform-strip section-pad"><div className="section-kicker">THE THESIS</div><div className="platform-grid"><h2>One surface for the<br /><span>messy middle.</span></h2><p>Hosting is never just a deploy. It is credentials, databases, archives, migrations, releases, licenses, and the moment after something says “success.” Slate makes that chain legible.</p><div className="signal-card"><CircleDot size={14} /><span><b>6 workflows</b><small>mapped into one operating model</small></span></div></div></section>
      <section id="features" className="feature-section section-pad"><div className="section-heading"><div><div className="section-kicker">CAPABILITY MAP / 06</div><h2>The system behind<br /><span>the button.</span></h2></div><p>Every capability is designed as a visible sequence, not a black box. Browse the system in the same order an operator experiences it.</p></div><div className="feature-grid">{features.map((feature, index) => { const Icon = feature.icon; const slug = index === 0 ? 'architecture' : index === 1 ? 'features' : index === 2 ? 'workflows' : index === 3 ? 'license-lifecycle' : 'developer-guide'; return <article key={feature.title} className={classNames('feature-card', `tone-${feature.tone}`)}><div className="feature-card-top"><span className="feature-number">{String(index + 1).padStart(2, '0')}</span><Icon size={20} strokeWidth={1.7} /></div><div className="section-kicker">{feature.kicker}</div><h3>{feature.title}</h3><p>{feature.copy}</p><Link href={`/docs/${slug}`}>Read the playbook <ArrowRight size={14} /></Link></article>; })}</div></section>
      <section id="journeys" className="journey-section section-pad"><div className="section-heading"><div><div className="section-kicker">OPERATING STORIES</div><h2>From intent<br /><span>to evidence.</span></h2></div><p>Use the tabs to trace how each audience moves through Slate. The same choreography powers the documentation, the product, and the handoff between teams.</p></div><div className="journey-layout"><div className="journey-tabs" role="tablist">{journeys.map((journey) => <button key={journey.id} className={classNames(activeJourney === journey.id && 'is-active', `journey-${journey.color}`)} onClick={() => setActiveJourney(journey.id)} role="tab" aria-selected={activeJourney === journey.id}><span>{journey.label}</span><ChevronRight size={16} /></button>)}</div>{journeys.map((journey) => activeJourney === journey.id && <div className={classNames('journey-stage', `stage-${journey.color}`)} key={journey.id}><div className="journey-stage-head"><div><div className="section-kicker">{journey.label}</div><h3>{journey.title}</h3></div><span className="journey-live"><span /> TRACE READY</span></div><div className="journey-rail">{journey.steps.map((step, index) => <div className="journey-step" key={step}><div className="journey-node">{String(index + 1).padStart(2, '0')}</div><span>{step}</span>{index < journey.steps.length - 1 && <div className="journey-connector" />}</div>)}</div><div className="journey-output"><span>OUTPUT</span><strong>{journey.id === 'license' ? 'state is explainable' : journey.id === 'migration' ? 'target is observable' : journey.id === 'customer' ? 'site is ready to own' : 'operation is auditable'}</strong><ArrowRight size={16} /></div></div>)}</div></section>
      <section id="developer" className="developer-section section-pad"><div className="dev-card"><div className="dev-copy"><div className="section-kicker">FOR DEVELOPERS + AGENTS</div><h2>Read the contract<br /><span>before the code.</span></h2><p>Slate&apos;s documentation is structured around the interfaces that matter: routes, storage models, remote-agent actions, migration checkpoints, and the evidence required to call a run complete.</p><Link className="button button-primary" href="/docs/developer-guide">Open developer guide <ArrowRight size={16} /></Link></div><div className="terminal-window"><div className="terminal-bar"><span /><span /><span /><small>slate-cli / guided run</small></div><div className="terminal-body"><div><span className="prompt">$</span> slate deploy --target acme</div><div className="muted">01  CONNECT      handshake verified</div><div className="muted">02  DATABASE     probe connected</div><div className="active-line">03  RELEASE      uploading 48 / 48 files <span className="cursor" /></div><div className="muted">04  CONFIG       environment written</div><div className="muted">05  VERIFY       liveness 200 / license active</div><div className="success-line"><Check size={14} /> COMPLETE  / 100% / audit recorded</div></div></div></div></section>
      <section className="docs-section section-pad"><div className="section-heading"><div><div className="section-kicker">DOCUMENTATION OS</div><h2>A living map of<br /><span>the product.</span></h2></div><p>Start with the mental model, then go deeper into the workflows, feature contracts, and agent-safe operating rules.</p></div><div className="docs-grid">{docs.map((doc) => { const Icon = doc.icon; return <Link className="doc-card" href={`/docs/${doc.slug}`} key={doc.slug}><Icon size={18} /><div><h3>{doc.title}</h3><p>{doc.copy}</p></div><ArrowRight size={16} /></Link>; })}</div></section>
      <section className="visitor-cta section-pad"><div className="cta-glow" /><div className="section-kicker">READY WHEN YOU ARE</div><h2>Make the next deploy<br /><span>feel inevitable.</span></h2><p>Explore the architecture, trace the journeys, and open the operator surface when you are ready to run a real one.</p><div className="hero-actions"><Link className="button button-primary" href="/docs">Read the full system guide <ArrowRight size={16} /></Link><Link className="button button-quiet" href="/admin/login">Open operator <ChevronRight size={16} /></Link></div></section>
      <footer className="visitor-footer"><Link className="visitor-brand" href="/"><span className="brand-mark"><span /></span><span>SLATE<span className="brand-dot">.</span></span><small>DEVOPS OS</small></Link><span>Master control for the real world.</span><div><Link href="/docs">Docs</Link><Link href="/pricing">Packages</Link><Link href="/admin/login">Operator</Link></div></footer>
    </main>
  );
}
