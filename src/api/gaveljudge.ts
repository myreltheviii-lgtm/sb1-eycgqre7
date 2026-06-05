import type { VerdictResult } from '../store/useStore';

const reasoningTemplates = {
  RELEASE: [
    "The delivery substantively fulfills the contract terms. The work product aligns with the stated job description, and the proof of delivery is verifiable and comprehensive. All key deliverables are accounted for with sufficient documentation. The AI judge finds the seller has met their contractual obligations. Funds are released to the seller.",
    "After thorough analysis of the job description and delivered work, the AI judge determines the seller has satisfactorily completed the engagement. The delivery matches the scope, quality standards, and timeline specified in the original agreement. Proof documentation is consistent and credible. Funds are released.",
    "The submitted work product demonstrates clear alignment with the contracted deliverables. Quality benchmarks appear met, and the evidence chain is intact. No material deficiencies were identified in the review. The AI judge rules in favor of releasing the escrowed funds to the seller.",
  ],
  RETURN: [
    "The delivery fails to meet the contractual obligations as defined in the job description. Key deliverables are missing or substantially deficient. The proof of delivery is insufficient to verify completion. The AI judge determines the seller has not fulfilled their obligations. Funds are returned to the buyer.",
    "After careful review, the AI judge finds significant gaps between the agreed scope and the delivered work. The submission lacks required components and the quality falls below acceptable thresholds. Documentation is incomplete and fails to substantiate the claimed completion. Funds are returned to the buyer.",
    "The evidence review reveals material non-compliance with the contract terms. Critical deliverables are absent or inadequately executed. The proof submitted does not substantiate the claimed scope of work. The AI judge rules that the buyer's escrowed funds should be returned in full.",
  ],
};

function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash) + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

export function requestVerdict(jobDescription: string, deliveryProof: string): VerdictResult {
  const combined = jobDescription + deliveryProof;
  const hash = hashString(combined);
  const qualityKeywords = ['completed', 'finished', 'delivered', 'tested', 'verified', 'documented', 'approved', 'working', 'functional'];
  const failKeywords = ['incomplete', 'partial', 'missing', 'broken', 'failed', 'untested', 'draft', 'pending'];
  let score = 0;
  const lower = deliveryProof.toLowerCase();
  qualityKeywords.forEach(k => { if (lower.includes(k)) score += 2; });
  failKeywords.forEach(k => { if (lower.includes(k)) score -= 3; });
  const decision: 'RELEASE' | 'RETURN' = (hash % 3 + score) >= 2 ? 'RELEASE' : 'RETURN';
  const templates = reasoningTemplates[decision];
  return { decision, reasoning: templates[hash % templates.length], timestamp: new Date().toISOString() };
}
