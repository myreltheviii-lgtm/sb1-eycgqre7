import { motion } from 'framer-motion';
import { User, ShoppingCart, Store, Award, BarChart3, Settings, ChevronRight, Moon, Bell, Shield } from 'lucide-react';
import { useStore } from '../store/useStore';
import BottomNav from '../components/BottomNav';

export default function ProfileScreen() {
  const { role, deals, profile } = useStore();
  const wonDeals = deals.filter(d => d.status === 'CLOSED_RELEASED').length;
  const totalDeals = deals.length;
  const winRate = totalDeals > 0 ? Math.round((wonDeals / totalDeals) * 100) : 0;

  const menuItems = [
    { icon: Bell, label: 'Notifications', value: 'On' },
    { icon: Shield, label: 'Security', value: '' },
    { icon: Moon, label: 'Appearance', value: 'Dark' },
    { icon: Settings, label: 'Advanced Settings', value: '' },
  ];

  return (
    <div className="min-h-screen bg-gavel-bg pb-24">
      <div className="px-6 pt-12 pb-6">
        <h1 className="font-heading text-3xl tracking-wider mb-6">PROFILE</h1>
        <motion.div className="p-6 rounded-2xl bg-gavel-card border border-gavel-border mb-6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-4">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center ${role === 'buyer' ? 'bg-gavel-cyan/10 border-2 border-gavel-cyan' : 'bg-gavel-gold/10 border-2 border-gavel-gold'}`}>
              {role === 'buyer' ? <ShoppingCart size={28} className="text-gavel-cyan" /> : <Store size={28} className="text-gavel-gold" />}
            </div>
            <div>
              <h2 className="font-heading text-2xl tracking-wider">{role?.toUpperCase() || 'UNSET'}</h2>
              <div className={`inline-flex items-center gap-1 mt-1 px-3 py-1 rounded-full text-xs font-semibold ${role === 'buyer' ? 'bg-gavel-cyan/10 text-gavel-cyan' : 'bg-gavel-gold/10 text-gavel-gold'}`}>
                <Award size={12} />{role === 'buyer' ? 'Buyer Badge' : 'Seller Badge'}
              </div>
            </div>
          </div>
        </motion.div>
        <div className="grid grid-cols-3 gap-3 mb-6">
          <motion.div className="p-4 rounded-xl bg-gavel-card border border-gavel-border text-center" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <BarChart3 size={18} className="text-gavel-cyan mx-auto mb-2" />
            <p className="font-heading text-2xl tracking-wider text-gavel-cyan">{totalDeals}</p>
            <p className="text-gavel-muted text-[10px] tracking-wider">TOTAL DEALS</p>
          </motion.div>
          <motion.div className="p-4 rounded-xl bg-gavel-card border border-gavel-border text-center" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
            <Award size={18} className="text-gavel-green mx-auto mb-2" />
            <p className="font-heading text-2xl tracking-wider text-gavel-green">{winRate}%</p>
            <p className="text-gavel-muted text-[10px] tracking-wider">WIN RATE</p>
          </motion.div>
          <motion.div className="p-4 rounded-xl bg-gavel-card border border-gavel-border text-center" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <User size={18} className="text-gavel-gold mx-auto mb-2" />
            <p className="font-heading text-2xl tracking-wider text-gavel-gold">{profile?.reputation || 100}</p>
            <p className="text-gavel-muted text-[10px] tracking-wider">REPUTATION</p>
          </motion.div>
        </div>
        <motion.div className="p-4 rounded-xl bg-gavel-card border border-gavel-border mb-6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-gavel-muted text-xs tracking-wider">REPUTATION SCORE</span>
            <span className="text-gavel-gold font-heading text-lg">{profile?.reputation || 100}/100</span>
          </div>
          <div className="h-2 rounded-full bg-gavel-border overflow-hidden">
            <motion.div className="h-full rounded-full bg-gradient-to-r from-gavel-cyan to-gavel-gold" initial={{ width: 0 }} animate={{ width: `${profile?.reputation || 100}%` }} transition={{ duration: 1, delay: 0.5 }} />
          </div>
        </motion.div>
        <div className="space-y-2">
          {menuItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.button key={item.label} className="w-full p-4 rounded-xl bg-gavel-card border border-gavel-border flex items-center justify-between text-left"
                initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.05 }} whileTap={{ scale: 0.98 }}>
                <div className="flex items-center gap-3"><Icon size={20} className="text-gavel-muted" /><span className="text-sm">{item.label}</span></div>
                <div className="flex items-center gap-2">{item.value && <span className="text-gavel-muted text-xs">{item.value}</span>}<ChevronRight size={16} className="text-gavel-muted" /></div>
              </motion.button>
            );
          })}
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
