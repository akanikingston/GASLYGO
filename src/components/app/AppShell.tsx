'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Users, Bike, Store, ShieldCheck, ArrowLeft } from 'lucide-react';
import { ToastProvider } from './toast';
import CustomerView from './CustomerView';
import RiderView from './RiderView';
import StationView from './StationView';
import AdminView from './AdminView';

type Role = 'customer' | 'rider' | 'station' | 'admin';

const ROLES: { id: Role; icon: typeof Users; label: string; desc: string }[] = [
  { id: 'customer', icon: Users, label: 'Customer', desc: 'Order & track refills' },
  { id: 'rider', icon: Bike, label: 'Rider', desc: 'Deliver & earn' },
  { id: 'station', icon: Store, label: 'Gas Station', desc: 'Ops, inventory & sales' },
  { id: 'admin', icon: ShieldCheck, label: 'Super Admin', desc: 'Platform control' },
];

export default function AppShell() {
  const [role, setRole] = useState<Role>('customer');

  return (
    <ToastProvider>
      <div className="relative min-h-screen overflow-hidden bg-[#071a0f] text-white">
        {/* ambient layered background */}
        <div className="pointer-events-none fixed inset-0">
          <div className="absolute -top-40 left-1/4 h-[480px] w-[480px] rounded-full bg-emerald-600/20 blur-[120px]" />
          <div className="absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-green-500/10 blur-[120px]" />
          <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(#34d399 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
        </div>

        <div className="relative z-10 flex min-h-screen">
          {/* sidebar */}
          <aside className="hidden w-72 shrink-0 flex-col border-r border-emerald-500/15 bg-[#0a2013]/80 p-6 backdrop-blur lg:flex">
            <Link href="/" className="rounded-xl bg-white px-2 py-1.5 shadow-lg shadow-emerald-950/30 transition hover:scale-[1.02]">
              <Image src="/gasly-official-logo.svg" alt="GASLYGO — Gas. Delivered." width={178} height={74} className="h-11 w-auto" priority />
            </Link>

            <p className="mt-8 text-[11px] font-bold uppercase tracking-widest text-emerald-300/60">Switch workspace</p>
            <div className="mt-3 space-y-2">
              {ROLES.map((r) => (
                <button
                  key={r.id}
                  onClick={() => setRole(r.id)}
                  className={`flex w-full items-center gap-3 rounded-2xl border p-3 text-left transition-all ${
                    role === r.id
                      ? 'border-emerald-400/50 bg-gradient-to-r from-emerald-600/30 to-green-600/10 shadow-lg shadow-emerald-900/30'
                      : 'border-transparent hover:border-emerald-500/30 hover:bg-white/5'
                  }`}
                >
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${role === r.id ? 'bg-emerald-600 text-white' : 'bg-white/10 text-emerald-300'}`}>
                    <r.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-extrabold">{r.label}</p>
                    <p className="text-[11px] text-emerald-100/50">{r.desc}</p>
                  </div>
                </button>
              ))}
            </div>

            <Link href="/backend" className="mt-5 flex items-center gap-3 rounded-2xl border border-emerald-500/25 bg-emerald-500/10 p-3 text-left transition hover:bg-emerald-500/20">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600/30 text-emerald-200">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-extrabold text-white">Backend API Access</p>
                <p className="text-[11px] text-emerald-100/55">Database, API docs & setup</p>
              </div>
            </Link>

            <div className="mt-auto rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4">
              <p className="flex items-center gap-2 text-xs font-bold text-emerald-200">
                <span className="live-dot h-1.5 w-1.5 rounded-full bg-emerald-400" /> Platform live
              </p>
              <p className="mt-1.5 text-[11px] leading-relaxed text-emerald-100/60">
                7,890 orders • ₦15.75M revenue this month. Settlements running automatically.
              </p>
            </div>
          </aside>

          {/* main */}
          <div className="flex-1">
            {/* mobile role bar */}
            <div className="sticky top-0 z-20 border-b border-emerald-500/15 bg-[#0a2013]/90 backdrop-blur lg:hidden">
              <div className="flex items-center gap-2 overflow-x-auto px-4 py-3 no-scrollbar">
                <Link href="/" className="mr-1 rounded-full bg-white/10 p-2"><ArrowLeft className="h-4 w-4" /></Link>
                <Image src="/gasly-official-logo.svg" alt="GASLYGO" width={92} height={38} className="h-8 w-auto rounded-md bg-white px-1" />
                {ROLES.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => setRole(r.id)}
                    className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition ${role === r.id ? 'bg-emerald-600 text-white' : 'bg-white/5 text-emerald-200/70'}`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            <main key={role} className="mx-auto max-w-6xl px-4 py-8 lg:px-10 lg:py-10">
              {/* desktop breadcrumb */}
              <div className="mb-6 hidden items-center gap-3 lg:flex">
                <Link href="/" className="flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-white/5 px-4 py-2 text-xs font-bold text-emerald-200 transition hover:bg-white/10">
                  <ArrowLeft className="h-3.5 w-3.5" /> Back to site
                </Link>
                <span className="text-xs text-emerald-100/40">/</span>
                <span className="text-xs font-bold text-emerald-200">{ROLES.find((r) => r.id === role)?.label} workspace</span>
              </div>

              {role === 'customer' && <CustomerView />}
              {role === 'rider' && <RiderView />}
              {role === 'station' && <StationView />}
              {role === 'admin' && <AdminView />}
            </main>
          </div>
        </div>
      </div>
    </ToastProvider>
  );
}
