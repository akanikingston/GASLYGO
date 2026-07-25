import Image from 'next/image';
import Link from 'next/link';
import {
  Flame,
  MapPin,
  Wallet,
  Bell,
  Star,
  Users,
  Truck,
  Building2,
  ShieldCheck,
  CreditCard,
  Smartphone,
  Package,
  Route,
  Zap,
  Cpu,
  CheckCircle2,
  ChevronRight,
  Menu,
  Apple,
  Fingerprint,
  Globe,
  Lock,
  BadgeCheck,
  HeartPulse,
  Leaf,
  Gift,
  QrCode,
  Languages,
  Recycle,
  BarChart3,
  Target,
  TrendingUp,
  Headphones,
  Mail,
  Phone,
  ArrowRight,
  DollarSign,
  UserPlus,
  Boxes,
  ClipboardList,
  Camera,
  Signature,
  Gauge,
  Banknote,
  Receipt,
  ShieldAlert,
  CircleDollarSign,
  Percent,
  Settings,
  Eye,
  Sparkles,
  MapPinned,
  CalendarClock,
  CircleUser,
} from 'lucide-react';

export default function HomePage() {
  const nav = [
    { label: 'Home', href: '#home' },
    { label: 'Features', href: '#features' },
    { label: 'How It Works', href: '#how' },
    { label: 'Apps', href: '#apps' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'AI', href: '#ai' },
  ];

  const apps = [
    {
      icon: Users,
      title: 'Customer App',
      subtitle: 'For LPG users',
      color: 'from-emerald-600 to-green-700',
      image: '/ui-customer.png',
      features: [
        { icon: Smartphone, text: 'Phone, Email, Google & Apple login' },
        { icon: Fingerprint, text: 'Biometric & OTP authentication' },
        { icon: MapPin, text: 'Nearby stations & live pricing' },
        { icon: Package, text: '6kg – 50kg cylinders & custom sizes' },
        { icon: CreditCard, text: 'Card, Wallet, USSD, Transfer' },
        { icon: Route, text: 'Live delivery tracking' },
      ],
    },
    {
      icon: Truck,
      title: 'Rider App',
      subtitle: 'For delivery partners',
      color: 'from-emerald-600 to-green-700',
      image: '/ui-rider.png',
      features: [
        { icon: Gauge, text: 'Real-time earnings dashboard' },
        { icon: MapPinned, text: 'Auto-assigned nearby jobs' },
        { icon: Camera, text: 'Photo proof of pickup & delivery' },
        { icon: Signature, text: 'Customer signature & OTP' },
        { icon: Wallet, text: 'Instant wallet withdrawals' },
        { icon: Star, text: 'Performance & ratings tracker' },
      ],
    },
    {
      icon: Building2,
      title: 'Station Dashboard',
      subtitle: 'For gas station owners',
      color: 'from-emerald-700 to-green-800',
      image: '/ui-station.png',
      features: [
        { icon: ClipboardList, text: 'Accept / reject / prepare orders' },
        { icon: Boxes, text: 'Inventory & low-stock alerts' },
        { icon: Banknote, text: 'Daily, weekly, monthly sales reports' },
        { icon: Receipt, text: 'Subscription & payment history' },
        { icon: Target, text: 'Kg sold, revenue & customer reports' },
        { icon: CalendarClock, text: 'Renewal & emergency charges' },
      ],
    },
    {
      icon: ShieldCheck,
      title: 'Super Admin',
      subtitle: 'For the Gaslygo team',
      color: 'from-green-800 to-emerald-900',
      image: '/ui-admin.png',
      features: [
        { icon: Eye, text: 'Real-time platform overview' },
        { icon: Users, text: 'Manage customers, riders & stations' },
        { icon: Settings, text: 'Commission, fees & subscription config' },
        { icon: TrendingUp, text: 'Revenue, profit & tax reports' },
        { icon: ShieldAlert, text: 'Fraud monitoring & audit logs' },
        { icon: BarChart3, text: 'AI business intelligence' },
      ],
    },
  ];

  const flow = [
    { icon: UserPlus, label: 'Order Created' },
    { icon: DollarSign, label: 'Payment Received' },
    { icon: Truck, label: 'Rider Assigned' },
    { icon: Package, label: 'Cylinder Picked Up' },
    { icon: Building2, label: 'At Station – Refilling' },
    { icon: CheckCircle2, label: 'Delivered Safely' },
  ];

  const settlement = [
    { label: 'Gas Station', value: '₦22,500', icon: Building2, hint: 'Base LPG price' },
    { label: 'Rider', value: '₦1,350', icon: Truck, hint: '90% of delivery fee' },
    { label: 'Gaslygo Revenue', value: '₦1,400', icon: Sparkles, hint: 'Markup + commission' },
  ];

  const aiFeatures = [
    { icon: TrendingUp, title: 'Demand Forecasting' },
    { icon: Route, title: 'Route Optimization' },
    { icon: Cpu, title: 'Smart Rider Assignment' },
    { icon: Boxes, title: 'Inventory Forecasting' },
    { icon: ShieldAlert, title: 'Fraud Detection' },
    { icon: Headphones, title: 'AI Support Chatbot' },
    { icon: BarChart3, title: 'Performance Scoring' },
    { icon: Bell, title: 'Refill Reminders' },
  ];

  const security = [
    { icon: Fingerprint, text: 'Biometric login' },
    { icon: Lock, text: 'Encrypted payments' },
    { icon: BadgeCheck, text: 'OTP verification' },
    { icon: MapPinned, text: 'GPS verification' },
    { icon: ShieldCheck, text: 'Role-based access' },
    { icon: Eye, text: 'Audit logs' },
  ];

  const roadmap = [
    { icon: Building2, text: 'Corporate accounts (hotels, restaurants, estates)' },
    { icon: CalendarClock, text: 'Scheduled recurring refills' },
    { icon: QrCode, text: 'QR / NFC cylinder identification' },
    { icon: Gauge, text: 'Digital weighing scale integration' },
    { icon: Gift, text: 'Loyalty & referral rewards' },
    { icon: Leaf, text: 'Carbon footprint reporting' },
    { icon: Languages, text: 'Multi-language & multi-country' },
    { icon: Recycle, text: 'White-label platform for LPG companies' },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#071a0f] via-[#0e2f1e] to-[#104026] text-white overflow-hidden">
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#071a0f]/80 border-b border-white/10">
        <div className="flex items-center justify-between px-6 md:px-10 py-4 max-w-7xl mx-auto">
          <a href="#home" className="group rounded-xl bg-white px-2.5 py-1.5 shadow-lg shadow-emerald-950/30 transition hover:scale-[1.02]">
            <Image src="/gasly-official-logo.svg" alt="GASLYGO — Gas. Delivered." width={154} height={64} className="h-10 w-auto" priority />
          </a>
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-emerald-100/80">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="hover:text-white transition">
                {n.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link
              href="/app"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 text-white font-semibold text-sm shadow-lg shadow-emerald-700/40 hover:shadow-emerald-600/60 transition"
            >
              <Sparkles className="w-4 h-4" /> Open the App
            </Link>
            <button className="lg:hidden p-2 rounded-lg bg-white/10 border border-white/10">
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="relative px-6 pt-16 pb-24 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/20 text-xs font-medium text-emerald-200 mb-6">
              <Sparkles className="w-4 h-4" /> Fast • Safe • Reliable LPG Marketplace
            </div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[1]">
              LPG refills,{' '}
              <span className="bg-gradient-to-r from-emerald-300 via-green-200 to-lime-200 bg-clip-text text-transparent">
                delivered to your door
              </span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-emerald-100/70 max-w-xl">
              Connect with licensed gas stations and verified riders on one intelligent platform. No more lugging heavy cylinders — just tap, track, and relax.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/app"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 font-bold text-white shadow-xl shadow-emerald-900/40 hover:scale-[1.02] transition"
              >
                Request a Refill <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="#how"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full border border-white/20 font-bold hover:bg-white/10 transition"
              >
                See how it works
              </a>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-4 max-w-md">
              {[
                { v: '50K+', l: 'Happy customers' },
                { v: '350+', l: 'Verified stations' },
                { v: '1.2K', l: 'Active riders' },
              ].map((s) => (
                <div key={s.l} className="text-center p-4 rounded-2xl bg-white/5 border border-emerald-500/20">
                  <div className="text-2xl md:text-3xl font-black text-emerald-300">{s.v}</div>
                  <div className="text-xs text-emerald-100/60 mt-1">{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Phone mockup - show real customer UI */}
          <div className="relative mx-auto">
            <div className="absolute -inset-10 bg-gradient-to-br from-emerald-600/30 to-green-400/20 blur-3xl" />
            <div className="relative w-[340px] mx-auto rounded-[2.5rem] border-[8px] border-slate-900 bg-white shadow-2xl overflow-hidden">
              <Image
                src="/ui-customer.png"
                alt="Customer UI preview"
                width={400}
                height={800}
                className="w-full h-auto block"
                priority
              />
            </div>
            <div className="absolute -left-4 top-12 hidden md:flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-xl shadow-xl">
              <div className="p-1.5 rounded-full bg-green-500/20">
                <CheckCircle2 className="w-4 h-4 text-emerald-300" />
              </div>
              <div>
                <p className="text-[11px] text-emerald-100/70">Delivered</p>
                <p className="text-xs font-bold">12.5kg safe ✓</p>
              </div>
            </div>
            <div className="absolute -right-4 bottom-16 hidden md:flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-xl shadow-xl">
              <div className="p-1.5 rounded-full bg-emerald-500/20">
                <Zap className="w-4 h-4 text-emerald-300" />
              </div>
              <div>
                <p className="text-[11px] text-emerald-100/70">Avg. delivery</p>
                <p className="text-xs font-bold">28 minutes</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Apps */}
      <section id="apps" className="px-6 py-20 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-sm uppercase tracking-widest text-emerald-300 font-semibold">One platform. Four experiences.</p>
          <h2 className="mt-3 text-4xl md:text-5xl font-black">Built for every Gaslygo user</h2>
        </div>
        <div className="space-y-10">
          {apps.map((app, i) => {
            const reverse = i % 2 === 1;
            return (
              <div
                key={app.title}
                className={`grid lg:grid-cols-2 gap-10 items-center rounded-3xl bg-gradient-to-br from-white/[0.06] to-white/[0.02] border border-emerald-500/20 p-8 md:p-10 ${
                  reverse ? 'lg:[&>div:first-child]:order-2' : ''
                }`}
              >
                <div>
                  <div className="flex items-start gap-4 mb-6">
                    <div className={`p-3 rounded-2xl bg-gradient-to-br ${app.color} shadow-lg`}>
                      <app.icon className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-widest text-emerald-200/70 font-semibold">
                        {app.subtitle}
                      </p>
                      <h3 className="text-3xl font-extrabold mt-1">{app.title}</h3>
                    </div>
                  </div>
                  <p className="text-emerald-100/70 mb-6">
                    {app.title === 'Customer App' && 'Order refills, track in real-time, and pay securely. Everything a modern LPG customer needs.'}
                    {app.title === 'Rider App' && 'Accept nearby jobs, navigate efficiently, and earn instantly with proof-of-delivery tools.'}
                    {app.title === 'Station Dashboard' && 'Manage orders, inventory, pricing, and reports — all while your subscription keeps you visible.'}
                    {app.title === 'Super Admin' && 'Monitor platform health, manage users, commissions, and revenue with AI-driven insights.'}
                  </p>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {app.features.map((f) => (
                      <div key={f.text} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition border border-white/5">
                        <div className={`p-1.5 rounded-lg bg-gradient-to-br ${app.color}`}>
                          <f.icon className="w-3.5 h-3.5 text-white" />
                        </div>
                        <span className="text-sm text-emerald-50/90">{f.text}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative">
                  <div className={`absolute inset-0 bg-gradient-to-br ${app.color} opacity-20 blur-3xl rounded-3xl`} />
                  <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-white">
                    <div className="flex items-center gap-1.5 px-3 py-2 bg-slate-900 border-b border-white/10">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-400/70" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
                      <span className="ml-2 text-[10px] text-slate-400 font-mono">
                        gasly.app / {app.title.toLowerCase().replace(' ', '-')}
                      </span>
                    </div>
                    <Image
                      src={app.image}
                      alt={`${app.title} interface`}
                      width={900}
                      height={700}
                      className="w-full h-auto block bg-white"
                      priority={i === 0}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-6 py-24 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-widest text-emerald-300 font-semibold">Why Gaslygo</p>
          <h2 className="mt-3 text-4xl md:text-5xl font-black">A smarter way to refill LPG</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { icon: ShieldCheck, title: 'Licensed Stations', text: 'Every station is verified and audited.' },
            { icon: Truck, title: 'Verified Riders', text: 'Vetted, trained, and GPS-tracked.' },
            { icon: CreditCard, title: 'Secure Payments', text: 'Paystack, Flutterwave & wallet ready.' },
            { icon: Bell, title: 'Live Notifications', text: 'SMS, email & push at every step.' },
            { icon: Route, title: 'Live Tracking', text: 'Follow your cylinder on a real-time map.' },
            { icon: Wallet, title: 'Instant Wallet', text: 'Top-up, pay & withdraw in seconds.' },
            { icon: HeartPulse, title: 'Safety First', text: 'Photos, OTP & signature on delivery.' },
            { icon: Leaf, title: 'Eco Friendly', text: 'Fewer trips, lower carbon footprint.' },
          ].map((f) => (
            <div
              key={f.title}
              className="relative rounded-3xl bg-white/5 border border-emerald-500/20 p-6 hover:-translate-y-1 hover:bg-white/10 transition"
            >
              <div className="inline-flex p-3 rounded-xl bg-gradient-to-br from-emerald-600 to-green-700">
                <f.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="mt-4 text-lg font-extrabold">{f.title}</h3>
              <p className="mt-1.5 text-sm text-emerald-100/70">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="px-6 py-24 bg-gradient-to-b from-white/[0.02] to-transparent">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-sm uppercase tracking-widest text-emerald-300 font-semibold">How it works</p>
            <h2 className="mt-3 text-4xl md:text-5xl font-black">From request to doorstep</h2>
          </div>

          <div className="relative">
            <div className="hidden md:block absolute top-10 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-emerald-500/60 via-green-400/60 to-emerald-500/60" />
            <div className="grid md:grid-cols-6 gap-6 relative">
              {flow.map((f, i) => (
                <div key={f.label} className="text-center">
                  <div className="relative mx-auto w-20 h-20 rounded-full bg-gradient-to-br from-emerald-500 to-green-700 flex items-center justify-center shadow-lg shadow-emerald-900/30">
                    <f.icon className="w-8 h-8 text-white" />
                    <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-slate-900 border-2 border-emerald-300 text-xs font-bold flex items-center justify-center">
                      {i + 1}
                    </span>
                  </div>
                  <p className="mt-4 text-sm font-semibold">{f.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-black mb-4">
                Complete example order
                <span className="block text-xl font-medium text-emerald-100/70 mt-2">12.5kg LPG delivered to your door</span>
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between p-4 rounded-2xl bg-white/5 border border-white/10">
                  <span className="flex items-center gap-2 text-emerald-100/70"><Building2 className="w-4 h-4" /> Gas (12.5 × ₦1,900)</span>
                  <span className="font-bold">₦23,750</span>
                </div>
                <div className="flex justify-between p-4 rounded-2xl bg-white/5 border border-white/10">
                  <span className="flex items-center gap-2 text-emerald-100/70"><Truck className="w-4 h-4" /> Delivery fee</span>
                  <span className="font-bold">₦1,500</span>
                </div>
                <div className="flex justify-between p-4 rounded-2xl bg-gradient-to-r from-emerald-600/20 to-green-500/20 border border-emerald-400/30">
                  <span className="flex items-center gap-2 font-bold"><DollarSign className="w-4 h-4" /> Total</span>
                  <span className="text-2xl font-black">₦25,250</span>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-white/5 border border-emerald-500/20 p-6">
              <h4 className="text-lg font-extrabold mb-4 flex items-center gap-2">
                <CircleDollarSign className="w-5 h-5 text-emerald-300" /> Automatic settlement
              </h4>
              <div className="space-y-3">
                {settlement.map((s) => (
                  <div key={s.label} className="flex items-center gap-4 p-4 rounded-2xl bg-white/5">
                    <div className="p-2.5 rounded-xl bg-gradient-to-br from-emerald-500 to-green-700">
                      <s.icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold">{s.label}</p>
                      <p className="text-xs text-emerald-100/60">{s.hint}</p>
                    </div>
                    <p className="text-xl font-black text-emerald-300">{s.value}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 text-xs text-emerald-100/60 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-300" /> Funds split & released the moment delivery is confirmed.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Commission settings */}
      <section className="px-6 py-24 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-sm uppercase tracking-widest text-emerald-300 font-semibold">Super Admin controls</p>
          <h2 className="mt-3 text-4xl md:text-5xl font-black">Commission & pricing cockpit</h2>
        </div>
        <div className="grid md:grid-cols-4 gap-5">
          {[
            {
              icon: Percent,
              title: 'Rider Commission',
              lines: ['10% per delivery', 'Or fixed ₦100/delivery'],
              color: 'from-emerald-600 to-green-700',
            },
            {
              icon: Flame,
              title: 'LPG Markup',
              lines: ['₦100 / kg default', 'Per-station override'],
              color: 'from-green-700 to-emerald-800',
            },
            {
              icon: CircleDollarSign,
              title: 'Customer Fees',
              lines: ['Platform service fee', 'Min order & delivery rules'],
              color: 'from-emerald-500 to-green-600',
            },
            {
              icon: BadgeCheck,
              title: 'Subscriptions',
              lines: ['₦20,000 / month', '₦150,000 / year'],
              color: 'from-green-800 to-emerald-900',
            },
          ].map((c) => (
            <div key={c.title} className="rounded-3xl bg-white/5 border border-emerald-500/20 p-6 hover:-translate-y-1 transition">
              <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${c.color}`}>
                <c.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="mt-4 text-lg font-extrabold">{c.title}</h3>
              <ul className="mt-2 space-y-1 text-sm text-emerald-100/70">
                {c.lines.map((l) => (
                  <li key={l} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-300" /> {l}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="px-6 py-24 bg-gradient-to-b from-white/[0.02] to-transparent">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-sm uppercase tracking-widest text-emerald-300 font-semibold">Revenue streams</p>
            <h2 className="mt-3 text-4xl md:text-5xl font-black">A business that grows with every order</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: CircleUser,
                title: 'Customer Service Fee',
                value: '₦300 – ₦500',
                desc: 'Per order, paid by the customer at checkout.',
              },
              {
                icon: Flame,
                title: 'Gas Markup Commission',
                value: '₦100 / kg',
                desc: 'Automatically collected on every kilogram sold by a station.',
              },
              {
                icon: Truck,
                title: 'Rider Delivery Commission',
                value: '10% of delivery',
                desc: 'From every ₦1,500 delivery fee Gaslygo earns ₦150 instantly.',
              },
            ].map((r) => (
              <div key={r.title} className="rounded-3xl bg-gradient-to-br from-emerald-500/10 to-green-600/10 border border-emerald-500/20 p-8">
                <r.icon className="w-10 h-10 text-emerald-300" />
                <h3 className="mt-4 text-xl font-extrabold">{r.title}</h3>
                <p className="mt-2 text-3xl font-black bg-gradient-to-r from-emerald-300 to-green-200 bg-clip-text text-transparent">
                  {r.value}
                </p>
                <p className="mt-3 text-sm text-emerald-100/70">{r.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-3xl bg-gradient-to-r from-emerald-600/20 via-green-500/20 to-emerald-600/20 border border-emerald-400/20 p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-2xl bg-white/10">
                <BadgeCheck className="w-8 h-8 text-emerald-300" />
              </div>
              <div>
                <h4 className="text-xl font-extrabold">Gas Station Subscription</h4>
                <p className="text-emerald-100/70 text-sm">₦20,000 / month or ₦150,000 / year — stations stay visible only when active.</p>
              </div>
            </div>
            <a href="#" className="px-6 py-3 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 font-bold text-white shadow-lg">
              Subscribe now
            </a>
          </div>
        </div>
      </section>

      {/* AI Features */}
      <section id="ai" className="px-6 py-24 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-sm uppercase tracking-widest text-emerald-300 font-semibold">Powered by intelligence</p>
          <h2 className="mt-3 text-4xl md:text-5xl font-black">AI that runs your gas business</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {aiFeatures.map((a) => (
            <div key={a.title} className="group rounded-2xl bg-white/5 border border-emerald-500/20 p-5 hover:bg-gradient-to-br hover:from-emerald-600/10 hover:to-green-500/10 transition">
              <a.icon className="w-7 h-7 text-emerald-300 group-hover:text-emerald-200 transition" />
              <p className="mt-3 font-semibold text-sm">{a.title}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Security */}
      <section className="px-6 py-24 bg-gradient-to-b from-white/[0.02] to-transparent">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-sm uppercase tracking-widest text-emerald-300 font-semibold">Security & trust</p>
            <h2 className="mt-3 text-4xl md:text-5xl font-black">Your safety is non-negotiable</h2>
            <p className="mt-4 text-emerald-100/70 max-w-lg">
              From encrypted payments to GPS-verified deliveries and audit logs, every interaction on Gaslygo is protected by industry-grade security.
            </p>
            <div className="mt-8 flex gap-3">
              <a href="#" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-green-900 font-bold hover:bg-emerald-50">
                <Apple className="w-4 h-4" /> App Store
              </a>
              <a href="#" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 font-bold hover:bg-white/10">
                <Sparkles className="w-4 h-4 text-emerald-300" /> Google Play
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {security.map((s) => (
              <div key={s.text} className="flex items-center gap-3 p-4 rounded-2xl bg-white/5 border border-emerald-500/20">
                <s.icon className="w-6 h-6 text-emerald-300" />
                <span className="text-sm font-semibold">{s.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="px-6 py-24 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-sm uppercase tracking-widest text-emerald-300 font-semibold">Future roadmap</p>
          <h2 className="mt-3 text-4xl md:text-5xl font-black">What&apos;s next for Gaslygo</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {roadmap.map((r) => (
            <div key={r.text} className="p-5 rounded-2xl bg-white/5 border border-emerald-500/20 hover:border-emerald-300/40 transition">
              <r.icon className="w-6 h-6 text-emerald-300" />
              <p className="mt-3 text-sm font-semibold">{r.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section id="get" className="px-6 py-20 max-w-6xl mx-auto">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-emerald-600 via-green-600 to-emerald-700 p-10 md:p-14 text-white">
          <div className="absolute -right-10 -top-10 w-64 h-64 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -left-10 -bottom-10 w-64 h-64 rounded-full bg-white/10 blur-3xl" />
          <div className="relative flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="text-3xl md:text-4xl font-black">Ready for your next refill?</h3>
              <p className="mt-3 text-white/90 max-w-xl">
                Join thousands of homes, hotels, and businesses already refilling LPG with Gaslygo.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/app" className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-slate-900 font-bold hover:bg-slate-800">
                <Smartphone className="w-5 h-5" /> Open the app
              </Link>
              <Link href="/app" className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-white text-green-900 font-bold hover:bg-emerald-50">
                <Building2 className="w-5 h-5" /> Register your station
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-emerald-900/30 bg-[#071a0f]">
        <div className="max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-4 gap-10">
          <div>
            <div className="inline-flex rounded-xl bg-white px-2.5 py-1.5 shadow-lg shadow-emerald-950/30">
              <Image src="/gasly-official-logo.svg" alt="GASLYGO — Gas. Delivered." width={154} height={64} className="h-10 w-auto" />
            </div>
            <p className="mt-4 text-sm text-emerald-100/60 max-w-xs">
              The intelligent LPG marketplace. Fast, safe, reliable refills delivered to your door.
            </p>
            <div className="mt-5 flex gap-3">
              {[Globe, Mail, Phone].map((Icon, i) => (
                <div key={i} className="p-2 rounded-full bg-white/5 border border-emerald-500/20">
                  <Icon className="w-4 h-4 text-emerald-300" />
                </div>
              ))}
            </div>
          </div>
          {[
            { title: 'Product', links: ['Customer app', 'Rider app', 'Station dashboard', 'Super admin'] },
            { title: 'Company', links: ['About', 'Careers', 'Press kit', 'Partners'] },
            { title: 'Support', links: ['Help center', 'Contact us', 'Safety', 'Terms & privacy'] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-extrabold uppercase tracking-widest text-emerald-300">{col.title}</h4>
              <ul className="mt-4 space-y-2 text-sm text-emerald-100/70">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="hover:text-white">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-emerald-900/30 py-6 text-center text-xs text-emerald-100/40">
          © 2026 GASLYGO. Fast • Safe • Reliable.
        </div>
      </footer>
    </main>
  );
}
