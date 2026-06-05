import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface GlowButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'cyan' | 'gold' | 'green' | 'red';
  disabled?: boolean;
  className?: string;
  type?: 'button' | 'submit';
}

const variantStyles = {
  cyan: 'bg-gavel-cyan/20 border-gavel-cyan text-gavel-cyan hover:bg-gavel-cyan/30 glow-cyan',
  gold: 'bg-gavel-gold/20 border-gavel-gold text-gavel-gold hover:bg-gavel-gold/30 glow-gold',
  green: 'bg-gavel-green/20 border-gavel-green text-gavel-green hover:bg-gavel-green/30 glow-green',
  red: 'bg-gavel-red/20 border-gavel-red text-gavel-red hover:bg-gavel-red/30 glow-red',
};

export default function GlowButton({ children, onClick, variant = 'cyan', disabled = false, className = '', type = 'button' }: GlowButtonProps) {
  return (
    <motion.button type={type} onClick={onClick} disabled={disabled}
      className={`w-full py-4 rounded-xl border font-heading text-xl tracking-wider transition-all duration-300 ${variantStyles[variant]} ${disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'} ${className}`}
      whileTap={!disabled ? { scale: 0.97 } : {}} whileHover={!disabled ? { scale: 1.01 } : {}}>
      {children}
    </motion.button>
  );
}
