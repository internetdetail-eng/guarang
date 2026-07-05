'use client';

import { useState } from 'react';
import { ClipboardList, BookOpen } from 'lucide-react';
import Panel from '@/components/ui/Panel';
import { todayStr } from '@/lib/engine';
import type { Action, SystemState } from '@/lib/types';

export default function LogTab({ state, dispatch }: { state: SystemState; dispatch: React.Dispatch<Action> }) {
  const today = todayStr();
  const existing = state.journals[today];
  const [mood, setMood] = useState(existing ? existing.mood : 5);
  const [reflection, setReflection] = useState(existing ? existing.reflection : '');
  const [tomorrow, setTomorrow] = useState(existing ? existing.tomorrow : '');
  const [saved, setSaved] = useState(false);

  const save = () => {
    dispatch({ type: 'SAVE_JOURNAL', entry: { mood, reflection, tomorrow } });
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  };

  const pastEntries = Object.entries(state.journals).sort((a, b) => b[0].localeCompare(a[0])).slice(0, 7);

  return (
    <div>
      <Panel title="DAILY STATUS WINDOW" icon={ClipboardList}>
        <div className="font-mono text-xs text-slate-400 mb-2.5">{today}</div>

        <label className="text-xs text-slate-300 block mb-1">Mood / Energy — {mood}/10</label>
        <input
          type="range" min={1} max={10} value={mood}
          onChange={e => setMood(+e.target.value)}
          className="w-full mb-3.5 accent-neon-cyan"
        />

        <label className="text-xs text-slate-300 block mb-1">1-line reflection</label>
        <textarea
          value={reflection} onChange={e => setReflection(e.target.value)} rows={2}
          className="w-full bg-white/[0.04] border border-white/10 rounded-md text-slate-100 p-2 font-body text-sm mb-3.5 resize-y"
        />

        <label className="text-xs text-slate-300 block mb-1">Tomorrow&apos;s ONE focus</label>
        <input
          value={tomorrow} onChange={e => setTomorrow(e.target.value)}
          className="w-full bg-white/[0.04] border border-white/10 rounded-md text-slate-100 p-2 font-body text-sm mb-3.5"
        />

        <button
          onClick={save}
          className="font-display text-xs tracking-wide px-4 py-2 rounded-md border"
          style={{
            borderColor: 'rgba(0,243,255,0.5)',
            background: saved ? 'rgba(34,197,94,0.15)' : 'rgba(0,243,255,0.1)',
            color: saved ? '#22c55e' : '#00f3ff',
          }}
        >
          {saved ? 'LOGGED ✓' : 'SAVE LOG'}
        </button>
      </Panel>

      {pastEntries.length > 0 && (
        <Panel title="PAST LOGS" icon={BookOpen} tone="purple">
          <div className="flex flex-col gap-2">
            {pastEntries.map(([date, entry]) => (
              <div key={date} className="p-2 border border-white/[0.08] rounded-lg bg-white/[0.02]">
                <div className="font-mono text-[11px] text-slate-400 flex justify-between">
                  <span>{date}</span><span>Mood {entry.mood}/10</span>
                </div>
                {entry.reflection && <div className="text-sm mt-1">{entry.reflection}</div>}
                {entry.tomorrow && <div className="text-xs mt-0.5 text-neon-cyan">→ {entry.tomorrow}</div>}
              </div>
            ))}
          </div>
        </Panel>
      )}
    </div>
  );
}
