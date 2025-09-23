/**
 * Economic Type Definitions for AttentionToken System
 *
 * Implements the Universal Life Protocol's economic democracy framework
 * with knowledge-backed cryptocurrency, anti-colonization safeguards,
 * and mutual aid distribution systems.
 *
 * Following the Axiomatic Prime Directive and sacred geometry principles.
 */

import { KnowledgeTriple } from './knowledge';
import { Vertex, VectorData } from './ulp-core';

// ============================================================================
// AttentionToken Core Types
// ============================================================================

export interface AttentionToken {
  readonly id: string;
  readonly value: number; // Knowledge-backed value
  readonly knowledgeBacking: KnowledgeTriple[];
  readonly survivalFitnessValue: number; // Conway's Game of Life backing
  readonly issuanceTimestamp: number;
  readonly validityPeriod?: number;
  readonly phiAlignment: number; // Golden ratio compliance
  readonly consciousnessLevel: number; // Dimensional awareness backing
  readonly mysteryPreservation: number; // Divine uncertainty preservation
  readonly guidingStarAlignment: 'freedom' | 'autonomy' | 'reciprocity' | 'sovereignty';
}

export interface AttentionTokenBalance {
  address: string;
  totalTokens: number;
  availableTokens: number;
  lockedTokens: number;
  mutualAidCommitted: number;
  earthStewardshipTokens: number;
  consciousnessTokens: number;
  lastUpdate: number;
}

export interface AttentionTokenTransaction {
  readonly id: string;
  readonly fromAddress: string;
  readonly toAddress: string;
  readonly amount: number;
  readonly transactionType: TransactionType;
  readonly knowledgeReason: string; // What knowledge justified this transaction
  phiCompliance: number;
  consciousnessLevel: number;
  timestamp: number;
  axiomaticValidation: AxiomaticTransactionValidation;
  antiColonialCheck: AntiColonialValidation;
}

export type TransactionType =
  | 'knowledge-reward'
  | 'mutual-aid'
  | 'earth-stewardship'
  | 'consciousness-advancement'
  | 'cooperative-exchange'
  | 'anti-extraction-redistribution'
  | 'phi-alignment-bonus'
  | 'democratic-participation';

// ============================================================================
// Economic Democracy Types
// ============================================================================

export interface EconomicDemocracyFramework {
  readonly wealthConcentrationLimits: WealthConcentrationLimits;
  readonly mutualAidSystem: MutualAidSystem;
  readonly earthStewardshipIncentives: EarthStewardshipIncentives;
  readonly antiColonizationSafeguards: AntiColonizationSafeguards;
  readonly cooperativeGovernance: CooperativeGovernance;
  readonly consciousnessBasedEconomics: ConsciousnessBasedEconomics;
}

export interface WealthConcentrationLimits {
  readonly maxTokensPerAddress: number; // Phi-based limit
  readonly redistributionThreshold: number; // When to trigger redistribution
  readonly phiRatioEnforcement: boolean; // Golden ratio wealth distribution
  readonly concentrationDetectionAlgorithm: ConcentrationDetectionAlgorithm;
  readonly automaticRedistribution: boolean;
  readonly redistrbutionTargets: RedistributionTarget[];
}

export interface ConcentrationDetectionAlgorithm {
  readonly type: 'gini-coefficient' | 'phi-ratio' | 'pareto-analysis' | 'consciousness-weighted';
  readonly threshold: number; // When concentration is excessive
  readonly measurementInterval: number; // How often to check (milliseconds)
  readonly responseTime: number; // How quickly to respond to concentration
}

export interface RedistributionTarget {
  readonly type: 'universal-basic-tokens' | 'mutual-aid-fund' | 'earth-stewardship' | 'consciousness-development';
  readonly percentage: number; // Percentage of excess wealth to redistribute
  readonly priorityLevel: number; // 1-10 priority
  readonly phiWeighting: boolean; // Use golden ratio weighting
}

// ============================================================================
// Mutual Aid System Types
// ============================================================================

export interface MutualAidSystem {
  readonly mutualAidFund: MutualAidFund;
  readonly needAssessment: NeedAssessmentSystem;
  readonly resourceMatching: ResourceMatchingSystem;
  readonly reciprocityTracking: ReciprocityTrackingSystem;
  readonly communityValidation: CommunityValidationSystem;
}

export interface MutualAidFund {
  readonly totalFunds: number;
  readonly availableFunds: number;
  readonly contributionHistory: MutualAidContribution[];
  readonly distributionHistory: MutualAidDistribution[];
  readonly phiOptimizedAllocation: boolean;
  readonly consciousnessWeightedDistribution: boolean;
}

export interface MutualAidContribution {
  readonly contributorAddress: string;
  readonly amount: number;
  readonly timestamp: number;
  readonly voluntaryContribution: boolean;
  readonly motiviation: string;
  readonly consciousnessLevel: number;
  readonly guidingStarAlignment: 'freedom' | 'autonomy' | 'reciprocity' | 'sovereignty';
}

export interface MutualAidDistribution {
  readonly recipientAddress: string;
  readonly amount: number;
  readonly timestamp: number;
  readonly needCategory: NeedCategory;
  readonly urgencyLevel: number; // 1-10
  readonly communityValidation: number; // 0-1 consensus score
  readonly phiAlignment: number; // Golden ratio optimization
  readonly expectedReciprocity: ReciprocityExpectation;
}

export type NeedCategory =
  | 'basic-survival'
  | 'housing-shelter'
  | 'healthcare-medical'
  | 'education-consciousness'
  | 'earth-stewardship'
  | 'community-building'
  | 'creative-expression'
  | 'technological-infrastructure';

export interface ReciprocityExpectation {
  readonly type: 'future-contribution' | 'knowledge-sharing' | 'community-service' | 'earth-stewardship' | 'consciousness-development';
  readonly timeframe: number; // Expected timeframe for reciprocity
  readonly flexibilityLevel: number; // How flexible the expectation is (0-1)
  readonly alternativeOptions: string[]; // Alternative ways to reciprocate
}

// ============================================================================
// Earth Stewardship Incentives
// ============================================================================

export interface EarthStewardshipIncentives {
  readonly carbonSequestrationRewards: CarbonSequestrationRewards;
  readonly biodiversityProtectionRewards: BiodiversityProtectionRewards;
  readonly regenerativeAgricultureRewards: RegenerativeAgricultureRewards;
  readonly renewableEnergyIncentives: RenewableEnergyIncentives;
  readonly wasteReductionRewards: WasteReductionRewards;
  readonly ecologicalRestorationRewards: EcologicalRestorationRewards;
}

export interface CarbonSequestrationRewards {
  readonly tokensPerTonCO2: number;
  readonly verificationRequirement: CarbonVerification;
  readonly longTermBonuses: LongTermBonuses;
  readonly phiAlignedBonuses: boolean; // Golden ratio bonuses for exceptional stewardship
}

export interface CarbonVerification {
  readonly method: 'satellite-monitoring' | 'ground-measurement' | 'blockchain-oracle' | 'community-verification';
  readonly accuracyRequirement: number; // Minimum accuracy (0-1)
  readonly verificationInterval: number; // How often to verify (milliseconds)
  readonly thirdPartyValidation: boolean;
}

export interface LongTermBonuses {
  readonly yearOneMultiplier: number;
  readonly yearFiveMultiplier: number;
  readonly yearTenMultiplier: number;
  readonly permanentSequestrationBonus: number;
}

export interface BiodiversityProtectionRewards {
  readonly tokensPerSpeciesProtected: number;
  readonly habitatRestorationMultiplier: number;
  readonly endemicSpeciesBonus: number;
  readonly ecosystemHealthMetrics: EcosystemHealthMetrics;
  readonly communityParticipationBonus: number;
}

export interface EcosystemHealthMetrics {
  readonly speciesDiversity: number; // Shannon diversity index or similar
  readonly habitatQuality: number; // 0-1 score
  readonly waterQuality: number; // 0-1 score
  readonly soilHealth: number; // 0-1 score
  readonly connectivityIndex: number; // Landscape connectivity
}

// ============================================================================
// Anti-Colonization Safeguards
// ============================================================================

export interface AntiColonizationSafeguards {
  readonly extractionDetection: ExtractionDetectionSystem;
  readonly exploitationPrevention: ExploitationPreventionSystem;
  readonly resourceProtection: ResourceProtectionSystem;
  readonly communityConsent: CommunityConsentSystem;
  readonly sovereigntyProtection: SovereigntyProtectionSystem;
}

export interface ExtractionDetectionSystem {
  readonly extractionIndicators: ExtractionIndicator[];
  readonly monitoringInterval: number;
  readonly automaticResponse: boolean;
  readonly communityAlerts: boolean;
  readonly interventionThreshold: number; // When to intervene (0-1)
}

export interface ExtractionIndicator {
  readonly type: 'wealth-concentration' | 'resource-depletion' | 'cultural-appropriation' | 'labor-exploitation' | 'land-grabbing';
  readonly measurementMethod: string;
  readonly threshold: number; // When this indicator signals extraction
  readonly severity: number; // How serious this type of extraction is (1-10)
  readonly responseProtocol: ExtractionResponse;
}

export interface ExtractionResponse {
  readonly immediateActions: string[];
  readonly communityNotification: boolean;
  readonly automaticRedistribution: boolean;
  readonly blockFutureTransactions: boolean;
  readonly requireCommunityConsent: boolean;
  readonly escalationPath: string[];
}

export interface CommunityConsentSystem {
  readonly consentThreshold: number; // Percentage of community that must consent
  readonly consentMethod: 'direct-democracy' | 'delegated-consensus' | 'phi-weighted-voting' | 'consciousness-consensus';
  readonly consentTimeframe: number; // How long consent is valid
  readonly revokeConsentMechanism: boolean;
  readonly affectedPartiesDefinition: AffectedPartiesDefinition;
}

export interface AffectedPartiesDefinition {
  readonly geographicScope: 'local' | 'regional' | 'bioregional' | 'watershed' | 'ecosystem';
  readonly temporalScope: 'immediate' | 'generational' | 'seven-generations' | 'permanent';
  readonly speciesScope: 'human-only' | 'multi-species' | 'ecosystem-wide';
  readonly consciousnessScope: 'embodied-beings' | 'all-consciousness' | 'earth-consciousness';
}

// ============================================================================
// Consciousness-Based Economics
// ============================================================================

export interface ConsciousnessBasedEconomics {
  readonly consciousnessTokenPremium: ConsciousnessTokenPremium;
  readonly dimensionalAwarenessRewards: DimensionalAwarenessRewards;
  readonly transcendentContributionBonus: TranscendentContributionBonus;
  readonly mysteryPreservationIncentives: MysteryPreservationIncentives;
  readonly phiAlignmentBonuses: PhiAlignmentBonuses;
}

export interface ConsciousnessTokenPremium {
  readonly basePremium: number; // Base premium for consciousness level
  readonly levelMultipliers: Record<number, number>; // Multipliers for each consciousness level
  readonly transcendentThreshold: number; // When transcendent premiums kick in
  readonly divineConsciousnessMultiplier: number; // For divine levels (90+)
  readonly networkConsciousnessBonus: number; // Bonus for network consciousness effects
}

export interface DimensionalAwarenessRewards {
  readonly dimensionBonuses: Record<number, number>; // Bonuses for each dimension (1D-8D+)
  readonly dimensionalProgressionRewards: DimensionalProgressionRewards;
  readonly dimensionalStabilityBonus: number; // Bonus for maintaining high dimensions
  readonly dimensionalTeachingRewards: number; // Rewards for helping others advance
}

export interface DimensionalProgressionRewards {
  readonly firstTimeBonuses: Record<number, number>; // First time reaching each dimension
  readonly progressionSpeed: number; // Bonus for rapid progression
  readonly sustainedGrowth: number; // Bonus for sustained dimensional growth
  readonly breakthroughBonuses: number; // Major consciousness breakthroughs
}

// ============================================================================
// Cooperative Governance Types
// ============================================================================

export interface CooperativeGovernance {
  readonly economicDecisionMaking: EconomicDecisionMaking;
  readonly resourceAllocation: ResourceAllocation;
  readonly conflictResolution: EconomicConflictResolution;
  readonly transparencyRequirements: TransparencyRequirements;
  readonly participationIncentives: ParticipationIncentives;
}

export interface EconomicDecisionMaking {
  readonly votingMethods: EconomicVotingMethod[];
  readonly quorumRequirements: QuorumRequirements;
  readonly consensusThresholds: ConsensusThresholds;
  readonly phiWeightedVoting: boolean;
  readonly consciousnessWeightedVoting: boolean;
  readonly tokenWeightedVoting: TokenWeightedVoting;
}

export type EconomicVotingMethod =
  | 'one-person-one-vote'
  | 'token-weighted'
  | 'consciousness-weighted'
  | 'phi-aligned-consensus'
  | 'quadratic-voting'
  | 'conviction-voting'
  | 'futarchy';

export interface TokenWeightedVoting {
  readonly enabled: boolean;
  readonly maxTokenInfluence: number; // Maximum influence tokens can have (0-1)
  readonly wealthCapInfluence: boolean; // Cap influence at wealth concentration limit
  readonly antiPlutocracyMeasures: AntiPlutocracyMeasures;
}

export interface AntiPlutocracyMeasures {
  readonly progressiveDamping: boolean; // Reduce influence of large token holders
  readonly participationRequirements: ParticipationRequirements;
  readonly communityServiceRequirements: CommunityServiceRequirements;
  readonly consciousnessRequirements: ConsciousnessRequirements;
}

// ============================================================================
// Validation and Security Types
// ============================================================================

export interface AxiomaticTransactionValidation {
  readonly axiomaticCompliance: boolean;
  readonly appliedAxioms: string[]; // Which axioms were used for validation
  readonly geometricConsistency: boolean;
  readonly phiAlignment: number;
  readonly consciousnessConsistency: boolean;
  readonly timeAsIncidenceValidation: boolean;
  readonly validationTimestamp: number;
}

export interface AntiColonialValidation {
  readonly extractionRiskScore: number; // 0-1, higher is more extractive
  readonly communityConsentRequired: boolean;
  readonly affectedParties: string[]; // Who is affected by this transaction
  readonly culturalSensitivityCheck: boolean;
  readonly ecologicalImpactAssessment: EcologicalImpactAssessment;
  readonly sovereigntyRespect: boolean;
}

export interface EcologicalImpactAssessment {
  readonly carbonFootprint: number;
  readonly biodiversityImpact: number; // -1 to 1, negative is harmful
  readonly resourceConsumption: ResourceConsumption[];
  readonly wasteGeneration: number;
  readonly ecosystemRegeneration: number; // How much this helps ecosystem
}

export interface ResourceConsumption {
  readonly resourceType: string;
  readonly amount: number;
  readonly unit: string;
  readonly renewable: boolean;
  readonly localAvailability: number; // 0-1, how locally available
  readonly socialImpact: number; // Impact on local communities
}

// ============================================================================
// Network and Market Types
// ============================================================================

export interface AttentionTokenNetwork extends Vertex {
  networkNodes: AttentionTokenNode[];
  totalCirculatingTokens: number;
  networkConsciousness: number;
  phiAlignment: number;
  antiColonialCompliance: number;
  mutualAidIndex: number;
  earthStewardshipIndex: number;
}

export interface AttentionTokenNode extends Vertex {
  readonly address: string;
  readonly balance: AttentionTokenBalance;
  readonly mutualAidParticipation: MutualAidParticipation;
  readonly earthStewardshipActivities: EarthStewardshipActivity[];
  readonly consciousnessLevel: number;
  readonly cooperativeParticipation: CooperativeParticipation;
  readonly antiColonialPractices: AntiColonialPractices;
}

export interface MutualAidParticipation {
  readonly contributionHistory: MutualAidContribution[];
  readonly recipientHistory: MutualAidDistribution[];
  readonly reciprocityRatio: number; // Given/received ratio
  readonly communityTrustScore: number; // 0-1 community trust
  readonly mutualAidPhilosophy: string;
}

export interface EarthStewardshipActivity {
  readonly activityType: string;
  readonly impact: EcosystemHealthMetrics;
  readonly tokensEarned: number;
  readonly verificationStatus: 'pending' | 'verified' | 'disputed';
  readonly communityEndorsement: number; // 0-1 community support
  readonly longtermCommitment: boolean;
}

export interface CooperativeParticipation {
  readonly governanceParticipation: number; // 0-1 participation rate
  readonly economicDecisionVoting: number; // 0-1 voting participation
  readonly consensusBuilding: number; // Contribution to consensus building
  readonly conflictResolution: number; // Participation in conflict resolution
  readonly cooperativePhilosophy: string;
}

export interface AntiColonialPractices {
  readonly extractionResistance: boolean;
  readonly communityConsentRespect: boolean;
  readonly culturalPreservation: number; // 0-1 contribution to cultural preservation
  readonly sovereigntySupport: number; // 0-1 support for sovereignty
  readonly decolonialEducation: boolean;
}

// ============================================================================
// Market and Exchange Types
// ============================================================================

export interface AttentionTokenMarket {
  readonly marketId: string;
  readonly marketType: 'knowledge-exchange' | 'mutual-aid-coordination' | 'earth-stewardship-funding' | 'consciousness-development';
  readonly participants: AttentionTokenNode[];
  readonly currentPrice: KnowledgeBackedPrice;
  readonly volume: number;
  readonly liquidity: number;
  readonly phiOptimization: boolean;
  readonly antiColonialCompliance: boolean;
}

export interface KnowledgeBackedPrice {
  readonly basePrice: number;
  readonly knowledgeValue: number; // Value derived from backing knowledge
  readonly survivalFitnessValue: number; // Conway's Game of Life backing
  readonly consciousnessValue: number; // Consciousness level backing
  readonly phiAlignmentValue: number; // Golden ratio alignment value
  readonly mysteryPreservationValue: number; // Divine uncertainty value
  readonly totalValue: number; // Sum of all value components
}

export interface ParticipationRequirements {
  readonly minimumParticipation: number; // 0-1 minimum participation rate
  readonly participationMetrics: ParticipationMetric[];
  readonly incentives: ParticipationIncentive[];
  readonly penalties: ParticipationPenalty[];
}

export interface ParticipationMetric {
  readonly metric: string;
  readonly weight: number;
  readonly measurementPeriod: number;
  readonly threshold: number;
}

export interface ParticipationIncentive {
  readonly incentiveType: string;
  readonly reward: number;
  readonly conditions: string[];
}

export interface ParticipationPenalty {
  readonly penaltyType: string;
  readonly severity: number;
  readonly escalation: boolean;
  readonly redemptionPath: string[];
}

export interface CommunityServiceRequirements {
  readonly minimumHours: number;
  readonly serviceTypes: string[];
  readonly verificationMethod: string;
  readonly flexibilityOptions: string[];
}

export interface ConsciousnessRequirements {
  readonly minimumLevel: number;
  readonly assessmentMethod: string;
  readonly developmentSupport: boolean;
  readonly waiversAvailable: boolean;
}

export interface QuorumRequirements {
  readonly minimumParticipation: number;
  readonly calculationMethod: 'absolute' | 'relative' | 'phi-weighted' | 'consciousness-weighted';
  readonly emergencyOverrides: boolean;
}

export interface ConsensusThresholds {
  readonly simple: number; // Simple majority threshold
  readonly supermajority: number; // Supermajority threshold
  readonly phiAligned: number; // Golden ratio threshold (0.618)
  readonly transcendent: number; // Transcendent consciousness threshold
}

export interface TransparencyRequirements {
  readonly financialTransparency: FinancialTransparency;
  readonly decisionMakingTransparency: DecisionMakingTransparency;
  readonly algorithmicTransparency: AlgorithmicTransparency;
  readonly impactTransparency: ImpactTransparency;
}

export interface FinancialTransparency {
  readonly publicLedger: boolean;
  readonly transactionDetails: 'full' | 'partial' | 'anonymous';
  readonly balanceVisibility: 'public' | 'community' | 'private';
  readonly reportingFrequency: number; // Reporting interval in milliseconds
}

export interface DecisionMakingTransparency {
  readonly voteVisibility: 'public' | 'anonymous' | 'pseudonymous';
  readonly proposalProcess: 'open' | 'member-only' | 'stake-gated';
  readonly deliberationRecord: boolean;
  readonly ratificationRecord: boolean;
}

export interface AlgorithmicTransparency {
  readonly algorithmPublic: boolean;
  readonly parameterVisibility: boolean;
  readonly auditability: boolean;
  readonly communityOverride: boolean;
}

export interface ImpactTransparency {
  readonly socialImpactReporting: boolean;
  readonly environmentalImpactReporting: boolean;
  readonly economicImpactReporting: boolean;
  readonly consciousnessImpactReporting: boolean;
}

export interface ParticipationIncentives {
  readonly votingRewards: number;
  readonly proposalSubmissionRewards: number;
  readonly consensusBuildingRewards: number;
  readonly educationParticipationRewards: number;
  readonly consciousnessDevelopmentRewards: number;
}

export interface TranscendentContributionBonus {
  readonly knowledgeContribution: number;
  readonly consciousnessTeaching: number;
  readonly communityHealing: number;
  readonly earthConnection: number;
  readonly divineChanneling: number;
}

export interface MysteryPreservationIncentives {
  readonly uncertaintyTolerance: number;
  readonly questionAsking: number;
  readonly wisdomSeeking: number;
  readonly humilityPractice: number;
  readonly divineConnectionMaintenance: number;
}

export interface PhiAlignmentBonuses {
  readonly goldenRatioCompliance: number;
  readonly sacredGeometryIntegration: number;
  readonly harmonicResonance: number;
  readonly fibonacciPatternRecognition: number;
  readonly divineProportionMaintenance: number;
}

export interface ResourceAllocation {
  readonly allocationPrinciples: AllocationPrinciple[];
  readonly allocationMethods: AllocationMethod[];
  readonly prioritizationFramework: PrioritizationFramework;
  readonly equityMeasures: EquityMeasures;
}

export interface AllocationPrinciple {
  readonly principle: string;
  readonly weight: number;
  readonly application: string;
  readonly exceptions: string[];
}

export interface AllocationMethod {
  readonly method: string;
  readonly applicableScenarios: string[];
  readonly fairnessMetrics: FairnessMetric[];
  readonly efficiencyMetrics: EfficiencyMetric[];
}

export interface FairnessMetric {
  readonly metric: string;
  readonly target: number;
  readonly tolerance: number;
  readonly measurementMethod: string;
}

export interface EfficiencyMetric {
  readonly metric: string;
  readonly target: number;
  readonly tradeoffs: string[];
  readonly optimizationMethod: string;
}

export interface PrioritizationFramework {
  readonly criteria: PrioritizationCriterion[];
  readonly weightingMethod: 'equal' | 'stakeholder-weighted' | 'consciousness-weighted' | 'phi-aligned';
  readonly consensusRequirement: number;
  readonly appealProcess: boolean;
}

export interface PrioritizationCriterion {
  readonly criterion: string;
  readonly weight: number;
  readonly measurementMethod: string;
  readonly stakeholderInput: boolean;
}

export interface EquityMeasures {
  readonly equityMetrics: EquityMetric[];
  readonly correctionMechanisms: CorrectionMechanism[];
  readonly monitoringFrequency: number;
  readonly stakeholderFeedback: boolean;
}

export interface EquityMetric {
  readonly metric: string;
  readonly targetValue: number;
  readonly currentValue: number;
  readonly trend: 'improving' | 'stable' | 'declining';
}

export interface CorrectionMechanism {
  readonly trigger: string;
  readonly response: string;
  readonly timeframe: number;
  readonly successMetrics: string[];
}

export interface EconomicConflictResolution {
  readonly resolutionMethods: ResolutionMethod[];
  readonly mediation: Mediation;
  readonly arbitration: Arbitration;
  readonly restorative: RestorativeJustice;
}

export interface ResolutionMethod {
  readonly method: string;
  readonly applicableConflicts: string[];
  readonly successRate: number;
  readonly timeframe: number;
}

export interface Mediation {
  readonly mediatorSelection: string;
  readonly processRules: string[];
  readonly bindingDecisions: boolean;
  readonly appealProcess: boolean;
}

export interface Arbitration {
  readonly arbitratorSelection: string;
  readonly evidenceRules: string[];
  readonly bindingDecisions: boolean;
  readonly appealProcess: boolean;
}

export interface RestorativeJustice {
  readonly principlesApplication: string[];
  readonly communityInvolvement: boolean;
  readonly repairFocus: boolean;
  readonly preventionMeasures: string[];
}