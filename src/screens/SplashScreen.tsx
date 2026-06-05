import { useEffect } from 'react';
import { motion } from 'framer-motion';
import GavelIcon from '../components/GavelIcon';

interface Props { onComplete: () => void; }

export default function SplashScreen({ onComplete }: Props) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 2500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-gavel-bg flex flex-col items-center justify-center z-50">
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div key={i} className="absolute w-1 h-1 rounded-full bg-gavel-cyan/30"
            initial={{ x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 400), y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800), opacity: 0 }}
            animate={{ y: [Math.random() * 800, -100], opacity: [0, 0.6, 0] }}
            transition={{ duration: 3 + Math.random() * 2, repeat: Infinity, delay: Math.random() * 2 }} />
        ))}
      </div>
      <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.8, ease: 'easeOut' }} className="flex flex-col items-center">
        <motion.div animate={{ filter: ['brightness(1) drop-shadow(0 0 10px rgba(0,229,255,0.3))', 'brightness(1.3) drop-shadow(0 0 30px rgba(0,229,255,0.6))', 'brightness(1) drop-shadow(0 0 10px rgba(0,229,255,0.3))'] }}
          transition={{ duration: 2, repeat: Infinity }}>
          <GavelIcon size={120} glowing />
        </motion.div>
      </motion.div>
      <motion.h1 className="font-heading text-6xl mt-6 text-gavel-cyan text-glow-cyan tracking-[0.3em]"
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.6 }}>GAVEL</motion.h1>
      <motion.p className="text-gavel-muted text-sm mt-2 tracking-widest"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 0.5 }}>AI-POWERED ESCROW JUSTICE</motion.p>
      <motion.div className="absolute bottom-20 left-1/2 -translate-x-1/2 w-48 h-0.5 bg-gavel-border rounded-full overflow-hidden"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
        <motion.div className="h-full bg-gavel-cyan rounded-full" initial={{ width: '0%' }} animate={{ width: '100%' }}
          transition={{ delay: 0.8, duration: 1.5, ease: 'easeInOut' }} />
      </motion.div>
    </div>
  );
}
