/**
 * Core Type Definitions for Axiomatically Guaranteed Sovereignty
 *
 * Following SOLID principles:
 * - Single Responsibility: Each type has a focused purpose
 * - Open/Closed: Extensible through composition and inheritance
 * - Liskov Substitution: Proper type hierarchies
 * - Interface Segregation: Minimal, focused interfaces
 * - Dependency Inversion: Abstract interfaces over concrete implementations
 */

import { HilbertAxiom, AxiomValidationResult, Vertex, VectorData } from './ulp-core';

// ============================================================================
// Base Sovereignty Types
// ============================================================================

export interface GovernanceContext {
  readonly jurisdiction: any;
  readonly legalFramework: any;
  readonly constitution: any;
  readonly population: any;
  readonly historicalPrecedents: any[];
}

export interface ValidityProof {
  readonly valid: boolean;
  readonly proof: string;
  readonly timestamp: number;
}

export interface ServiceHealth {
  readonly name: string;
  readonly status: 'operational' | 'degraded' | 'offline';
  readonly health: number; // 0-1
  readonly lastCheck: number;
  readonly components: ComponentHealth[];
  readonly errors: ErrorSummary[];
}

export interface ComponentHealth {
  readonly name: string;
  readonly health: number; // 0-1
  readonly status: 'operational' | 'degraded' | 'offline';
  readonly lastCheck: number;
}

export interface PerformanceMetrics {
  readonly metric: string;
  readonly value: number;
  readonly unit: string;
  readonly timestamp: number;
}

export interface ErrorSummary {
  readonly code: string;
  readonly message: string;
  readonly count: number;
  readonly lastOccurrence: number;
}

export interface SovereigntyDispute {
  readonly id: string;
  readonly parties: string[];
  readonly nature: string;
  readonly context: GovernanceContext;
  readonly resolutionStatus: 'pending' | 'resolved' | 'escalated';
}

export interface ConflictResolution {
  readonly id: string;
  readonly dispute: SovereigntyDispute;
  readonly method: string;
  readonly outcome: string;
  readonly enforcementPlan: EnforcementPlan;
  readonly timestamp: number;
}

export interface EnforcementPlan {
  readonly id: string;
  readonly actions: string[];
  readonly timeline: any;
  readonly responsibleParties: string[];
  readonly status: 'pending' | 'in-progress' | 'completed';
}

export interface NetworkValidationResult {
  readonly valid: boolean;
  readonly networkAgreement: number; // 0-1
  readonly sovereigntyEstablished: boolean;
  readonly validationProof: string;
}

export interface NetworkConsensusResult {
  readonly consensus: number; // 0-1
  readonly agreement: number; // 0-1
  readonly participants: number;
  readonly proof: string;
}

export interface NetworkHealthReport {
  readonly overall: number; // 0-1
  readonly connectivity: number; // 0-1
  readonly latency: number; // milliseconds
  readonly throughput: number; // transactions/second
  readonly faultTolerance: number; // 0-1
  readonly securityLevel: number; // 0-1
  readonly recommendations: string[];
}

export interface PolicyConsensus {
  readonly decision: GovernanceDecision;
  readonly consensus: number; // 0-1
  readonly participation: number; // 0-1
  readonly minorityProtection: number; // 0-1
  readonly geometricValidation: GeometricValidation;
  readonly confidence: number; // 0-1;
}

export interface LegalFramework {
  readonly laws: Law[];
  readonly regulations: Regulation[];
  readonly treaties: Treaty[];
  readonly customary: CustomaryLaw[];
  readonly readonly hierarchy: LegalHierarchy;
}

export interface ConstitutionalPrinciples {
  readonly fundamentalRights: Right[];
  readonly separationOfPowers: PowerSeparation;
  readonly checkAndBalances: CheckBalance[];
  readonly amendmentProcess: AmendmentProcess;
}

export interface PopulationData {
  readonly total: number;
  readonly eligible: number;
  readonly demographics: Demographic[];
  readonly representation: RepresentationModel;
}

export interface Precedent {
  readonly case: string;
  readonly decision: string;
  readonly authority: string;
  readonly date: number;
  readonly relevance: number; // 0-1
}

export interface FeasibilityAnalysis {
  readonly feasible: boolean;
  readonly score: number; // 0-1
  readonly constraints: Constraint[];
  readonly recommendations: string[];
  readonly timeline: TimePeriod;
  readonly resources: ResourceAssessment;
}

export interface AxiomaticValidation {
  readonly valid: boolean;
  readonly axiomResults: AxiomValidationResult[];
  readonly consistency: number; // 0-1
  readonly violations: Violation[];
  readonly confidence: number; // 0-1;
}

export interface GeometricValidation {
  readonly geometricallyValid: boolean;
  readonly phiCompliance: number; // 0-1
  readonly vectorConsistency: number; // 0-1
  readonly dimensionalAlignment: number; // 0-1
  readonly proof: GeometricProof;
}

export interface TemporalValidation {
  readonly temporallyConsistent: boolean;
  readonly incidenceAlignment: number; // 0-1
  readonly causalityPreserved: boolean;
  readonly evolutionPath: EvolutionStep[];
  readonly stability: number; // 0-1
}

export interface GovernanceRequest {
  readonly type: 'authority-verification' | 'democratic-decision' | 'conflict-resolution' | 'policy-validation';
  readonly payload: any;
  readonly context: GovernanceContext;
  readonly priority: number; // 0-1
  readonly timeout?: number;
}

export interface GovernanceResponse {
  readonly success: boolean;
  readonly result: any;
  readonly validation: ValidityProof;
  readonly confidence: number; // 0-1
  readonly processingTime: number;
  readonly recommendations?: string[];
}

export interface AGSConfiguration {
  readonly sovereignty: SovereigntyConfig;
  readonly democracy: DemocracyConfig;
  readonly network: NetworkConfig;
  readonly axioms: AxiomConfig;
  readonly security: SecurityConfig;
}

export type AuthorityType =
  | 'democratic'
  | 'constitutional'
  | 'treaty-based'
  | 'delegated'
  | 'emergency';

export type JurisdictionType =
  | 'municipal'
  | 'regional'
  | 'national'
  | 'international'
  | 'corporate'
  | 'digital';

export type GovernanceDecisionType =
  | 'policy'
  | 'law'
  | 'election'
  | 'treaty'
  | 'constitutional'
  | 'judicial';

// ============================================================================
// Core Sovereignty Entities (Following Single Responsibility)
// ============================================================================

export interface SovereigntyClaiм {
  readonly id: string;
  readonly authorityType: AuthorityType;
  readonly jurisdiction: GeographicBounds;
  readonly legalBasis: LegalFoundation;
  readonly claimant: AuthorityEntity;
  readonly timestamp: number;
  readonly evidence: Evidence[];
}

export interface AuthorityEntity {
  readonly id: string;
  readonly name: string;
  readonly type: 'individual' | 'organization' | 'institution';
  readonly credentials: Credential[];
  readonly reputation: ReputationScore;
}

export interface GeographicBounds {
  readonly type: 'point' | 'area' | 'jurisdiction' | 'digital-space';
  readonly coordinates?: Coordinates;
  readonly description: string;
  readonly population?: number;
}

export interface LegalFoundation {
  readonly type: 'constitution' | 'treaty' | 'law' | 'custom' | 'consensus';
  readonly source: string;
  readonly validityPeriod?: TimePeriod;
  readonly amendments?: Amendment[];
}

// ============================================================================
// Democratic Process Types (Open/Closed Principle)
// ============================================================================

export interface CitizenInput {
  readonly citizenId: string;
  readonly vote: VoteValue;
  readonly confidence: number; // 0-1
  readonly reasoning?: string;
  readonly timestamp: number;
  readonly verification: CitizenVerification;
}

export interface VoteValue {
  readonly type: 'binary' | 'ranked' | 'approval' | 'quadratic' | 'continuous';
  readonly value: any; // Flexible to support different voting systems
  readonly weight?: number;
}

export interface CitizenVerification {
  readonly verified: boolean;
  readonly method: 'cryptographic' | 'biometric' | 'institutional';
  readonly proofHash: string;
  readonly validUntil: number;
}

// ============================================================================
// Governance Decision Types (Interface Segregation)
// ============================================================================

export interface GovernanceDecision {
  readonly id: string;
  readonly type: GovernanceDecisionType;
  readonly content: PolicyContent;
  readonly authoritySource: SovereigntyNode;
  readonly verification: AxiomValidationResult[];
  readonly consensus: GeometricConsensusResult;
  readonly timestamp: number;
  readonly effectiveDate?: number;
  readonly expirationDate?: number;
}

export interface PolicyContent {
  readonly title: string;
  readonly description: string;
  readonly objectives: string[];
  readonly implementation: ImplementationPlan;
  readonly impact: ImpactAssessment;
  readonly resources: ResourceRequirement[];
}

export interface ImplementationPlan {
  readonly phases: ImplementationPhase[];
  readonly timeline: TimePeriod;
  readonly responsibilities: Responsibility[];
  readonly successMetrics: Metric[];
}

// ============================================================================
// Verification and Consensus Types (Dependency Inversion)
// ============================================================================

export interface AuthorityValidation {
  readonly valid: boolean;
  readonly axiomaticProof: AxiomValidationResult[];
  readonly geometricConsensus: GeometricConsensusResult;
  readonly legitimacyScore: number; // 0-1
  readonly timestamp: number;
  readonly confidence: number; // 0-1
}

export interface GeometricConsensusResult {
  readonly agreement: number; // 0-1
  readonly geometricScore: number; // 0-1
  readonly participants: number;
  readonly convergenceTime: number;
  readonly proof: GeometricProof;
  readonly minorityProtection: MinorityProtectionLevel;
}

export interface GeometricProof {
  readonly axiomApplications: AxiomApplication[];
  readonly vectorOperations: VectorOperation[];
  readonly consistency: ConsistencyProof;
  readonly phiRatioCompliance: number; // Golden ratio alignment
}

export interface MinorityProtectionLevel {
  readonly level: number; // 0-1
  readonly method: 'phi-weighting' | 'veto-power' | 'proportional';
  readonly protectedRights: string[];
  readonly enforcement: EnforcementMechanism;
}

// ============================================================================
// Network and Consensus Types (Liskov Substitution)
// ============================================================================

export interface SovereigntyNode extends Vertex {
  readonly authority: AuthorityType;
  readonly jurisdiction: GeographicBounds;
  readonly verification: AuthorityValidation;
  readonly connections: string[]; // Connected authority nodes
  readonly trustLevel: number; // 0-1
}

export interface SovereigntyNetwork {
  readonly nodes: SovereigntyNode[];
  readonly consensusThreshold: number;
  readonly validationProtocol: ValidationProtocol;
  readonly conflictResolution: ConflictResolutionProtocol;
  readonly networkHealth: NetworkHealth;
}

export interface ValidationProtocol {
  readonly type: 'byzantine-fault-tolerant' | 'geometric-consensus' | 'proof-of-authority';
  readonly requiredValidations: number;
  readonly timeout: number;
  readonly axiomaticRequirements: HilbertAxiom[];
}

export interface ConflictResolutionProtocol {
  readonly method: 'arbitration' | 'mediation' | 'geometric-resolution' | 'democratic-vote';
  readonly arbitrators?: string[];
  readonly escalationPath: EscalationLevel[];
  readonly finalAuthority: string;
}

// ============================================================================
// Supporting Types
// ============================================================================

export interface Coordinates {
  readonly latitude: number;
  readonly longitude: number;
  readonly altitude?: number;
  readonly accuracy?: number;
}

export interface TimePeriod {
  readonly start: number;
  readonly end?: number;
  readonly duration?: number;
}

export interface Amendment {
  readonly id: string;
  readonly content: string;
  readonly ratificationDate: number;
  readonly supersedes?: string[];
}

export interface Credential {
  readonly type: string;
  readonly issuer: string;
  readonly validFrom: number;
  readonly validUntil?: number;
  readonly proofHash: string;
}

export interface ReputationScore {
  readonly overall: number; // 0-1
  readonly governance: number; // 0-1
  readonly compliance: number; // 0-1
  readonly community: number; // 0-1
  readonly history: ReputationHistory[];
}

export interface ReputationHistory {
  readonly date: number;
  readonly action: string;
  readonly impact: number; // -1 to 1
  readonly verified: boolean;
}

export interface Evidence {
  readonly type: 'document' | 'witness' | 'digital-proof' | 'historical-precedent';
  readonly content: string;
  readonly source: string;
  readonly verification: EvidenceVerification;
  readonly weight: number; // 0-1
}

export interface EvidenceVerification {
  readonly verified: boolean;
  readonly method: string;
  readonly verifier: string;
  readonly timestamp: number;
  readonly proofHash: string;
}

export interface ImplementationPhase {
  readonly name: string;
  readonly description: string;
  readonly startDate: number;
  readonly endDate: number;
  readonly deliverables: string[];
  readonly dependencies: string[];
}

export interface Responsibility {
  readonly role: string;
  readonly entity: string;
  readonly tasks: string[];
  readonly accountability: AccountabilityMeasure[];
}

export interface AccountabilityMeasure {
  readonly metric: string;
  readonly target: number;
  readonly measurement: string;
  readonly consequences: string[];
}

export interface Metric {
  readonly name: string;
  readonly description: string;
  readonly target: number;
  readonly current?: number;
  readonly unit: string;
  readonly measurement: MeasurementMethod;
}

export interface MeasurementMethod {
  readonly type: 'automatic' | 'survey' | 'observation' | 'calculation';
  readonly frequency: string;
  readonly source: string;
  readonly reliability: number; // 0-1
}

export interface ImpactAssessment {
  readonly economic: EconomicImpact;
  readonly social: SocialImpact;
  readonly environmental?: EnvironmentalImpact;
  readonly political: PoliticalImpact;
  readonly risks: Risk[];
}

export interface EconomicImpact {
  readonly cost: number;
  readonly benefit: number;
  readonly roi: number;
  readonly timeframe: TimePeriod;
  readonly uncertainty: number; // 0-1
}

export interface SocialImpact {
  readonly affectedPopulation: number;
  readonly beneficiaries: number;
  readonly adverselyAffected: number;
  readonly equityScore: number; // 0-1
  readonly communitySupport: number; // 0-1
}

export interface EnvironmentalImpact {
  readonly carbonFootprint: number;
  readonly resourceUsage: ResourceUsage[];
  readonly sustainability: number; // 0-1
  readonly mitigationMeasures: string[];
}

export interface PoliticalImpact {
  readonly stabilityEffect: number; // -1 to 1
  readonly legitimacyEffect: number; // -1 to 1
  readonly participationChange: number; // -1 to 1
  readonly institutionalStrength: number; // -1 to 1
}

export interface Risk {
  readonly type: 'operational' | 'financial' | 'political' | 'social' | 'technical';
  readonly description: string;
  readonly probability: number; // 0-1
  readonly impact: number; // 0-1
  readonly mitigation: string[];
  readonly contingency: string[];
}

export interface ResourceRequirement {
  readonly type: 'financial' | 'human' | 'technical' | 'material';
  readonly amount: number;
  readonly unit: string;
  readonly source: string;
  readonly availability: number; // 0-1
}

export interface ResourceUsage {
  readonly resource: string;
  readonly amount: number;
  readonly unit: string;
  readonly renewable: boolean;
  readonly efficiency: number; // 0-1
}

export interface NetworkHealth {
  readonly connectivity: number; // 0-1
  readonly latency: number; // milliseconds
  readonly throughput: number; // transactions/second
  readonly faultTolerance: number; // 0-1
  readonly securityLevel: number; // 0-1
}

export interface EscalationLevel {
  readonly level: number;
  readonly authority: string;
  readonly timeout: number;
  readonly requirements: string[];
  readonly powers: string[];
}

export interface AxiomApplication {
  readonly axiom: HilbertAxiom;
  readonly input: any;
  readonly output: any;
  readonly valid: boolean;
  readonly timestamp: number;
}

export interface VectorOperation {
  readonly operation: string;
  readonly input: VectorData[];
  readonly output: VectorData;
  readonly geometricSignificance: number; // 0-1
}

export interface ConsistencyProof {
  readonly consistent: boolean;
  readonly violations: Violation[];
  readonly confidence: number; // 0-1
  readonly proofMethod: string;
}

export interface Violation {
  readonly type: string;
  readonly description: string;
  readonly severity: number; // 0-1
  readonly resolution?: string;
}

export interface EnforcementMechanism {
  readonly type: 'automatic' | 'judicial' | 'administrative' | 'social';
  readonly authority: string;
  readonly process: string[];
  readonly penalties: string[];
  readonly appeals: string[];
}