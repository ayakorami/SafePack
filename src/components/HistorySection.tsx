import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { History, Calendar, ArrowRight, Trash2 } from 'lucide-react';
import { ScanResult, RiskLevel } from '@/src/types';
import { RiskBadge } from './RiskBadge';
import { cn } from '@/src/lib/utils';

interface HistorySectionProps {
  history: ScanResult[];
  onItemClick: (result: ScanResult) => void;
  onClear: () => void;
}

export function HistorySection({ history, onItemClick, onClear }: HistorySectionProps) {
  const { t } = useTranslation();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-black text-stone-800 tracking-tight flex items-center gap-2">
           <History size={28} /> {t('history')}
        </h2>
        {history.length > 0 && (
          <button 
            onClick={onClear}
            className="p-2 text-stone-400 hover:text-rose-500 transition-colors"
          >
            <Trash2 size={20} />
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
           <div className="w-20 h-20 bg-stone-100 rounded-full flex items-center justify-center text-stone-300">
              <History size={40} />
           </div>
           <p className="text-stone-400 font-medium max-w-[200px]">
              {t('noHistory')}
           </p>
        </div>
      ) : (
        <div className="space-y-4">
           {(history || []).map((item, i) => (
             <motion.button
               key={item.id}
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: i * 0.05 }}
               onClick={() => onItemClick(item)}
               className="w-full bg-white p-4 rounded-[2rem] shadow-sm border border-stone-50 flex items-center gap-4 hover:shadow-md transition-shadow group text-left"
             >
                <div className="w-16 h-16 rounded-2xl bg-stone-50 overflow-hidden shrink-0">
                  {item.image ? (
                    <img src={item.image} alt={item.productName} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-stone-300">
                      <ShoppingBag size={24} />
                    </div>
                  )}
                </div>
                
                <div className="flex-1 min-w-0 space-y-1">
                   <div className="flex items-center gap-2 text-[10px] text-stone-400 font-bold uppercase">
                      <Calendar size={10} />
                      {new Date(item.timestamp).toLocaleDateString()}
                   </div>
                   <h3 className="font-bold text-stone-700 truncate">{item.productName}</h3>
                   <div className="flex items-center justify-between">
                      <RiskBadge level={item.riskLevel} className="scale-75 origin-left" />
                      <div className="text-xs font-black text-stone-800">{item.safetyScore}<span className="text-[10px] text-stone-400">/100</span></div>
                   </div>
                </div>

                <ArrowRight size={18} className="text-stone-300 group-hover:text-emerald-500 group-hover:translate-x-1 transition-all" />
             </motion.button>
           ))}
        </div>
      )}
    </div>
  );
}

function ShoppingBag({ className, size }: { className?: string, size?: number }) {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={cn("w-5 h-5", className)}
      width={size}
      height={size}
    >
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <path d="M3 6h18" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}
