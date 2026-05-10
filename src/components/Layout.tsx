import { ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Home, Camera, History, User, Heart } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '@/src/lib/utils';

interface LayoutProps {
  children: ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function Layout({ children, activeTab, onTabChange }: LayoutProps) {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  const tabs = [
    { id: 'home', icon: Home, label: t('home') },
    { id: 'scanner', icon: Camera, label: t('scanNow') },
    { id: 'history', icon: History, label: t('history') },
    { id: 'favorites', icon: Heart, label: t('favorites') },
    { id: 'profile', icon: User, label: t('profile') },
  ];

  return (
    <div className={cn("min-h-screen bg-stone-50 flex flex-col max-w-md mx-auto shadow-xl relative overflow-hidden", isRtl ? "font-arabic" : "font-sans")} dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Dynamic Header can be added per page if needed */}
      
      <main className="flex-1 overflow-y-auto pb-24 h-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2 }}
            className="p-5"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 w-full max-w-md bg-white/80 backdrop-blur-lg border-t border-stone-100 flex justify-around py-3 px-2 z-50 rounded-t-3xl shadow-lg">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              id={`nav-tab-${tab.id}`}
              onClick={() => onTabChange(tab.id)}
              className={cn(
                "flex flex-col items-center gap-1 transition-all duration-300",
                isActive ? "text-emerald-600 scale-110" : "text-stone-400"
              )}
            >
              <div className={cn(
                "p-2 rounded-2xl transition-colors",
                isActive ? "bg-emerald-50" : "bg-transparent"
              )}>
                <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest">{tab.label}</span>
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="w-1 h-1 bg-emerald-600 rounded-full"
                />
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
