import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import GavelIcon from '../components/GavelIcon';
import GlowButton from '../components/GlowButton';
import { useStore } from '../store/useStore';
import { requestVerdict } from '../api/gaveljudge';

type VerdictPhase = 'loading' | 'reviewing' | 'progress' | 'reveal';

export default function VerdictScreen() {
  const { dealId } = useParams<{ dealId: string }>();
  const navigate = useNavigate();
  const { deals, setVerdict } = useStore();
  const [phase, setPhase] = useState<VerdictPhase>('loading');
  const [progress, setProgress] = useState(0);
  const [typingText, setTypingText] = useState('');
  const [verdictDecision, setVerdictDecision] = useState<'RELEASE' | 'RETURN' | null>(null);
  const [verdictReasoning, setVerdictReasoning] = useState('');
  const deal = deals.find(d => d.id === dealId);

  useEffect(() => {
    if (deal?.verdict && phase === 'loading') {
      setVerdictDecision(deal.verdict.decision);
      setVerdictReasoning(deal.verdict.reasoning);
      setPhase('reveal');
    }
  }, [deal, phase]);

  useEffect(() => {
    if (phase !== 'reviewing') return;
    const text = 'AI is reviewing your case...';
    let i = 0;
    const interval = setInterval(() => { if (i < text.length) { setTypingText(text.slice(0, i + 1)); i++; } else clearInterval(interval); }, 50);
    return () => clearInterval(interval);
  }, [phase]);

  const startVerdict = useCallback(() => {
    if (!deal || verdictDecision) return;
    const result = requestVerdict(deal.jobDescription, deal.deliveryProof || '');
    setVerdictDecision(result.decision);
    setVerdictReasoning(result.reasoning);
    setPhase('reviewing');
    setTimeout(() => setPhase('progress'), 2000);
    let p = 0;
    const progressInterval = setInterval(() => {
      p += Math.random() * 15 + 5;
      if (p >= 100) {
        p = 100; clearInterval(progressInterval);
        setTimeout(() => {
          setPhase('reveal');
          setVerdict(deal.id, result);
          if (result.decision === 'RELEASE') {
            confetti({ particleCount: 150, spread: 80, origin: { y: 0.4 }, colors: ['#FFD700', '#00FF88', '#00E5FF'] });
            setTimeout(() => {
              confetti({ particleCount: 80, angle: 60, spread: 55, origin: { x: 0 }, colors: ['#FFD700', '#00FF88'] });
              confetti({ particleCount: 80, angle: 120, spread: 55, origin: { x: 1 }, colors: ['#FFD700', '#00FF88'] });
            }, 400);
          }
        }, 500);
      }
      setProgress(Math.min(p, 100));
    }, 300);
  }, [deal, verdictDecision, setVerdict]);

  if (!deal) return <div className="min-h-screen bg-gavel-bg flex items-center justify-center"><p className="text-gavel-muted">Deal not found</p></div>;

  const isRelease = verdictDecision === 'RELEASE';

  return (
    <div className="fixed inset-0 bg-gavel-bg flex flex-col items-center justify-center">
      <AnimatePresence mode="wait">
        {phase === 'loading' && (
          <motion.div key="loading" className="flex flex-col items-center text-center px-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div animate={{ scale: [1, 1.1, 1], filter: ['brightness(1)', 'brightness(1.5)', 'brightness(1)'] }} transition={{ duration: 2, repeat: Infinity }}>
              <GavelIcon size={100} glowing />
            </motion.div>
            <h2 className="font-heading text-3xl tracking-wider mt-6 text-gavel-cyan text-glow-cyan">VERDICT ENGINE</h2>
            <p className="text-gavel-muted text-sm mt-2">Ready to deliver AI justice</p>
            <div className="mt-8 w-full max-w-xs">
              <GlowButton onClick={startVerdict} variant="gold">BEGIN JUDGMENT</GlowButton>
            </div>
          </motion.div>
        )}

        {phase === 'reviewing' && (
          <motion.div key="reviewing" className="flex flex-col items-center text-center px-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div animate={{ scale: [1, 1.2, 1], filter: ['brightness(1) drop-shadow(0 0 10px rgba(255,215,0,0.3))', 'brightness(1.5) drop-shadow(0 0 30px rgba(255,215,0,0.6))', 'brightness(1) drop-shadow(0 0 10px rgba(255,215,0,0.3))'] }}
              transition={{ duration: 1.5, repeat: Infinity }}>
              <GavelIcon size={100} glowing slamming />
            </motion.div>
            <p className="font-heading text-2xl tracking-wider mt-8 text-gavel-gold text-glow-gold">
              {typingText}<motion.span animate={{ opacity: [1, 0] }} transition={{ duration: 0.5, repeat: Infinity }}>|</motion.span>
            </p>
          </motion.div>
        )}

        {phase === 'progress' && (
          <motion.div key="progress" className="flex flex-col items-center text-center px-8 w-full max-w-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 2, repeat: Infinity }}>
              <GavelIcon size={80} glowing />
            </motion.div>
            <p className="font-heading text-xl tracking-wider mt-6 text-gavel-cyan">ANALYZING EVIDENCE...</p>
            <div className="w-full mt-6">
              <div className="h-2 rounded-full bg-gavel-border overflow-hidden">
                <motion.div className="h-full rounded-full bg-gradient-to-r from-gavel-cyan to-gavel-gold" style={{ width: `${progress}%` }} transition={{ duration: 0.3 }} />
              </div>
              <p className="text-gavel-muted text-xs mt-2 text-right">{Math.round(progress)}%</p>
            </div>
          </motion.div>
        )}

        {phase === 'reveal' && verdictDecision && (
          <motion.div key="reveal" className="flex flex-col items-center text-center px-6 w-full max-w-lg" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <motion.div className={`absolute inset-0 ${isRelease ? 'bg-gavel-gold' : 'bg-gavel-red'}`} initial={{ opacity: 0.6 }} animate={{ opacity: 0 }} transition={{ duration: 0.8 }} />
            <motion.div initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', duration: 1, bounce: 0.4 }}>
              <GavelIcon size={80} glowing />
            </motion.div>
            <motion.h1 className={`font-heading text-5xl mt-6 tracking-[0.2em] ${isRelease ? 'text-gavel-green text-glow-green' : 'text-gavel-red text-glow-red'}`}
              initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3, type: 'spring', bounce: 0.5 }}>
              {isRelease ? 'FUNDS RELEASED' : 'FUNDS RETURNED'}
            </motion.h1>
            <motion.p className="text-gavel-gold font-heading text-3xl tracking-wider mt-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
              ${deal.paymentAmount.toLocaleString()} USDT
            </motion.p>
            <motion.div className="w-full mt-6 p-5 rounded-2xl bg-gavel-card border border-gavel-border text-left max-h-40 overflow-y-auto"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}>
              <p className="text-gavel-cyan text-xs tracking-wider mb-2">AI REASONING</p>
              <p className="text-sm text-gavel-muted/80 leading-relaxed">{verdictReasoning}</p>
            </motion.div>
            <motion.div className="w-full mt-6 space-y-3" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }}>
              <GlowButton onClick={() => navigate('/home')} variant={isRelease ? 'green' : 'red'}>BACK TO DASHBOARD</GlowButton>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
