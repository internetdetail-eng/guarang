'use client';

import { useState } from 'react';
import { BookOpen, ChevronDown, ChevronRight, CheckCircle2, Circle } from 'lucide-react';
import Panel from '@/components/ui/Panel';
import ProgressBar from '@/components/ui/ProgressBar';
import { ARCS } from '@/lib/questData';
import type { Action, SystemState } from '@/lib/types';

export default function ChronicleTab({ state, dispatch }: { state: SystemState; dispatch: React.Dispatch<Action> }) {
  const [open, setOpen] = useState<Record<string, boolean>>({ arc1: true });

  return (
    <Panel title="MAIN QUEST CHAINS" icon={BookOpen}>
      {ARCS.map(arc => {
        const checks = state.arcChecks[arc.id];
        const done = checks.filter(Boolean).length;
        const isOpen = !!open[arc.id];
        return (
          <div key={arc.id} className="mb-2.5 border border-white/[0.08] rounded-lg overflow-hidden">
            <button
              onClick={() => setOpen(o => ({ ...o, [arc.id]: !o[arc.id] }))}
              className="w-full flex justify-between items-center p-2.5 bg-white/[0.03] border-none text-slate-100"
            >
              <div className="text-left">
                <div className="font-bold text-sm">{arc.name}</div>
                <div className="font-mono text-[11px] text-slate-400">{arc.sub} · {done}/{arc.items.length} objectives</div>
              </div>
              {isOpen ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
            </button>
            {isOpen && (
              <div className="p-2.5 pt-2">
                <ProgressBar value={done} max={arc.items.length} color="#a855f7" />
                <div className="mt-2 flex flex-col gap-1.5">
                  {arc.items.map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => dispatch({ type: 'TOGGLE_ARC_ITEM', arcId: arc.id, idx })}
                      className="flex items-center gap-2 bg-transparent border-none text-left py-1 text-sm"
                      style={{ color: checks[idx] ? '#22c55e' : '#c7d0e0' }}
                    >
                      {checks[idx] ? <CheckCircle2 size={16} /> : <Circle size={16} />}
                      <span style={{ textDecoration: checks[idx] ? 'line-through' : 'none' }}>{item}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </Panel>
  );
}
