import { useTranslation } from 'react-i18next';
import { User, Languages, Shield, LogOut, ChevronRight, Settings, Bell, Heart, Moon } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export function ProfileSection() {
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  const menuItems = [
    { icon: Bell, label: t('notifications'), value: t('enabled') },
    { icon: Heart, label: t('myFavorites'), value: t('favoriteCount', { count: 12 }) },
    { icon: Shield, label: t('privacy'), value: '' },
    { icon: Moon, label: t('darkMode'), value: t('disabled') },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <h2 className="text-3xl font-black text-stone-800 tracking-tight">{t('profile')}</h2>

      {/* User Info Header */}
      <section className="bg-white rounded-[2.5rem] p-6 shadow-sm border border-stone-50 flex items-center gap-4">
        <div className="w-20 h-20 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 border-4 border-emerald-50 shadow-inner">
           <User size={40} />
        </div>
        <div className="space-y-1">
           <h3 className="text-xl font-black text-stone-800">Nidae ElKhayatii</h3>
           <p className="text-xs font-medium text-stone-400">elkhayatiinidae87@gmail.com</p>
           <div className="bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full text-[10px] font-bold inline-block">
              {t('premiumMember')}
           </div>
        </div>
      </section>

      {/* Language Selection */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 px-2">
           <Languages size={18} className="text-stone-400" />
           <h4 className="text-[10px] font-black uppercase text-stone-400 tracking-widest">{t('appLanguage')}</h4>
        </div>
        <div className="bg-white rounded-[2rem] p-2 shadow-sm border border-stone-50 flex gap-2">
          {['fr', 'ar', 'en'].map((lng) => (
            <button
              key={lng}
              onClick={() => changeLanguage(lng)}
              className={cn(
                "flex-1 py-3 rounded-2xl text-xs font-black uppercase tracking-wider transition-all",
                i18n.language === lng 
                  ? "bg-emerald-600 text-white shadow-lg shadow-emerald-200" 
                  : "text-stone-400 hover:bg-stone-50"
              )}
            >
              {lng}
            </button>
          ))}
        </div>
      </section>

      {/* Menu Options */}
      <section className="space-y-3">
        {menuItems.map((item, i) => (
          <button 
            key={i}
            className="w-full bg-white p-5 rounded-[2rem] shadow-sm border border-stone-50 flex items-center justify-between group hover:bg-stone-50 transition-all"
          >
            <div className="flex items-center gap-4">
               <div className="p-2 bg-stone-50 text-stone-400 rounded-xl group-hover:text-emerald-600 group-hover:bg-emerald-50 transition-colors">
                  <item.icon size={20} />
               </div>
               <span className="font-bold text-stone-700 text-sm">{item.label}</span>
            </div>
            <div className="flex items-center gap-2">
               {item.value && <span className="text-[10px] font-bold text-stone-400">{item.value}</span>}
               <ChevronRight size={16} className="text-stone-300" />
            </div>
          </button>
        ))}
      </section>

      {/* Logout */}
      <button className="w-full py-5 rounded-[2rem] border-2 border-stone-100 text-rose-500 font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-rose-50 hover:border-rose-100 transition-all">
         <LogOut size={18} />
         {t('logout')}
      </button>
      
      <div className="text-center pb-8">
         <p className="text-[10px] font-bold text-stone-300 uppercase tracking-tighter">SafePack AI v1.0.4</p>
      </div>
    </div>
  );
}
