'use client';

import { AnimatePresence } from 'framer-motion';
import SystemToast from './SystemToast';
import type { SystemToastData } from '@/lib/types';

export default function ToastStack({
  toasts, onDismiss,
}: { toasts: SystemToastData[]; onDismiss: (id: string) => void }) {
  return (
    <div className="fixed top-3 left-3 right-3 z-50 flex flex-col items-end">
      <AnimatePresence>
        {toasts.slice(0, 3).map(t => (
          <SystemToast key={t.id} toast={t} onDismiss={() => onDismiss(t.id)} />
        ))}
      </AnimatePresence>
    </div>
  );
}
