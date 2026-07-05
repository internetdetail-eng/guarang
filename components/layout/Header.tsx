'use client';

import { ChevronRight, Flame } from 'lucide-react';
import ProgressBar from '@/components/ui/ProgressBar';
import { RANKS, RANK_COLORS } from '@/lib/rankData';
import { xpNeeded } from '@/lib/engine';
import type { Action, RankKey, SystemState } from '@/lib/types';

export default function Header({
  state, rank, combatPower, dispatch,
  editingName, setEditingName, nameInput, setNameInput,
}: {
  state: SystemState;
  rank: RankKey;
  combatPower: number;
  dispatch: React.Dispatch<Action>;
  editingName: boolean;
  setEditingName: (v: boolean) => void;
  nameInput: string;
  setNameInput: (v: string) => void;
}) {
  const rankColor = RANK_COLORS[rank];
  const title = RANKS.find(r => r.key === rank)?.title ?? '';
  const needed = xpNeeded(state.level);

  return (
    <div className="panel glow-cyan p-4 mb-3.5">
      <div className="flex gap-3.5 items-center flex-wrap">
        <svg viewBox="0 0 100 100" width="64" height="64" className="shrink-0" style={{ filter: `drop-shadow(0 0 8px ${rankColor}88)` }}>
          <polygon points="50,4 93,27 93,73 50,96 7,73 7,27" fill="rgba(10,12,20,0.7)" stroke={rankColor} strokeWidth={3} />
          <text x="50" y="62" textAnchor="middle" fontSize="38" fontFamily="Orbitron" fontWeight={900} fill={rankColor}>
            {rank}
          </text>
        </svg>

        <div className="flex-1 min-w-[180px]">
          {editingName ? (
            <div className="flex gap-1.5">
              <input
                autoFocus
                value={nameInput}
                onChange={e => setNameInput(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter' && nameInput.trim()) {
                    dispatch({ type: 'SET_NAME', name: nameInput.trim() });
                    setEditingName(false);
                  }
                }}
                className="bg-white/[0.06] border border-neon-cyan/40 rounded text-white px-2 py-1 text-base font-bold"
              />
              <button
                onClick={() => { if (nameInput.trim()) dispatch({ type: 'SET_NAME', name: nameInput.trim() }); setEditingName(false); }}
                className="text-[11px] text-neon-cyan bg-transparent border-none"
              >SAVE</button>
            </div>
          ) : (
            <div
              className="font-display text-lg font-bold cursor-pointer"
              onClick={() => { setNameInput(state.name); setEditingName(true); }}
            >
              {state.name} <ChevronRight size={13} className="inline opacity-40" />
            </div>
          )}
          <div className="font-mono text-xs text-slate-400 mt-0.5">{rank}-RANK · &quot;{title}&quot; · LVL {state.level}</div>
          <div className="mt-2">
            <div className="font-mono flex justify-between text-[11px] mb-1">
              <span className="text-slate-400">XP</span>
              <span className="text-neon-cyan">{state.xp} / {needed}</span>
            </div>
            <ProgressBar value={state.xp} max={needed} color="#00f3ff" height={10} />
          </div>
        </div>

        <div className="text-center shrink-0">
          <div className="font-mono text-[10px] text-slate-400">STREAK</div>
          <div className="flex items-center gap-1 text-xl font-bold text-amber-400">
            <Flame size={18} /> {state.streak}
          </div>
        </div>
        <div className="text-center shrink-0">
          <div className="font-mono text-[10px] text-slate-400">PWR</div>
          <div className="font-display text-xl text-neon-cyan">{combatPower.toFixed(0)}</div>
        </div>
      </div>
    </div>
  );
}
