/**
 * Financial Markets Type Definitions for AGS Framework
 *
 * Based on concepts from Asabiyyah conversation analysis:
 * - Triangular arbitrage mechanisms
 * - Group epistemics for collective economic decisions
 * - Social cohesion-based economic modeling
 * - Geometric market analysis using 5-simplex structures
 */

import {
  GovernanceDecision,
  GovernanceContext,
  GeometricProof,
  CitizenInput,
  SovereigntyNode
} from './core';

// ============================================================================
// Market Position and Trading Types
// ============================================================================

export interface MarketPosition {
  readonly id: string;
  readonly asset: string;
  readonly price: number;
  readonly volume: number;
  readonly timestamp: number;
  readonly exchange?: string;
  readonly volatility?: number;
  readonly liquidity?: number;
  readonly bidAskSpread?: number;
  readonly marketCap?: number;
}

export interface ArbitrageOpportunity {
  readonly id: string;
  readonly markets: number[]; // Indices of market positions
  readonly expectedReturn: number; // 0-1
  readonly riskLevel: number; // 0-1
  readonly executionComplexity: number; // 0-1
  readonly socialImpact: number; // -1 to 1
  readonly geometricSignificance: number; // 0-1
  readonly phiCompliance: number; // Golden ratio compliance
}

export interface TriangularArbitrageResult {
  readonly opportunities: ArbitrageOpportunity[];
  readonly socialCohesionImpact: SocialCohesionImpact;
  readonly executionStrategies: ExecutionStrategy[];
  readonly geometricProof: GeometricProof;
  readonly phiCompliance: number;
  readonly axiomaticValidation: AxiomaticValidation;
  readonly timestamp: number;
}

export interface ExecutionStrategy {
  readonly id: string;
  readonly opportunity: ArbitrageOpportunity;
  readonly steps: ExecutionStep[];
  readonly expectedProfit: number;
  readonly riskMitigation: RiskMitigationPlan;
  readonly socialImpactAssessment: SocialImpactAssessment;
  readonly phiOptimization: PhiOptimizationPlan;
}

export interface ExecutionStep {
  readonly stepNumber: number;
  readonly action: 'buy' | 'sell' | 'convert' | 'transfer';
  readonly asset: string;
  readonly amount: number;
  readonly targetPrice: number;
  readonly maxSlippage: number;
  readonly timeoutMs: number;
}

// ============================================================================
// Prediction Markets and Governance
// ============================================================================

export interface PredictionMarket {
  readonly id: string;
  readonly decision: FinancialGovernanceDecision;
  readonly outcomeSpace: OutcomeSpace;
  readonly marketParameters: MarketParameters;
  readonly participationMechanism: AsabiyyahParticipation;
  readonly sovereigntyTokens: SovereigntyToken[];
  readonly consensusRules: GeometricConsensusRules;
  readonly constitutionalValidation: ConstitutionalValidation;
  readonly createdAt: number;
  readonly status: 'active' | 'resolved' | 'cancelled' | 'disputed';
  readonly currentOdds: OutcomeOdds;
  readonly totalVolume: number;
  readonly participants: MarketParticipant[];
}

export interface FinancialGovernanceDecision extends GovernanceDecision {
  readonly economicImpact: EconomicImpactAssessment;
  readonly budgetRequirement: BudgetRequirement;
  readonly marketMechanism: MarketMechanism;
  readonly asabiyyahConsiderations: AsabiyyahConsiderations;
}

export interface MarketParameters {
  readonly liquidityProvisionRatio: number; // Based on phi ratio
  readonly minimumStake: number;
  readonly maximumStake: number;
  readonly tradingFee: number;
  readonly resolutionMechanism: ResolutionMechanism;
  readonly phiWeightingEnabled: boolean;
  readonly minorityProtectionLevel: number; // Golden ratio based
}

export interface SovereigntyToken {
  readonly id: string;
  readonly type: 'voting' | 'staking' | 'governance' | 'arbitrage';
  readonly value: number;
  readonly holder: string;
  readonly issuedAt: number;
  readonly expiresAt?: number;
  readonly restrictions: TokenRestriction[];
  readonly phiWeight: number; // Golden ratio weighting
}

// ============================================================================
// Group Epistemics and Social Cohesion
// ============================================================================

export interface GroupEpistemicsResult {
  readonly asabiyyahIndex: AsabiyyahIndex;
  readonly epistemicConsensus: EpistemicConsensus;
  readonly knowledgeEmergence: KnowledgeEmergencePattern;
  readonly collectiveConfidence: CollectiveConfidence;
  readonly minorityProtection: EpistemicMinorityProtection;
  readonly recommendedDecision: EpistemicDecision;
  readonly socialCapitalMetrics: SocialCapitalMetrics;
  readonly geometricProof: GeometricProof;
}

export interface AsabiyyahIndex {
  readonly score: number; // 0-1, overall social cohesion
  readonly participationRate: number; // 0-1
  readonly consensusLevel: number; // 0-1
  readonly trustLevel: number; // 0-1
  readonly sharedValues: number; // 0-1
  readonly collectiveEfficacy: number; // 0-1
  readonly socialCapital: number; // Composite measure
  readonly groupStrength: number; // Ibn Khaldun's concept
  readonly cohesionTrends: CohesionTrend[];
  readonly timestamp: number;
}

export interface EpistemicConsensus {
  readonly beliefDistribution: BeliefDistribution;
  readonly certaintyLevel: number; // 0-1
  readonly coherenceScore: number; // 0-1
  readonly convergenceTime: number;
  readonly geometricCenter: EpistemicVector;
  readonly minorityDissent: MinorityDissent;
  readonly phiAlignment: number; // Golden ratio alignment
}

export interface KnowledgeEmergencePattern {
  readonly emergenceType: 'linear' | 'exponential' | 'logistic' | 'chaotic';
  readonly emergenceRate: number;
  readonly stabilityMetrics: StabilityMetrics;
  readonly noveltyGeneration: NoveltyMetrics;
  readonly collectiveIntelligence: CollectiveIntelligenceScore;
  readonly wisdomOfCrowds: WisdomOfCrowdsMetrics;
}

export interface SocialCapitalMetrics {
  readonly bonding: number; // Within-group connections
  readonly bridging: number; // Between-group connections
  readonly linking: number; // Hierarchical connections
  readonly networkDensity: number;
  readonly clusteringCoefficient: number;
  readonly centralityMeasures: CentralityMeasures;
  readonly socialEfficiency: number; // Phi-optimized
}

// ============================================================================
// Market Equilibrium and Optimization
// ============================================================================

export interface MarketEquilibrium {
  readonly equilibriumPoint: EquilibriumPoint;
  readonly stabilityAnalysis: StabilityAnalysis;
  readonly socialWelfareMetrics: SocialWelfareMetrics;
  readonly paretoAnalysis: ParetoAnalysis;
  readonly axiomaticValidation: AxiomaticValidation;
  readonly phiCompliance: number;
  readonly convergenceTime: number;
  readonly optimalityProof: OptimalityProof;
}

export interface EquilibriumPoint {
  readonly coordinates: number[]; // Multi-dimensional equilibrium
  readonly prices: Record<string, number>;
  readonly allocations: Record<string, number>;
  readonly welfareLevel: number;
  readonly stabilityIndex: number;
  readonly phiOptimality: number; // Golden ratio optimization
}

export interface SocialWelfareMetrics {
  readonly utilitarian: number; // Sum of utilities
  readonly rawlsian: number; // Maximin principle
  readonly nashian: number; // Nash social welfare
  readonly asabiyyahWeighted: number; // Social cohesion weighted
  readonly giniCoefficient: number; // Inequality measure
  readonly phiDistribution: number; // Golden ratio distribution
}

export interface ParetoAnalysis {
  readonly paretoFrontier: ParetoPoint[];
  readonly currentEfficiency: number; // 0-1
  readonly improvementOpportunities: ImprovementOpportunity[];
  readonly tradeoffAnalysis: TradeoffAnalysis;
  readonly minorityWelfare: MinorityWelfareAnalysis;
  readonly asabiyyahOptimization: AsabiyyahOptimization;
}

// ============================================================================
// Financial Validation and Governance
// ============================================================================

export interface MarketValidation {
  readonly valid: boolean;
  readonly economicAxiomValidation: EconomicAxiomValidation;
  readonly marketImpactAnalysis: MarketImpactAnalysis;
  readonly socialAcceptance: SocialAcceptanceMetrics;
  readonly constitutionalCompliance: ConstitutionalValidation;
  readonly riskAssessment: PhiWeightedRiskAssessment;
  readonly geometricValidation: GeometricValidation;
  readonly confidence: number;
  readonly recommendations: ValidationRecommendation[];
}

export interface EconomicAxiomValidation {
  readonly valid: boolean;
  readonly axiomResults: EconomicAxiomResult[];
  readonly consistency: number; // 0-1
  readonly violations: EconomicViolation[];
  readonly confidence: number;
  readonly phiCompliance: number;
}

export interface MarketImpactAnalysis {
  readonly priceImpact: PriceImpactAssessment;
  readonly liquidityImpact: LiquidityImpactAssessment;
  readonly volatilityImpact: VolatilityImpactAssessment;
  readonly systemicRisk: SystemicRiskAssessment;
  readonly socialWelfareImpact: SocialWelfareImpact;
  readonly asabiyyahImpact: AsabiyyahImpactAssessment;
  readonly confidence: number;
}

export interface SocialAcceptanceMetrics {
  readonly index: number; // 0-1, overall acceptance
  readonly stakeholderSupport: StakeholderSupport[];
  readonly oppositionStrength: number; // 0-1
  readonly asabiyyahAlignment: number; // Social cohesion alignment
  readonly culturalCompatibility: number; // 0-1
  readonly legitimacyPerception: number; // 0-1
  readonly trustInMechanism: number; // 0-1
}

// ============================================================================
// Supporting Types and Interfaces
// ============================================================================

export interface OutcomeSpace {
  readonly dimensions: string[];
  readonly vertices: OutcomeVertex[];
  readonly simplicialComplex: SimplicialComplex;
  readonly geometricCenter: GeometricPoint;
  readonly phiOptimalRegion: PhiOptimalRegion;
}

export interface OutcomeVertex {
  readonly id: number;
  readonly dimension: string;
  readonly weight: number;
  readonly phiAdjustment: number;
  readonly coordinates: number[];
}

export interface AsabiyyahParticipation {
  readonly cohesionRequirement: number; // Minimum Asabiyyah score
  readonly weightingMethod: 'linear' | 'exponential' | 'phi-based';
  readonly socialCapitalMultiplier: number;
  readonly groupMembershipBonus: number;
  readonly trustNetworkInfluence: number;
}

export interface GeometricConsensusRules {
  readonly consensusThreshold: number; // Phi-based
  readonly minorityProtectionLevel: number; // Golden ratio
  readonly convergenceCriteria: ConvergenceCriteria;
  readonly geometricMethod: 'centroid' | 'phi-weighted' | 'simplex-based';
  readonly axiomaticRequirements: string[];
}

export interface BeliefDistribution {
  readonly beliefs: Record<string, number>;
  readonly uncertainty: number;
  readonly polarization: number;
  readonly consensus: number;
  readonly diversityIndex: number;
}

export interface EpistemicVector {
  readonly dimensions: number;
  readonly coordinates: number[];
  readonly certainty: number;
  readonly coherence: number;
  readonly influence: number;
}

export interface MinorityDissent {
  readonly dissenterCount: number;
  readonly dissenterStrength: number;
  readonly dissenterCoherence: number;
  readonly protectionLevel: number; // Phi-based
  readonly voiceAmplification: number;
}

export interface EconomicConstraint {
  readonly type: 'budget' | 'regulatory' | 'social' | 'environmental' | 'temporal';
  readonly value: number;
  readonly weight: number;
  readonly enforceability: number; // 0-1
  readonly phiAdjustment: number;
}

export interface BudgetRequirement {
  readonly totalCost: number;
  readonly fundingSources: FundingSource[];
  readonly timeline: BudgetTimeline;
  readonly contingencyFactor: number;
  readonly socialCostBenefit: SocialCostBenefit;
}

export interface MarketMechanism {
  readonly type: 'auction' | 'market-maker' | 'prediction' | 'arbitrage' | 'consensus';
  readonly parameters: Record<string, any>;
  readonly phiOptimization: boolean;
  readonly asabiyyahWeighting: boolean;
  readonly minorityProtection: boolean;
}

export interface AsabiyyahConsiderations {
  readonly groupCohesionImpact: number; // -1 to 1
  readonly socialCapitalEffect: number; // -1 to 1
  readonly traditionAlignment: number; // -1 to 1
  readonly collectiveWelfare: number; // -1 to 1
  readonly intergenerationalImpact: number; // -1 to 1
}

export interface CohesionTrend {
  readonly timestamp: number;
  readonly cohesionLevel: number;
  readonly participationRate: number;
  readonly trustMetrics: TrustMetrics;
  readonly sharedValueAlignment: number;
}

export interface CollectiveConfidence {
  readonly overallConfidence: number; // 0-1
  readonly expertConsensus: number; // 0-1
  readonly crowdWisdom: number; // 0-1
  readonly asabiyyahAdjusted: number; // Social cohesion adjusted
  readonly uncertaintyBounds: UncertaintyBounds;
  readonly confidenceDistribution: ConfidenceDistribution;
}

export interface EpistemicMinorityProtection {
  readonly protectionLevel: number; // Phi-based
  readonly voiceAmplification: number;
  readonly dissenterRights: DissenterRights;
  readonly alternativeChannels: AlternativeChannel[];
  readonly appeals: AppealMechanism[];
}

export interface EpistemicDecision {
  readonly recommendation: string;
  readonly confidence: number;
  readonly reasoning: string[];
  readonly minorityAlternatives: string[];
  readonly implementationStrategy: ImplementationStrategy;
  readonly asabiyyahAlignment: number;
}

// Additional supporting interfaces would continue...
// This demonstrates the comprehensive type system for financial markets within AGS