'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  Activity, AlertTriangle, Ban, Bike, Briefcase, CheckCircle2, ChevronRight,
  CircleDollarSign, Clock3, Eye, Filter, Flame, MapPin, Percent, RefreshCw,
  RotateCcw, Save, Search, Settings, ShieldAlert, ShieldCheck, Smartphone,
  Store, TrendingUp, UserRound, Users, X, XCircle,
} from 'lucide-react';
import { useToast, ngn } from './toast';

function useCountUp(target: number, duration = 900) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      setValue(Math.round(target * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return value;
}

type ApprovalEntity = {
  id: string;
  name: string;
  sub: string;
  state: 'pending' | 'approved' | 'suspended';
};

type MonitoredRole = 'customer' | 'rider' | 'station';
type AccountState = 'active' | 'suspended' | 'pending';

type MonitoredAccount = {
  id: string;
  name: string;
  role: MonitoredRole;
  phone: string;
  email: string;
  city: string;
  state: AccountState;
  verified: boolean;
  online: boolean;
  lastSeen: string;
  device: string;
  activity: string;
  total: string;
  risk: 'low' | 'review' | 'high';
};

const ROLE_STYLE: Record<MonitoredRole, { label: string; icon: typeof Users; tone: string; pill: string }> = {
  customer: { label: 'Customer', icon: Users, tone: 'text-sky-300 bg-sky-500/15', pill: 'bg-sky-500/15 text-sky-200' },
  rider: { label: 'Rider', icon: Bike, tone: 'text-amber-300 bg-amber-400/15', pill: 'bg-amber-400/15 text-amber-200' },
  station: { label: 'Gas Station', icon: Store, tone: 'text-emerald-300 bg-emerald-500/15', pill: 'bg-emerald-500/15 text-emerald-200' },
};

const INITIAL_ACCOUNTS: MonitoredAccount[] = [
  { id: 'CUS-10428', name: 'Adeola Bello', role: 'customer', phone: '+234 803 000 0000', email: 'adeola.bello@email.com', city: 'Port Harcourt', state: 'active', verified: true, online: true, lastSeen: 'Active now', device: 'iPhone 15 • iOS', activity: 'Tracking #GSLY-7821', total: '18 orders • ₦284,500 spent', risk: 'low' },
  { id: 'CUS-10791', name: 'Chikezie Okafor', role: 'customer', phone: '+234 806 210 9421', email: 'chikezie.okafor@email.com', city: 'Lagos', state: 'active', verified: true, online: false, lastSeen: '12 min ago', device: 'Samsung S24 • Android', activity: 'Completed order #GSLY-7818', total: '9 orders • ₦145,900 spent', risk: 'low' },
  { id: 'CUS-10914', name: 'Amaka Nwosu', role: 'customer', phone: '+234 809 552 1800', email: 'amaka.nwosu@email.com', city: 'Abuja', state: 'pending', verified: false, online: false, lastSeen: '1 hr ago', device: 'Chrome • Web', activity: 'OTP verification pending', total: '0 orders', risk: 'review' },
  { id: 'RID-2341', name: 'Musa Adamu', role: 'rider', phone: '+234 805 330 6812', email: 'musa.rider@gasly.ng', city: 'Port Harcourt', state: 'active', verified: true, online: true, lastSeen: 'Active now', device: 'Tecno Camon • Android', activity: 'Delivering #GSLY-7821', total: '129 jobs • ₦184,200 earned', risk: 'low' },
  { id: 'RID-2345', name: 'Mary James', role: 'rider', phone: '+234 812 024 9410', email: 'mary.james@gasly.ng', city: 'Lagos', state: 'active', verified: true, online: true, lastSeen: 'Active now', device: 'iPhone 14 • iOS', activity: 'Available for dispatch', total: '96 jobs • ₦133,450 earned', risk: 'low' },
  { id: 'RID-2350', name: 'Kingsley Eze', role: 'rider', phone: '+234 810 573 2884', email: 'kingsley.eze@gasly.ng', city: 'Lagos', state: 'pending', verified: false, online: false, lastSeen: 'Yesterday, 7:42 PM', device: 'Redmi Note • Android', activity: 'Vehicle document review', total: '0 jobs', risk: 'review' },
  { id: 'RID-2364', name: 'Victor Sunday', role: 'rider', phone: '+234 807 149 6771', email: 'victor.sunday@gasly.ng', city: 'Abuja', state: 'suspended', verified: true, online: false, lastSeen: '3 days ago', device: 'Infinix • Android', activity: 'Suspended: delivery dispute', total: '41 jobs • ₦52,900 earned', risk: 'high' },
  { id: 'STN-001', name: 'Greenfield Gas', role: 'station', phone: '+234 803 811 5522', email: 'ops@greenfieldgas.ng', city: 'Port Harcourt', state: 'active', verified: true, online: true, lastSeen: 'Active now', device: 'Station Dashboard • Web', activity: 'Preparing 3 active orders', total: '1,245 orders • ₦2,450,000 revenue', risk: 'low' },
  { id: 'STN-014', name: 'City Gas Station', role: 'station', phone: '+234 809 409 7100', email: 'admin@citygas.ng', city: 'Port Harcourt', state: 'active', verified: true, online: true, lastSeen: 'Active now', device: 'Station Dashboard • Web', activity: 'Inventory updated 8 min ago', total: '1,180 orders • ₦1,960,000 revenue', risk: 'low' },
  { id: 'STN-021', name: 'Reliable Gas Hub', role: 'station', phone: '+234 806 178 3422', email: 'hello@reliablegas.ng', city: 'Obio-Akpor', state: 'pending', verified: false, online: false, lastSeen: '2 hrs ago', device: 'Chrome • Web', activity: 'License verification pending', total: '0 orders', risk: 'review' },
  { id: 'STN-033', name: 'PowerGas Station', role: 'station', phone: '+234 811 621 1008', email: 'support@powergas.ng', city: 'Eleme', state: 'suspended', verified: true, online: false, lastSeen: '5 days ago', device: 'Station Dashboard • Web', activity: 'Suspended: subscription expired', total: '720 orders • ₦1,250,000 revenue', risk: 'high' },
  { id: 'CUS-11027', name: 'Favour Dagana', role: 'customer', phone: '+234 813 774 2001', email: 'favour.dagana@email.com', city: 'Port Harcourt', state: 'active', verified: true, online: false, lastSeen: '22 min ago', device: 'iPhone 13 • iOS', activity: 'Saved 12.5kg cylinder', total: '27 orders • ₦421,000 spent', risk: 'low' },
];

export default function AdminView() {
  const toast = useToast();
  const totalOrders = useCountUp(7890);
  const totalCustomers = useCountUp(12540);
  const totalRiders = useCountUp(2340);
  const totalStations = useCountUp(256);
  const totalRevenue = useCountUp(15750000);

  const [activeView, setActiveView] = useState<'overview' | 'monitoring'>('overview');
  const [pendingRiders, setPendingRiders] = useState<ApprovalEntity[]>([
    { id: 'PH123461', name: 'Kingsley Eze', sub: 'Motorcycle • Lagos', state: 'pending' },
    { id: 'PH123462', name: 'Blessing Odo', sub: 'Tricycle • Abuja', state: 'pending' },
  ]);
  const [pendingStations, setPendingStations] = useState<ApprovalEntity[]>([
    { id: 'ST-88', name: 'PowerGas Station', sub: 'Eleme • License #4471', state: 'pending' },
    { id: 'ST-89', name: 'FlamePoint LPG', sub: 'Rumuola • License #5120', state: 'pending' },
  ]);
  const [riderPct, setRiderPct] = useState(10);
  const [markup, setMarkup] = useState(100);
  const [serviceFee, setServiceFee] = useState(300);

  const [accounts, setAccounts] = useState<MonitoredAccount[]>(INITIAL_ACCOUNTS);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<'all' | MonitoredRole>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | AccountState>('all');
  const [selectedAccountId, setSelectedAccountId] = useState<string | null>(INITIAL_ACCOUNTS[0].id);
  const [refreshing, setRefreshing] = useState(false);

  const selectedAccount = accounts.find((account) => account.id === selectedAccountId) ?? null;

  const filteredAccounts = useMemo(() => {
    const query = search.trim().toLowerCase();
    return accounts.filter((account) => {
      const matchesSearch = !query || [account.name, account.id, account.city, account.phone, account.email].some((value) => value.toLowerCase().includes(query));
      const matchesRole = roleFilter === 'all' || account.role === roleFilter;
      const matchesStatus = statusFilter === 'all' || account.state === statusFilter;
      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [accounts, roleFilter, search, statusFilter]);

  const monitoringStats = useMemo(() => ({
    active: accounts.filter((account) => account.state === 'active').length,
    online: accounts.filter((account) => account.online && account.state === 'active').length,
    pending: accounts.filter((account) => account.state === 'pending').length,
    review: accounts.filter((account) => account.risk !== 'low').length,
  }), [accounts]);

  const changeApproval = (kind: 'rider' | 'station', id: string, state: ApprovalEntity['state']) => {
    const setter = kind === 'rider' ? setPendingRiders : setPendingStations;
    setter((items) => items.map((item) => (item.id === id ? { ...item, state } : item)));
    toast(`${id} ${state === 'approved' ? 'approved' : 'suspended'}`, state === 'suspended' ? 'warn' : 'success');
  };

  const updateAccountState = (id: string, state: AccountState) => {
    setAccounts((current) => current.map((account) => account.id === id ? {
      ...account,
      state,
      online: state === 'active' ? account.online : false,
      activity: state === 'suspended' ? 'Suspended by Super Admin' : state === 'pending' ? 'Verification pending' : 'Account reactivated by Super Admin',
      lastSeen: state === 'active' ? 'Updated now' : account.lastSeen,
    } : account));
    toast(state === 'suspended' ? `${id} suspended and removed from dispatch` : `${id} reactivated successfully`, state === 'suspended' ? 'warn' : 'success');
  };

  const refreshMonitoring = () => {
    setRefreshing(true);
    setTimeout(() => {
      setAccounts((current) => current.map((account, index) => index % 4 === 0 && account.state === 'active' ? { ...account, lastSeen: 'Active now', online: true } : account));
      setRefreshing(false);
      toast('End-user activity feed refreshed', 'info');
    }, 700);
  };

  const revenueSplit = [
    { label: 'Gas Commission', value: 46, color: 'bg-emerald-500' },
    { label: 'Rider Commission', value: 25, color: 'bg-sky-500' },
    { label: 'Subscription', value: 15, color: 'bg-amber-400' },
    { label: 'Service Fee', value: 10, color: 'bg-emerald-300' },
    { label: 'Others', value: 4, color: 'bg-slate-500' },
  ];

  const ApprovalRow = ({ kind, entity }: { kind: 'rider' | 'station'; entity: ApprovalEntity }) => (
    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3 transition hover:border-emerald-400/40">
      <div className={`flex h-9 w-9 items-center justify-center rounded-full ${kind === 'rider' ? 'bg-sky-500/20 text-sky-300' : 'bg-emerald-500/20 text-emerald-300'}`}>
        {kind === 'rider' ? <Bike className="h-4 w-4" /> : <Store className="h-4 w-4" />}
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-bold text-white">{entity.name}</p>
        <p className="truncate text-[11px] text-emerald-100/50">{entity.id} • {entity.sub}</p>
      </div>
      {entity.state === 'pending' ? (
        <div className="flex gap-1.5">
          <button aria-label={`Approve ${entity.name}`} onClick={() => changeApproval(kind, entity.id, 'approved')} className="rounded-full bg-emerald-600 p-2 text-white transition hover:bg-emerald-500"><CheckCircle2 className="h-4 w-4" /></button>
          <button aria-label={`Suspend ${entity.name}`} onClick={() => changeApproval(kind, entity.id, 'suspended')} className="rounded-full border border-white/15 p-2 text-white/70 transition hover:border-rose-400 hover:text-rose-300"><XCircle className="h-4 w-4" /></button>
        </div>
      ) : (
        <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${entity.state === 'approved' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'}`}>{entity.state === 'approved' ? 'Approved' : 'Suspended'}</span>
      )}
    </div>
  );

  return (
    <div className="animate-rise">
      <div className="flex flex-wrap items-center gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-emerald-300/70">Platform governance</p>
          <h2 className="font-display text-xl font-extrabold text-white">Super Admin Control Center</h2>
          <p className="mt-1 flex items-center gap-2 text-xs text-emerald-200/70"><span className="live-dot h-1.5 w-1.5 rounded-full bg-emerald-400" /> All systems operational • Activity monitored in real time</p>
        </div>
        <div className="ml-auto flex flex-wrap items-center gap-2">
          <button onClick={() => setActiveView(activeView === 'overview' ? 'monitoring' : 'overview')} className="flex items-center gap-2 rounded-full border border-emerald-500/30 bg-white/[0.06] px-4 py-2 text-xs font-bold text-emerald-100 transition hover:bg-white/[0.1]">
            <Users className="h-4 w-4 text-emerald-300" /> {activeView === 'overview' ? 'Monitor end users' : 'Platform overview'}
          </button>
          <div className="flex items-center gap-2 rounded-full border border-emerald-500/30 bg-white/[0.06] px-4 py-2 text-xs font-bold text-emerald-200"><Activity className="h-4 w-4 text-emerald-300" /> {monitoringStats.online.toLocaleString()} users online</div>
        </div>
      </div>

      <div className="mt-6 flex w-full gap-2 rounded-2xl border border-emerald-500/15 bg-white/[0.04] p-1.5 sm:w-fit">
        {[
          { id: 'overview', label: 'Overview', icon: Activity },
          { id: 'monitoring', label: 'User Monitoring', icon: Eye },
        ].map((item) => (
          <button key={item.id} onClick={() => setActiveView(item.id as 'overview' | 'monitoring')} className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition sm:flex-none ${activeView === item.id ? 'bg-emerald-600 text-white shadow-lg' : 'text-emerald-100/60 hover:bg-white/[0.06] hover:text-white'}`}>
            <item.icon className="h-4 w-4" /> {item.label}
          </button>
        ))}
      </div>

      {activeView === 'overview' ? (
        <>
          <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
            {[
              { label: 'Total Orders', value: totalOrders.toLocaleString(), delta: '+18.6%', icon: Briefcase },
              { label: 'Customers', value: totalCustomers.toLocaleString(), delta: '+14.2%', icon: Users },
              { label: 'Riders', value: totalRiders.toLocaleString(), delta: '+12.5%', icon: Bike },
              { label: 'Stations', value: totalStations.toLocaleString(), delta: '+8.7%', icon: Store },
              { label: 'Total Revenue', value: ngn(totalRevenue), delta: '+16.3%', icon: CircleDollarSign },
            ].map((kpi) => (
              <button key={kpi.label} onClick={() => (kpi.label === 'Customers' || kpi.label === 'Riders' || kpi.label === 'Stations') && setActiveView('monitoring')} className="rounded-3xl border border-emerald-500/20 bg-white/[0.06] p-5 text-left transition hover:-translate-y-0.5 hover:bg-white/[0.1]">
                <kpi.icon className="h-5 w-5 text-emerald-300" />
                <p className="mt-3 font-display text-2xl font-extrabold text-white">{kpi.value}</p>
                <div className="mt-1 flex items-center justify-between"><p className="text-xs text-emerald-100/60">{kpi.label}</p><span className="flex items-center text-[11px] font-bold text-emerald-300"><TrendingUp className="h-3 w-3" />{kpi.delta}</span></div>
              </button>
            ))}
          </div>

          <div className="mt-5 grid gap-5 lg:grid-cols-3">
            <div className="rounded-3xl border border-emerald-500/20 bg-white/[0.06] p-5">
              <h3 className="font-display text-base font-extrabold text-white">Revenue Mix — ₦15.75M</h3>
              <div className="mt-4 space-y-3">{revenueSplit.map((revenue) => <div key={revenue.label}><div className="flex justify-between text-xs"><span className="text-emerald-100/70">{revenue.label}</span><b className="text-white">{revenue.value}%</b></div><div className="mt-1 h-2 overflow-hidden rounded-full bg-white/10"><div className={`h-full rounded-full ${revenue.color} transition-all duration-1000`} style={{ width: `${revenue.value * 2}%` }} /></div></div>)}</div>
              <div className="mt-5 rounded-2xl border border-amber-400/20 bg-amber-400/10 p-3.5"><p className="flex items-center gap-2 text-xs font-bold text-amber-200"><ShieldAlert className="h-4 w-4" /> Fraud monitor</p><p className="mt-1 text-[11px] text-amber-100/70">2 flagged transactions under review • risk score low</p></div>
            </div>

            <div className="space-y-5">
              <div className="rounded-3xl border border-emerald-500/20 bg-white/[0.06] p-5"><div className="flex items-center justify-between"><h3 className="font-display text-base font-extrabold text-white">Rider Approvals</h3><button onClick={() => { setRoleFilter('rider'); setStatusFilter('pending'); setActiveView('monitoring'); }} className="text-[11px] font-bold text-emerald-300">View all</button></div><div className="mt-3 space-y-2">{pendingRiders.map((entity) => <ApprovalRow key={entity.id} kind="rider" entity={entity} />)}</div></div>
              <div className="rounded-3xl border border-emerald-500/20 bg-white/[0.06] p-5"><div className="flex items-center justify-between"><h3 className="font-display text-base font-extrabold text-white">Station Licenses</h3><button onClick={() => { setRoleFilter('station'); setStatusFilter('pending'); setActiveView('monitoring'); }} className="text-[11px] font-bold text-emerald-300">View all</button></div><div className="mt-3 space-y-2">{pendingStations.map((entity) => <ApprovalRow key={entity.id} kind="station" entity={entity} />)}</div></div>
            </div>

            <div className="rounded-3xl border border-emerald-500/20 bg-white/[0.06] p-5">
              <h3 className="flex items-center gap-2 font-display text-base font-extrabold text-white"><Settings className="h-5 w-5 text-emerald-300" /> Commission Cockpit</h3>
              <div className="mt-4 space-y-4">
                <div><label className="flex items-center gap-1.5 text-xs text-emerald-100/60"><Percent className="h-3.5 w-3.5" /> Rider commission per delivery (%)</label><input type="range" min={5} max={25} value={riderPct} onChange={(event) => setRiderPct(Number(event.target.value))} className="mt-2 w-full accent-emerald-500" /><p className="text-right text-sm font-extrabold text-emerald-300">{riderPct}% <span className="text-[11px] font-medium text-emerald-100/50">≈ {ngn(Math.round(1500 * riderPct / 100))}/order</span></p></div>
                <div><label className="flex items-center gap-1.5 text-xs text-emerald-100/60"><Flame className="h-3.5 w-3.5" /> Gaslygo markup per kg (₦)</label><input type="number" value={markup} onChange={(event) => setMarkup(Number(event.target.value))} className="mt-1 w-full rounded-xl border border-white/10 bg-white/[0.06] px-3 py-2 text-sm font-bold text-white outline-none focus:border-emerald-400" /></div>
                <div><label className="text-xs text-emerald-100/60">Platform service fee (₦)</label><input type="number" value={serviceFee} onChange={(event) => setServiceFee(Number(event.target.value))} className="mt-1 w-full rounded-xl border border-white/10 bg-white/[0.06] px-3 py-2 text-sm font-bold text-white outline-none focus:border-emerald-400" /></div>
                <button onClick={() => toast(`Commission rules saved: ${riderPct}% rider • ${ngn(markup)}/kg markup • ${ngn(serviceFee)} fee`)} className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-600 to-green-700 py-3 text-sm font-bold text-white shadow-lg transition hover:brightness-110 active:scale-[0.98]"><Save className="h-4 w-4" /> Save Settlement Rules</button>
                <p className="text-center text-[11px] text-emerald-100/50">Applies to all new orders instantly across the platform.</p>
              </div>
            </div>
          </div>
        </>
      ) : (
        <section className="mt-5 animate-rise">
          <div className="rounded-3xl border border-emerald-500/20 bg-white/[0.06] p-5 sm:p-6">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
              <div>
                <div className="flex items-center gap-2"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15"><Eye className="h-5 w-5 text-emerald-300" /></div><div><h3 className="font-display text-lg font-extrabold text-white">End User Monitoring Center</h3><p className="text-xs text-emerald-100/60">Operational view of customer, rider, and station accounts. Access is logged and limited to support, safety, and compliance workflows.</p></div></div>
              </div>
              <button onClick={refreshMonitoring} disabled={refreshing} className="flex shrink-0 items-center justify-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-4 py-2.5 text-xs font-bold text-emerald-100 transition hover:bg-emerald-500/20 disabled:opacity-60"><RefreshCw className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} /> Refresh live activity</button>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
              {[
                { label: 'Active accounts', value: monitoringStats.active, icon: ShieldCheck, tone: 'text-emerald-300' },
                { label: 'Online now', value: monitoringStats.online, icon: Activity, tone: 'text-sky-300' },
                { label: 'Verification queue', value: monitoringStats.pending, icon: Clock3, tone: 'text-amber-300' },
                { label: 'Risk review', value: monitoringStats.review, icon: ShieldAlert, tone: 'text-rose-300' },
              ].map((stat) => <div key={stat.label} className="rounded-2xl border border-white/10 bg-[#071a0f]/40 p-4"><stat.icon className={`h-5 w-5 ${stat.tone}`} /><p className="mt-2 font-display text-2xl font-extrabold text-white">{stat.value}</p><p className="text-[11px] text-emerald-100/55">{stat.label}</p></div>)}
            </div>

            <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
              <div className="min-w-0">
                <div className="flex flex-col gap-3 md:flex-row">
                  <label className="flex flex-1 items-center gap-2 rounded-2xl border border-white/10 bg-[#071a0f]/40 px-3 py-2.5 focus-within:border-emerald-400"><Search className="h-4 w-4 text-emerald-200/60" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search name, account ID, email, city or phone" className="w-full bg-transparent text-sm text-white outline-none placeholder:text-emerald-100/35" />{search && <button onClick={() => setSearch('')} className="text-emerald-100/60 hover:text-white"><X className="h-4 w-4" /></button>}</label>
                  <div className="flex gap-2 overflow-x-auto no-scrollbar">
                    <div className="flex items-center gap-1 rounded-2xl border border-white/10 bg-[#071a0f]/40 p-1"><Filter className="ml-2 h-3.5 w-3.5 text-emerald-100/50" />{(['all', 'customer', 'rider', 'station'] as const).map((role) => <button key={role} onClick={() => setRoleFilter(role)} className={`rounded-xl px-3 py-2 text-[11px] font-bold capitalize transition ${roleFilter === role ? 'bg-emerald-600 text-white' : 'text-emerald-100/60 hover:text-white'}`}>{role === 'all' ? 'All users' : role}</button>)}</div>
                    <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value as 'all' | AccountState)} className="rounded-2xl border border-white/10 bg-[#071a0f] px-3 py-2 text-xs font-bold text-emerald-100 outline-none"><option value="all">All statuses</option><option value="active">Active</option><option value="pending">Pending</option><option value="suspended">Suspended</option></select>
                  </div>
                </div>

                <div className="mt-4 overflow-hidden rounded-2xl border border-white/10">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[760px] text-left">
                      <thead className="bg-[#071a0f]/55 text-[10px] uppercase tracking-wider text-emerald-100/45"><tr><th className="px-4 py-3 font-bold">End user</th><th className="px-4 py-3 font-bold">Role / status</th><th className="px-4 py-3 font-bold">Live activity</th><th className="px-4 py-3 font-bold">Last seen</th><th className="px-4 py-3 font-bold">Safety</th><th className="px-4 py-3 text-right font-bold">Action</th></tr></thead>
                      <tbody className="divide-y divide-white/8 bg-white/[0.025]">
                        {filteredAccounts.map((account) => {
                          const meta = ROLE_STYLE[account.role];
                          const RoleIcon = meta.icon;
                          return <tr key={account.id} className={`cursor-pointer transition hover:bg-emerald-500/[0.07] ${selectedAccountId === account.id ? 'bg-emerald-500/[0.08]' : ''}`} onClick={() => setSelectedAccountId(account.id)}>
                            <td className="px-4 py-3.5"><div className="flex items-center gap-3"><div className={`flex h-9 w-9 items-center justify-center rounded-full ${meta.tone}`}><RoleIcon className="h-4 w-4" /></div><div><p className="text-sm font-bold text-white">{account.name}</p><p className="text-[11px] text-emerald-100/50">{account.id} • {account.city}</p></div></div></td>
                            <td className="px-4 py-3.5"><span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold ${meta.pill}`}>{meta.label}</span><div className="mt-1.5 flex items-center gap-1.5 text-[11px]"><span className={`h-1.5 w-1.5 rounded-full ${account.state === 'active' ? 'bg-emerald-400' : account.state === 'pending' ? 'bg-amber-400' : 'bg-rose-400'}`} /> <span className={account.state === 'active' ? 'text-emerald-200' : account.state === 'pending' ? 'text-amber-200' : 'text-rose-200'}>{account.state}</span>{account.verified && <ShieldCheck className="ml-1 h-3.5 w-3.5 text-emerald-300" />}</div></td>
                            <td className="px-4 py-3.5"><p className="max-w-[180px] truncate text-xs font-semibold text-emerald-50">{account.activity}</p><p className="mt-1 text-[10px] text-emerald-100/45">{account.total}</p></td>
                            <td className="px-4 py-3.5"><p className="flex items-center gap-1.5 text-xs text-emerald-100/75">{account.online && account.state === 'active' && <span className="live-dot h-1.5 w-1.5 rounded-full bg-emerald-400" />}{account.lastSeen}</p><p className="mt-1 flex items-center gap-1 text-[10px] text-emerald-100/40"><Smartphone className="h-3 w-3" /> {account.device}</p></td>
                            <td className="px-4 py-3.5"><span className={`rounded-full px-2 py-1 text-[10px] font-bold ${account.risk === 'low' ? 'bg-emerald-500/15 text-emerald-200' : account.risk === 'review' ? 'bg-amber-400/15 text-amber-200' : 'bg-rose-500/15 text-rose-200'}`}>{account.risk === 'low' ? 'Low risk' : account.risk === 'review' ? 'Review' : 'High risk'}</span></td>
                            <td className="px-4 py-3.5 text-right"><button onClick={(event) => { event.stopPropagation(); setSelectedAccountId(account.id); }} className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 px-3 py-1.5 text-[11px] font-bold text-emerald-200 transition hover:bg-emerald-500/15">View <ChevronRight className="h-3.5 w-3.5" /></button></td>
                          </tr>;
                        })}
                      </tbody>
                    </table>
                  </div>
                  {filteredAccounts.length === 0 && <div className="p-10 text-center"><Users className="mx-auto h-7 w-7 text-emerald-100/25" /><p className="mt-3 text-sm font-bold text-emerald-100/60">No end users match these filters</p><button onClick={() => { setSearch(''); setRoleFilter('all'); setStatusFilter('all'); }} className="mt-2 text-xs font-bold text-emerald-300">Clear filters</button></div>}
                </div>
                <p className="mt-3 text-[11px] text-emerald-100/40">Showing {filteredAccounts.length} of {accounts.length} monitored accounts • Access audit logging enabled</p>
              </div>

              <aside className="rounded-3xl border border-emerald-500/20 bg-[#071a0f]/45 p-5 xl:sticky xl:top-8 xl:h-fit">
                {selectedAccount ? (() => {
                  const meta = ROLE_STYLE[selectedAccount.role];
                  const RoleIcon = meta.icon;
                  return <div className="animate-rise">
                    <div className="flex items-start justify-between gap-3"><div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${meta.tone}`}><RoleIcon className="h-6 w-6" /></div><button onClick={() => setSelectedAccountId(null)} className="rounded-full p-2 text-emerald-100/50 transition hover:bg-white/10 hover:text-white"><X className="h-4 w-4" /></button></div>
                    <h4 className="mt-4 font-display text-lg font-extrabold text-white">{selectedAccount.name}</h4>
                    <p className="text-xs text-emerald-100/50">{selectedAccount.id} • {meta.label}</p>
                    <div className="mt-4 grid grid-cols-2 gap-2"><div className="rounded-xl border border-white/10 bg-white/[0.04] p-3"><p className="text-[10px] uppercase tracking-wider text-emerald-100/40">Status</p><p className={`mt-1 text-xs font-bold capitalize ${selectedAccount.state === 'active' ? 'text-emerald-300' : selectedAccount.state === 'pending' ? 'text-amber-300' : 'text-rose-300'}`}>{selectedAccount.state}</p></div><div className="rounded-xl border border-white/10 bg-white/[0.04] p-3"><p className="text-[10px] uppercase tracking-wider text-emerald-100/40">Verification</p><p className="mt-1 text-xs font-bold text-emerald-200">{selectedAccount.verified ? 'Verified' : 'Pending'}</p></div></div>
                    <div className="mt-4 space-y-3 border-y border-white/10 py-4 text-xs"><div className="flex items-center gap-2 text-emerald-100/75"><Smartphone className="h-4 w-4 text-emerald-300" /><span className="truncate">{selectedAccount.phone}</span></div><div className="flex items-center gap-2 text-emerald-100/75"><UserRound className="h-4 w-4 text-emerald-300" /><span className="truncate">{selectedAccount.email}</span></div><div className="flex items-center gap-2 text-emerald-100/75"><MapPin className="h-4 w-4 text-emerald-300" />{selectedAccount.city}</div><div className="flex items-center gap-2 text-emerald-100/75"><Clock3 className="h-4 w-4 text-emerald-300" />{selectedAccount.lastSeen}</div></div>
                    <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.04] p-3"><p className="text-[10px] font-bold uppercase tracking-wider text-emerald-100/45">Latest activity</p><p className="mt-1 text-sm font-bold text-white">{selectedAccount.activity}</p><p className="mt-1 text-[11px] text-emerald-100/55">{selectedAccount.total}</p></div>
                    <div className="mt-4 flex gap-2">{selectedAccount.state === 'suspended' ? <button onClick={() => updateAccountState(selectedAccount.id, 'active')} className="flex flex-1 items-center justify-center gap-2 rounded-full bg-emerald-600 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-500"><RotateCcw className="h-4 w-4" /> Reactivate</button> : <button onClick={() => updateAccountState(selectedAccount.id, 'suspended')} className="flex flex-1 items-center justify-center gap-2 rounded-full bg-rose-500/15 py-2.5 text-xs font-bold text-rose-200 transition hover:bg-rose-500/25"><Ban className="h-4 w-4" /> Suspend account</button>}<button onClick={() => toast(`Compliance record opened for ${selectedAccount.id}`, 'info')} className="rounded-full border border-white/15 px-3 text-emerald-100/75 transition hover:bg-white/10"><ShieldCheck className="h-4 w-4" /></button></div>
                    <p className="mt-3 text-center text-[10px] leading-relaxed text-emerald-100/35">Actions are logged to the account audit trail and should only be used for safety, support, fraud, or compliance reasons.</p>
                  </div>;
                })() : <div className="py-12 text-center"><Eye className="mx-auto h-8 w-8 text-emerald-100/25" /><p className="mt-3 text-sm font-bold text-emerald-100/60">Select an end user</p><p className="mt-1 text-xs text-emerald-100/35">View operational account activity and controls.</p></div>}
              </aside>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
