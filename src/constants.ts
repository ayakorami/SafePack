/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const COLORS = {
  safe: '#10b981', // green-500
  moderate: '#f59e0b', // amber-500
  high: '#ef4444', // red-500
};

export const MOCKED_TOXIC_DATA = [
  {
    name: 'Bisphenol A (BPA)',
    category: 'Endocrine Disruptor',
    description: 'A chemical used to make certain plastics and epoxy resins.',
    healthEffects: ['Hormonal disruption', 'Reproductive toxicity'],
    riskLevel: 'high',
  },
  {
    name: 'Phthalates',
    category: 'Plasticizer',
    description: 'Chemicals used to make plastics more durable.',
    healthEffects: ['Asthma', 'ADHD', 'Breast cancer risk'],
    riskLevel: 'high',
  },
  {
    name: 'PFAS',
    category: 'Forever Chemicals',
    description: 'Highly persistent chemicals used in non-stick coatings.',
    healthEffects: ['Cancer risk', 'Immune system effects'],
    riskLevel: 'high',
  },
];
