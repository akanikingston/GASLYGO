'use client';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import ReferenceInterface from './ReferenceInterface';
import {
  Bell, Wallet, MapPin, ChevronDown, ChevronRight, Gift, Home,
  ClipboardList, User, CheckCircle2, Phone, Navigation, Flame, Bike,
  Building2, CreditCard, Smartphone, Landmark, ArrowLeft,
  ShieldCheck, Timer, CalendarDays, Clock, MapPinned, Pencil,
} from 'lucide-react';
import { useToast, ngn } from './toast';
import { GasCylinder } from './icons';
import CallModal, { type CallTarget } from './CallModal';
import { unlockAudio, playCarStart, playGasRefill, playHorn } from './sounds';

type Station = { id: string; name: string; dist: string; price: number };
const STATIONS: Station[] = [
  { id: 'emperor', name: 'Emperor Gas', dist: '1.2 km', price: 1800 },
  { id: 'blueflame', name: 'BlueFlame Gas', dist: '1.6 km', price: 1820 },
  { id: 'bestgas', name: 'BestGas Hub', dist: '2.3 km', price: 1830 },
];
const SIZES = [6, 10, 12.5, 25, 50];
const SERVICE_FEE = 300;
const DELIVERY_FEE = 1500;
const MARKUP = 100;

const TRACK_STEPS = [
  { icon: ClipboardList, label: 'Order Created' },
  { icon: CreditCard, label: 'Payment Received' },
  { icon: Bike, label: 'Rider Assigned' },
  { icon: Navigation, label: 'Rider En Route' },
  { icon: GasCylinder, label: 'Cylinder Picked Up' },
  { icon: Building2, label: 'Arrived at Station' },
  { icon: Flame, label: 'Refilling' },
  { icon: Home, label: 'Returning to You' },
  { icon: CheckCircle2, label: 'Delivered' },
];

type Order = {
  id: string; station: Station; kg: number; quantity: number; total: number;
  pay: string; status: string; time: string;
  address: string; schedule: { date: string; time: string } | null;
};

const DEFAULT_ADDRESS = '12 Woji Road, Port Harcourt';
const SAVED_ADDRESSES = [
  '12 Woji Road, Port Harcourt',
  '4 Ada George Road, Port Harcourt',
  '27 Aba Road, GRA Phase 2, Port Harcourt',
];
const todayISO = () => new Date().toISOString().slice(0, 10);
const prettyDateTime = (date: string, time: string) => {
  try {
    const d = new Date(`${date}T${time || '00:00'}`);
    return d.toLocaleString('en-NG', { weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
  } catch {
    return `${date} ${time}`;
  }
};

export default function CustomerView() {
  const toast = useToast();
  const [showLiveInterface, setShowLiveInterface] = useState(false);
  const [tab, setTab] = useState<'home' | 'orders' | 'wallet' | 'profile'>('home');
  const [flow, setFlow] = useState<null | 'order' | 'tracking' | 'success'>(null);
  const [wallet, setWallet] = useState(2450);

  // order form
  const [station, setStation] = useState<Station>(STATIONS[0]);
  const [kg, setKg] = useState(12.5);
  const [quantity, setQuantity] = useState(1);
  const [when, setWhen] = useState<'now' | 'later'>('now');
  const [address, setAddress] = useState(DEFAULT_ADDRESS);
  const [scheduleDate, setScheduleDate] = useState(todayISO());
  const [scheduleTime, setScheduleTime] = useState('09:00');
  const [pay, setPay] = useState('Wallet');
  const [step, setStep] = useState(0);

  // tracking
  const [trackIdx, setTrackIdx] = useState(0);
  const [call, setCall] = useState<CallTarget | null>(null);
  const [order, setOrder] = useState<Order | null>(null);
  const [orders, setOrders] = useState<Order[]>([
    { id: 'GSLY-7821', station: STATIONS[0], kg: 12.5, quantity: 1, total: 25250, pay: 'Wallet', status: 'In Progress', time: 'Today, 10:30 AM', address: DEFAULT_ADDRESS, schedule: null },
  ]);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const totalRefillKg = kg * quantity;
  const gasTotal = (station.price + MARKUP) * totalRefillKg;
  const total = gasTotal + DELIVERY_FEE + SERVICE_FEE;

  useEffect(() => () => { if (timer.current) clearInterval(timer.current); }, []);

  // Play audio cues as the delivery progresses.
  useEffect(() => {
    if (flow !== 'tracking') return;
    if (trackIdx === 2) playCarStart();      // Rider Assigned → car starting
    else if (trackIdx === 6) playGasRefill(); // Refilling at station → gas whoosh
    else if (trackIdx === 8) playHorn();      // Delivered at address → horn
  }, [trackIdx, flow]);

  const startTracking = (o: Order) => {
    setOrder(o); setFlow('tracking'); setTrackIdx(0);
    timer.current = setInterval(() => {
      setTrackIdx((i) => {
        if (i >= TRACK_STEPS.length - 1) {
          if (timer.current) clearInterval(timer.current);
          return i;
        }
        return i + 1;
      });
    }, 1500);
  };

  const placeOrder = () => {
    unlockAudio();
    if (!Number.isFinite(quantity) || quantity < 1) {
      toast('Please choose at least 1 cylinder', 'warn');
      return;
    }
    if (!address.trim()) {
      toast('Please add a delivery location', 'warn');
      return;
    }
    if (when === 'later') {
      if (!scheduleDate || !scheduleTime) {
        toast('Pick a delivery date and time', 'warn');
        return;
      }
      if (new Date(`${scheduleDate}T${scheduleTime}`).getTime() < Date.now()) {
        toast('Scheduled time must be in the future', 'warn');
        return;
      }
    }
    if (pay === 'Wallet' && wallet < total) {
      toast('Insufficient wallet balance — top up first', 'warn');
      return;
    }
    const schedule = when === 'later' ? { date: scheduleDate, time: scheduleTime } : null;
    const o: Order = {
      id: 'GSLY-' + Math.floor(7900 + Math.random() * 200),
      station, kg, quantity, total, pay,
      status: when === 'later' ? 'Scheduled' : 'In Progress',
      time: schedule ? prettyDateTime(schedule.date, schedule.time) : 'Just now',
      address: address.trim(),
      schedule,
    };
    if (pay === 'Wallet') setWallet((w) => w - total);
    setOrders((s) => [o, ...s]);
    if (schedule) {
      toast(`Refill scheduled for ${prettyDateTime(schedule.date, schedule.time)}`);
      setFlow(null);
      setTab('orders');
      return;
    }
    toast(`${quantity} cylinder${quantity > 1 ? 's' : ''} (${totalRefillKg}kg) paid — finding a rider`);
    startTracking(o);
  };

  const finishDelivery = () => {
    if (order) {
      setOrders((s) => s.map((x) => x.id === order.id ? { ...x, status: 'Delivered' } : x));
      toast(`${order.quantity} cylinder${order.quantity > 1 ? 's' : ''} (${order.kg * order.quantity}kg) delivered safely to your door`);
    }
    setFlow(null); setTab('orders');
  };

  if (!showLiveInterface) {
    return (
      <ReferenceInterface
        title="Customer App"
        subtitle="Official customer home interface"
        image="/ui-customer.png"
        launchLabel="Use Customer App"
        onLaunch={() => {
          setShowLiveInterface(true);
          toast('Customer app workspace opened', 'info');
        }}
      />
    );
  }

  return (
    <div className="mx-auto w-full max-w-[400px]">
      <div className="relative overflow-hidden rounded-[2.75rem] border-[10px] border-[#0b1f14] bg-white text-slate-900 shadow-[0_40px_90px_-20px_rgba(0,0,0,0.65)]">
        {/* notch */}
        <div className="relative flex h-7 items-center justify-center bg-white">
          <div className="h-4 w-20 rounded-full bg-[#0b1f14]" />
        </div>

        <div className="no-scrollbar relative h-[700px] overflow-y-auto bg-[#f6faf7]">
          {call && <CallModal target={call} onClose={() => setCall(null)} />}
          {flow === null && tab === 'home' && (
            <div className="animate-rise px-5 pb-28 pt-4">
              {/* header */}
              <div className="flex items-center justify-between">
                <button onClick={() => toast('Menu opened', 'info')} className="text-slate-700">
                  <div className="space-y-1.5"><div className="h-0.5 w-6 bg-slate-800" /><div className="h-0.5 w-6 bg-slate-800" /><div className="h-0.5 w-4 bg-slate-800" /></div>
                </button>
                <div className="rounded-lg bg-white px-1.5 py-0.5 shadow-sm">
                  <Image src="/gasly-official-logo.svg" alt="GASLYGO — Gas. Delivered." width={100} height={42} className="h-8 w-auto" />
                </div>
                <button onClick={() => toast('3 new notifications', 'info')} className="relative rounded-full p-1.5 hover:bg-slate-100">
                  <Bell className="h-5 w-5 text-slate-700" />
                  <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-rose-500" />
                </button>
              </div>

              {/* address + wallet */}
              <div className="mt-4 flex gap-3">
                <button onClick={() => { setFlow('order'); setStep(1); toast('Set your delivery location', 'info'); }} className="flex flex-1 items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-3 text-left shadow-sm transition hover:border-emerald-400">
                  <MapPin className="h-4 w-4 shrink-0 text-emerald-600" />
                  <span className="truncate text-xs font-semibold">{address}</span>
                  <ChevronDown className="ml-auto h-3.5 w-3.5 text-slate-400" />
                </button>
                <button onClick={() => setTab('wallet')} className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-3 shadow-sm transition hover:border-emerald-400">
                  <Wallet className="h-4 w-4 text-emerald-600" />
                  <span className="text-xs font-bold">{ngn(wallet)}</span>
                </button>
              </div>

              {/* hero */}
              <div className="relative mt-4 overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-700 to-green-800 p-5 text-white shadow-lg">
                <div className="absolute -right-6 -top-8 h-32 w-32 rounded-full bg-white/10 blur-2xl" />
                <p className="font-display text-2xl font-extrabold leading-tight">Refill Gas.<br />We <span className="text-amber-300">handle the rest.</span></p>
                <p className="mt-1 text-xs text-emerald-100/80">You order. We deliver.</p>
                <button onClick={() => { setFlow('order'); setStep(0); }} className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-emerald-800 shadow transition hover:scale-[1.03] active:scale-95">
                  Order Gas Now <ChevronRight className="h-4 w-4" />
                </button>
                <Flame className="absolute bottom-4 right-5 h-14 w-14 animate-float text-emerald-300/40" />
              </div>

              {/* quick actions */}
              <div className="mt-4 grid grid-cols-4 gap-2 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
                {[
                  { icon: GasCylinder, label: 'Order Gas', fn: () => { setFlow('order'); setStep(0); } },
                  { icon: MapPin, label: 'Track Order', fn: () => setTab('orders') },
                  { icon: Wallet, label: 'Wallet', fn: () => setTab('wallet') },
                  { icon: Gift, label: 'Promotions', fn: () => toast('You have 2 active promos', 'info') },
                ].map((a) => (
                  <button key={a.label} onClick={a.fn} className="group flex flex-col items-center gap-1.5 rounded-xl p-1.5 transition hover:bg-emerald-50">
                    <a.icon className="h-6 w-6 text-emerald-700 transition group-hover:scale-110" />
                    <span className="text-[10px] font-semibold text-slate-700">{a.label}</span>
                  </button>
                ))}
              </div>

              {/* stations */}
              <div className="mt-5 flex items-center justify-between">
                <h3 className="font-display text-sm font-bold">Nearby Gas Stations</h3>
                <button onClick={() => toast('Showing all stations near you', 'info')} className="text-xs font-semibold text-emerald-600">View all</button>
              </div>
              <div className="mt-2 space-y-2">
                {STATIONS.map((s) => (
                  <button key={s.id} onClick={() => { setStation(s); setFlow('order'); setStep(1); }} className="flex w-full items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-md">
                    <div className="rounded-xl bg-slate-100 p-2.5"><GasCylinder className="h-5 w-5 text-slate-700" /></div>
                    <div className="flex-1">
                      <p className="text-sm font-bold">{s.name}</p>
                      <p className="text-[11px] text-slate-500">{s.dist}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-extrabold text-emerald-700">{ngn(s.price)}<span className="text-[10px] font-medium text-slate-500"> /kg</span></p>
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700">Open</span>
                    </div>
                    <ChevronRight className="h-4 w-4 text-slate-400" />
                  </button>
                ))}
              </div>

              {/* help */}
              <button onClick={() => toast('Support agent connected', 'info')} className="mt-4 flex w-full items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 text-left shadow-sm transition hover:border-emerald-400">
                <div className="rounded-full bg-emerald-100 p-2"><Phone className="h-4 w-4 text-emerald-700" /></div>
                <div className="flex-1"><p className="text-sm font-bold">Need Help?</p><p className="text-[11px] text-slate-500">Our support team is here for you.</p></div>
                <ChevronRight className="h-4 w-4 text-slate-400" />
              </button>
            </div>
          )}

          {/* ORDER FLOW */}
          {flow === 'order' && (
            <div className="animate-rise px-5 pb-10 pt-4">
              <div className="flex items-center gap-3">
                <button onClick={() => (step === 0 ? setFlow(null) : setStep(step - 1))} className="rounded-full p-2 hover:bg-slate-100"><ArrowLeft className="h-5 w-5" /></button>
                <h2 className="font-display text-lg font-extrabold">Order Refill</h2>
                <span className="ml-auto rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">Step {step + 1}/3</span>
              </div>

              {step === 0 && (
                <div className="mt-5">
                  <p className="text-sm font-semibold text-slate-600">Choose a gas station</p>
                  <div className="mt-3 space-y-2">
                    {STATIONS.map((s) => (
                      <button key={s.id} onClick={() => { setStation(s); setStep(1); }} className={`flex w-full items-center gap-3 rounded-2xl border-2 p-3 text-left transition ${station.id === s.id ? 'border-emerald-600 bg-emerald-50' : 'border-slate-200 bg-white hover:border-emerald-300'}`}>
                        <GasCylinder className="h-5 w-5 text-emerald-700" />
                        <div className="flex-1"><p className="text-sm font-bold">{s.name}</p><p className="text-[11px] text-slate-500">{s.dist} away</p></div>
                        <p className="text-sm font-extrabold text-emerald-700">{ngn(s.price)}/kg</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 1 && (
                <div className="mt-5">
                  <p className="text-sm font-semibold text-slate-600">Cylinder size</p>
                   <div className="mt-3 grid grid-cols-3 gap-2">
                     {SIZES.map((s) => (
                      <button key={s} onClick={() => setKg(s)} className={`rounded-2xl border-2 p-3 text-center transition ${kg === s ? 'border-emerald-600 bg-emerald-600 text-white shadow-lg' : 'border-slate-200 bg-white hover:border-emerald-300'}`}>
                        <GasCylinder className={`mx-auto h-5 w-5 ${kg === s ? 'text-white' : 'text-emerald-700'}`} />
                        <p className="mt-1 text-sm font-extrabold">{s}kg</p>
                      </button>
                     ))}
                   </div>

                    <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-sm font-extrabold text-slate-800">Number of cylinders</p>
                          <p className="mt-0.5 text-[11px] text-slate-500">Unlimited cylinders. Tap, or type a number directly.</p>
                        </div>
                        <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-bold text-emerald-700 shadow-sm">{totalRefillKg}kg total</span>
                      </div>
                      <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-100 bg-white p-2">
                        <button
                          type="button"
                          onClick={() => setQuantity((count) => Math.max(1, count - 1))}
                          disabled={quantity === 1}
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-xl font-bold text-emerald-700 transition hover:bg-emerald-100 disabled:cursor-not-allowed disabled:opacity-40"
                          aria-label="Reduce cylinder quantity"
                        >
                          −
                        </button>
                        <label className="flex min-w-0 flex-1 flex-col items-center gap-0.5 px-2">
                          <input
                            type="number"
                            min={1}
                            value={quantity}
                            onChange={(e) => {
                              const v = e.target.value.trim();
                              if (v === '') return;
                              const n = parseInt(v, 10);
                              if (!Number.isFinite(n) || n < 1) return;
                              setQuantity(n);
                            }}
                            className="w-full bg-transparent text-center font-display text-2xl font-extrabold text-emerald-800 outline-none"
                            aria-label="Cylinder quantity"
                          />
                          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Cylinder{quantity !== 1 ? 's' : ''}</span>
                        </label>
                        <button
                          type="button"
                          onClick={() => setQuantity((count) => count + 1)}
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-xl font-bold text-white transition hover:bg-emerald-700"
                          aria-label="Increase cylinder quantity"
                        >
                          +
                        </button>
                      </div>
                    </div>

                   {/* delivery location */}
                   <p className="mt-5 text-sm font-semibold text-slate-600">Delivery location</p>
                   <div className="mt-2 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
                     <div className="flex items-start gap-2">
                       <MapPinned className="mt-2 h-4 w-4 shrink-0 text-emerald-600" />
                       <textarea
                         value={address}
                         onChange={(e) => setAddress(e.target.value)}
                         rows={2}
                         placeholder="Enter your delivery address"
                         className="w-full resize-none bg-transparent py-1.5 text-sm font-medium text-slate-800 outline-none placeholder:text-slate-400"
                         aria-label="Delivery address"
                       />
                     </div>
                     <div className="mt-1 flex flex-wrap gap-1.5 border-t border-dashed border-slate-100 pt-2">
                       {SAVED_ADDRESSES.map((a) => (
                         <button key={a} type="button" onClick={() => setAddress(a)} className={`rounded-full px-2.5 py-1 text-[10px] font-bold transition ${address === a ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-emerald-100'}`}>
                           {a.split(',')[0]}
                         </button>
                       ))}
                     </div>
                   </div>

                   {/* delivery time */}
                   <p className="mt-5 text-sm font-semibold text-slate-600">Delivery time</p>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {[{ v: 'now', l: 'Immediately' }, { v: 'later', l: 'Schedule' }].map((o) => (
                      <button key={o.v} onClick={() => setWhen(o.v as 'now' | 'later')} className={`flex items-center justify-center gap-1.5 rounded-2xl border-2 p-3 text-sm font-bold transition ${when === o.v ? 'border-emerald-600 bg-emerald-50 text-emerald-800' : 'border-slate-200 bg-white'}`}>
                        {o.v === 'now' ? <Timer className="h-4 w-4" /> : <CalendarDays className="h-4 w-4" />} {o.l}
                      </button>
                    ))}
                  </div>

                  {when === 'later' && (
                    <div className="animate-rise mt-3 grid grid-cols-2 gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 p-3">
                      <label className="col-span-2 text-[11px] font-bold text-emerald-800">Pick a date &amp; time for your refill</label>
                      <div className="flex items-center gap-2 rounded-xl border border-emerald-100 bg-white px-2.5 py-2">
                        <CalendarDays className="h-4 w-4 shrink-0 text-emerald-600" />
                        <input
                          type="date"
                          min={todayISO()}
                          value={scheduleDate}
                          onChange={(e) => setScheduleDate(e.target.value)}
                          className="w-full bg-transparent text-xs font-semibold text-slate-800 outline-none"
                          aria-label="Delivery date"
                        />
                      </div>
                      <div className="flex items-center gap-2 rounded-xl border border-emerald-100 bg-white px-2.5 py-2">
                        <Clock className="h-4 w-4 shrink-0 text-emerald-600" />
                        <input
                          type="time"
                          value={scheduleTime}
                          onChange={(e) => setScheduleTime(e.target.value)}
                          className="w-full bg-transparent text-xs font-semibold text-slate-800 outline-none"
                          aria-label="Delivery time"
                        />
                      </div>
                      {scheduleDate && scheduleTime && (
                        <p className="col-span-2 mt-0.5 text-[11px] font-semibold text-emerald-700">Arrives around {prettyDateTime(scheduleDate, scheduleTime)}</p>
                      )}
                    </div>
                  )}

                  <button onClick={() => setStep(2)} className="mt-6 w-full rounded-full bg-emerald-700 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-emerald-800 active:scale-[0.98]">Continue to Checkout</button>
                </div>
              )}

              {step === 2 && (
                <div className="mt-5">
                  <div className="space-y-2 rounded-2xl border border-slate-200 bg-white p-4 text-sm shadow-sm">
                    <div className="mb-3 rounded-xl bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800">{quantity} × {kg}kg cylinder{quantity > 1 ? 's' : ''} • {totalRefillKg}kg LPG total</div>
                    <div className="flex justify-between text-slate-600"><span>Gas ({totalRefillKg}kg × {ngn(station.price + MARKUP)})</span><b className="text-slate-900">{ngn(gasTotal)}</b></div>
                    <div className="flex justify-between text-slate-600"><span>Delivery fee</span><b className="text-slate-900">{ngn(DELIVERY_FEE)}</b></div>
                    <div className="flex justify-between text-slate-600"><span>Platform service fee</span><b className="text-slate-900">{ngn(SERVICE_FEE)}</b></div>
                    <div className="mt-2 flex justify-between border-t border-dashed border-slate-200 pt-2 text-base font-extrabold"><span>Total</span><span className="text-emerald-700">{ngn(total)}</span></div>
                  </div>

                  {/* delivery details */}
                  <div className="mt-3 space-y-2 rounded-2xl border border-slate-200 bg-white p-4 text-sm shadow-sm">
                    <button onClick={() => setStep(1)} className="flex w-full items-start gap-2.5 text-left">
                      <MapPinned className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-bold uppercase tracking-wide text-slate-400">Deliver to</p>
                        <p className="truncate text-sm font-semibold text-slate-800">{address || 'No address set'}</p>
                      </div>
                      <Pencil className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                    </button>
                    <button onClick={() => setStep(1)} className="flex w-full items-start gap-2.5 border-t border-dashed border-slate-100 pt-2 text-left">
                      {when === 'later' ? <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" /> : <Timer className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />}
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-bold uppercase tracking-wide text-slate-400">When</p>
                        <p className="text-sm font-semibold text-slate-800">{when === 'later' ? prettyDateTime(scheduleDate, scheduleTime) : 'Deliver immediately'}</p>
                      </div>
                      <Pencil className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                    </button>
                  </div>

                  <p className="mt-5 text-sm font-semibold text-slate-600">Payment method</p>
                  <div className="mt-2 space-y-2">
                    {[{ i: Wallet, l: 'Wallet' }, { i: CreditCard, l: 'Card' }, { i: Landmark, l: 'Bank Transfer' }, { i: Smartphone, l: 'USSD' }].map((m) => (
                      <button key={m.l} onClick={() => setPay(m.l)} className={`flex w-full items-center gap-3 rounded-2xl border-2 p-3 text-left transition ${pay === m.l ? 'border-emerald-600 bg-emerald-50' : 'border-slate-200 bg-white hover:border-emerald-300'}`}>
                        <m.i className="h-5 w-5 text-emerald-700" />
                        <span className="text-sm font-bold">{m.l}</span>
                        {pay === m.l && <CheckCircle2 className="ml-auto h-5 w-5 text-emerald-600" />}
                      </button>
                    ))}
                  </div>
                  <button onClick={placeOrder} className="mt-6 w-full rounded-full bg-gradient-to-r from-emerald-600 to-green-700 py-3.5 text-sm font-bold text-white shadow-lg transition hover:brightness-110 active:scale-[0.98]">
                    {when === 'later' ? `Schedule & Pay ${ngn(total)}` : `Pay ${ngn(total)} & Place Order`}
                  </button>
                </div>
              )}
            </div>
          )}

          {/* TRACKING */}
          {flow === 'tracking' && order && (
            <div className="animate-rise px-5 pb-10 pt-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-extrabold">Live Tracking</h2>
                <span className="flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold text-emerald-700"><span className="live-dot h-1.5 w-1.5 rounded-full bg-emerald-500" /> LIVE</span>
              </div>

              {/* map */}
              <div className="relative mt-4 h-44 overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-100 to-green-200">
                <svg viewBox="0 0 400 180" className="absolute inset-0 h-full w-full">
                  <path d="M20 140 C 120 140, 140 60, 240 60 S 360 40, 380 30" fill="none" stroke="#047857" strokeWidth="3" className="route-dash" />
                  <circle cx="20" cy="140" r="8" fill="#065f46" />
                  <circle cx="380" cy="30" r="8" fill="#059669" />
                  {trackIdx >= 3 && (
                    <g style={{ transition: 'all 1s' }} transform={`translate(${60 + Math.min(trackIdx - 3, 5) * 62} ${130 - Math.min(trackIdx - 3, 5) * 20})`}>
                      <circle r="11" fill="#f59e0b" />
                      <text y="4" textAnchor="middle" fontSize="11">🛵</text>
                    </g>
                  )}
                </svg>
                <div className="absolute bottom-3 left-3 max-w-[55%] truncate rounded-xl bg-white/90 px-3 py-1.5 text-[11px] font-bold text-slate-800 shadow">{order.address.split(',')[0]}</div>
                <div className="absolute right-3 top-3 rounded-xl bg-white/90 px-3 py-1.5 text-[11px] font-bold text-slate-800 shadow">{order.station.name}</div>
              </div>

              {/* rider card */}
              {trackIdx >= 2 && (
                <div className="animate-pop mt-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-700 text-lg">🧑🏾</div>
                    <div className="flex-1">
                      <p className="text-sm font-bold">Musa A. <span className="text-[10px] font-semibold text-amber-500">★ 4.9</span></p>
                      <p className="text-[11px] text-slate-500">Rider • PH-2341</p>
                    </div>
                    <div className="rounded-xl bg-emerald-50 px-3 py-1.5 text-center">
                      <p className="text-[9px] font-bold uppercase text-emerald-600">OTP</p>
                      <p className="text-sm font-extrabold text-emerald-800">4821</p>
                    </div>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setCall({ name: 'Musa Adamu', role: 'Your Rider', phone: '+234 805 330 6812', avatar: '🧑🏾', meta: 'PH-2341' })}
                      className="flex items-center justify-center gap-2 rounded-xl bg-emerald-700 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-800 active:scale-[0.98]"
                    >
                      <Phone className="h-4 w-4" /> Call Rider
                    </button>
                    <button
                      onClick={() => toast('Chat opened with Musa', 'info')}
                      className="flex items-center justify-center gap-2 rounded-xl border-2 border-emerald-600 py-2.5 text-sm font-bold text-emerald-700 transition hover:bg-emerald-50 active:scale-[0.98]"
                    >
                      <ChevronRight className="h-4 w-4" /> Message
                    </button>
                  </div>
                  {trackIdx >= 3 && trackIdx < TRACK_STEPS.length - 1 && (
                    <p className="mt-2.5 flex items-center gap-1.5 rounded-lg bg-amber-50 px-3 py-2 text-[11px] font-semibold text-amber-700">
                      <Navigation className="h-3.5 w-3.5" /> {TRACK_STEPS[trackIdx].label} — reach out any time.
                    </p>
                  )}
                </div>
              )}

              {/* steps */}
              <div className="mt-4 space-y-1">
                {TRACK_STEPS.map((s, i) => (
                  <div key={s.label} className="flex items-center gap-3">
                    <div className="flex flex-col items-center">
                      <div className={`flex h-8 w-8 items-center justify-center rounded-full transition-all duration-500 ${i <= trackIdx ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-400'}`}>
                        {i < trackIdx ? <CheckCircle2 className="h-4 w-4" /> : <s.icon className="h-4 w-4" />}
                      </div>
                      {i < TRACK_STEPS.length - 1 && <div className={`h-4 w-0.5 ${i < trackIdx ? 'bg-emerald-500' : 'bg-slate-200'}`} />}
                    </div>
                    <p className={`text-sm font-semibold ${i <= trackIdx ? 'text-slate-900' : 'text-slate-400'}`}>{s.label}</p>
                  </div>
                ))}
              </div>

              {trackIdx >= TRACK_STEPS.length - 1 ? (
                <button onClick={finishDelivery} className="mt-5 w-full rounded-full bg-gradient-to-r from-emerald-600 to-green-700 py-3.5 text-sm font-bold text-white shadow-lg">View Receipt</button>
              ) : (
                <p className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-500"><Timer className="h-4 w-4" /> Est. delivery in {Math.max(2, (TRACK_STEPS.length - 1 - trackIdx) * 3)} min</p>
              )}
            </div>
          )}

          {/* ORDERS TAB */}
          {flow === null && tab === 'orders' && (
            <div className="animate-rise px-5 pb-28 pt-5">
              <h2 className="font-display text-xl font-extrabold">My Orders</h2>
              <div className="mt-4 space-y-3">
                {orders.map((o) => (
                   <div key={o.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-extrabold">Order #{o.id}</p>
                      <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${o.status === 'Delivered' ? 'bg-emerald-100 text-emerald-700' : o.status === 'Scheduled' ? 'bg-sky-100 text-sky-700' : o.status === 'Cancelled' ? 'bg-slate-100 text-slate-500' : 'bg-amber-100 text-amber-700'}`}>{o.status}</span>
                    </div>
                    <p className="mt-1 text-xs text-slate-500">{o.quantity} × {o.kg}kg ({o.kg * o.quantity}kg total) • {o.station.name}</p>
                    <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-slate-500"><MapPinned className="h-3.5 w-3.5 shrink-0 text-emerald-600" /> <span className="truncate">{o.address}</span></p>
                    <p className="mt-1 flex items-center gap-1.5 text-[11px] text-slate-500">
                      {o.schedule ? <CalendarDays className="h-3.5 w-3.5 shrink-0 text-sky-600" /> : <Timer className="h-3.5 w-3.5 shrink-0 text-emerald-600" />}
                      {o.schedule ? `Scheduled • ${prettyDateTime(o.schedule.date, o.schedule.time)}` : o.time}
                    </p>
                    <div className="mt-2 flex items-center justify-between border-t border-dashed border-slate-100 pt-2">
                      <p className="text-sm font-extrabold text-emerald-700">{ngn(o.total)}</p>
                      <div className="flex gap-3">
                        {o.status === 'Scheduled' && <button onClick={() => { setOrders((s) => s.map((x) => x.id === o.id ? { ...x, status: 'Cancelled' } : x)); toast(`Scheduled order #${o.id} cancelled`, 'warn'); }} className="text-xs font-bold text-rose-500">Cancel</button>}
                        <button onClick={() => toast(`Receipt #${o.id} downloaded`, 'info')} className="text-xs font-bold text-emerald-600">Receipt</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* WALLET TAB */}
          {flow === null && tab === 'wallet' && (
            <div className="animate-rise px-5 pb-28 pt-5">
              <h2 className="font-display text-xl font-extrabold">Wallet</h2>
              <div className="mt-4 rounded-3xl bg-gradient-to-br from-emerald-700 to-green-800 p-6 text-white shadow-lg">
                <p className="text-xs text-emerald-100/80">Available balance</p>
                <p className="mt-1 font-display text-4xl font-extrabold">{ngn(wallet)}</p>
                <div className="mt-4 flex gap-2">
                  <button onClick={() => { setWallet((w) => w + 5000); toast('₦5,000 added to wallet'); }} className="rounded-full bg-white px-4 py-2 text-xs font-bold text-emerald-800 transition hover:scale-105">+ Top Up</button>
                  <button onClick={() => toast('Withdrawal request submitted', 'info')} className="rounded-full border border-white/40 px-4 py-2 text-xs font-bold transition hover:bg-white/10">Withdraw</button>
                </div>
              </div>
              <div className="mt-4 space-y-2">
                {[{ l: 'Card payments', i: CreditCard }, { l: 'Bank account linked', i: Landmark }, { l: 'USSD enabled', i: Smartphone }].map((x) => (
                  <div key={x.l} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
                    <x.i className="h-5 w-5 text-emerald-700" /><span className="text-sm font-semibold">{x.l}</span>
                    <ShieldCheck className="ml-auto h-4 w-4 text-emerald-500" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PROFILE TAB */}
          {flow === null && tab === 'profile' && (
            <div className="animate-rise px-5 pb-28 pt-5">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-700 font-display text-2xl font-extrabold text-white">A</div>
                <div><h2 className="font-display text-xl font-extrabold">Adeola B.</h2><p className="text-xs text-slate-500">adeola@email.com • +234 803 000 0000</p></div>
              </div>
              <div className="mt-5 space-y-2">
                {['Saved Addresses', 'Saved Cylinders', 'Payment Methods', 'Referral Program', 'Security & Biometrics', 'Settings', 'Support'].map((x) => (
                  <button key={x} onClick={() => toast(`${x} opened`, 'info')} className="flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-white p-3.5 text-left text-sm font-semibold shadow-sm transition hover:border-emerald-400">
                    {x} <ChevronRight className="h-4 w-4 text-slate-400" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* bottom nav */}
          {flow === null && (
            <div className="sticky bottom-0 flex items-center justify-around border-t border-slate-200 bg-white/95 px-2 py-2 backdrop-blur">
              {[
                { id: 'home' as const, icon: Home, label: 'Home' },
                { id: 'orders' as const, icon: ClipboardList, label: 'Orders' },
              ].map((t) => (
                <button key={t.id} onClick={() => setTab(t.id)} className={`flex flex-col items-center gap-0.5 rounded-xl px-4 py-1.5 transition ${tab === t.id ? 'text-emerald-700' : 'text-slate-400 hover:text-slate-600'}`}>
                  <t.icon className="h-5 w-5" /><span className="text-[10px] font-bold">{t.label}</span>
                </button>
              ))}
              <button
                onClick={() => { setFlow('order'); setStep(0); }}
                aria-label="Order Gas"
                title="Order Gas"
                className="-mt-7 flex h-14 w-14 flex-col items-center justify-center rounded-full bg-emerald-700 text-white shadow-xl transition hover:scale-105 active:scale-95"
              >
                <GasCylinder className="h-6 w-6" />
              </button>
              {[
                { id: 'wallet' as const, icon: Wallet, label: 'Wallet' },
                { id: 'profile' as const, icon: User, label: 'Profile' },
              ].map((t) => (
                <button key={t.id} onClick={() => setTab(t.id)} className={`flex flex-col items-center gap-0.5 rounded-xl px-4 py-1.5 transition ${tab === t.id ? 'text-emerald-700' : 'text-slate-400 hover:text-slate-600'}`}>
                  <t.icon className="h-5 w-5" /><span className="text-[10px] font-bold">{t.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
