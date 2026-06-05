import { useState, useEffect, useCallback } from 'react';

export type Role = 'buyer' | 'seller';
export type DealStatus = 'PENDING' | 'DELIVERED' | 'VERDICT_PENDING' | 'CLOSED_RELEASED' | 'CLOSED_RETURNED';

export interface Deal {
  id: string;
  jobTitle: string;
  jobDescription: string;
  paymentAmount: number;
  deadline: string;
  createdAt: string;
  status: DealStatus;
  buyerId: string;
  sellerId: string;
  deliveryDescription?: string;
  deliveryProof?: string;
  deliverySubmittedAt?: string;
  verdict?: VerdictResult;
}

export interface VerdictResult {
  decision: 'RELEASE' | 'RETURN';
  reasoning: string;
  timestamp: string;
}

export interface Transaction {
  id: string;
  dealId: string;
  type: 'lock' | 'release' | 'return';
  amount: number;
  timestamp: string;
}

export interface UserProfile {
  role: Role;
  dealCount: number;
  reputation: number;
  joinedAt: string;
}

const STORAGE_KEY = 'gavel_store';

interface StoreState {
  onboarded: boolean;
  role: Role | null;
  deals: Deal[];
  transactions: Transaction[];
  profile: UserProfile | null;
  balance: number;
  lockedFunds: number;
}

function getInitialState(): StoreState {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch { /* ignore */ }
  return {
    onboarded: false,
    role: null,
    deals: [],
    transactions: [],
    profile: null,
    balance: 10000,
    lockedFunds: 0,
  };
}

export function useStore() {
  const [state, setState] = useState<StoreState>(getInitialState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const setOnboarded = useCallback(() => {
    setState(s => ({ ...s, onboarded: true }));
  }, []);

  const setRole = useCallback((role: Role) => {
    setState(s => ({
      ...s,
      role,
      profile: { role, dealCount: s.deals.length, reputation: 100, joinedAt: new Date().toISOString() },
    }));
  }, []);

  const generateDealId = useCallback(() => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let id = 'GVL-';
    for (let i = 0; i < 8; i++) id += chars[Math.floor(Math.random() * chars.length)];
    return id;
  }, []);

  const createDeal = useCallback((deal: Omit<Deal, 'id' | 'createdAt' | 'status' | 'buyerId' | 'sellerId'>) => {
    const id = generateDealId();
    const now = new Date().toISOString();
    const newDeal: Deal = { ...deal, id, createdAt: now, status: 'PENDING', buyerId: 'user_buyer', sellerId: 'user_seller' };
    const tx: Transaction = { id: `tx_${Date.now()}`, dealId: id, type: 'lock', amount: deal.paymentAmount, timestamp: now };
    setState(s => ({
      ...s,
      deals: [newDeal, ...s.deals],
      transactions: [tx, ...s.transactions],
      lockedFunds: s.lockedFunds + deal.paymentAmount,
      balance: s.balance - deal.paymentAmount,
    }));
    return id;
  }, [generateDealId]);

  const submitDelivery = useCallback((dealId: string, description: string, proof: string) => {
    const now = new Date().toISOString();
    setState(s => ({
      ...s,
      deals: s.deals.map(d =>
        d.id === dealId ? { ...d, status: 'VERDICT_PENDING' as DealStatus, deliveryDescription: description, deliveryProof: proof, deliverySubmittedAt: now } : d
      ),
    }));
  }, []);

  const setVerdict = useCallback((dealId: string, verdict: VerdictResult) => {
    setState(s => {
      const deal = s.deals.find(d => d.id === dealId);
      if (!deal) return s;
      const isRelease = verdict.decision === 'RELEASE';
      const tx: Transaction = { id: `tx_${Date.now()}`, dealId, type: isRelease ? 'release' : 'return', amount: deal.paymentAmount, timestamp: verdict.timestamp };
      return {
        ...s,
        deals: s.deals.map(d => d.id === dealId ? { ...d, status: isRelease ? 'CLOSED_RELEASED' as DealStatus : 'CLOSED_RETURNED' as DealStatus, verdict } : d),
        transactions: [tx, ...s.transactions],
        lockedFunds: Math.max(0, s.lockedFunds - deal.paymentAmount),
        balance: isRelease ? s.balance : s.balance + deal.paymentAmount,
      };
    });
  }, []);

  const activeDeals = state.deals.filter(d => d.status !== 'CLOSED_RELEASED' && d.status !== 'CLOSED_RETURNED');
  const pendingVerdicts = state.deals.filter(d => d.status === 'VERDICT_PENDING');
  const releasedFunds = state.transactions.filter(t => t.type === 'release').reduce((sum, t) => sum + t.amount, 0);

  return { ...state, activeDeals, pendingVerdicts, releasedFunds, setOnboarded, setRole, createDeal, submitDelivery, setVerdict };
}
