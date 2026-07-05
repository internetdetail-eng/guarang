import { Lock } from 'lucide-react';

export default function FrozenBanner({ redemptionProgress }: { redemptionProgress: number }) {
  return (
    <div
      className="panel p-2.5 mb-3 flex items-center gap-2.5"
      style={{ borderColor: 'rgba(239,68,68,0.4)', background: 'rgba(239,68,68,0.06)' }}
    >
      <Lock size={18} color="#ef4444" className="shrink-0" />
      <div className="flex-1">
        <div className="font-display text-[11px] text-red-400 tracking-wide">RANK PROGRESS: FROZEN</div>
        <div className="font-mono text-[11px] text-red-200/70">
          Redemption Trial: {redemptionProgress}/3 perfect days to resume.
        </div>
      </div>
    </div>
  );
}
