import { useState, useRef, ChangeEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Camera, Upload, X, ShieldAlert, Sparkles, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';

interface ScannerSectionProps {
  onScanComplete: (imageBase64: string) => void;
}

export function ScannerSection({ onScanComplete }: ScannerSectionProps) {
  const { t } = useTranslation();
  const [preview, setPreview] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setPreview(base64);
        setIsScanning(true);
        // Simulate scan delay
        setTimeout(() => {
          onScanComplete(base64.split(',')[1]);
          setIsScanning(false);
        }, 1500);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-black text-emerald-900 tracking-tight flex items-center justify-center gap-2">
           <Camera size={32} /> {t('scanNow')}
        </h2>
        <p className="text-stone-500 font-medium">{t('placeProduct')}</p>
      </div>

      <div className="relative w-full aspect-square max-w-sm">
        {/* Scanner UI Framework */}
        <div className="absolute inset-0 border-2 border-stone-100 rounded-[3rem] overflow-hidden bg-stone-100 shadow-inner">
          {preview ? (
            <img src={preview} alt="Preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-stone-300 gap-4">
               <Camera size={64} strokeWidth={1} />
               <p className="text-xs font-bold uppercase tracking-widest">{t('readyToScan')}</p>
            </div>
          )}
          
          {/* Scanning Animation */}
          {isScanning && (
            <div className="absolute inset-0 z-20">
               <motion.div 
                 initial={{ top: '0%' }}
                 animate={{ top: '100%' }}
                 transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
                 className="absolute left-0 right-0 h-1 bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,1)]"
               />
               <div className="absolute inset-0 bg-emerald-500/10 backdrop-blur-[2px]" />
               <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white/90 p-4 rounded-3xl shadow-xl flex items-center gap-3">
                    <Loader2 className="animate-spin text-emerald-600" />
                    <span className="font-black text-emerald-900">{t('analyzing')}</span>
                  </div>
               </div>
            </div>
          )}
        </div>

        {/* Framing Corners */}
        <div className="absolute top-8 left-8 w-12 h-12 border-l-4 border-t-4 border-emerald-500 rounded-tl-2xl z-10" />
        <div className="absolute top-8 right-8 w-12 h-12 border-r-4 border-t-4 border-emerald-500 rounded-tr-2xl z-10" />
        <div className="absolute bottom-8 left-8 w-12 h-12 border-l-4 border-b-4 border-emerald-500 rounded-bl-2xl z-10" />
        <div className="absolute bottom-8 right-8 w-12 h-12 border-r-4 border-b-4 border-emerald-500 rounded-br-2xl z-10" />
      </div>

      <div className="flex gap-4 w-full px-4">
        <button 
          onClick={triggerUpload}
          disabled={isScanning}
          className="flex-1 bg-emerald-600 text-white p-6 rounded-[2rem] shadow-xl shadow-emerald-200 flex flex-col items-center gap-2 hover:bg-emerald-700 transition-colors disabled:opacity-50"
        >
          <Camera size={32} />
          <span className="font-black text-xs uppercase">{t('capture')}</span>
        </button>
        
        <button 
          onClick={triggerUpload}
          disabled={isScanning}
          className="flex-1 bg-white text-emerald-600 p-6 rounded-[2rem] shadow-lg border border-emerald-50 flex flex-col items-center gap-2 hover:bg-stone-50 transition-colors disabled:opacity-50"
        >
          <Upload size={32} />
          <span className="font-black text-xs uppercase">{t('import')}</span>
        </button>
      </div>

      <input 
        type="file" 
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept="image/*"
      />

      <div className="p-4 bg-emerald-50 rounded-3xl border border-emerald-100 flex items-center gap-4">
        <div className="p-2 bg-emerald-100 text-emerald-700 rounded-xl">
           <ShieldAlert size={18} />
        </div>
        <div>
           <p className="text-[10px] font-black uppercase text-emerald-800">{t('techName')}</p>
           <p className="text-[11px] text-emerald-700/70 font-medium">{t('techDesc')}</p>
        </div>
      </div>
    </div>
  );
}
