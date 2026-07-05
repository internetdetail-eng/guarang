export default function RewardRow({
  label, desc, count, onClaim,
}: { label: string; desc: string; count: number; onClaim: () => void }) {
  return (
    <div className="flex items-center gap-2.5 p-2.5 border border-white/[0.08] rounded-lg bg-white/[0.02]">
      <div className="flex-1 min-w-0">
        <div className="font-semibold text-sm">{label}{count > 0 ? ` ×${count}` : ''}</div>
        <div className="font-mono text-[11px] text-slate-400">{desc}</div>
      </div>
      <button
        disabled={count <= 0}
        onClick={onClaim}
        className="text-[11px] px-2.5 py-1.5 rounded-md border whitespace-nowrap"
        style={{
          borderColor: 'rgba(0,243,255,0.4)',
          background: count > 0 ? 'rgba(0,243,255,0.1)' : 'transparent',
          color: count > 0 ? '#00f3ff' : '#4b5568',
        }}
      >
        {count > 0 ? 'CLAIM' : 'NONE YET'}
      </button>
    </div>
  );
}
