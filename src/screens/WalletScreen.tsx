import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDownRight, Wallet as WalletIcon, Lock, TrendingUp } from 'lucide-react';
import { useStore } from '../store/useStore';
import BottomNav from '../components/BottomNav';

export default function WalletScreen() {
  const { balance, lockedFunds, releasedFunds, transactions } = useStore();

  return (
    <div className="min-h-screen bg-gavel-bg pb-24">
      <div className="px-6 pt-12 pb-6">
        <h1 className="font-heading text-3xl tracking-wider mb-6">WALLET</h1>
        <motion.div className="p-6 rounded-2xl bg-gradient-to-br from-gavel-card to-gavel-bg border border-gavel-gold/20 mb-6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-2 mb-2">
            <WalletIcon size={18} className="text-gavel-gold" />
            <span className="text-gavel-muted text-sm">Total Balance</span>
          </div>
          <p className="font-heading text-5xl text-gavel-gold text-glow-gold tracking-wider">${balance.toLocaleString()}</p>
          <p className="text-gavel-muted text-xs mt-1">USDT</p>
        </motion.div>
        <div className="grid grid-cols-2 gap-3 mb-8">
          <motion.div className="p-4 rounded-xl bg-gavel-card border border-gavel-border" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <div className="flex items-center gap-2 mb-2"><Lock size={16} className="text-gavel-gold" /><span className="text-gavel-muted text-xs">Locked</span></div>
            <p className="font-heading text-2xl text-gavel-gold tracking-wider">${lockedFunds.toLocaleString()}</p>
          </motion.div>
          <motion.div className="p-4 rounded-xl bg-gavel-card border border-gavel-border" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <div className="flex items-center gap-2 mb-2"><TrendingUp size={16} className="text-gavel-green" /><span className="text-gavel-muted text-xs">Released</span></div>
            <p className="font-heading text-2xl text-gavel-green tracking-wider">${releasedFunds.toLocaleString()}</p>
          </motion.div>
        </div>
        <h2 className="font-heading text-xl tracking-wider mb-4">TRANSACTION HISTORY</h2>
        {transactions.length === 0 ? (
          <div className="text-center py-12"><WalletIcon size={40} className="text-gavel-muted mx-auto mb-3" /><p className="text-gavel-muted">No transactions yet</p></div>
        ) : (
          <div className="space-y-2">
            {transactions.map((tx, i) => {
              const isPositive = tx.type === 'release' || tx.type === 'return';
              return (
                <motion.div key={tx.id} className="p-4 rounded-xl bg-gavel-card border border-gavel-border flex items-center gap-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }}>
                  <div className={`p-2 rounded-lg ${isPositive ? 'bg-gavel-green/10' : 'bg-gavel-gold/10'}`}>
                    {isPositive ? <ArrowUpRight size={18} className={tx.type === 'release' ? 'text-gavel-green' : 'text-gavel-red'} /> : <ArrowDownRight size={18} className="text-gavel-gold" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium capitalize">{tx.type} Funds</p>
                    <p className="text-gavel-muted text-xs">{tx.dealId}</p>
                  </div>
                  <div className="text-right">
                    <p className={`font-semibold text-sm ${tx.type === 'lock' ? 'text-gavel-gold' : tx.type === 'release' ? 'text-gavel-green' : 'text-gavel-red'}`}>
                      {tx.type === 'lock' ? '-' : '+'}${tx.amount}
                    </p>
                    <p className="text-gavel-muted text-[10px]">{new Date(tx.timestamp).toLocaleDateString()}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
      <BottomNav />
    </div>
  );
}
