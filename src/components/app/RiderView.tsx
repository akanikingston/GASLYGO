'use client';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import ReferenceInterface from './ReferenceInterface';
import {
  Bell, Wallet, Power, Star, Gauge, Briefcase, MapPin, Navigation,
  Camera, CheckCircle2, Phone, ShieldCheck, Headphones, Home, Bike,
  ClipboardList, ChevronRight, Package,
} from 'lucide-react';
import { useToast, ngn } from './toast';
import CallModal, { type CallTarget } from './CallModal';
import { unlockAudio, playBell } from './sounds';

type Job = { id: string; kg: number; pickup: string; pickupKm: string; drop: string; dropKm: string; pay: number; customer: string; customerPhone: string; customerAvatar: string };
const JOB_POOL: Job[] = [
  { id: 'J-4821', kg: 12.5, pickup: '12 Woji Road, Port Harcourt', pickupKm: '1.4 km', drop: 'Greenfield Gas Station', dropKm: '2.7 km', pay: 1350, customer: 'Adeola Bello', customerPhone: '+234 803 000 0000', customerAvatar: '🧕🏾' },
  { id: 'J-4822', kg: 6, pickup: '45 Aba Road, Port Harcourt', pickupKm: '0.9 km', drop: 'Emperor Gas', dropKm: '1.8 km', pay: 1100, customer: 'Chikezie Okafor', customerPhone: '+234 806 210 9421', customerAvatar: '🧑🏾' },
  { id: 'J-4823', kg: 25, pickup: '8 GRA Phase 2, Port Harcourt', pickupKm: '2.2 km', drop: 'BestGas Hub', dropKm: '3.1 km', pay: 1800, customer: 'Amaka Nwosu', customerPhone: '+234 809 552 1800', customerAvatar: '👩🏾' },
];

export default function RiderView() {
  const toast = useToast();
  const [showLiveInterface, setShowLiveInterface] = useState(false);
  const [online, setOnline] = useState(true);
  const [jobs, setJobs] = useState<Job[]>(JOB_POOL.slice(0, 2));
  const [active, setActive] = useState<Job | null>(null);
  const [stage, setStage] = useState(0); // 0 en-route, 1 picked, 2 otp, 3 done
  const [call, setCall] = useState<CallTarget | null>(null);
  const prevJobCount = useRef(0);

  // Ring a bell whenever new ride requests arrive in the feed.
  useEffect(() => {
    if (showLiveInterface && online && !active && jobs.length > prevJobCount.current) {
      playBell();
    }
    prevJobCount.current = jobs.length;
  }, [jobs, online, active, showLiveInterface]);
  const [earnings, setEarnings] = useState(8450);
  const [completed, setCompleted] = useState(12);
  const [history, setHistory] = useState<Job[]>([]);

  const accept = (j: Job) => {
    setJobs((s) => s.filter((x) => x.id !== j.id));
    setActive(j); setStage(0);
    toast(`Job ${j.id} accepted — navigate to pickup`);
  };
  const decline = (j: Job) => {
    setJobs((s) => s.filter((x) => x.id !== j.id));
    toast(`Job ${j.id} declined — assigning to next rider`, 'warn');
  };
  const complete = () => {
    if (!active) return;
    setEarnings((e) => e + active.pay);
    setCompleted((c) => c + 1);
    setHistory((h) => [active, ...h]);
    toast(`${ngn(active.pay)} added to your wallet`);
    setActive(null); setStage(0);
    setJobs((s) => (s.length < 2 ? [...s, JOB_POOL[(completed + s.length) % JOB_POOL.length]] : s));
  };

  if (!showLiveInterface) {
    return (
      <ReferenceInterface
        title="Rider App"
        subtitle="Official rider dashboard interface"
        image="/ui-rider.png"
        launchLabel="Use Rider Dashboard"
        onLaunch={() => {
          unlockAudio();
          setShowLiveInterface(true);
          toast('Rider dashboard opened', 'info');
        }}
      />
    );
  }

  return (
    <div className="mx-auto w-full max-w-[400px]">
      <div className="relative overflow-hidden rounded-[2.75rem] border-[10px] border-[#0b1f14] bg-white text-slate-900 shadow-[0_40px_90px_-20px_rgba(0,0,0,0.65)]">
        <div className="relative flex h-7 items-center justify-center bg-white"><div className="h-4 w-20 rounded-full bg-[#0b1f14]" /></div>
        <div className="no-scrollbar relative h-[700px] overflow-y-auto bg-[#f6faf7]">
          {call && <CallModal target={call} onClose={() => setCall(null)} />}
          <div className="animate-rise px-5 pb-8 pt-4">
            {/* header */}
            <div className="flex items-center justify-between">
              <div className="space-y-1.5"><div className="h-0.5 w-6 bg-slate-800" /><div className="h-0.5 w-6 bg-slate-800" /><div className="h-0.5 w-4 bg-slate-800" /></div>
              <div className="rounded-lg bg-white px-1.5 py-0.5 shadow-sm">
                <Image src="/gasly-official-logo.svg" alt="GASLYGO — Gas. Delivered." width={100} height={42} className="h-8 w-auto" />
              </div>
              <button onClick={() => toast('2 job alerts', 'info')} className="relative rounded-full p-1.5 hover:bg-slate-100">
                <Bell className="h-5 w-5 text-slate-700" /><span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-rose-500" />
              </button>
            </div>

            {/* greeting + wallet */}
            <div className="mt-4 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-700 text-xl">🧑🏾‍✈️</div>
              <div className="flex-1">
                <p className="font-display text-base font-extrabold">Hello, Musa 👋</p>
                <p className="text-xs text-slate-500">Ready to deliver?</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white px-3 py-2 shadow-sm">
                <p className="text-[10px] text-slate-500">Wallet</p>
                <p className="text-sm font-extrabold">{ngn(earnings)}</p>
              </div>
            </div>

            {/* online toggle */}
            <button onClick={() => { unlockAudio(); const goingOnline = !online; setOnline(goingOnline); toast(goingOnline ? 'You are online — receiving jobs' : 'You are now offline', goingOnline ? 'success' : 'warn'); if (goingOnline && !active && jobs.length > 0) playBell(); }} className={`mt-4 flex w-full items-center justify-between rounded-2xl border p-3.5 transition ${online ? 'border-emerald-300 bg-emerald-50' : 'border-slate-200 bg-white'}`}>
              <div className="flex items-center gap-2">
                <span className={`h-2.5 w-2.5 rounded-full ${online ? 'live-dot bg-emerald-500' : 'bg-slate-300'}`} />
                <div className="text-left"><p className="text-sm font-bold">{online ? 'You are Online' : 'You are Offline'}</p><p className="text-[11px] text-slate-500">{online ? 'Receiving delivery requests' : 'Go online to receive orders'}</p></div>
              </div>
              <div className={`relative h-7 w-12 rounded-full transition ${online ? 'bg-emerald-600' : 'bg-slate-300'}`}>
                <span className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-all ${online ? 'left-[22px]' : 'left-0.5'}`} />
              </div>
            </button>

            {/* stats */}
            <div className="mt-4 grid grid-cols-4 gap-2">
              {[
                { l: "Today's Earnings", v: ngn(earnings), i: Wallet },
                { l: 'Completed', v: String(completed), i: Briefcase },
                { l: 'Rating', v: '4.8', i: Star },
                { l: 'Acceptance', v: '92%', i: Gauge },
              ].map((s) => (
                <div key={s.l} className="rounded-2xl border border-slate-200 bg-white p-2.5 text-center shadow-sm">
                  <s.i className="mx-auto h-4 w-4 text-emerald-600" />
                  <p className="mt-1 text-[11px] font-extrabold">{s.v}</p>
                  <p className="text-[9px] text-slate-500">{s.l}</p>
                </div>
              ))}
            </div>

            {/* active job OR available jobs */}
            {active ? (
              <div className="animate-pop mt-5">
                <div className="rounded-3xl bg-gradient-to-br from-emerald-700 to-green-800 p-5 text-white shadow-lg">
                  <div className="flex items-center justify-between">
                    <p className="font-display text-sm font-extrabold">Active Job {active.id}</p>
                    <span className="rounded-full bg-amber-400 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-900">{ngn(active.pay)}</span>
                  </div>
                  <div className="mt-4 space-y-3 text-sm">
                    <div className="flex gap-3">
                      <div className="flex flex-col items-center"><span className="h-3 w-3 rounded-full border-2 border-white" /><span className="mt-1 w-0.5 flex-1 bg-white/30" /></div>
                      <div><p className="text-[10px] uppercase text-emerald-200">Pick up</p><p className="font-bold">{active.pickup}</p><p className="text-[11px] text-emerald-200">{active.pickupKm} • {active.kg}kg cylinder</p></div>
                    </div>
                    <div className="flex gap-3">
                      <span className="h-3 w-3 rounded-full bg-amber-400" />
                      <div><p className="text-[10px] uppercase text-emerald-200">Drop off</p><p className="font-bold">{active.drop}</p><p className="text-[11px] text-emerald-200">{active.dropKm} away</p></div>
                    </div>
                  </div>
                </div>

                {/* customer contact */}
                <div className="mt-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-lg">{active.customerAvatar}</div>
                    <div className="flex-1">
                      <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">Customer</p>
                      <p className="text-sm font-bold text-slate-800">{active.customer}</p>
                    </div>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700">On the way</span>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setCall({ name: active.customer, role: 'Customer', phone: active.customerPhone, avatar: active.customerAvatar, meta: active.id })}
                      className="flex items-center justify-center gap-2 rounded-xl bg-emerald-700 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-800 active:scale-[0.98]"
                    >
                      <Phone className="h-4 w-4" /> Call Customer
                    </button>
                    <button
                      onClick={() => toast(`Message sent to ${active.customer.split(' ')[0]}`, 'info')}
                      className="flex items-center justify-center gap-2 rounded-xl border-2 border-emerald-600 py-2.5 text-sm font-bold text-emerald-700 transition hover:bg-emerald-50 active:scale-[0.98]"
                    >
                      <ChevronRight className="h-4 w-4" /> Message
                    </button>
                  </div>
                </div>

                <div className="mt-3 space-y-2">
                  {stage === 0 && (
                    <>
                      <button onClick={() => toast('Navigation started', 'info')} className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-emerald-600 py-3 text-sm font-bold text-emerald-700 transition hover:bg-emerald-50"><Navigation className="h-4 w-4" /> Start Navigation</button>
                      <button onClick={() => { setStage(1); toast('Marked as picked up — heading to customer'); }} className="w-full rounded-full bg-emerald-700 py-3 text-sm font-bold text-white transition hover:bg-emerald-800"><Package className="mr-1 inline h-4 w-4" /> Cylinder Picked Up</button>
                    </>
                  )}
                  {stage === 1 && (
                    <button onClick={() => { setStage(2); toast('Delivery photo uploaded as proof'); }} className="flex w-full items-center justify-center gap-2 rounded-full bg-emerald-700 py-3 text-sm font-bold text-white transition hover:bg-emerald-800"><Camera className="h-4 w-4" /> Upload Delivery Photo</button>
                  )}
                  {stage === 2 && (
                    <div className="rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm">
                      <p className="text-xs text-slate-500">Ask customer for OTP</p>
                      <p className="mt-1 font-display text-3xl font-extrabold tracking-[0.3em] text-emerald-700">4821</p>
                      <button onClick={() => { setStage(3); toast('OTP verified — GPS confirmed'); }} className="mt-3 w-full rounded-full bg-emerald-700 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-800">Verify & Complete</button>
                    </div>
                  )}
                  {stage === 3 && (
                    <button onClick={complete} className="w-full rounded-full bg-gradient-to-r from-amber-400 to-amber-500 py-3.5 text-sm font-extrabold text-emerald-950 shadow-lg transition hover:brightness-105"><CheckCircle2 className="mr-1 inline h-4 w-4" /> Collect {ngn(active.pay)}</button>
                  )}
                </div>
              </div>
            ) : (
              <>
                <div className="mt-5 flex items-center justify-between">
                  <h3 className="font-display text-sm font-bold">Available Jobs</h3>
                  <span className="text-xs font-semibold text-emerald-600">{online ? `${jobs.length} nearby` : 'Go online'}</span>
                </div>
                {!online && <p className="mt-3 rounded-2xl bg-slate-100 p-4 text-center text-xs text-slate-500">You&apos;re offline. Toggle online to receive delivery requests.</p>}
                <div className="mt-2 space-y-3">
                  {online && jobs.map((j) => (
                    <div key={j.id} className="animate-rise rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-emerald-400">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1.5 rounded-lg bg-emerald-50 px-2 py-1 text-[11px] font-bold text-emerald-700"><Package className="h-3.5 w-3.5" /> {j.kg}kg</span>
                        <p className="text-base font-extrabold text-emerald-700">{ngn(j.pay)}</p>
                      </div>
                      <div className="mt-2 space-y-1.5 text-xs">
                        <p className="flex items-center gap-2 text-slate-700"><MapPin className="h-3.5 w-3.5 text-emerald-600" /> {j.pickup} <span className="text-slate-400">• {j.pickupKm}</span></p>
                        <p className="flex items-center gap-2 text-slate-700"><Bike className="h-3.5 w-3.5 text-amber-500" /> {j.drop} <span className="text-slate-400">• {j.dropKm}</span></p>
                      </div>
                      <div className="mt-3 grid grid-cols-2 gap-2">
                        <button onClick={() => decline(j)} className="rounded-full border-2 border-slate-200 py-2 text-xs font-bold text-slate-600 transition hover:border-rose-300 hover:text-rose-600">Decline</button>
                        <button onClick={() => accept(j)} className="rounded-full bg-emerald-700 py-2 text-xs font-bold text-white transition hover:bg-emerald-800">Accept Order</button>
                      </div>
                    </div>
                  ))}
                  {online && jobs.length === 0 && <p className="rounded-2xl bg-emerald-50 p-4 text-center text-xs text-emerald-700">Scanning for nearby jobs…</p>}
                </div>

                {/* quick actions */}
                <div className="mt-5 grid grid-cols-4 gap-2">
                  {[
                    { i: Power, l: 'Go Offline', f: () => setOnline(false) },
                    { i: MapPin, l: 'Deliveries', f: () => toast(`${history.length} today + ${completed} all-time`, 'info') },
                    { i: Wallet, l: 'Earnings', f: () => toast(`${ngn(earnings)} available to withdraw`, 'info') },
                    { i: Headphones, l: 'Support', f: () => toast('Support connected', 'info') },
                  ].map((a) => (
                    <button key={a.l} onClick={a.f} className="flex flex-col items-center gap-1.5 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-400">
                      <a.i className="h-5 w-5 text-emerald-700" /><span className="text-[10px] font-semibold">{a.l}</span>
                    </button>
                  ))}
                </div>

                <div className="mt-4 flex items-center gap-3 rounded-2xl bg-emerald-50 p-3.5">
                  <ShieldCheck className="h-8 w-8 shrink-0 text-emerald-700" />
                  <div><p className="text-sm font-bold text-emerald-900">Safety First</p><p className="text-[11px] text-emerald-700/80">Follow all safety guidelines and ride safe.</p></div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* bottom nav */}
        <div className="flex items-center justify-around border-t border-slate-200 bg-white px-2 py-2">
          {[
            { i: Home, l: 'Dashboard', on: true },
            { i: ClipboardList, l: 'Jobs', on: false },
            { i: Bike, l: 'Deliveries', on: false },
            { i: Wallet, l: 'Wallet', on: false },
          ].map((t) => (
            <button key={t.l} onClick={() => toast(`${t.l} opened`, 'info')} className={`flex flex-col items-center gap-0.5 px-4 py-1 ${t.on ? 'text-emerald-700' : 'text-slate-400'}`}>
              <t.i className="h-5 w-5" /><span className="text-[10px] font-bold">{t.l}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
