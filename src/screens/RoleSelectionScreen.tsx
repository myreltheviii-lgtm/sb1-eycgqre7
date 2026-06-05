import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Store } from 'lucide-react';
import GlowButton from '../components/GlowButton';
import type { Role } from '../store/useStore';

interface Props { onSelect: (role: Role) => void; }

export default function RoleSelectionScreen({ onSelect }: Props) {
  const [selected, setSelected] = useState<Role | null>(null);

  const roles: { role: Role; icon: typeof ShoppingCart; title: string; description: string; color: string; glow: string }[] = [
    { role: 'buyer', icon: ShoppingCart, title: 'BUYER', description: 'I want to hire someone and protect my payment with escrow.', color: 'border-gavel-cyan text-gavel-cyan', glow: 'border-glow-cyan' },
    { role: 'seller', icon: Store, title: 'SELLER', description: 'I want to deliver work and get paid fairly with AI judgment.', color: 'border-gavel-gold text-gavel-gold', glow: 'border-glow-gold' },
  ];

  return (
    <div className="fixed inset-0 bg-gavel-bg flex flex-col items-center justify-center px-6">
      <motion.h1 className="font-heading text-4xl tracking-wider mb-2" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>CHOOSE YOUR ROLE</motion.h1>
      <motion.p className="text-gavel-muted text-sm mb-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>You can switch roles anytime</motion.p>
      <div className="w-full max-w-sm space-y-4">
        {roles.map(({ role, icon: Icon, title, description, color, glow }, index) => {
          const isSelected = selected === role;
          return (
            <motion.button key={role} onClick={() => setSelected(role)}
              className={`w-full p-6 rounded-2xl border-2 bg-gavel-card text-left transition-all duration-300 ${isSelected ? `${color} ${glow}` : 'border-gavel-border hover:border-gavel-muted'}`}
              initial={{ opacity: 0, x: index === 0 ? -30 : 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + index * 0.15 }} whileTap={{ scale: 0.98 }}>
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-xl ${isSelected ? 'bg-current/10' : 'bg-gavel-border/30'}`}>
                  <Icon size={28} className={isSelected ? 'current' : 'text-gavel-muted'} />
                </div>
                <div>
                  <h3 className="font-heading text-2xl tracking-wider mb-1">{title}</h3>
                  <p className="text-gavel-muted text-sm leading-relaxed">{description}</p>
                </div>
              </div>
              {isSelected && (
                <motion.div className="mt-3 pt-3 border-t border-current/20" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
                  <span className="text-xs font-semibold tracking-wider">SELECTED</span>
                </motion.div>
              )}
            </motion.button>
          );
        })}
      </div>
      <motion.div className="w-full max-w-sm mt-8" initial={{ opacity: 0, y: 20 }} animate={{ opacity: selected ? 1 : 0, y: selected ? 0 : 20 }} transition={{ duration: 0.3 }}>
        <GlowButton onClick={() => selected && onSelect(selected)} variant={selected === 'buyer' ? 'cyan' : 'gold'} disabled={!selected}>
          CONTINUE AS {selected?.toUpperCase() || '...'}
        </GlowButton>
      </motion.div>
    </div>
  );
}
