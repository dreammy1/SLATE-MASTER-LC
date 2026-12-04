import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Check, CircleDot, Code2, Database, GitBranch, KeyRound, Layers3, LockKeyhole, Network, Server, Terminal, Zap } from 'lucide-react';

const pages = {
  architecture: {
    eyebrow: '01 / SYSTEM ARCHITECTURE', title: 'A control plane with a clear edge.', intro: 'Slate is a two-runtime system: a Next.js master that coordinates work, and a PHP target runtime that receives it through a deliberately small remote-agent boundary.', icon: Network,
    sections: [
      ['Master control plane', 'The Next.js App Router owns operator views, public commerce, API policies, repository workflows, persistence, licensing, and migration orchestration. The authenticated surface is intentionally dense because it is an operating console, not a brochure.'],
      ['Remote agent boundary', 'public/auth.php is the target-side bridge. It exposes diagnostics, ping, handshake, cPanel setup, database scan/create/probe/reset, deploy/package/download, dump/import/config, and license actions. public/auth.php and slate/auth.php are expected to stay byte-identical.'],
      ['Target application', 'The bundled Slate PHP runtime boots sessions, core services, media, active plugins, license guard, notifications, and expiry maintenance. It is where the deployed product becomes a living application.'],
      ['Persistence model', 'The master uses repository-backed storage with atomic local JSON or shared KV adapters. The source documents a one-instance constraint unless shared KV is configured; deployment settings are part of the architecture, not an afterthought.'],
    ],
    diagram: ['Operator', 'Master', 'Agent', 'Target'],
  },
  features: {
    eyebrow: '02 / FEATURE MAP', title: 'Everything the system can move.', intro: 'Use this as the canonical map of product capability. The public story is intentionally aligned to the routes, libraries, and contracts already present in the repository.', icon: Layers3,
    sections: [
      ['Sites & environments', 'Enroll domains and paths, inspect health, track databases, view deployment history, read telemetry, and trigger safe redeploy actions from the Sites workspace.'],
      ['Repository scaffolding', 'Upload an archive, strip system metadata, index files, generate a deploy workflow, push blobs and trees to GitHub, commit, and register the new destination with a streamed 0–100% progress model.'],
      ['Databases', 'Track MySQL/MariaDB targets, test connections, reuse existing databases when verified, repair cPanel users, and create timestamped backup records.'],
      ['Deployments & migrations', 'Run connect → database → deploy → config → install → verify as visible checkpoints. The migration engine handles release filtering, uploads, SQL import, config writing, and target liveness.'],
      ['Licensing & packages', 'Model packages, orders, licenses, activation, expiry, renewals, suspension, revocation, and entitlement restrictions. The license lifecycle is designed to degrade gracefully rather than destroy data.'],
      ['Terminal, settings, and integrations', 'Operate through CLI-style diagnostics, encrypted GitHub settings, sync intervals, storage rebind, SMTP, Stripe, cPanel, and GitHub Actions contracts.'],
    ],
    diagram: ['Sites', 'Packages', 'Migrations', 'Licenses'],
  },
  workflows: {
    eyebrow: '03 / WORKFLOW PLAYBOOKS', title: 'The choreography behind “done”.', intro: 'Slate is strongest when the process is explicit. These playbooks describe what each checkpoint means and where evidence should come from.', icon: Zap,
    sections: [
      ['Bootstrap / Phase A', 'Validate the destination, provision or reuse the database, upload the remote agent, perform the handshake, issue the license, and return a success screen with the target URL and masked key.'],
      ['Activation / Phase B', 'Resolve the package, download and filter the release, deploy files, import the schema and migrations, write configuration and license state, then verify target liveness before handing off to login.'],
      ['Migration', 'Connect and diagnose first. Database work is not complete until the connection probe succeeds. Deployment is not complete until the target can answer a liveness check.'],
      ['CLI / terminal', 'Treat terminal output as an operational trace: command, target, checkpoint, result, and next action. Avoid “magic success” when a probe or audit record is available.'],
      ['Runtime evidence boundary', 'Static source review proves code paths and contracts. Live cPanel, Stripe, mail delivery, upload limits, host reachability, and end-to-end installation require staging or production evidence.'],
    ],
    diagram: ['CONNECT', 'DATABASE', 'RELEASE', 'VERIFY'],
  },
  'license-lifecycle': {
    eyebrow: '04 / LICENSE LIFECYCLE', title: 'A license is a living contract.', intro: 'Licensing is not a switch at checkout. It is a state machine that connects purchase, activation, heartbeats, entitlements, expiry, renewal, and operator control.', icon: KeyRound,
    sections: [
      ['Issue once', 'Generate a human-safe SLT key, persist only its hash on the master, show the raw key once, and associate the record with a package, domain, activation limit, and order.'],
      ['Activate + validate', 'The target activation flow checks key, domain, status, activation count, and package. Heartbeats refresh validation without making the customer lose data when the network is temporarily unavailable.'],
      ['Entitlements', 'Access is evaluated across installation state, platform allowance, license state, plan entitlement, and tenant configuration. Core administration remains available while restricted features degrade intentionally.'],
      ['Expire + renew', 'Expiry can become read-only or blocked by path. Renewal replaces or extends a license, preserves a link to its predecessor, and returns the target to an active state after activation.'],
      ['Operate', 'Admins need suspend, reactivate, revoke, extend, rotate, push restrictions, redeploy, and open-site actions with audit evidence and a clear state transition.'],
    ],
    diagram: ['ISSUE', 'ACTIVE', 'GRACE', 'RENEW'],
  },
  'developer-guide': {
    eyebrow: '05 / DEVELOPER GUIDE', title: 'Extend the system without breaking its edges.', intro: 'Slate is a workflow product. New code should preserve the contracts between the operator UI, API routes, persistence adapters, remote agent, and target runtime.', icon: Code2,
    sections: [
      ['Start with the boundary', 'Read the route, model, and adapter before writing a new feature. Identify who owns the state transition and what the user can observe when it fails.'],
      ['Prefer additive changes', 'Keep existing migration and deployment paths stable. Add new agent actions, models, or route capabilities without silently changing old response shapes.'],
      ['Stream long work', 'For archive pushes and installs, use NDJSON/SSE-style events with stage, percent, file counters, heartbeat, and a terminal done/error event. Never leave a long request silent.'],
      ['Protect secrets', 'Encrypt tokens at rest, never log raw credentials or license keys, validate ownership for destructive routes, and treat remote-agent pairing as a security boundary.'],
      ['Verify before release', 'Run typecheck, lint, build, targeted self-tests, and the relevant staging flow. Static confidence is not runtime proof for cPanel, Stripe, SMTP, or a live target.'],
    ],
    diagram: ['INSPECT', 'PLAN', 'PATCH', 'VERIFY'],
  },
  'agent-guide': {
    eyebrow: '06 / AGENT GUIDELINES', title: 'An operating contract for AI agents.', intro: 'Agents working in Slate should behave like careful release engineers: map the system, preserve boundaries, patch the smallest slice, and prove the result.', icon: Terminal,
    sections: [
      ['1. Inspect', 'Read the nearest route, model, component, contract, and documentation. Confirm the current branch and working tree before editing.'],
      ['2. State the intent', 'Summarize the requested change in one sentence. Separate verified source facts from assumptions and call out runtime behavior that still needs staging evidence.'],
      ['3. Patch narrowly', 'Prefer focused files and additive interfaces. Do not rewrite the operator shell or remote agent copies without a migration plan and a byte-for-byte parity check.'],
      ['4. Instrument + test', 'Make long-running work observable. Add or update a regression test at the seam that actually exercises the behavior; then run it red/green when fixing a bug.'],
      ['5. Verify + report', 'Run fresh commands, inspect the diff, report files changed, files intentionally untouched, potential concerns, and the exact evidence supporting completion.'],
    ],
    diagram: ['INSPECT', 'MODEL', 'PATCH', 'PROVE'],
  },
  security: {
    eyebrow: '07 / TRUST + SECURITY', title: 'Premium means transparent about risk.', intro: 'This page is intentionally honest about what the repository says and what still needs hardening or runtime verification before a production claim.', icon: LockKeyhole,
    sections: [
      ['Source-verified strengths', 'Central API access policy, encrypted secret helpers, byte-identical remote-agent copies, deployment checkpoints, and explicit self-test scripts are all present in the source tree.'],
      ['High-priority hardening', 'The audit identified remote-agent pairing/takeover risk, tracked credential artifacts, public order-ID capabilities, plaintext database credential flows, fail-open crypto fallbacks, and disabled cPanel TLS verification as areas requiring remediation.'],
      ['Documentation posture', 'The public docs should distinguish current source facts from older plan documents. For example, package.json reports Next 15.5.24 while older documentation says Next 14, and the remote agent version has moved beyond older setup notes.'],
      ['Runtime proof', 'Host reachability, cPanel UAPI behavior, Stripe signatures, SMTP delivery, upload limits, live migration success, and retry safety must be validated in a controlled environment.'],
    ],
    diagram: ['SOURCE', 'TEST', 'STAGE', 'TRUST'],
  },
} as const;

export function generateStaticParams() { return Object.keys(pages).map((slug) => ({ slug })); }

export default async function DocDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = pages[slug as keyof typeof pages];
  if (!page) notFound();
  const Icon = page.icon;
  return <main className="doc-detail"><div className="doc-detail-bg" /><header className="doc-detail-nav"><Link href="/docs" className="back-link"><ArrowLeft size={15} /> Documentation index</Link><Link href="/" className="visitor-brand"><span className="brand-mark"><span /></span><span>SLATE<span className="brand-dot">.</span></span><small>DEVOPS OS</small></Link><Link href="/admin/login" className="nav-operator">Open operator <ArrowRight size={15} /></Link></header><section className="doc-detail-hero"><div className="doc-detail-icon"><Icon size={26} /></div><div className="section-kicker">{page.eyebrow}</div><h1>{page.title}</h1><p>{page.intro}</p></section><section className="doc-detail-layout"><aside className="doc-side"><div className="section-kicker">IN THIS GUIDE</div>{Object.entries(pages).map(([key, item]) => <Link className={key === slug ? 'is-active' : ''} href={`/docs/${key}`} key={key}>{item.title}<ChevronMarker /></Link>)}</aside><div className="doc-body"><div className="doc-flow"><span>START</span>{page.diagram.map((item, index) => <div className="doc-flow-node" key={item}><strong>{String(index + 1).padStart(2, '0')}</strong><span>{item}</span>{index < page.diagram.length - 1 && <ArrowRight size={14} />}</div>)}<span>PROOF</span></div><div className="doc-section-list">{page.sections.map(([title, copy], index) => <article key={title}><div className="doc-section-index">{String(index + 1).padStart(2, '0')}</div><div><h2>{title}</h2><p>{copy}</p></div><Check size={17} /></article>)}</div><div className="doc-evidence"><CircleDot size={14} /><div><strong>Evidence boundary</strong><p>This guide is grounded in the current repository and its documentation. Live provider behavior should be confirmed through the project&apos;s staging and self-test workflows before release claims are made.</p></div></div></div></section></main>;
}

function ChevronMarker() { return <ArrowRight size={14} />; }
