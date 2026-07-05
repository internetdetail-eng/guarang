import type { LucideIcon } from 'lucide-react';

export type StatKey = 'STR' | 'VIT' | 'INT' | 'PER' | 'CHA';
export type Stats = Record<StatKey, number>;

export type DailyQuestId = 'bodyForge' | 'phoneLockdown' | 'skillGrind' | 'contentRep' | 'systemLog';
export type TodaysQuests = Record<DailyQuestId, boolean>;

export interface DailyQuestDef {
  id: DailyQuestId;
  name: string;
  icon: LucideIcon;
  xp: number;
  trial: string;
  full: string;
  gain: Partial<Stats>;
}

export type WeeklyQuestId = 'sixDay' | 'gym5x' | 'trackSpend' | 'contentPiece' | 'noLateScroll';

export interface WeeklyQuestDef {
  id: WeeklyQuestId;
  name: string;
  desc: string;
  xp: number;
  auto: boolean;
}

export type HiddenQuestId = 'silentSunday' | 'coldCall' | 'sprint48' | 'vaultBuilder' | 'ghostProtocol';

export interface HiddenQuestDef {
  id: HiddenQuestId;
  name: string;
  desc: string;
  xp: number;
  icon: LucideIcon;
}

export type ArcId = 'arc1' | 'arc2' | 'arc3' | 'epic';

export interface ArcDef {
  id: ArcId;
  name: string;
  sub: string;
  items: string[];
}

export type RankKey = 'E' | 'D' | 'C' | 'B' | 'A' | 'S';

export interface RankCriterion {
  label: string;
  met: boolean;
  manual?: keyof ManualFlags;
}

export interface RankDef {
  key: RankKey;
  title: string;
  trial?: string;
  check?: (s: SystemState) => RankCriterion[];
}

export interface ManualFlags {
  incomeStream2: boolean;
  healthyWeight: boolean;
  stableIncome3mo: boolean;
}

export interface RankTrials {
  D: boolean;
  C: boolean;
  B: boolean;
  A: boolean;
  S: boolean;
}

export interface DayRecord {
  completed: TodaysQuests;
  allDone: boolean;
}

export interface JournalEntry {
  mood: number;
  reflection: string;
  tomorrow: string;
}

export type ToastTone = 'info' | 'success' | 'warning' | 'danger' | 'levelup';

export interface SystemToastData {
  id: string;
  title: string;
  body: string;
  tone: ToastTone;
}

export interface Claimable {
  levelUp: number;
  rankUp: number;
}

export interface SystemState {
  loaded: boolean;
  name: string;
  level: number;
  xp: number;
  stats: Stats;
  startDate: string | null;
  currentDay: string | null;
  weekKey: string | null;
  todaysQuests: TodaysQuests;
  streak: number;
  missedInRow: number;
  frozen: boolean;
  redemptionProgress: number;
  debuffActive: boolean;
  bonusRepsDone: boolean;
  history: Record<string, DayRecord>;
  weeklyClaims: Record<WeeklyQuestId, boolean>;
  hiddenClaimedOn: Partial<Record<HiddenQuestId, string>>;
  journals: Record<string, JournalEntry>;
  claimable: Claimable;
  rankTrials: RankTrials;
  manualFlags: ManualFlags;
  arcChecks: Record<ArcId, boolean[]>;
  toasts: SystemToastData[];
  lastKnownRank: RankKey;
}

export type Action =
  | { type: 'LOAD'; payload: Partial<SystemState> }
  | { type: 'BOOTSTRAP' }
  | { type: 'SET_NAME'; name: string }
  | { type: 'DISMISS_TOAST'; id: string }
  | { type: 'ROLLOVER' }
  | { type: 'TOGGLE_BONUS_REPS' }
  | { type: 'COMPLETE_DAILY'; questId: DailyQuestId; mode: 'trial' | 'full' }
  | { type: 'CLAIM_WEEKLY'; id: WeeklyQuestId }
  | { type: 'CLAIM_HIDDEN'; id: HiddenQuestId }
  | { type: 'CLAIM_REWARD'; id: keyof Claimable; label: string }
  | { type: 'TOGGLE_ARC_ITEM'; arcId: ArcId; idx: number }
  | { type: 'TOGGLE_MANUAL_FLAG'; key: keyof ManualFlags }
  | { type: 'TOGGLE_RANK_TRIAL'; key: keyof RankTrials }
  | { type: 'SAVE_JOURNAL'; entry: JournalEntry }
  | { type: 'RESET_ALL' };
