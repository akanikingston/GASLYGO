'use client';

import { useEffect, useRef, useState } from 'react';
import { Phone, PhoneOff, Mic, MicOff, Volume2, MessageSquareText } from 'lucide-react';

export type CallTarget = {
  name: string;
  role: string; // "Rider" | "Customer"
  phone: string;
  avatar: string; // emoji
  meta?: string; // e.g. "PH-2341" or order id
};

export default function CallModal({ target, onClose }: { target: CallTarget; onClose: () => void }) {
  const [phase, setPhase] = useState<'ringing' | 'connected' | 'ended'>('ringing');
  const [seconds, setSeconds] = useState(0);
  const [muted, setMuted] = useState(false);
  const [speaker, setSpeaker] = useState(false);
  const tick = useRef<ReturnType<typeof setInterval> | null>(null);

  // ring -> connect
  useEffect(() => {
    const connectTimer = setTimeout(() => setPhase('connected'), 2200);
    return () => clearTimeout(connectTimer);
  }, []);

  // call duration counter
  useEffect(() => {
    if (phase === 'connected') {
      tick.current = setInterval(() => setSeconds((s) => s + 1), 1000);
    }
    return () => { if (tick.current) clearInterval(tick.current); };
  }, [phase]);

  const hangUp = () => {
    if (tick.current) clearInterval(tick.current);
    setPhase('ended');
    setTimeout(onClose, 700);
  };

  const mmss = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;

  return (
    <div className="absolute inset-0 z-50 flex flex-col items-center justify-between bg-gradient-to-b from-[#0b2417] via-[#0e2f1e] to-[#06150d] px-6 py-10 text-white">
      {/* caller */}
      <div className="mt-6 flex flex-col items-center text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300/70">
          {phase === 'ringing' ? 'Calling…' : phase === 'connected' ? 'On call' : 'Call ended'}
        </p>
        <div className="relative mt-8">
          {phase === 'ringing' && <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500/30" />}
          <div className="relative flex h-28 w-28 items-center justify-center rounded-full bg-emerald-700 text-5xl shadow-2xl">
            {target.avatar}
          </div>
        </div>
        <h2 className="mt-6 font-display text-2xl font-extrabold">{target.name}</h2>
        <p className="mt-1 text-sm text-emerald-100/70">{target.role}{target.meta ? ` • ${target.meta}` : ''}</p>
        <p className="mt-1 text-xs text-emerald-100/40">{target.phone}</p>
        {phase === 'connected' && <p className="mt-4 rounded-full bg-white/10 px-4 py-1 font-mono text-sm text-emerald-200">{mmss}</p>}
        {phase === 'ringing' && <p className="mt-4 text-sm text-emerald-100/50">Connecting your secure call…</p>}
      </div>

      {/* controls */}
      <div className="w-full">
        {phase === 'connected' && (
          <div className="mb-8 flex items-center justify-center gap-4">
            <button
              onClick={() => setMuted((m) => !m)}
              className={`flex h-14 w-14 flex-col items-center justify-center rounded-full transition ${muted ? 'bg-white text-emerald-800' : 'bg-white/10 text-white hover:bg-white/20'}`}
            >
              {muted ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
            </button>
            <button
              onClick={() => setSpeaker((s) => !s)}
              className={`flex h-14 w-14 flex-col items-center justify-center rounded-full transition ${speaker ? 'bg-white text-emerald-800' : 'bg-white/10 text-white hover:bg-white/20'}`}
            >
              <Volume2 className="h-5 w-5" />
            </button>
            <button className="flex h-14 w-14 flex-col items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20">
              <MessageSquareText className="h-5 w-5" />
            </button>
          </div>
        )}

        <button
          onClick={hangUp}
          disabled={phase === 'ended'}
          className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-rose-500 text-white shadow-xl transition hover:bg-rose-600 active:scale-95 disabled:opacity-60"
          aria-label="End call"
        >
          {phase === 'ended' ? <Phone className="h-6 w-6" /> : <PhoneOff className="h-6 w-6" />}
        </button>
        <p className="mt-3 text-center text-[11px] text-emerald-100/40">Calls are routed through Gaslygo — your number stays private.</p>
      </div>
    </div>
  );
}
