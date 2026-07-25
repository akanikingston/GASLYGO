'use client';
import { useEffect, useRef, useState } from 'react';
import {
  Crown, Briefcase, Package, Wallet, AlertTriangle, TrendingUp,
  CheckCircle2, XCircle, Plus, ClipboardList, Tag, BarChart3, Boxes,
  Store, Bell, BellRing, BellOff, ChevronRight, Timer,
} from 'lucide-react';
import { useToast, ngn } from './toast';
import { unlockAudio, playOrderAlarm } from './sounds';

type SOrder = { id: string; customer: string; kg: number; size: string; status: 'new' | 'preparing' | 'ready' | 'completed'; rider: string };

export default function StationView() {
  const toast = useToast();
  const [orders, setOrders] = useState<SOrder[]>([
    { id: 'GS123456', customer: 'Favour Dagana', kg: 12.5, size: '12.5kg', status: 'new', rider: 'Rider John' },
    { id: 'GS123457', customer: 'Chikezie Okafor', kg: 6, size: '6kg', status: 'new', rider: 'Rider Mary' },
    { id: 'GS123458', customer: 'Amaka Nwosu', kg: 25, size: '25kg', status: 'preparing', rider: 'Rider John' },
    { id: 'GS123459', customer: 'Victor Eze', kg: 10, size: '10kg', status: 'completed', rider: 'Rider Mary' },
  ]);
  const [stock, setStock] = useState([
    { size: '3kg', count: 45 }, { size: '6kg', count: 28 }, { size: '12.5kg', count: 18 },
    { size: '25kg', count: 8 }, { size: '50kg', count: 4 },
  ]);
  const [price, setPrice] = useState(1800);
  const [revenue, setRevenue] = useState(650000);
  const [kgSold, setKgSold] = useState(320.5);
  const [alarmOn, setAlarmOn] = useState(true);
  const [seq, setSeq] = useState(60);
  const prevNewCount = useRef(orders.filter((o) => o.status === 'new').length);

  const newCount = orders.filter((o) => o.status === 'new').length;

  // Ring the station alarm whenever the number of NEW orders grows.
  useEffect(() => {
    if (newCount > prevNewCount.current && alarmOn) {
      playOrderAlarm();
    }
    prevNewCount.current = newCount;
  }, [newCount, alarmOn]);

  const CUSTOMERS = [
    { name: 'Ngozi Umeh', kg: 12.5, size: '12.5kg', rider: 'Rider John' },
    { name: 'Tunde Bakare', kg: 6, size: '6kg', rider: 'Rider Mary' },
    { name: 'Zainab Yusuf', kg: 25, size: '25kg', rider: 'Rider John' },
    { name: 'Emeka Obi', kg: 10, size: '10kg', rider: 'Rider Mary' },
    { name: 'Blessing Ada', kg: 50, size: '50kg', rider: 'Rider John' },
  ];

  const simulateIncomingOrder = () => {
    unlockAudio();
    const pick = CUSTOMERS[Math.floor(Math.random() * CUSTOMERS.length)];
    const id = 'GS' + (123460 + seq);
    setSeq((n) => n + 1);
    setOrders((o) => [{ id, customer: pick.name, kg: pick.kg, size: pick.size, status: 'new', rider: pick.rider }, ...o]);
    toast(`🔔 New order #${id} from ${pick.name} — ${pick.size} refill`);
  };

  const set = (id: string, status: SOrder['status']) =>
    setOrders((o) => o.map((x) => (x.id === id ? { ...x, status } : x)));

  const complete = (o: SOrder) => {
    set(o.id, 'completed');
    const earned = (price - 100) * o.kg;
    setRevenue((r) => r + earned);
    setKgSold((k) => +(k + o.kg).toFixed(1));
    setStock((s) => s.map((x) => x.size === o.size ? { ...x, count: Math.max(0, x.count - 1) } : x));
    toast(`Order ${o.id} completed — ${ngn(earned)} credited to station`);
  };

  const badge = (s: SOrder['status']) =>
    s === 'new' ? 'bg-amber-100 text-amber-700' :
    s === 'preparing' ? 'bg-sky-100 text-sky-700' :
    s === 'ready' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500';
  const label = (s: SOrder['status']) =>
    s === 'new' ? 'New' : s === 'preparing' ? 'Preparing' : s === 'ready' ? 'Ready for Pickup' : 'Completed';

  return (
    <div className="animate-rise">
      {/* header */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-700 text-white"><Store className="h-6 w-6" /></div>
          <div>
            <h2 className="font-display text-xl font-extrabold text-white">Greenfield Gas Station</h2>
            <p className="text-xs text-emerald-200/70">12 Woji Road, Port Harcourt</p>
          </div>
        </div>
        <button onClick={() => toast('3 notifications', 'info')} className="relative ml-auto rounded-full bg-white/10 p-2.5 text-white hover:bg-white/20">
          <Bell className="h-5 w-5" /><span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-rose-500" />
        </button>
      </div>

      {/* subscription banner */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-gradient-to-r from-emerald-600 to-green-700 p-5 shadow-lg">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/15"><Crown className="h-6 w-6 text-amber-300" /></div>
          <div>
            <p className="text-[11px] uppercase tracking-wider text-emerald-100/80">Subscription Status</p>
            <p className="font-display text-lg font-extrabold text-white">Premium Plan</p>
            <p className="text-xs text-emerald-100/70">Next billing: June 15, 2026</p>
          </div>
        </div>
        <button onClick={() => toast('Subscription renewed until July 15', 'success')} className="rounded-full bg-white px-5 py-2.5 text-sm font-bold text-emerald-800 transition hover:scale-105">Manage Subscription</button>
      </div>

      {/* KPIs */}
      <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { l: "Today's Orders", v: String(orders.length + 20), sub: 'View all orders', i: Briefcase, c: 'text-emerald-300' },
          { l: 'Kg Sold Today', v: `${kgSold} kg`, sub: '+12% vs yesterday', i: Package, c: 'text-emerald-300' },
          { l: 'Revenue Today', v: ngn(revenue), sub: '+8% vs yesterday', i: Wallet, c: 'text-emerald-300' },
          { l: 'Low Stock Alerts', v: String(stock.filter((s) => s.count < 10).length), sub: 'View alerts', i: AlertTriangle, c: 'text-rose-300' },
        ].map((k) => (
          <div key={k.l} className="rounded-3xl border border-emerald-500/20 bg-white/[0.06] p-5 transition hover:bg-white/[0.1]">
            <k.i className={`h-5 w-5 ${k.c}`} />
            <p className="mt-3 font-display text-2xl font-extrabold text-white">{k.v}</p>
            <p className="text-xs text-emerald-100/60">{k.l}</p>
            <p className="mt-1 text-[11px] font-semibold text-emerald-300">{k.sub}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        {/* orders */}
        <div className="rounded-3xl border border-emerald-500/20 bg-white/[0.06] p-5 lg:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 font-display text-base font-extrabold text-white">
              <ClipboardList className="h-5 w-5 text-emerald-300" /> Incoming Orders
              {newCount > 0 && <span className="rounded-full bg-amber-400 px-2 py-0.5 text-[10px] font-extrabold text-emerald-950">{newCount} new</span>}
            </h3>
            <div className="flex items-center gap-2">
              <button
                onClick={() => { setAlarmOn((a) => !a); unlockAudio(); }}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold transition ${alarmOn ? 'bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25' : 'bg-white/5 text-white/50 hover:bg-white/10'}`}
                title={alarmOn ? 'Order alarm is on' : 'Order alarm is muted'}
              >
                {alarmOn ? <BellRing className="h-3.5 w-3.5" /> : <BellOff className="h-3.5 w-3.5" />}
                {alarmOn ? 'Alarm on' : 'Muted'}
              </button>
              <button
                onClick={simulateIncomingOrder}
                className="flex items-center gap-1.5 rounded-full bg-emerald-600 px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-emerald-500"
              >
                <Plus className="h-3.5 w-3.5" /> New order
              </button>
            </div>
          </div>
          <div className="mt-4 space-y-3">
            {orders.map((o) => (
              <div key={o.id} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-emerald-400/40">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex-1">
                    <p className="text-sm font-extrabold text-white">#{o.id} <span className={`ml-2 rounded-full px-2 py-0.5 text-[10px] font-bold ${badge(o.status)}`}>{label(o.status)}</span></p>
                    <p className="mt-0.5 text-xs text-emerald-100/60">{o.customer} • {o.size} • {o.rider}</p>
                  </div>
                  <p className="font-display text-sm font-extrabold text-emerald-300">{ngn(price * o.kg)}</p>
                </div>
                {o.status !== 'completed' && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {o.status === 'new' && (
                      <>
                        <button onClick={() => { set(o.id, 'preparing'); toast(`Order ${o.id} accepted — prepare the refill`); }} className="flex items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-1.5 text-xs font-bold text-white transition hover:bg-emerald-500"><CheckCircle2 className="h-3.5 w-3.5" /> Accept</button>
                        <button onClick={() => { setOrders((s) => s.filter((x) => x.id !== o.id)); toast(`Order ${o.id} rejected`, 'warn'); }} className="flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-1.5 text-xs font-bold text-white/80 transition hover:border-rose-400 hover:text-rose-300"><XCircle className="h-3.5 w-3.5" /> Reject</button>
                      </>
                    )}
                    {o.status === 'preparing' && (
                      <button onClick={() => { set(o.id, 'ready'); toast(`Order ${o.id} ready for rider pickup`); }} className="rounded-full bg-sky-600 px-4 py-1.5 text-xs font-bold text-white transition hover:bg-sky-500"><Timer className="mr-1 inline h-3.5 w-3.5" /> Ready for Pickup</button>
                    )}
                    {o.status === 'ready' && (
                      <button onClick={() => complete(o)} className="rounded-full bg-amber-500 px-4 py-1.5 text-xs font-bold text-emerald-950 transition hover:bg-amber-400">Mark Completed</button>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* right column */}
        <div className="space-y-5">
          {/* inventory */}
          <div className="rounded-3xl border border-emerald-500/20 bg-white/[0.06] p-5">
            <h3 className="flex items-center gap-2 font-display text-base font-extrabold text-white"><Boxes className="h-5 w-5 text-emerald-300" /> Inventory</h3>
            <div className="mt-4 space-y-3">
              {stock.map((s) => {
                const pct = Math.min(100, (s.count / 50) * 100);
                const col = s.count < 10 ? 'bg-rose-500' : s.count < 20 ? 'bg-amber-400' : 'bg-emerald-500';
                return (
                  <div key={s.size} className="flex items-center gap-3">
                    <Package className="h-4 w-4 shrink-0 text-emerald-300" />
                    <span className="w-12 text-xs font-bold text-white">{s.size}</span>
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/10">
                      <div className={`h-full rounded-full ${col} transition-all duration-700`} style={{ width: `${pct}%` }} />
                    </div>
                    <span className={`w-16 text-right text-xs font-bold ${s.count < 10 ? 'text-rose-300' : 'text-emerald-200'}`}>{s.count} left</span>
                    <button onClick={() => { setStock((x) => x.map((i) => i.size === s.size ? { ...i, count: i.count + 20 } : i)); toast(`${s.size} stock replenished (+20)`); }} className="rounded-full bg-white/10 p-1.5 text-emerald-200 transition hover:bg-emerald-600 hover:text-white"><Plus className="h-3.5 w-3.5" /></button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* pricing */}
          <div className="rounded-3xl border border-emerald-500/20 bg-white/[0.06] p-5">
            <h3 className="flex items-center gap-2 font-display text-base font-extrabold text-white"><Tag className="h-5 w-5 text-emerald-300" /> Pricing</h3>
            <div className="mt-4">
              <label className="text-xs text-emerald-100/60">LPG price per kg (₦)</label>
              <input type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))} className="mt-1 w-full rounded-xl border border-white/10 bg-white/[0.06] px-3 py-2.5 font-display text-lg font-extrabold text-white outline-none transition focus:border-emerald-400" />
              <div className="mt-3 space-y-1.5 text-xs">
                <div className="flex justify-between text-emerald-100/60"><span>Platform fee / kg</span><b className="text-white">{ngn(100)}</b></div>
                <div className="flex justify-between text-emerald-100/60"><span>Your earning / kg</span><b className="text-emerald-300">{ngn(price - 100)}</b></div>
              </div>
              <button onClick={() => toast(`Price updated to ${ngn(price)}/kg — customers notified`)} className="mt-4 w-full rounded-full bg-emerald-600 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-500">Update Price</button>
            </div>
          </div>

          {/* sales mini */}
          <div className="rounded-3xl border border-emerald-500/20 bg-white/[0.06] p-5">
            <h3 className="flex items-center gap-2 font-display text-base font-extrabold text-white"><BarChart3 className="h-5 w-5 text-emerald-300" /> This Week</h3>
            <p className="mt-2 font-display text-2xl font-extrabold text-white">{ngn(4250000)}</p>
            <p className="text-xs font-semibold text-emerald-300"><TrendingUp className="mr-1 inline h-3.5 w-3.5" />+15% vs last week</p>
            <div className="mt-3 flex h-20 items-end gap-1.5">
              {[42, 58, 50, 74, 66, 80, 96].map((h, i) => (
                <div key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-emerald-700 to-emerald-400 transition-all duration-700 hover:from-emerald-500 hover:to-emerald-300" style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
