'use client';
import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import { CheckCircle2, Info, AlertTriangle } from 'lucide-react';

type Toast = { id: number; msg: string; kind: 'success' | 'info' | 'warn' };
const Ctx = createContext<(msg: string, kind?: Toast['kind']) => void>(() => {});
export const useToast = () => useContext(Ctx);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const push = useCallback((msg: string, kind: Toast['kind'] = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t.slice(-3), { id, msg, kind }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3400);
  }, []);
  return (
    <Ctx.Provider value={push}>
      {children}
      <div className="fixed bottom-6 right-6 z-[100] flex w-[320px] max-w-[calc(100vw-3rem)] flex-col gap-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="animate-pop flex items-center gap-3 rounded-xl border border-emerald-500/30 bg-[#0b2417]/95 px-4 py-3 shadow-2xl backdrop-blur"
          >
            {t.kind === 'success' && <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />}
            {t.kind === 'info' && <Info className="h-5 w-5 shrink-0 text-sky-400" />}
            {t.kind === 'warn' && <AlertTriangle className="h-5 w-5 shrink-0 text-amber-400" />}
            <span className="text-sm font-medium text-emerald-50">{t.msg}</span>
          </div>
        ))}
      </div>
    </Ctx.Provider>
  );
}

export const ngn = (n: number) => '₦' + n.toLocaleString('en-NG');
