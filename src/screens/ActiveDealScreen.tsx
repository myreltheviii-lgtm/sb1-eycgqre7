import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, Copy, ChevronRight } from 'lucide-react';
import { useStore } from '../store/useStore';
import StatusBadge from '../components/StatusBadge';
import GlowButton from '../components/GlowButton';

export default function ActiveDealScreen() {
  const { dealId } = useParams<{ dealId: string }>();
  const navigate = useNavigate();
  const { deals, role } = useStore();
  const [copied, setCopied] = useState(false);
  const [timeLeft, setTimeLeft] = useState('');
  const deal = deals.find(d => d.id === dealId);

  useEffect(() => {
    if (!deal) return;
    const interval = setInterval(() => {
      const diff = new Date(deal.deadline).getTime() - Date.now();
      if (diff <= 0) { setTimeLeft('EXPIRED'); } else {
        const h = Math.floor(diff / 3600000), m = Math.floor((diff % 3600000) / 60000), s = Math.floor((diff % 60000) / 1000);
        setTimeLeft(`${h}h ${m}m ${s}s`);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [deal]);

  if (!deal) return <div className="min-h-screen bg-gavel-bg flex items-center justify-center"><p className="text-gavel-muted">Deal not found</p></div>;

  const isSeller = role === 'seller';
  const canSubmitDelivery = isSeller && deal.status === 'PENDING';
  const hasVerdict = deal.status === 'CLOSED_RELEASED' || deal.status === 'CLOSED_RETURNED';

  return (
    <div className="min-h-screen bg-gavel-bg pb-8">
      <div className="px-6 pt-12 pb-4 flex items-center gap-4">
        <motion.button onClick={() => navigate(-1)} className="p-2 rounded-lg bg-gavel-card border border-gavel-border" whileTap={{ scale: 0.9 }}><ArrowLeft size={20} /></motion.button>
        <h1 className="font-heading text-2xl tracking-wider">DEAL DETAILS</h1>
      </div>
      <div className="px-6 space-y-4">
        <motion.div className="p-5 rounded-2xl bg-gavel-card border border-gavel-border" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center justify-between mb-3">
            <span className="text-gavel-muted text-xs tracking-wider">DEAL ID</span>
            <StatusBadge status={deal.status} />
          </div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-lg text-gavel-cyan tracking-widest">{deal.id}</span>
            <motion.button onClick={() => { navigator.clipboard.writeText(deal.id); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
              className="p-1.5 rounded-lg bg-gavel-cyan/10" whileTap={{ scale: 0.9 }}>
              <Copy size={14} className="text-gavel-cyan" />
            </motion.button>
            {copied && <span className="text-gavel-cyan text-xs">Copied!</span>}
          </div>
        </motion.div>

        {!hasVerdict && (
          <motion.div className="p-4 rounded-xl bg-gavel-card border border-gavel-border flex items-center gap-3" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Clock size={20} className="text-gavel-gold" />
            <div className="flex-1">
              <p className="text-gavel-muted text-xs tracking-wider">TIME REMAINING</p>
              <p className="font-heading text-xl tracking-wider text-gavel-gold">{timeLeft}</p>
            </div>
          </motion.div>
        )}

        <motion.div className="p-5 rounded-2xl bg-gavel-card border border-gavel-border space-y-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <div><p className="text-gavel-muted text-xs tracking-wider mb-1">JOB TITLE</p><p className="font-medium">{deal.jobTitle}</p></div>
          <div><p className="text-gavel-muted text-xs tracking-wider mb-1">DESCRIPTION</p><p className="text-sm text-gavel-muted/80 leading-relaxed">{deal.jobDescription}</p></div>
          <div className="flex items-center justify-between pt-2 border-t border-gavel-border">
            <span className="text-gavel-muted text-sm">Payment</span>
            <span className="text-gavel-gold font-heading text-2xl tracking-wider">${deal.paymentAmount.toLocaleString()}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gavel-muted text-sm">Created</span>
            <span className="text-sm">{new Date(deal.createdAt).toLocaleDateString()}</span>
          </div>
        </motion.div>

        {deal.deliveryDescription && (
          <motion.div className="p-5 rounded-2xl bg-gavel-card border border-gavel-border space-y-3" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <p className="text-gavel-cyan text-xs tracking-wider">DELIVERY SUBMITTED</p>
            <p className="text-sm leading-relaxed">{deal.deliveryDescription}</p>
            {deal.deliveryProof && (
              <div className="p-3 rounded-lg bg-gavel-bg border border-gavel-border">
                <p className="text-gavel-muted text-xs tracking-wider mb-1">PROOF</p>
                <p className="text-sm">{deal.deliveryProof}</p>
              </div>
            )}
            <p className="text-gavel-muted text-xs">Submitted: {deal.deliverySubmittedAt ? new Date(deal.deliverySubmittedAt).toLocaleString() : 'N/A'}</p>
          </motion.div>
        )}

        {deal.verdict && hasVerdict && (
          <motion.button onClick={() => navigate(`/verdict/${deal.id}`)} className="w-full p-4 rounded-xl bg-gavel-card border border-gavel-border flex items-center justify-between"
            whileTap={{ scale: 0.98 }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className={`font-heading text-lg tracking-wider ${deal.verdict.decision === 'RELEASE' ? 'text-gavel-green' : 'text-gavel-red'}`}>VIEW VERDICT</span>
            <ChevronRight size={20} className="text-gavel-muted" />
          </motion.button>
        )}

        {canSubmitDelivery && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <GlowButton onClick={() => navigate(`/submit-delivery/${deal.id}`)} variant="cyan">SUBMIT DELIVERY</GlowButton>
          </motion.div>
        )}
        {deal.status === 'VERDICT_PENDING' && !deal.verdict && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <GlowButton onClick={() => navigate(`/verdict/${deal.id}`)} variant="gold">REQUEST AI VERDICT</GlowButton>
          </motion.div>
        )}
      </div>
    </div>
  );
}
