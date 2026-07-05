import { Sparkles, Trophy } from 'lucide-react';
import Panel from '@/components/ui/Panel';
import RewardRow from '@/components/ui/RewardRow';
import { HIDDEN_QUESTS } from '@/lib/questData';
import { todayStr } from '@/lib/engine';
import type { Action, SystemState } from '@/lib/types';

export default function VaultTab({ state, dispatch }: { state: SystemState; dispatch: React.Dispatch<Action> }) {
  const today = todayStr();

  return (
    <div>
      <Panel title="HIDDEN QUEST BOARD" icon={Sparkles} tone="purple">
        <div className="flex flex-col gap-2">
          {HIDDEN_QUESTS.map(q => {
            const claimedToday = state.hiddenClaimedOn[q.id] === today;
            const Icon = q.icon;
            return (
              <div
                key={q.id}
                className="flex items-center gap-2.5 p-2.5 rounded-lg"
                style={{ border: '1px solid rgba(168,85,247,0.18)', background: 'rgba(168,85,247,0.04)' }}
              >
                <Icon size={18} color="#a855f7" className="shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm">{q.name}</div>
                  <div className="font-mono text-[11px] text-slate-400">{q.desc}</div>
                </div>
                <span className="font-mono text-xs text-neon-cyan shrink-0">+{q.xp}XP</span>
                <button
                  disabled={claimedToday}
                  onClick={() => dispatch({ type: 'CLAIM_HIDDEN', id: q.id })}
                  className="text-[11px] px-2.5 py-1.5 rounded-md border whitespace-nowrap"
                  style={{
                    borderColor: 'rgba(168,85,247,0.4)',
                    background: claimedToday ? 'rgba(34,197,94,0.15)' : 'rgba(168,85,247,0.1)',
                    color: claimedToday ? '#22c55e' : '#a855f7',
                  }}
                >
                  {claimedToday ? 'ROLLED' : 'ROLL'}
                </button>
              </div>
            );
          })}
        </div>
      </Panel>

      <Panel title="REWARD VAULT" icon={Trophy}>
        <div className="flex flex-col gap-2">
          <RewardRow
            label="Level Up Reward"
            desc="Extra rest OR a small self-treat (~₹100–200)"
            count={state.claimable.levelUp}
            onClaim={() => dispatch({ type: 'CLAIM_REWARD', id: 'levelUp', label: 'Level up reward taken.' })}
          />
          <RewardRow
            label="Rank Up Reward"
            desc="Save toward gear (mic/light/SD card) or take a full day off"
            count={state.claimable.rankUp}
            onClaim={() => dispatch({ type: 'CLAIM_REWARD', id: 'rankUp', label: 'Rank up reward taken.' })}
          />
          <div className="p-2.5 border border-white/[0.08] rounded-lg bg-white/[0.02]">
            <div className="font-semibold text-sm">7-Day Streak</div>
            <div className="font-mono text-[11px] text-slate-400">
              1hr guilt-free gaming/Netflix + favorite snack — current streak: {state.streak} day{state.streak === 1 ? '' : 's'}
            </div>
          </div>
          <div className="p-2.5 border border-white/[0.08] rounded-lg bg-white/[0.02]">
            <div className="font-semibold text-sm">S-Rank — Free Player</div>
            <div className="font-mono text-[11px] text-slate-400">This reward is itself.</div>
          </div>
        </div>
      </Panel>
    </div>
  );
}
