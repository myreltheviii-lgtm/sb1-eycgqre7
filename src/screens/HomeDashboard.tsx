import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Plus, FileText, Clock, DollarSign, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { useStore } from '../store/useStore';
import BottomNav from '../components/BottomNav';
import StatusBadge from '../components/StatusBadge';

export default function HomeDashboard() {
  const navigate = useNavigate();
  const { activeDeals, lockedFunds, pendingVerdicts, deals, transactions, role, balance } = useStore();
  const stats = [
    { label: 'Active Deals', value: activeDeals.length, icon: FileText, color: 'text-gavel-cyan' },
    { label: 'Locked Funds', value: `$${lockedFunds.toLocaleString()}`, icon: DollarSign, color: 'text-gavel-gold' },
    { label: 'Pending Verdicts', value: pendingVerdicts.length, icon: Clock, color: 'text-yellow-300' },
  ];

  return (
    <div className="min-h-screen bg-gavel-bg pb-24">
      <div className="px-6 pt-12 pb-6">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-gavel-muted text-sm">Welcome back</p>
            <h1 className="font-heading text-3xl tracking-wider">{role === 'buyer' ? 'BUYER' : 'SELLER'} DASHBOARD</h1>
          </div>
          <motion.button onClick={() => navigate('/create-deal')} className="p-4 rounded-xl bg-gavel-cyan/10 border border-gavel-cyan/30 glow-cyan"
            whileTap={{ scale: 0.9 }} whileHover={{ scale: 1.05 }}>
            <Plus size={24} className="text-gavel-cyan" />
          </motion.button>
        </div>

        <motion.div className="p-6 rounded-2xl bg-gavel-card border border-gavel-border mb-6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-gavel-muted text-sm mb-1">Available Balance</p>
          <p className="font-heading text-4xl text-gavel-gold text-glow-gold tracking-wider">${balance.toLocaleString()}</p>
          <div className="flex items-center gap-2 mt-2">
            <span className="text-gavel-muted text-xs">USDT</span>
            <span className="text-gavel-gold/60 text-xs">|</span>
            <span className="text-gavel-gold/60 text-xs">${lockedFunds.toLocaleString()} locked</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-3 gap-3 mb-8">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div key={stat.label} className="p-4 rounded-xl bg-gavel-card border border-gavel-border text-center"
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                <Icon size={20} className={`${stat.color} mx-auto mb-2`} />
                <p className={`font-heading text-2xl tracking-wider ${stat.color}`}>{stat.value}</p>
                <p className="text-gavel-muted text-[10px] tracking-wider mt-1">{stat.label.toUpperCase()}</p>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="px-6">
        <h2 className="font-heading text-xl tracking-wider mb-4">RECENT ACTIVITY</h2>
        {deals.length === 0 ? (
          <div className="text-center py-12">
            <FileText size={40} className="text-gavel-muted mx-auto mb-3" />
            <p className="text-gavel-muted">No deals yet</p>
            <p className="text-gavel-muted/60 text-sm mt-1">Create your first deal to get started</p>
          </div>
        ) : (
          <div className="space-y-3">
            {deals.slice(0, 5).map((deal, i) => (
              <motion.button key={deal.id} onClick={() => navigate(`/deal/${deal.id}`)}
                className="w-full p-4 rounded-xl bg-gavel-card border border-gavel-border flex items-center justify-between text-left"
                initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }} whileTap={{ scale: 0.98 }}>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{deal.jobTitle}</p>
                  <p className="text-gavel-muted text-xs mt-1">{deal.id}</p>
                </div>
                <div className="flex items-center gap-3 ml-3">
                  <span className="text-gavel-gold font-semibold text-sm">${deal.paymentAmount}</span>
                  <StatusBadge status={deal.status} />
                </div>
              </motion.button>
            ))}
          </div>
        )}

        {transactions.length > 0 && (
          <>
            <h2 className="font-heading text-xl tracking-wider mt-8 mb-4">TRANSACTIONS</h2>
            <div className="space-y-2">
              {transactions.slice(0, 5).map((tx, i) => (
                <motion.div key={tx.id} className="p-3 rounded-lg bg-gavel-card/50 border border-gavel-border/50 flex items-center justify-between"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 + i * 0.05 }}>
                  <div className="flex items-center gap-3">
                    {tx.type === 'lock' ? <ArrowDownRight size={16} className="text-gavel-gold" /> : tx.type === 'release' ? <ArrowUpRight size={16} className="text-gavel-green" /> : <ArrowDownRight size={16} className="text-gavel-red" />}
                    <div>
                      <p className="text-xs font-medium capitalize">{tx.type} Funds</p>
                      <p className="text-gavel-muted text-[10px]">{tx.dealId}</p>
                    </div>
                  </div>
                  <span className={`font-semibold text-sm ${tx.type === 'lock' ? 'text-gavel-gold' : tx.type === 'release' ? 'text-gavel-green' : 'text-gavel-red'}`}>
                    {tx.type === 'lock' ? '-' : '+'}${tx.amount}
                  </span>
                </motion.div>
              ))}
            </div>
          </>
        )}
      </div>
      <BottomNav />
    </div>
  );
}
