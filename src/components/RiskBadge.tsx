import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { RiskLevel } from '@/src/types';

interface RiskBadgeProps {
  level: RiskLevel;
  className?: string;
  label?: string;
}

const levelColors = {
  [RiskLevel.SAFE]: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  [RiskLevel.MODERATE]: 'bg-amber-100 text-amber-700 border-amber-200',
  [RiskLevel.HIGH]: 'bg-rose-100 text-rose-700 border-rose-200',
};

export function RiskBadge({ level, className, label }: RiskBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className={cn(
        'px-3 py-1 rounded-full text-xs font-semibold border flex items-center gap-2',
        levelColors[level],
        className
      )}
    >
      <span className={cn('w-2 h-2 rounded-full', {
        'bg-emerald-500': level === RiskLevel.SAFE,
        'bg-amber-500': level === RiskLevel.MODERATE,
        'bg-rose-500': level === RiskLevel.HIGH,
      })} />
      {label || level.toUpperCase()}
    </motion.div>
  );
}
