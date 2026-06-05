import type { DealStatus } from '../store/useStore';

const statusConfig: Record<DealStatus, { label: string; color: string; glow: string }> = {
  PENDING: { label: 'PENDING', color: 'text-gavel-gold bg-gavel-gold/10', glow: 'text-glow-gold' },
  DELIVERED: { label: 'DELIVERED', color: 'text-gavel-cyan bg-gavel-cyan/10', glow: 'text-glow-cyan' },
  VERDICT_PENDING: { label: 'VERDICT PENDING', color: 'text-yellow-300 bg-yellow-300/10', glow: '' },
  CLOSED_RELEASED: { label: 'FUNDS RELEASED', color: 'text-gavel-green bg-gavel-green/10', glow: 'text-glow-green' },
  CLOSED_RETURNED: { label: 'FUNDS RETURNED', color: 'text-gavel-red bg-gavel-red/10', glow: 'text-glow-red' },
};

export default function StatusBadge({ status }: { status: DealStatus }) {
  const config = statusConfig[status];
  return (
    <span className={`px-3 py-1 rounded-full text-xs font-semibold tracking-wider ${config.color} ${config.glow}`}>
      {config.label}
    </span>
  );
}
