'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import {
  Activity, ArrowLeft, CheckCircle2, Clipboard, Database, ExternalLink,
  FileCode2, KeyRound, RefreshCw, Server, ShieldCheck, Terminal,
} from 'lucide-react';

type Health = { ok: boolean; database?: string; timestamp?: string } | null;

const CodeBlock = ({ children }: { children: string }) => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard?.writeText(children);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-emerald-500/20 bg-[#06170d]">
      <pre className="no-scrollbar overflow-x-auto p-4 pr-12 text-xs leading-relaxed text-emerald-100/80"><code>{children}</code></pre>
      <button onClick={copy} className="absolute right-2 top-2 rounded-lg border border-white/10 bg-white/5 p-2 text-emerald-200 transition hover:bg-white/10" title="Copy command">
        {copied ? <CheckCircle2 className="h-4 w-4 text-emerald-400" /> : <Clipboard className="h-4 w-4" />}
      </button>
    </div>
  );
};

export default function BackendAccessPanel() {
  const [health, setHealth] = useState<Health>(null);
  const [loading, setLoading] = useState(true);

  const checkHealth = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/v1/health', { cache: 'no-store' });
      setHealth(await response.json());
    } catch {
      setHealth({ ok: false, database: 'unavailable' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { void checkHealth(); }, []);

  const base = typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000';

  return (
    <main className="min-h-screen bg-[#071a0f] px-4 py-8 text-white sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href="/app" className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-white/[0.05] px-4 py-2 text-xs font-bold text-emerald-100 transition hover:bg-white/[0.1]"><ArrowLeft className="h-4 w-4" /> Back to GASLYGO App</Link>
          <a href="/api/v1/docs" target="_blank" className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-emerald-500">Open JSON API docs <ExternalLink className="h-3.5 w-3.5" /></a>
        </div>

        <section className="mt-8 rounded-[2rem] border border-emerald-500/20 bg-gradient-to-br from-emerald-900/50 to-[#0a2114] p-6 shadow-2xl sm:p-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-300"><Server className="h-4 w-4" /> GASLYGO backend</div>
              <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Connect to your API and PostgreSQL backend.</h1>
              <p className="mt-3 text-sm leading-relaxed text-emerald-100/70">The application uses Next.js Route Handlers for its API and Drizzle ORM for PostgreSQL. Configure your environment, push the schema, seed starter data, and use the documented REST routes below.</p>
            </div>
            <div className="min-w-[240px] rounded-2xl border border-white/10 bg-[#06170d]/75 p-4">
              <div className="flex items-center justify-between"><span className="text-xs font-bold text-emerald-100/60">Backend status</span><button onClick={checkHealth} className="rounded-full p-1.5 text-emerald-300 transition hover:bg-white/10"><RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} /></button></div>
              <div className="mt-3 flex items-center gap-2">
                <span className={`h-2.5 w-2.5 rounded-full ${health?.ok ? 'live-dot bg-emerald-400' : loading ? 'bg-amber-400' : 'bg-rose-400'}`} />
                <span className="text-sm font-extrabold">{loading ? 'Checking connection…' : health?.ok ? 'PostgreSQL connected' : 'Connection unavailable'}</span>
              </div>
              {health?.timestamp && <p className="mt-2 text-[11px] text-emerald-100/45">Checked {new Date(health.timestamp).toLocaleTimeString()}</p>}
            </div>
          </div>
        </section>

        <section className="mt-6 grid gap-5 lg:grid-cols-3">
          {[
            { icon: Database, title: '1. Configure PostgreSQL', text: 'Set DATABASE_URL in .env. Use the .env.example template as a safe starting point.' },
            { icon: Terminal, title: '2. Push the schema', text: 'Run Drizzle Kit to create the GASLYGO user, order, station, rider, activity, and settings tables.' },
            { icon: KeyRound, title: '3. Secure admin access', text: 'Set GASLY_ADMIN_API_KEY. Protected monitoring and write routes require this key in production.' },
          ].map((step) => <div key={step.title} className="rounded-3xl border border-emerald-500/20 bg-white/[0.05] p-5"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15"><step.icon className="h-5 w-5 text-emerald-300" /></div><h2 className="mt-4 font-display text-base font-extrabold">{step.title}</h2><p className="mt-2 text-xs leading-relaxed text-emerald-100/60">{step.text}</p></div>)}
        </section>

        <section className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-emerald-500/20 bg-white/[0.05] p-5 sm:p-6">
            <h2 className="flex items-center gap-2 font-display text-lg font-extrabold"><FileCode2 className="h-5 w-5 text-emerald-300" /> Local setup</h2>
            <p className="mt-2 text-xs text-emerald-100/60">Run these commands from the project root.</p>
            <div className="mt-4 space-y-3">
              <CodeBlock>{`cp .env.example .env\n# Add your DATABASE_URL and GASLY_ADMIN_API_KEY\nnpx drizzle-kit push\nnpm run dev`}</CodeBlock>
              <CodeBlock>{`curl -X POST ${base}/api/v1/setup \\\n  -H "x-gasly-admin-key: $GASLY_ADMIN_API_KEY"`}</CodeBlock>
            </div>
          </div>

          <div className="rounded-3xl border border-emerald-500/20 bg-white/[0.05] p-5 sm:p-6">
            <h2 className="flex items-center gap-2 font-display text-lg font-extrabold"><ShieldCheck className="h-5 w-5 text-emerald-300" /> API access examples</h2>
            <p className="mt-2 text-xs text-emerald-100/60">Use your server-only admin key for protected endpoint access.</p>
            <div className="mt-4 space-y-3">
              <CodeBlock>{`curl ${base}/api/v1/users?role=rider&status=active \\\n  -H "x-gasly-admin-key: $GASLY_ADMIN_API_KEY"`}</CodeBlock>
              <CodeBlock>{`curl -X PATCH ${base}/api/v1/users/RID-2364 \\\n  -H "Content-Type: application/json" \\\n  -H "x-gasly-admin-key: $GASLY_ADMIN_API_KEY" \\\n  -d '{"status":"suspended"}'`}</CodeBlock>
            </div>
          </div>
        </section>

        <section className="mt-6 rounded-3xl border border-emerald-500/20 bg-white/[0.05] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="font-display text-lg font-extrabold">Available API routes</h2><p className="mt-1 text-xs text-emerald-100/60">Public documentation and health routes are safe to open. Monitoring, orders, and setup routes are protected.</p></div><a href="/api/v1/docs" className="text-xs font-bold text-emerald-300 hover:text-white">View machine-readable docs →</a></div>
          <div className="mt-4 grid gap-2 md:grid-cols-2">
            {[
              ['GET', '/api/v1/health', 'Public database status'],
              ['GET', '/api/v1/docs', 'Public API documentation'],
              ['POST', '/api/v1/setup', 'Protected starter data seed'],
              ['GET', '/api/v1/overview', 'Protected platform totals'],
              ['GET', '/api/v1/users', 'Protected end-user monitoring'],
              ['PATCH', '/api/v1/users/:publicId', 'Protected account action'],
              ['GET', '/api/v1/orders', 'Protected LPG order records'],
            ].map(([method, path, description]) => <div key={path} className="flex items-center gap-3 rounded-xl border border-white/8 bg-[#071a0f]/40 px-3 py-3"><span className={`rounded-md px-2 py-1 text-[10px] font-extrabold ${method === 'GET' ? 'bg-sky-500/15 text-sky-200' : 'bg-amber-400/15 text-amber-200'}`}>{method}</span><div className="min-w-0"><p className="truncate font-mono text-xs text-white">{path}</p><p className="text-[10px] text-emerald-100/45">{description}</p></div></div>)}
          </div>
        </section>
      </div>
    </main>
  );
}
