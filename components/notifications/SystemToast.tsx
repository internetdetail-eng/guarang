'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import type { SystemToastData } from '@/lib/types';

function toneColor(tone: SystemToastData['tone']) {
  if (tone === 'danger') return '#ef4444';
  if (tone === 'warning') return '#facc15';
  if (tone === 'levelup') return '#a855f7';
  return '#00f3ff';
}

export default function SystemToast({ toast, onDismiss }: { toast: SystemToastData; onDismiss: () => void }) {
  const [typed, setTyped] = useState('');

  useEffect(() => {
    let i = 0;
    const full = toast.body;
    const id = setInterval(() => {
      i += 1;
      setTyped(full.slice(0, i));
      if (i >= full.length) clearInterval(id);
    }, 16);
    return () => clearInterval(id);
  }, [toast.body]);

  const color = toneColor(toast.tone);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -14, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, x: 40, transition: { duration: 0.2 } }}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      className="panel glow-cyan px-3.5 py-2.5 mb-2"
      style={{ borderColor: color, width: 'min(340px, 100%)' }}
    >
      <div className="flex justify-between items-center">
        <span className="font-display text-[11px] tracking-wider" style={{ color }}>
          [SYSTEM] {toast.title}
        </span>
        <button onClick={onDismiss} className="text-slate-400 p-0 bg-transparent border-none">
          <X size={14} />
        </button>
      </div>
      <div className="font-mono text-[13px] mt-1 min-h-[18px]">
        {typed}
        <span className="animate-caret">▌</span>
      </div>
    </motion.div>
  );
}
