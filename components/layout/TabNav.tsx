import { Shield, Flame, BookOpen, Trophy, ClipboardList, type LucideIcon } from 'lucide-react';

export type TabKey = 'status' | 'quests' | 'chronicle' | 'vault' | 'log';

const TABS: { key: TabKey; label: string; icon: LucideIcon }[] = [
  { key: 'status', label: 'STATUS', icon: Shield },
  { key: 'quests', label: 'QUESTS', icon: Flame },
  { key: 'chronicle', label: 'CHRONICLE', icon: BookOpen },
  { key: 'vault', label: 'VAULT', icon: Trophy },
  { key: 'log', label: 'LOG', icon: ClipboardList },
];

export default function TabNav({ tab, setTab }: { tab: TabKey; setTab: (t: TabKey) => void }) {
  return (
    <div className="flex gap-1.5 mb-3.5 overflow-x-auto pb-0.5">
      {TABS.map(t => {
        const Icon = t.icon;
        const active = tab === t.key;
        return (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className="font-display flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[11px] tracking-wide whitespace-nowrap shrink-0 border transition-colors"
            style={{
              borderColor: active ? 'rgba(0,243,255,0.5)' : 'rgba(255,255,255,0.08)',
              background: active ? 'rgba(0,243,255,0.08)' : 'transparent',
              color: active ? '#00f3ff' : '#7d8aa3',
            }}
          >
            <Icon size={14} /> {t.label}
          </button>
        );
      })}
    </div>
  );
}
