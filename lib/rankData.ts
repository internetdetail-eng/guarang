import type { RankDef, RankKey } from './types';

export const RANK_COLORS: Record<RankKey, string> = {
  E: '#7d8aa3', D: '#00f3ff', C: '#a855f7', B: '#f472b6', A: '#facc15', S: '#34d399',
};

export const RANKS: RankDef[] = [
  { key: 'E', title: 'Sleeping Potential' },
  {
    key: 'D', title: 'Rising Hunter', trial: '"No Phone After 10 PM" — 7 days straight',
    check: s => [
      { label: 'Level ≥ 5', met: s.level >= 5 },
      { label: 'PER ≥ 30', met: s.stats.PER >= 30 },
      { label: '21-day daily quest streak', met: s.streak >= 21 },
      { label: 'Trial cleared', met: s.rankTrials.D },
    ],
  },
  {
    key: 'C', title: 'Verified Grinder', trial: 'Publish/finish 5 real content pieces (even rough)',
    check: s => [
      { label: 'Level ≥ 15', met: s.level >= 15 },
      { label: 'STR & VIT ≥ 40', met: s.stats.STR >= 40 && s.stats.VIT >= 40 },
      { label: 'INT ≥ 50', met: s.stats.INT >= 50 },
      { label: '60-day consistency', met: s.streak >= 60 },
      { label: 'Trial cleared', met: s.rankTrials.C },
    ],
  },
  {
    key: 'B', title: 'Contracted Hunter', trial: 'Land 1 paid client/gig outside your job',
    check: s => [
      { label: 'Level ≥ 30', met: s.level >= 30 },
      { label: 'All stats ≥ 55', met: Object.values(s.stats).every(v => v >= 55) },
      { label: 'Income Stream #2 active', met: s.manualFlags.incomeStream2, manual: 'incomeStream2' },
      { label: 'Trial cleared', met: s.rankTrials.B },
    ],
  },
  {
    key: 'A', title: 'National-Level Hunter', trial: '2 income streams stable for 60 days',
    check: s => [
      { label: 'Level ≥ 50', met: s.level >= 50 },
      { label: 'CHA ≥ 70', met: s.stats.CHA >= 70 },
      { label: 'INT ≥ 75', met: s.stats.INT >= 75 },
      { label: 'Healthy weight range hit', met: s.manualFlags.healthyWeight, manual: 'healthyWeight' },
      { label: 'Trial cleared', met: s.rankTrials.A },
    ],
  },
  {
    key: 'S', title: 'Free Player', trial: 'Location-independent life, unlocked',
    check: s => [
      { label: 'Level ≥ 75', met: s.level >= 75 },
      { label: 'All stats ≥ 85', met: Object.values(s.stats).every(v => v >= 85) },
      { label: '3mo stable remote income', met: s.manualFlags.stableIncome3mo, manual: 'stableIncome3mo' },
      { label: 'Trial cleared', met: s.rankTrials.S },
    ],
  },
];
