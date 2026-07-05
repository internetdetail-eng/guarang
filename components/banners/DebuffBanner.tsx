import { AlertTriangle } from 'lucide-react';

export default function DebuffBanner({ bonusRepsDone, onClear }: { bonusRepsDone: boolean; onClear: () => void }) {
  return (
    <div
      className="panel p-2.5 mb-3 flex items-center gap-2.5"
      style={{ borderColor: 'rgba(250,204,21,0.4)', background: 'rgba(250,204,21,0.06)' }}
    >
      <AlertTriangle size={18} color="#facc15" className="shrink-0" />
      <div className="flex-1">
        <div className="font-display text-[11px] text-amber-400 tracking-wide">DEBUFF: WEAKNESS ACTIVE</div>
        <div className="font-mono text-[11px] text-amber-200/70">
          Yesterday&apos;s chain was incomplete. Clear it: finish Body Forge today + 10 bonus reps.
        </div>
      </div>
      <button
        onClick={onClear}
        disabled={bonusRepsDone}
        className="text-[11px] px-2.5 py-1.5 rounded-md border whitespace-nowrap"
        style={{ borderColor: 'rgba(250,204,21,0.5)', color: bonusRepsDone ? '#22c55e' : '#facc15' }}
      >
        {bonusRepsDone ? 'CLEARED' : '10 REPS DONE'}
      </button>
    </div>
  );
}
