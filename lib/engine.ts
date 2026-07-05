import { DAILY_QUESTS, WEEKLY_QUESTS, HIDDEN_QUESTS } from './questData';
import { RANKS } from './rankData';
import type { Action, RankKey, SystemState } from './types';

export function xpNeeded(level: number): number {
  if (level === 1) return 150;
  if (level === 2) return 200;
  if (level === 3) return 250;
  return 300 + (level - 4) * 50;
}

export function todayStr(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function daysBetween(a: string, b: string): number {
  return Math.round((new Date(b).getTime() - new Date(a).getTime()) / 86400000);
}

export function weekKeyOf(dateStr: string): string {
  const d = new Date(dateStr);
  const target = new Date(d.valueOf());
  const dayNr = (d.getDay() + 6) % 7;
  target.setDate(target.getDate() - dayNr + 3);
  const firstThursday = new Date(target.getFullYear(), 0, 4);
  const diff = target.getTime() - firstThursday.getTime();
  const week = 1 + Math.round(diff / (7 * 86400000));
  return `${target.getFullYear()}-W${week}`;
}

export function computeRank(state: SystemState): RankKey {
  let current: RankKey = 'E';
  for (const r of RANKS.slice(1)) {
    if (!r.check) continue;
    const items = r.check(state);
    if (items.every(i => i.met)) current = r.key; else break;
  }
  return current;
}

export function weekStats(state: SystemState) {
  const wk = state.weekKey;
  let daysFullDone = 0;
  let gymDone = 0;
  Object.entries(state.history).forEach(([date, rec]) => {
    if (weekKeyOf(date) === wk) {
      if (rec.allDone) daysFullDone++;
      if (rec.completed.bodyForge) gymDone++;
    }
  });
  if (Object.values(state.todaysQuests).every(Boolean)) daysFullDone++;
  if (state.todaysQuests.bodyForge) gymDone++;
  return { daysFullDone, gymDone };
}

function makeToast(title: string, body: string, tone: SystemState['toasts'][number]['tone'] = 'info') {
  return { id: `${Date.now()}-${Math.random().toString(36).slice(2)}`, title, body, tone };
}

export const initialState: SystemState = {
  loaded: false,
  name: 'Hunter',
  level: 1,
  xp: 0,
  stats: { STR: 15, VIT: 12, INT: 35, PER: 5, CHA: 20 },
  startDate: null,
  currentDay: null,
  weekKey: null,
  todaysQuests: { bodyForge: false, phoneLockdown: false, skillGrind: false, contentRep: false, systemLog: false },
  streak: 0,
  missedInRow: 0,
  frozen: false,
  redemptionProgress: 0,
  debuffActive: false,
  bonusRepsDone: false,
  history: {},
  weeklyClaims: { sixDay: false, gym5x: false, trackSpend: false, contentPiece: false, noLateScroll: false },
  hiddenClaimedOn: {},
  journals: {},
  claimable: { levelUp: 0, rankUp: 0 },
  rankTrials: { D: false, C: false, B: false, A: false, S: false },
  manualFlags: { incomeStream2: false, healthyWeight: false, stableIncome3mo: false },
  arcChecks: { arc1: [false, false, false, false], arc2: [false, false, false, false], arc3: [false, false, false, false], epic: [false, false, false] },
  toasts: [],
  lastKnownRank: 'E',
};

export function reducer(state: SystemState, action: Action): SystemState {
  switch (action.type) {
    case 'LOAD':
      return { ...state, ...action.payload, toasts: [], loaded: true };

    case 'BOOTSTRAP': {
      const t = todayStr();
      return { ...state, startDate: t, currentDay: t, weekKey: weekKeyOf(t), loaded: true };
    }

    case 'SET_NAME':
      return { ...state, name: action.name };

    case 'DISMISS_TOAST':
      return { ...state, toasts: state.toasts.filter(t => t.id !== action.id) };

    case 'ROLLOVER': {
      const y = state.todaysQuests;
      const allDone = Object.values(y).every(Boolean);
      const history = { ...state.history, [state.currentDay as string]: { completed: y, allDone } };
      let { streak, missedInRow, frozen, redemptionProgress, xp } = state;
      const toasts = [...state.toasts];
      if (allDone) {
        streak += 1;
        missedInRow = 0;
        if (frozen) {
          redemptionProgress += 1;
          if (redemptionProgress >= 3) {
            frozen = false;
            redemptionProgress = 0;
            toasts.push(makeToast('RANK PROGRESS RESUMED', 'Redemption Trial complete. 3 perfect days logged.', 'success'));
          }
        }
      } else {
        streak = 0;
        missedInRow += 1;
        xp = Math.max(0, xp - 5);
        if (missedInRow >= 3 && !frozen) {
          frozen = true;
          redemptionProgress = 0;
          toasts.push(makeToast('RANK PROGRESS: FROZEN', '3 quests missed in a row. Redemption Trial: 3 perfect days required.', 'danger'));
        } else {
          toasts.push(makeToast('DEBUFF: WEAKNESS', '-5 XP. Clear it with a full day + 10 bonus reps.', 'warning'));
        }
      }
      const t = todayStr();
      const wk = weekKeyOf(t);
      const weekChanged = wk !== state.weekKey;
      return {
        ...state,
        history, streak, missedInRow, frozen, redemptionProgress, xp,
        currentDay: t,
        weekKey: wk,
        todaysQuests: { bodyForge: false, phoneLockdown: false, skillGrind: false, contentRep: false, systemLog: false },
        debuffActive: !allDone,
        bonusRepsDone: false,
        weeklyClaims: weekChanged
          ? { sixDay: false, gym5x: false, trackSpend: false, contentPiece: false, noLateScroll: false }
          : state.weeklyClaims,
        toasts,
      };
    }

    case 'TOGGLE_BONUS_REPS':
      return { ...state, bonusRepsDone: true, debuffActive: false };

    case 'COMPLETE_DAILY': {
      const { questId, mode } = action;
      if (state.todaysQuests[questId]) return state;
      const def = DAILY_QUESTS.find(q => q.id === questId)!;
      const mult = mode === 'full' ? 1 : 0.6;
      const stats = { ...state.stats };
      Object.entries(def.gain).forEach(([k, v]) => {
        const key = k as keyof typeof stats;
        stats[key] = Math.min(100, +(stats[key] + (v as number) * mult).toFixed(1));
      });
      let xp = state.xp;
      let level = state.level;
      let ups = 0;
      xp += def.xp;
      while (xp >= xpNeeded(level)) { xp -= xpNeeded(level); level += 1; ups += 1; }
      const toasts = [...state.toasts, makeToast('QUEST COMPLETE', `${def.name} — +${def.xp} XP`, 'success')];
      const claimable = { ...state.claimable };
      if (ups > 0) {
        toasts.push(makeToast('LEVEL UP', `You are now Level ${level}.`, 'levelup'));
        claimable.levelUp += ups;
      }
      const newRank = computeRank({ ...state, stats, level });
      const rankIdxOld = RANKS.findIndex(r => r.key === state.lastKnownRank);
      const rankIdxNew = RANKS.findIndex(r => r.key === newRank);
      if (rankIdxNew > rankIdxOld) {
        toasts.push(makeToast('RANK UP', `${state.lastKnownRank}-Rank → ${newRank}-Rank.`, 'levelup'));
        claimable.rankUp += 1;
      }
      return {
        ...state,
        stats, xp, level,
        todaysQuests: { ...state.todaysQuests, [questId]: true },
        toasts, claimable,
        lastKnownRank: newRank,
      };
    }

    case 'CLAIM_WEEKLY': {
      if (state.weeklyClaims[action.id]) return state;
      const def = WEEKLY_QUESTS.find(q => q.id === action.id)!;
      let xp = state.xp;
      let level = state.level;
      xp += def.xp;
      while (xp >= xpNeeded(level)) { xp -= xpNeeded(level); level += 1; }
      const toasts = [...state.toasts, makeToast('WEEKLY QUEST CLAIMED', `${def.name} — +${def.xp} XP`, 'success')];
      return { ...state, xp, level, weeklyClaims: { ...state.weeklyClaims, [action.id]: true }, toasts };
    }

    case 'CLAIM_HIDDEN': {
      const t = todayStr();
      if (state.hiddenClaimedOn[action.id] === t) return state;
      const def = HIDDEN_QUESTS.find(q => q.id === action.id)!;
      let xp = state.xp;
      let level = state.level;
      xp += def.xp;
      while (xp >= xpNeeded(level)) { xp -= xpNeeded(level); level += 1; }
      const toasts = [...state.toasts, makeToast('HIDDEN QUEST', `${def.name} — +${def.xp} XP`, 'success')];
      return { ...state, xp, level, hiddenClaimedOn: { ...state.hiddenClaimedOn, [action.id]: t }, toasts };
    }

    case 'CLAIM_REWARD': {
      const claimable = { ...state.claimable };
      if (!claimable[action.id] || claimable[action.id] <= 0) return state;
      claimable[action.id] -= 1;
      return { ...state, claimable, toasts: [...state.toasts, makeToast('REWARD CLAIMED', action.label, 'success')] };
    }

    case 'TOGGLE_ARC_ITEM': {
      const arcChecks = { ...state.arcChecks, [action.arcId]: [...state.arcChecks[action.arcId]] };
      arcChecks[action.arcId][action.idx] = !arcChecks[action.arcId][action.idx];
      return { ...state, arcChecks };
    }

    case 'TOGGLE_MANUAL_FLAG':
      return { ...state, manualFlags: { ...state.manualFlags, [action.key]: !state.manualFlags[action.key] } };

    case 'TOGGLE_RANK_TRIAL':
      return { ...state, rankTrials: { ...state.rankTrials, [action.key]: !state.rankTrials[action.key] } };

    case 'SAVE_JOURNAL':
      return { ...state, journals: { ...state.journals, [todayStr()]: action.entry } };

    case 'RESET_ALL': {
      const t = todayStr();
      return { ...initialState, loaded: true, startDate: t, currentDay: t, weekKey: weekKeyOf(t) };
    }

    default:
      return state;
  }
}
