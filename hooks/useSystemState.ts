'use client';

import { useEffect, useReducer, useRef } from 'react';
import { reducer, initialState, todayStr, daysBetween, computeRank } from '@/lib/engine';
import { loadSave, writeSave } from '@/lib/storage';
import { RANKS } from '@/lib/rankData';

export function useSystemState() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const firstSave = useRef(true);

  // Load once on mount.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const raw = await loadSave();
      if (cancelled) return;
      if (raw) dispatch({ type: 'LOAD', payload: JSON.parse(raw) });
      else dispatch({ type: 'BOOTSTRAP' });
    })();
    return () => { cancelled = true; };
  }, []);

  // Debounced save whenever state changes (skip the very first render).
  useEffect(() => {
    if (!state.loaded) return;
    if (firstSave.current) { firstSave.current = false; return; }
    const t = setTimeout(() => { writeSave(JSON.stringify(state)); }, 500);
    return () => clearTimeout(t);
  }, [state]);

  // Day-rollover check: on mount and every 60s while the tab is open.
  useEffect(() => {
    if (!state.loaded) return;
    const check = () => {
      const t = todayStr();
      if (state.currentDay && t !== state.currentDay) dispatch({ type: 'ROLLOVER' });
    };
    check();
    const id = setInterval(check, 60000);
    return () => clearInterval(id);
  }, [state.loaded, state.currentDay]);

  // Auto-dismiss the oldest toast after it's had time to type out + linger.
  useEffect(() => {
    if (state.toasts.length === 0) return;
    const id = state.toasts[0].id;
    const t = setTimeout(() => dispatch({ type: 'DISMISS_TOAST', id }), 5200);
    return () => clearTimeout(t);
  }, [state.toasts]);

  const daysSinceStart = state.startDate ? daysBetween(state.startDate, todayStr()) + 1 : 1;
  const mode: 'trial' | 'full' = daysSinceStart <= 14 ? 'trial' : 'full';
  const rank = computeRank(state);
  const rankIdx = RANKS.findIndex(r => r.key === rank);
  const nextRank = RANKS[rankIdx + 1];
  const combatPower = Object.values(state.stats).reduce((a, b) => a + b, 0);

  return { state, dispatch, daysSinceStart, mode, rank, nextRank, combatPower };
}
