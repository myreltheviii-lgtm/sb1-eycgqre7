import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, FileText, DollarSign, Calendar, FilePen } from 'lucide-react';
import GlowButton from '../components/GlowButton';
import { useStore } from '../store/useStore';

export default function CreateDealScreen() {
  const navigate = useNavigate();
  const { createDeal, balance } = useStore();
  const [jobTitle, setJobTitle] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [paymentAmount, setPaymentAmount] = useState('');
  const [deadline, setDeadline] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const amount = parseFloat(paymentAmount) || 0;
  const canCreate = jobTitle.trim() && jobDescription.trim() && amount > 0 && deadline && amount <= balance;

  const handleCreate = () => {
    if (!canCreate) return;
    setIsCreating(true);
    setTimeout(() => {
      const dealId = createDeal({ jobTitle: jobTitle.trim(), jobDescription: jobDescription.trim(), paymentAmount: amount, deadline });
      navigate(`/deal/${dealId}`);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gavel-bg pb-8">
      <div className="px-6 pt-12 pb-6 flex items-center gap-4">
        <motion.button onClick={() => navigate(-1)} className="p-2 rounded-lg bg-gavel-card border border-gavel-border" whileTap={{ scale: 0.9 }}>
          <ArrowLeft size={20} />
        </motion.button>
        <h1 className="font-heading text-2xl tracking-wider">CREATE DEAL</h1>
      </div>
      <div className="px-6 space-y-5">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <label className="text-gavel-muted text-xs tracking-wider block mb-2">JOB TITLE</label>
          <div className="relative">
            <FileText size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gavel-muted" />
            <input type="text" value={jobTitle} onChange={e => setJobTitle(e.target.value)} placeholder="e.g. Website Redesign"
              className="w-full pl-12 pr-4 py-4 rounded-xl bg-gavel-card border border-gavel-border text-white placeholder:text-gavel-muted/40 focus:outline-none focus:border-gavel-cyan/50 focus:glow-cyan transition-all" />
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <label className="text-gavel-muted text-xs tracking-wider block mb-2">JOB DESCRIPTION</label>
          <div className="relative">
            <FilePen size={18} className="absolute left-4 top-4 text-gavel-muted" />
            <textarea value={jobDescription} onChange={e => setJobDescription(e.target.value)} placeholder="Describe the deliverables, requirements, and scope..." rows={4}
              className="w-full pl-12 pr-4 py-4 rounded-xl bg-gavel-card border border-gavel-border text-white placeholder:text-gavel-muted/40 focus:outline-none focus:border-gavel-cyan/50 focus:glow-cyan transition-all resize-none" />
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <label className="text-gavel-muted text-xs tracking-wider block mb-2">PAYMENT AMOUNT (USDT)</label>
          <div className="relative">
            <DollarSign size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gavel-gold" />
            <input type="number" value={paymentAmount} onChange={e => setPaymentAmount(e.target.value)} placeholder="0.00" min="0" step="0.01"
              className="w-full pl-12 pr-4 py-4 rounded-xl bg-gavel-card border border-gavel-border text-gavel-gold font-semibold placeholder:text-gavel-muted/40 focus:outline-none focus:border-gavel-gold/50 focus:glow-gold transition-all" />
          </div>
          <p className="text-gavel-muted text-xs mt-1">Available: ${balance.toLocaleString()} USDT</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <label className="text-gavel-muted text-xs tracking-wider block mb-2">DEADLINE</label>
          <div className="relative">
            <Calendar size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gavel-muted" />
            <input type="datetime-local" value={deadline} onChange={e => setDeadline(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-xl bg-gavel-card border border-gavel-border text-white focus:outline-none focus:border-gavel-cyan/50 focus:glow-cyan transition-all [color-scheme:dark]" />
          </div>
        </motion.div>
        {amount > 0 && (
          <motion.div className="p-4 rounded-xl bg-gavel-gold/5 border border-gavel-gold/20" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
            <div className="flex items-center justify-between">
              <span className="text-gavel-muted text-sm">Amount to lock</span>
              <span className="text-gavel-gold font-heading text-xl tracking-wider">${amount.toLocaleString()}</span>
            </div>
          </motion.div>
        )}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <GlowButton onClick={handleCreate} variant="gold" disabled={!canCreate || isCreating}>
            {isCreating ? 'CREATING DEAL...' : 'LOCK FUNDS & CREATE DEAL'}
          </GlowButton>
        </motion.div>
      </div>
    </div>
  );
}
