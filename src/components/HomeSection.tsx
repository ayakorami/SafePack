import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { Search, Bell, MessageCircle, ArrowRight, ShieldCheck, ShoppingBag, Baby, Package, Pill, User } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface HomeProps {
  onScanClick: () => void;
}

export function HomeSection({ onScanClick }: HomeProps) {
  const { t } = useTranslation();

  const categories = [
    { icon: Pill, label: 'Cosmétiques', color: 'bg-blue-50 text-blue-600' },
    { icon: ShoppingBag, label: 'Alimentaire', color: 'bg-orange-50 text-orange-600' },
    { icon: Baby, label: 'Bébé', color: 'bg-pink-50 text-pink-600' },
    { icon: Package, label: 'Packaging', color: 'bg-stone-50 text-stone-600' },
    { icon: Pill, label: 'Médicaments', color: 'bg-indigo-50 text-indigo-600' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Header */}
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-200">
             <ShieldCheck size={24} />
          </div>
          <h1 className="text-xl font-black text-emerald-900 tracking-tight">Safe<span className="font-light">Pack</span></h1>
        </div>
        <div className="flex items-center gap-3">
          <button className="p-2 bg-white rounded-full shadow-sm text-stone-400">
            <Bell size={20} />
          </button>
          <div className="flex items-center gap-2">
            <span className="text-stone-700 font-bold text-xs tracking-tight">
              Nidae ElKhayati
            </span>
            <div className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-stone-400 border-2 border-white shadow-md">
              <User size={20} />
            </div>
          </div>
        </div>
      </header>

      {/* Hero Welcome */}
      <section className="relative overflow-hidden bg-white rounded-[2.5rem] p-6 shadow-xl shadow-stone-100 border border-stone-50 flex items-center justify-between gap-2">
        <div className="relative z-10 space-y-2 flex-1">
          <h2 className="text-3xl font-black text-stone-800 leading-tight">
            {t('welcome')}
          </h2>
          <p className="text-stone-500 font-medium">
             {t('pharmacistMsg')}
          </p>
          <div className="pt-1">
             <div className="bg-emerald-50 text-emerald-700 px-4 py-2 rounded-2xl inline-flex items-center gap-2 text-[10px] font-bold">
               <MessageCircle size={14} />
               {t('askQuestion')}
             </div>
          </div>
        </div>
        
        <div className="relative w-36 h-36 shrink-0">
          <img 
            src="https://png.pngtree.com/png-clipart/20250422/original/pngtree-the-helpful-pharmacist-3d-cartoon-pharma-pro-ready-to-assist-png-image_20833300.png" 
            alt={t('pharmacistAlt')} 
            className="w-full h-full object-contain"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>

      {/* Main Action */}
      <button 
        onClick={onScanClick}
        className="w-full bg-linear-to-br from-emerald-500 to-emerald-700 p-1 rounded-3x shadow-lg shadow-emerald-200 group"
      >
        <div className="bg-emerald-600/20 rounded-[1.4rem] p-5 flex items-center justify-between text-white border border-white/20 group-hover:scale-[0.99] transition-transform">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md">
               <Search size={24} />
            </div>
            <div className="text-left">
              <div className="font-black text-lg">{t('scanNow')}</div>
              <div className="text-xs font-medium text-emerald-100">{t('scanHint')}</div>
            </div>
          </div>
          <ArrowRight className="text-emerald-200" />
        </div>
      </button>

      {/* Categories */}
      <section className="space-y-4">
        <div className="flex overflow-x-auto gap-4 no-scrollbar pb-2">
          {categories.map((cat, i) => (
            <div key={i} className="flex flex-col items-center gap-2 min-w-[80px]">
              <div className={cn("w-16 h-16 rounded-3xl flex items-center justify-center shadow-xs", cat.color)}>
                <cat.icon size={24} />
              </div>
              <span className="text-[10px] font-extrabold text-stone-500 uppercase tracking-tighter">{t(`cat_${i}`)}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Daily Info */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-3xl shadow-sm border border-stone-50 space-y-3">
          <div className="text-emerald-600 font-black text-[10px] uppercase tracking-widest flex items-center gap-1">
             <div className="w-1 h-1 bg-emerald-600 rounded-full" />
             {t('productOfDay')}
          </div>
          <div className="bg-stone-50 rounded-2xl h-24 flex items-center justify-center overflow-hidden">
            <img 
              src="https://cdn11.bigcommerce.com/s-63354/images/stencil/1280x1280/products/10365/27704/LOreal_Elvive_Shampoo_Dream_Lengths_400ml_1__47467.1769437155.jpg?c=2" 
              alt="Product" 
              className="h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="space-y-1">
            <div className="text-xs font-bold truncate">{t('shampooName')}</div>
            <div className="flex items-center justify-between">
               <div className="text-[10px] text-amber-500 font-bold">{t('medium')}</div>
               <div className="text-[10px] font-black">45/100</div>
            </div>
          </div>
        </div>

        <div className="bg-emerald-900 p-4 rounded-3xl shadow-sm space-y-3 text-white">
          <div className="text-emerald-400 font-black text-[10px] uppercase tracking-widest flex items-center gap-1">
             <div className="w-1 h-1 bg-emerald-400 rounded-full" />
             {t('ingredientAlert')}
          </div>
          <p className="text-[11px] font-medium leading-relaxed opacity-90">
            {t('parabenAlert')}
          </p>
          <button className="text-[10px] font-black text-emerald-400 underline underline-offset-4">
             {t('learnMore')}
          </button>
        </div>
      </div>
    </div>
  );
}
