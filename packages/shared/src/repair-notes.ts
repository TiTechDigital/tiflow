import type { RepairProposal } from "./schemas.js";

export interface BilingualRepairNote {
  summaryIt: string;
  summaryEn: string;
}

/**
 * Formats plain-language Italian & English repair notes for humans (SMEs and accountants).
 */
export function formatRepairNote(params: {
  proposal: RepairProposal;
  applied: boolean;
  verifiedOnCount: number;
  oldSelector: string;
}): BilingualRepairNote {
  const { proposal, applied, verifiedOnCount, oldSelector } = params;
  const conf = proposal.confidence.toFixed(2);

  if (applied) {
    return {
      summaryIt: `${proposal.explanationIt} Nuovo selettore (${proposal.newSelector}) verificato in sandbox su ${verifiedOnCount} documenti (confidenza ${conf}) e applicato automaticamente.`,
      summaryEn: `${proposal.explanationEn} New selector (${proposal.newSelector}) verified in sandbox on ${verifiedOnCount} documents (confidence ${conf}) and applied automatically.`,
    };
  }

  return {
    summaryIt: `Robot messo in pausa per sicurezza. Il selettore precedente (${oldSelector}) non funziona più. Proposta AI (${proposal.newSelector}, confidenza ${conf}): ${proposal.explanationIt}`,
    summaryEn: `Robot paused for safety. Previous selector (${oldSelector}) no longer works. AI proposal (${proposal.newSelector}, confidence ${conf}): ${proposal.explanationEn}`,
  };
}
