'use client';

import Image from 'next/image';
import { ArrowRight, Eye, Smartphone } from 'lucide-react';

interface ReferenceInterfaceProps {
  title: string;
  subtitle: string;
  image: string;
  onLaunch: () => void;
  launchLabel: string;
}

export default function ReferenceInterface({
  title,
  subtitle,
  image,
  onLaunch,
  launchLabel,
}: ReferenceInterfaceProps) {
  return (
    <div className="animate-rise mx-auto flex w-full max-w-[460px] flex-col items-center">
      <div className="mb-5 flex w-full items-center justify-between rounded-2xl border border-emerald-500/20 bg-white/[0.06] px-4 py-3 backdrop-blur">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15">
            <Eye className="h-4 w-4 text-emerald-300" />
          </div>
          <div>
            <p className="text-sm font-extrabold text-white">{title}</p>
            <p className="text-[11px] text-emerald-100/55">{subtitle}</p>
          </div>
        </div>
        <span className="rounded-full bg-emerald-500/15 px-2.5 py-1 text-[10px] font-bold text-emerald-200">Official UI</span>
      </div>

      <div className="relative w-full overflow-hidden rounded-[2.5rem] border-[8px] border-[#06170d] bg-white shadow-[0_35px_75px_-22px_rgba(0,0,0,0.8)]">
        <Image
          src={image}
          alt={`${title} interface`}
          width={608}
          height={1280}
          priority
          className="h-auto w-full"
        />
      </div>

      <button
        onClick={onLaunch}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-green-700 px-5 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-emerald-950/40 transition hover:brightness-110 active:scale-[0.98]"
      >
        <Smartphone className="h-4 w-4" />
        {launchLabel}
        <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}
