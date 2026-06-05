import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Upload, FileText } from 'lucide-react';
import GlowButton from '../components/GlowButton';
import { useStore } from '../store/useStore';

export default function SubmitDeliveryScreen() {
  const { dealId } = useParams<{ dealId: string }>();
  const navigate = useNavigate();
  const { deals, submitDelivery } = useStore();
  const [description, setDescription] = useState('');
  const [proof, setProof] = useState('');
  const [proofType, setProofType] = useState<'text' | 'image'>('text');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const deal = deals.find(d => d.id === dealId);

  if (!deal) return <div className="min-h-screen bg-gavel-bg flex items-center justify-center"><p className="text-gavel-muted">Deal not found</p></div>;

  const canSubmit = description.trim() && proof.trim();

  const handleSubmit = () => {
    if (!canSubmit || !dealId) return;
    setIsSubmitting(true);
    setTimeout(() => {
      submitDelivery(dealId, description.trim(), proof.trim());
      navigate(`/verdict/${dealId}`);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gavel-bg pb-8">
      <div className="px-6 pt-12 pb-6 flex items-center gap-4">
        <motion.button onClick={() => navigate(-1)} className="p-2 rounded-lg bg-gavel-card border border-gavel-border" whileTap={{ scale: 0.9 }}><ArrowLeft size={20} /></motion.button>
        <h1 className="font-heading text-2xl tracking-wider">SUBMIT DELIVERY</h1>
      </div>
      <div className="px-6 space-y-5">
        <motion.div className="p-4 rounded-xl bg-gavel-card/50 border border-gavel-border/50" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-gavel-muted text-xs tracking-wider">FOR DEAL</p>
          <p className="font-medium mt-1">{deal.jobTitle}</p>
          <p className="text-gavel-muted text-xs mt-0.5">{deal.id}</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <label className="text-gavel-muted text-xs tracking-wider block mb-2">DELIVERY DESCRIPTION</label>
          <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Describe what was delivered, how it meets the requirements..." rows={4}
            className="w-full p-4 rounded-xl bg-gavel-card border border-gavel-border text-white placeholder:text-gavel-muted/40 focus:outline-none focus:border-gavel-cyan/50 focus:glow-cyan transition-all resize-none" />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <label className="text-gavel-muted text-xs tracking-wider block mb-2">PROOF TYPE</label>
          <div className="flex gap-3">
            <button onClick={() => setProofType('text')} className={`flex-1 py-3 rounded-xl border text-sm font-medium transition-all ${proofType === 'text' ? 'border-gavel-cyan bg-gavel-cyan/10 text-gavel-cyan' : 'border-gavel-border bg-gavel-card text-gavel-muted'}`}>
              <FileText size={16} className="inline mr-2" />Text
            </button>
            <button onClick={() => setProofType('image')} className={`flex-1 py-3 rounded-xl border text-sm font-medium transition-all ${proofType === 'image' ? 'border-gavel-cyan bg-gavel-cyan/10 text-gavel-cyan' : 'border-gavel-border bg-gavel-card text-gavel-muted'}`}>
              <Upload size={16} className="inline mr-2" />Image
            </button>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <label className="text-gavel-muted text-xs tracking-wider block mb-2">{proofType === 'text' ? 'PROOF TEXT' : 'IMAGE URL / DESCRIPTION'}</label>
          {proofType === 'text' ? (
            <textarea value={proof} onChange={e => setProof(e.target.value)} placeholder="Paste evidence, logs, links, or any supporting documentation..." rows={4}
              className="w-full p-4 rounded-xl bg-gavel-card border border-gavel-border text-white placeholder:text-gavel-muted/40 focus:outline-none focus:border-gavel-cyan/50 focus:glow-cyan transition-all resize-none" />
          ) : (
            <div className="p-6 rounded-xl bg-gavel-card border border-gavel-border border-dashed text-center">
              <Upload size={32} className="text-gavel-muted mx-auto mb-2" />
              <textarea value={proof} onChange={e => setProof(e.target.value)} placeholder="Enter image URL or describe the visual proof..." rows={2}
                className="w-full p-2 bg-transparent text-white placeholder:text-gavel-muted/40 focus:outline-none resize-none text-center" />
            </div>
          )}
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <GlowButton onClick={handleSubmit} variant="cyan" disabled={!canSubmit || isSubmitting}>
            {isSubmitting ? 'SUBMITTING...' : 'SUBMIT FOR JUDGMENT'}
          </GlowButton>
        </motion.div>
      </div>
    </div>
  );
}
