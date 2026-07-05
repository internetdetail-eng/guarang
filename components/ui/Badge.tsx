export default function Badge({ active, label }: { active: boolean; label: string }) {
  return (
    <span
      className="font-mono text-[11px] px-2.5 py-1 rounded-full border"
      style={{
        borderColor: active ? '#00f3ff' : 'rgba(255,255,255,0.12)',
        color: active ? '#00f3ff' : '#4b5568',
        background: active ? 'rgba(0,243,255,0.08)' : 'transparent',
      }}
    >
      {label}
    </span>
  );
}
