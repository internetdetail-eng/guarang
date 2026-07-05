import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

export default function Panel({
  title, icon: Icon, tone = 'cyan', children, right,
}: {
  title: string;
  icon?: LucideIcon;
  tone?: 'cyan' | 'purple';
  children: ReactNode;
  right?: ReactNode;
}) {
  const isPurple = tone === 'purple';
  return (
    <div className={`panel ${isPurple ? 'panel-purple glow-purple' : 'glow-cyan'} p-4 mb-3.5`}>
      <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
        <div className="flex items-center gap-2">
          {Icon && <Icon size={16} color={isPurple ? '#a855f7' : '#00f3ff'} />}
          <span className={`font-display text-xs tracking-widest ${isPurple ? 'text-neon-purple' : 'text-neon-cyan'}`}>
            {title}
          </span>
        </div>
        {right}
      </div>
      {children}
    </div>
  );
}
