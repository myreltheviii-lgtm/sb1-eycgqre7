import { motion } from 'framer-motion';

interface GavelIconProps {
  size?: number;
  glowing?: boolean;
  slamming?: boolean;
  className?: string;
}

export default function GavelIcon({ size = 80, glowing = false, slamming = false, className = '' }: GavelIconProps) {
  return (
    <motion.svg width={size} height={size} viewBox="0 0 100 100" className={className}
      animate={slamming ? { rotate: [-30, 0, 2, 0], y: [-20, 0, -2, 0] } : {}}
      transition={slamming ? { duration: 0.6, ease: 'easeOut' } : {}}>
      {glowing && (
        <circle cx="50" cy="50" r="45" fill="none" stroke="#00E5FF" strokeWidth="0.5" opacity="0.3">
          <animate attributeName="r" values="40;48;40" dur="2s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.1;0.4;0.1" dur="2s" repeatCount="indefinite" />
        </circle>
      )}
      <rect x="45" y="15" width="10" height="45" rx="4" fill="#FFD700" />
      <rect x="32" y="55" width="36" height="12" rx="5" fill="#FFD700" />
      <rect x="28" y="67" width="44" height="8" rx="4" fill="#FFD700" />
      {glowing && (
        <circle cx="50" cy="13" r="5" fill="#00E5FF" opacity="0.7">
          <animate attributeName="opacity" values="0.4;0.9;0.4" dur="1.5s" repeatCount="indefinite" />
          <animate attributeName="r" values="4;6;4" dur="1.5s" repeatCount="indefinite" />
        </circle>
      )}
    </motion.svg>
  );
}
