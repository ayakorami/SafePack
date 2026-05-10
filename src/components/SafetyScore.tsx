import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';

interface SafetyScoreProps {
  score: number;
  className?: string;
}

export function SafetyScore({ score, className }: SafetyScoreProps) {
  const getStrokeColor = (s: number) => {
    if (s >= 80) return '#10b981'; // safe
    if (s >= 50) return '#f59e0b'; // moderate
    return '#ef4444'; // high risk
  };

  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className={cn('relative flex items-center justify-center w-24 h-24', className)}>
      <svg className="w-full h-full transform -rotate-90">
        <circle
          cx="48"
          cy="48"
          r={radius}
          stroke="currentColor"
          strokeWidth="8"
          fill="transparent"
          className="text-gray-100"
        />
        <motion.circle
          cx="48"
          cy="48"
          r={radius}
          stroke={getStrokeColor(score)}
          strokeWidth="8"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1, ease: 'easeOut' }}
          fill="transparent"
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-2xl font-bold text-gray-900">{score}</span>
        <span className="text-[10px] uppercase tracking-tighter text-gray-400 font-bold">/100</span>
      </div>
    </div>
  );
}
