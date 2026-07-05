import { Shield, Trophy, Sparkles, CheckCircle2, Circle } from 'lucide-react';
import Panel from '@/components/ui/Panel';
import ProgressBar from '@/components/ui/ProgressBar';
import Badge from '@/components/ui/Badge';
import { STAT_META } from '@/lib/questData';
import type { Action, RankDef, RankKey, SystemState } from '@/lib/types';

export default function StatusTab({
  state, rank, nextRank, combatPower, dispatch,
}: {
  state: SystemState;
  rank: RankKey;
  nextRank: RankDef | undefined;
  combatPower: number;
  dispatch: React.Dispatch<Action>;
}) {
  return (
    <div>
      <Panel title="CORE STATS" icon={Shield}>
        <div className="flex flex-col gap-3">
          {(Object.entries(state.stats) as [keyof typeof state.stats, number][]).map(([key, val]) => (
            <div key={key}>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300">{key} <span className="font-mono text-slate-500">· {STAT_META[key].full}</span></span>
                <span className="font-mono" style={{ color: STAT_META[key].color }}>{val}/100</span>
              </div>
              <ProgressBar value={val} max={100} color={STAT_META[key].color} />
            </div>
          ))}
        </div>
        <div className="mt-3.5 pt-3.5 border-t border-white/[0.08] flex justify-between items-center">
          <span className="font-mono text-xs text-slate-400">COMBAT POWER</span>
          <span className="font-display text-xl text-neon-cyan">
            {combatPower.toFixed(0)}<span className="text-slate-500 text-sm">/500</span>
          </span>
        </div>
      </Panel>

      {nextRank && nextRank.check && (
        <Panel title={`PATH TO ${nextRank.key}-RANK`} icon={Trophy} tone="purple">
          <div className="font-mono text-xs text-slate-400 mb-2.5">Trial Quest: {nextRank.trial}</div>
          <div className="flex flex-col gap-2">
            {nextRank.check(state).map((item, idx) => (
              <div key={idx} className="flex items-center justify-between text-sm gap-2">
                <span className="flex items-center gap-1.5" style={{ color: item.met ? '#22c55e' : '#c7d0e0' }}>
                  {item.met ? <CheckCircle2 size={15} /> : <Circle size={15} />} {item.label}
                </span>
                {item.manual && !item.met && (
                  <button
                    onClick={() => dispatch({ type: 'TOGGLE_MANUAL_FLAG', key: item.manual! })}
                    className="text-[10px] px-2 py-1 rounded border text-neon-purple shrink-0"
                    style={{ borderColor: 'rgba(168,85,247,0.4)' }}
                  >MARK DONE</button>
                )}
                {item.label === 'Trial cleared' && !item.met && (
                  <button
                    onClick={() => dispatch({ type: 'TOGGLE_RANK_TRIAL', key: nextRank.key as 'D' | 'C' | 'B' | 'A' | 'S' })}
                    className="text-[10px] px-2 py-1 rounded border text-neon-purple shrink-0"
                    style={{ borderColor: 'rgba(168,85,247,0.4)' }}
                  >MARK CLEARED</button>
                )}
              </div>
            ))}
          </div>
        </Panel>
      )}

      <Panel title="MILESTONES" icon={Sparkles}>
        <div className="flex flex-wrap gap-2">
          <Badge active={state.streak >= 7} label="7-Day Streak" />
          <Badge active={state.streak >= 21} label="21-Day Iron Will" />
          <Badge active={state.level >= 5} label="Level 5" />
          <Badge active={rank !== 'E'} label="Ranked Up" />
          <Badge active={state.stats.PER >= 30} label="PER ≥ 30" />
        </div>
      </Panel>
    </div>
  );
}
