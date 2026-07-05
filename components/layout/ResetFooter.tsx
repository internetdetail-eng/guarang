'use client';

import { useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { clearSave } from '@/lib/storage';
import type { Action } from '@/lib/types';

export default function ResetFooter({ dispatch }: { dispatch: React.Dispatch<Action> }) {
  const [armed, setArmed] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  const handleClick = () => {
    if (!armed) {
      setArmed(true);
      timerRef.current = setTimeout(() => setArmed(false), 4000);
    } else {
      clearTimeout(timerRef.current);
      setArmed(false);
      dispatch({ type: 'RESET_ALL' });
      clearSave();
    }
  };

  return (
    <div className="text-center mt-6 opacity-60">
      <button
        onClick={handleClick}
        className="font-mono text-[11px] px-3.5 py-1.5 rounded-md border"
        style={{ borderColor: 'rgba(239,68,68,0.4)', color: armed ? '#ef4444' : '#7d8aa3' }}
      >
        <RotateCcw size={12} className="inline mr-1.5 -translate-y-px" />
        {armed ? 'CLICK AGAIN TO WIPE SAVE' : 'Reset System'}
      </button>
    </div>
  );
}
