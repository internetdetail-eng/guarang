'use client';

import { motion } from 'framer-motion';
import { Flame, Trophy, CheckCircle2, Circle } from 'lucide-react';
import Panel from '@/components/ui/Panel';
import { DAILY_QUESTS, WEEKLY_QUESTS } from '@/lib/questData';
import { weekStats } from '@/lib/engine';
import type { Action, SystemState } from '@/lib/types';

export default function QuestsTab({
  state, mode, daysSinceStart, dispatch,
}: { state: SystemState; mode: 'trial' | 'full'; daysSinceStart: number; dispatch: React.Dispatch<Action> }) {
  const ws = weekStats(state);

  return (
    <div>
      <Panel
        title="DAILY QUESTS"
        icon={Flame}
        right={
          <span
            className="font-mono text-[11px] px-2 py-0.5 rounded border"
            style={{
              borderColor: mode === 'trial' ? '#facc15' : '#00f3ff',
              color: mode === 'trial' ? '#facc15' : '#00f3ff',
            }}
          >
            DAY {daysSinceStart} · {mode === 'trial' ? 'AWAKENING TRIAL' : 'FULL PROTOCOL'}
          </span>
        }
      >
        <div className="flex flex-col gap-2">
          {DAILY_QUESTS.map(q => {
            const done = state.todaysQuests[q.id];
            const Icon = q.icon;
            return (
              <motion.div
                key={q.id}
                animate={done ? { opacity: 0.55 } : { opacity: 1 }}
                whileTap={done ? {} : { scale: 0.99 }}
                className="flex items-center gap-2.5 p-2.5 border border-white/[0.08] rounded-lg bg-white/[0.02]"
              >
                <button
                  onClick={() => !done && dispatch({ type: 'COMPLETE_DAILY', questId: q.id, mode })}
                  disabled={done}
                  className="bg-transparent border-none p-0"
                  style={{ color: done ? '#22c55e' : '#7d8aa3' }}
                >
                  {done ? <CheckCircle2 size={22} /> : <Circle size={22} />}
                </button>
                <Icon size={18} color="#00f3ff" className="shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-[15px]">{q.name}</div>
                  <div className="font-mono text-xs text-slate-400">{mode === 'trial' ? q.trial : q.full}</div>
                </div>
                <span className="font-mono text-xs text-neon-purple shrink-0">+{q.xp}XP</span>
              </motion.div>
            );
          })}
        </div>
      </Panel>

      <Panel title="WEEKLY QUESTS" icon={Trophy} tone="purple">
        <div className="flex flex-col gap-2">
          {WEEKLY_QUESTS.map(q => {
            const claimed = state.weeklyClaims[q.id];
            let ready = !q.auto;
            let progressLabel: string | null = null;
            if (q.id === 'sixDay') { ready = ws.daysFullDone >= 6; progressLabel = `${Math.min(ws.daysFullDone, 6)}/6 days`; }
            if (q.id === 'gym5x') { ready = ws.gymDone >= 5; progressLabel = `${Math.min(ws.gymDone, 5)}/5×`; }
            return (
              <div
                key={q.id}
                className="flex items-center gap-2.5 p-2.5 border border-white/[0.08] rounded-lg bg-white/[0.02]"
                style={{ opacity: claimed ? 0.5 : 1 }}
              >
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm">{q.name}</div>
                  <div className="font-mono text-[11px] text-slate-400">
                    {q.desc}{progressLabel ? ` — ${progressLabel}` : ''}
                  </div>
                </div>
                <span className="font-mono text-xs text-neon-purple shrink-0">+{q.xp}XP</span>
                <button
                  disabled={claimed || !ready}
                  onClick={() => dispatch({ type: 'CLAIM_WEEKLY', id: q.id })}
                  className="text-[11px] px-2.5 py-1.5 rounded-md border whitespace-nowrap"
                  style={{
                    borderColor: 'rgba(0,243,255,0.4)',
                    background: claimed ? 'rgba(34,197,94,0.15)' : 'rgba(0,243,255,0.08)',
                    color: claimed ? '#22c55e' : (!ready ? '#4b5568' : '#00f3ff'),
                  }}
                >
                  {claimed ? 'CLAIMED' : ready ? 'CLAIM' : 'LOCKED'}
                </button>
              </div>
            );
          })}
        </div>
      </Panel>
    </div>
  );
}
