'use client';

import { useState } from 'react';
import { useSystemState } from '@/hooks/useSystemState';
import LoadingScreen from '@/components/layout/LoadingScreen';
import Header from '@/components/layout/Header';
import TabNav, { type TabKey } from '@/components/layout/TabNav';
import ResetFooter from '@/components/layout/ResetFooter';
import DebuffBanner from '@/components/banners/DebuffBanner';
import FrozenBanner from '@/components/banners/FrozenBanner';
import ToastStack from '@/components/notifications/ToastStack';
import StatusTab from '@/components/tabs/StatusTab';
import QuestsTab from '@/components/tabs/QuestsTab';
import ChronicleTab from '@/components/tabs/ChronicleTab';
import VaultTab from '@/components/tabs/VaultTab';
import LogTab from '@/components/tabs/LogTab';

export default function SystemHUD() {
  const { state, dispatch, daysSinceStart, mode, rank, nextRank, combatPower } = useSystemState();
  const [tab, setTab] = useState<TabKey>('status');
  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState('');

  if (!state.loaded) return <LoadingScreen />;

  return (
    <div style={{ background: 'radial-gradient(ellipse at top, #12141c 0%, #05050a 70%)' }} className="min-h-screen">
      <ToastStack toasts={state.toasts} onDismiss={id => dispatch({ type: 'DISMISS_TOAST', id })} />
      <div className="max-w-[880px] mx-auto p-4 pb-14">
        <Header
          state={state} rank={rank} combatPower={combatPower} dispatch={dispatch}
          editingName={editingName} setEditingName={setEditingName}
          nameInput={nameInput} setNameInput={setNameInput}
        />

        {state.frozen && <FrozenBanner redemptionProgress={state.redemptionProgress} />}
        {state.debuffActive && !state.frozen && (
          <DebuffBanner bonusRepsDone={state.bonusRepsDone} onClear={() => dispatch({ type: 'TOGGLE_BONUS_REPS' })} />
        )}

        <TabNav tab={tab} setTab={setTab} />

        <div>
          {tab === 'status' && <StatusTab state={state} rank={rank} nextRank={nextRank} combatPower={combatPower} dispatch={dispatch} />}
          {tab === 'quests' && <QuestsTab state={state} mode={mode} daysSinceStart={daysSinceStart} dispatch={dispatch} />}
          {tab === 'chronicle' && <ChronicleTab state={state} dispatch={dispatch} />}
          {tab === 'vault' && <VaultTab state={state} dispatch={dispatch} />}
          {tab === 'log' && <LogTab state={state} dispatch={dispatch} />}
        </div>

        <ResetFooter dispatch={dispatch} />
      </div>
    </div>
  );
}
