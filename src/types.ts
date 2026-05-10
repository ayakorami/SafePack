/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum RiskLevel {
  SAFE = 'safe',
  MODERATE = 'moderate',
  HIGH = 'high',
}

export interface ToxicSubstance {
  name: string;
  category: string;
  description: string;
  healthEffects: string[];
  riskLevel: RiskLevel;
}

export interface ScanResult {
  id: string;
  timestamp: number;
  productName: string;
  image?: string;
  safetyScore: number; // 0-100
  riskLevel: RiskLevel;
  substancesFound: ToxicSubstance[];
  explanation: string;
  alternatives: string[];
  packagingCondition?: {
    degradationRisk: number; // 0-100
    findings: string[];
  };
}

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  language: 'fr' | 'ar' | 'en';
  scanHistory: string[]; // IDs of ScanResult
}
