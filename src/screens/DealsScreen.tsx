import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, FileText } from 'lucide-react';
import { useStore } from '../store/useStore';
import BottomNav from '../components/BottomNav';
import StatusBadge from '../components/StatusBadge';

export default function DealsScreen() {
  const navigate = useNavigate();
  const { deals } = useStore();

  return (
    <div className="min-h-screen bg-gavel-bg pb-24">
      <div className="px-6 pt-12 pb-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="font-heading text-3xl tracking-wider">DEALS</h1>
          <motion.button onClick={() => navigate('/create-deal')} className="p-3 rounded-xl bg-gavel-cyan/10 border border-gavel-cyan/30 glow-cyan"
            whileTap={{ scale: 0.9 }} whileHover={{ scale: 1.05 }}>
            <Plus size={22} className="text-gavel-cyan" />
          </motion.button>
        </div>
        <div className="flex gap-2 mb-6 overflow-x-auto">
          {['All', 'Active', 'Pending', 'Verdict', 'Closed'].map((tab, i) => (
            <button key={tab} className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap ${i === 0 ? 'bg-gavel-cyan/10 border border-gavel-cyan text-gavel-cyan' : 'bg-gavel-card border border-gavel-border'}`}>{tab}</button>
          ))}
        </div>
        {deals.length === 0 ? (
          <div className="text-center py-20">
            <FileText size={48} className="text-gavel-muted mx-auto mb-4" />
            <p className="text-gavel-muted">No deals yet</p>
            <p className="text-gavel-muted/60 text-sm mt-1">Create your first deal to get started</p>
          </div>
        ) : (
          <div className="space-y-3">
            {deals.map((deal, i) => (
              <motion.button key={deal.id} onClick={() => navigate(`/deal/${deal.id}`)}
                className="w-full p-4 rounded-xl bg-gavel-card border border-gavel-border flex items-center justify-between text-left"
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} whileTap={{ scale: 0.98 }}>
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{deal.jobTitle}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-gavel-muted text-xs">{deal.id}</span>
                    <span className="text-gavel-muted/40 text-xs">|</span>
                    <span className="text-gavel-muted text-xs">{new Date(deal.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 ml-3 flex-shrink-0">
                  <span className="text-gavel-gold font-semibold text-sm">${deal.paymentAmount}</span>
                  <StatusBadge status={deal.status} />
                </div>
              </motion.button>
            ))}
          </div>
        )}
      </div>
      <BottomNav />
    </div>
  );
}
