import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { AlertTriangle, CheckCircle, Info, ArrowLeft, Share2, Heart, ShieldAlert, Sparkles, AlertCircle } from 'lucide-react';
import { ScanResult, RiskLevel } from '@/src/types';
import { SafetyScore } from './SafetyScore';
import { RiskBadge } from './RiskBadge';
import { cn } from '@/src/lib/utils';

interface ResultsSectionProps {
  result: ScanResult;
  onBack: () => void;
}

export function ResultsSection({ result, onBack }: ResultsSectionProps) {
  const { t } = useTranslation();

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="p-2 bg-white rounded-full shadow-sm text-stone-600">
          <ArrowLeft size={20} />
        </button>
        <div className="flex gap-2">
          <button className="p-2 bg-white rounded-full shadow-sm text-stone-600">
            <Heart size={20} />
          </button>
          <button className="p-2 bg-white rounded-full shadow-sm text-stone-600">
            <Share2 size={20} />
          </button>
        </div>
      </div>

      {/* Main Analysis Card */}
      <section className={cn(
        "bg-white rounded-[3rem] p-6 shadow-xl border-t-8",
        result.riskLevel === RiskLevel.SAFE ? "border-emerald-500" :
        result.riskLevel === RiskLevel.MODERATE ? "border-amber-500" : "border-rose-500"
      )}>
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <p className="text-[10px] font-black uppercase tracking-widest text-stone-400">{t('analysisDone')}</p>
            <h2 className="text-2xl font-black text-stone-800 leading-tight">{result.productName}</h2>
            <RiskBadge level={result.riskLevel} />
          </div>
          <SafetyScore score={result.safetyScore} />
        </div>

        <div className="mt-6 pt-6 border-t border-stone-100 flex items-start gap-3">
          <div className={cn(
            "p-2 rounded-xl shrink-0",
            result.riskLevel === RiskLevel.SAFE ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
          )}>
            <Info size={18} />
          </div>
          <p className="text-xs font-medium text-stone-500 leading-relaxed">
            {result.explanation}
          </p>
        </div>
      </section>

      {/* Packaging Condition */}
      {result.packagingCondition && (
        <section className="bg-stone-900 rounded-[2.5rem] p-6 text-white space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <PackageIcon className="text-emerald-400" />
              <h3 className="font-black text-sm uppercase tracking-tighter">{t('packagingStatus')}</h3>
            </div>
            <div className="text-xs font-bold text-emerald-400">{t('risk')}: {result.packagingCondition.degradationRisk}%</div>
          </div>
          <div className="space-y-2">
            {(result.packagingCondition?.findings || []).map((finding, i) => (
              <div key={i} className="flex items-center gap-2 text-[11px] font-medium opacity-80 bg-white/5 p-2 rounded-xl">
                 <AlertCircle size={14} className="text-emerald-400 shrink-0" />
                 {finding}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Detected Substances */}
      <section className="space-y-4">
        <h3 className="font-black text-stone-800 uppercase tracking-widest text-xs flex items-center gap-2 px-2">
           <ShieldAlert size={14} className="text-emerald-600" />
           {t('toxicSubstancesFound')}
        </h3>
        <div className="space-y-3">
          {(result.substancesFound || []).map((sub, i) => (
            <motion.div 
              key={i}
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-5 rounded-[2rem] shadow-sm border border-stone-50 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between">
                <div className="font-black text-stone-700">{sub.name}</div>
                <div className="text-[10px] font-bold px-2 py-1 bg-stone-100 rounded-lg text-stone-500 uppercase">{sub.category}</div>
              </div>
              <p className="text-[11px] text-stone-500 leading-relaxed italic">{sub.description}</p>
              
              <div className="space-y-2">
                <div className={cn(
                  "text-[10px] font-black uppercase tracking-tighter",
                  sub.riskLevel === RiskLevel.SAFE ? "text-emerald-600" : "text-rose-600"
                )}>
                  {sub.riskLevel === RiskLevel.SAFE ? t('healthEffectsLabel') : t('healthRisks')}
                </div>
                <div className="flex flex-wrap gap-2">
                  {(sub.healthEffects || []).map((effect, j) => (
                    <span 
                      key={j} 
                      className={cn(
                        "px-3 py-1 rounded-full text-[9px] font-bold",
                        sub.riskLevel === RiskLevel.SAFE ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"
                      )}
                    >
                       {effect}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Alternatives */}
      <section className="bg-emerald-50 rounded-[2.5rem] p-6 space-y-4 border border-emerald-100">
        <h3 className="font-black text-emerald-900 uppercase tracking-widest text-xs flex items-center gap-2">
           <Sparkles size={14} className="text-emerald-600" />
           {t('recommendedAlternatives')}
        </h3>
        <div className="grid grid-cols-2 gap-3">
           {(result.alternatives || []).map((alt, i) => (
             <div key={i} className="bg-white p-4 rounded-2xl flex flex-col items-center text-center gap-2 shadow-sm">
                <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600">
                   <ShoppingBag size={24} />
                </div>
                <span className="text-[10px] font-bold text-stone-700">{alt}</span>
             </div>
           ))}
        </div>
      </section>
    </div>
  );
}

function PackageIcon({ className }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={cn("w-5 h-5", className)}
    >
      <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
      <path d="m3.3 7 8.7 5 8.7-5" />
      <path d="M12 22V12" />
    </svg>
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
