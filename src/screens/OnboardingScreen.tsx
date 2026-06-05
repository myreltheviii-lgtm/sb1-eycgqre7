import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Gavel, Lock } from 'lucide-react';
import GlowButton from '../components/GlowButton';

interface Props { onComplete: () => void; }

const slides = [
  { icon: Shield, title: 'Never get scammed again', description: 'Your funds are locked in escrow until the job is done right. No more trusting strangers with your money.', color: 'text-gavel-cyan', bg: 'bg-gavel-cyan/10' },
  { icon: Gavel, title: 'AI judges every deal', description: 'Our AI verdict engine reviews deliverables objectively. Fair, impartial, and instant justice for every transaction.', color: 'text-gavel-gold', bg: 'bg-gavel-gold/10' },
  { icon: Lock, title: 'Your money. Your rules.', description: 'Full transparency on every deal. Track funds, view verdicts, and control your transactions with complete confidence.', color: 'text-gavel-green', bg: 'bg-gavel-green/10' },
];

export default function OnboardingScreen({ onComplete }: Props) {
  const [current, setCurrent] = useState(0);
  const handleNext = () => { if (current < slides.length - 1) setCurrent(current + 1); else onComplete(); };
  const slide = slides[current];
  const Icon = slide.icon;

  return (
    <div className="fixed inset-0 bg-gavel-bg flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-8">
        <AnimatePresence mode="wait">
          <motion.div key={current} initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} transition={{ duration: 0.3 }}
            className="flex flex-col items-center text-center">
            <motion.div className={`w-32 h-32 rounded-full ${slide.bg} flex items-center justify-center mb-8 relative`}
              animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 2, repeat: Infinity }}>
              {current === 0 && Array.from({ length: 8 }).map((_, i) => (
                <motion.div key={i} className="absolute w-1 h-1 rounded-full bg-gavel-cyan/50"
                  animate={{ x: [0, Math.cos((i / 8) * Math.PI * 2) * 60], y: [0, Math.sin((i / 8) * Math.PI * 2) * 60], opacity: [0.8, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }} />
              ))}
              <motion.div animate={current === 1 ? { rotate: [-30, 0, 2, 0] } : { scale: [1, 1.15, 1] }}
                transition={current === 1 ? { duration: 0.8, repeat: Infinity, repeatDelay: 1.5 } : { duration: 1.5, repeat: Infinity }}>
                <Icon size={56} className={slide.color} />
              </motion.div>
            </motion.div>
            <h2 className="font-heading text-4xl tracking-wider mb-4">{slide.title}</h2>
            <p className="text-gavel-muted text-base leading-relaxed max-w-sm">{slide.description}</p>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="px-8 pb-12">
        <div className="flex items-center justify-center gap-3 mb-8">
          {slides.map((_, i) => (
            <motion.div key={i} className={`h-2 rounded-full transition-all duration-300 ${i === current ? 'w-8 bg-gavel-cyan' : 'w-2 bg-gavel-border'}`} layout />
          ))}
        </div>
        <GlowButton onClick={handleNext} variant={current === slides.length - 1 ? 'gold' : 'cyan'}>
          {current === slides.length - 1 ? 'GET STARTED' : 'NEXT'}
        </GlowButton>
      </div>
    </div>
  );
}
