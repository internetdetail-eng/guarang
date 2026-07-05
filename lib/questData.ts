import { Dumbbell, Smartphone, Brain, Video, ClipboardList, Moon, Users, Zap, Wallet, Ghost } from 'lucide-react';
import type { DailyQuestDef, WeeklyQuestDef, HiddenQuestDef, ArcDef, StatKey } from './types';

export const STAT_META: Record<StatKey, { full: string; color: string; twClass: string }> = {
  STR: { full: 'Strength', color: '#ff5c5c', twClass: 'text-stat-str' },
  VIT: { full: 'Vitality', color: '#4ade80', twClass: 'text-stat-vit' },
  INT: { full: 'Intellect', color: '#38bdf8', twClass: 'text-stat-int' },
  PER: { full: 'Discipline', color: '#c084fc', twClass: 'text-stat-per' },
  CHA: { full: 'Charisma', color: '#f472b6', twClass: 'text-stat-cha' },
};

export const DAILY_QUESTS: DailyQuestDef[] = [
  {
    id: 'bodyForge', name: 'Body Forge', icon: Dumbbell, xp: 15,
    trial: '20 min workout — gym or home', full: '45 min structured workout',
    gain: { STR: 1, VIT: 0.6 },
  },
  {
    id: 'phoneLockdown', name: 'Phone Lockdown', icon: Smartphone, xp: 10,
    trial: '1 hr phone-free before sleep', full: '2 hrs phone-free + none in first 30 min awake',
    gain: { PER: 1 },
  },
  {
    id: 'skillGrind', name: 'Skill Grind', icon: Brain, xp: 15,
    trial: '20 min — Editing or Finance (alternate)', full: '45 min deep-focus session',
    gain: { INT: 1.2 },
  },
  {
    id: 'contentRep', name: 'Content Rep', icon: Video, xp: 10,
    trial: 'Note down 1 content idea', full: 'Create/edit 1 practice clip or script',
    gain: { CHA: 0.8, INT: 0.3 },
  },
  {
    id: 'systemLog', name: 'System Log', icon: ClipboardList, xp: 5,
    trial: 'Fill the Daily Status Window', full: 'Same + 1-line reflection',
    gain: { PER: 0.4 },
  },
];

export const WEEKLY_QUESTS: WeeklyQuestDef[] = [
  { id: 'sixDay', name: '6-Day Full Clear', desc: 'All 5 Daily Quests, 6 different days', xp: 100, auto: true },
  { id: 'gym5x', name: 'Gym 5×', desc: 'Body Forge completed 5 times', xp: 50, auto: true },
  { id: 'trackSpend', name: 'Rupee Tracker', desc: 'Log every rupee spent — no judgment', xp: 30, auto: false },
  { id: 'contentPiece', name: 'Ship One Piece', desc: 'Finish one postable piece, even 60 sec', xp: 75, auto: false },
  { id: 'noLateScroll', name: 'Zero Late-Night Scroll', desc: 'No scrolling past 12 AM, all week', xp: 40, auto: false },
];

export const HIDDEN_QUESTS: HiddenQuestDef[] = [
  { id: 'silentSunday', name: 'Silent Sunday', desc: '24hr social media detox', xp: 80, icon: Moon },
  { id: 'coldCall', name: 'Cold Call', desc: 'Start a conversation with someone new', xp: 60, icon: Users },
  { id: 'sprint48', name: '48-Hour Sprint', desc: 'One edit, start to finish, within 48 hrs', xp: 100, icon: Zap },
  { id: 'vaultBuilder', name: 'Vault Builder', desc: 'Save ₹500 this week, cut one non-essential', xp: 70, icon: Wallet },
  { id: 'ghostProtocol', name: 'Ghost Protocol', desc: 'One full day exactly per plan, zero drift', xp: 90, icon: Ghost },
];

export const ARCS: ArcDef[] = [
  {
    id: 'arc1', name: 'Arc I — Foundation', sub: 'Month 1–3', items: [
      'Daily Quests: 80%+ consistency',
      'Gym/home workout habit locked in',
      '1 finance basics course complete',
      'Old channel post-mortem written — what went wrong',
    ],
  },
  {
    id: 'arc2', name: 'Arc II — Ascension', sub: 'Month 4–6', items: [
      'Visible weight/strength progress (VIT/STR up)',
      'Editing portfolio ready — 5 solid pieces',
      'Content niche decided',
      'Budgeting system running (savings tracked, EMI managed)',
    ],
  },
  {
    id: 'arc3', name: 'Arc III — Content Creator', sub: 'Month 7–12', items: [
      'Consistent weekly publishing, no gaps',
      'First freelance editing paid gig',
      'Income Stream #2 live',
      'Fitness is a habit, not a task',
    ],
  },
  {
    id: 'epic', name: 'Epic — World Wanderer', sub: 'Year 1–4', items: [
      'Multiple income streams, location-independent',
      'Stable financial base + travel-ready lifestyle',
      'S-Rank — your own vision, realized',
    ],
  },
];
