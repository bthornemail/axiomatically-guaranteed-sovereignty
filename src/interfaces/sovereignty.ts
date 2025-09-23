/**
 * Core Sovereignty Interfaces - Following Interface Segregation Principle
 *
 * Each interface has a single, focused responsibility and minimal dependencies.
 * This allows for flexible implementation and easy testing/mocking.
 */



import {
  MarketPosition,
  TriangularArbitrageResult,
  FinancialGovernanceDecision,
  PredictionMarket,
  GroupEpistemicsResult,
  MarketEquilibrium,
  MarketValidation,
  EconomicConstraint
} from '@/types/financial';

// ============================================================================
// Authority Verification Interface (Single Responsibility)
// ============================================================================

/**
 * Interface for verifying sovereignty claims and authority legitimacy
 */
export interface IAuthorityVerifier {
  /**
   * Verify a sovereignty claim using axiomatic validation
   */
  verifyAuthority(
    claim: SovereigntyClaiм,
    context: GovernanceContext
  ): Promise<AuthorityValidation>;

  /**
   * Validate authority chain (delegation/inheritance)
   */
  validateAuthorityChain(
    sourceAuthority: SovereigntyNode,
    derivedAuthority: SovereigntyNode
  ): Promise<AuthorityValidation>;

  /**
   * Check for jurisdiction conflicts
   */
  detectJurisdictionConflicts(
    claim: SovereigntyClaiм,
    existingAuthorities: SovereigntyNode[]
  ): Promise<SovereigntyDispute[]>;
}

// ============================================================================
// Democratic Consensus Interface (Open/Closed Principle)
// ============================================================================

/**
 * Interface for processing democratic input and generating consensus
 */
export interface IDemocraticProcessor {
  /**
   * Process citizen input to generate policy consensus
   */
  processDeocraticInput(
    votes: CitizenInput[],
    context: GovernanceContext
  ): Promise<PolicyConsensus>;

  /**
   * Validate voting eligibility and authenticity
   */
  validateVoterEligibility(
    citizenInputs: CitizenInput[]
  ): Promise<CitizenInput[]>;

  /**
   * Apply democratic weighting (golden ratio, minority protection)
   */
  applyDemocraticWeighting(
    votes: CitizenInput[],
    protectionLevel: number
  ): Promise<CitizenInput[]>;

  /**
   * Generate geometric consensus from weighted votes
   */
  generateGeometricConsensus(
    weightedVotes: CitizenInput[]
  ): Promise<PolicyConsensus>;
}

// ============================================================================
// Conflict Resolution Interface (Dependency Inversion)
// ============================================================================

/**
 * Interface for resolving sovereignty disputes through geometric methods
 */
export interface IConflictResolver {
  /**
   * Resolve conflicts between competing sovereignty claims
   */
  resolveConflicts(
    disputes: SovereigntyDispute[]
  ): Promise<ConflictResolution>;

  /**
   * Mediate between conflicting authorities
   */
  mediateAuthorities(
    authorities: SovereigntyNode[],
    dispute: SovereigntyDispute
  ): Promise<ConflictResolution>;

  /**
   * Generate arbitration decision using geometric consensus
   */
  arbitrateDispute(
    dispute: SovereigntyDispute,
    arbitrators: SovereigntyNode[]
  ): Promise<ConflictResolution>;
}

// ============================================================================
// Governance Validation Interface (Liskov Substitution)
// ============================================================================

/**
 * Interface for validating governance decisions and policies
 */
export interface IGovernanceValidator {
  /**
   * Validate governance decisions against constitutional principles
   */
  validateGovernance(
    decisions: GovernanceDecision[]
  ): Promise<ValidityProof>;

  /**
   * Check policy compliance with existing legal framework
   */
  validatePolicyCompliance(
    policy: GovernanceDecision,
    legalFramework: LegalFramework
  ): Promise<ValidityProof>;

  /**
   * Verify implementation feasibility
   */
  validateImplementationFeasibility(
    decision: GovernanceDecision
  ): Promise<FeasibilityAnalysis>;
}

// ============================================================================
// Network Operations Interface
// ============================================================================

/**
 * Interface for managing sovereignty networks and P2P operations
 */
export interface ISovereigntyNetwork {
  /**
   * Establish sovereignty validation network
   */
  establishNetwork(
    authorities: SovereigntyNode[]
  ): Promise<SovereigntyNetwork>;

  /**
   * Validate authority across network nodes
   */
  validateAuthorityAcrossNetwork(
    claim: SovereigntyClaiм,
    network: SovereigntyNetwork
  ): Promise<NetworkValidationResult>;

  /**
   * Broadcast governance decision for network consensus
   */
  broadcastGovernanceDecision(
    decision: GovernanceDecision,
    network: SovereigntyNetwork
  ): Promise<NetworkConsensusResult>;

  /**
   * Monitor network health and connectivity
   */
  monitorNetworkHealth(
    network: SovereigntyNetwork
  ): Promise<NetworkHealthReport>;
}

// ============================================================================
// Axiomatic Operations Interface
// ============================================================================

/**
 * Interface for applying Hilbert's axioms to sovereignty operations
 */
export interface IAxiomaticSovereignty {
  /**
   * Apply axioms to validate sovereignty structure
   */
  validateSovereigntyStructure(
    sovereignty: SovereigntyNode
  ): Promise<AxiomaticValidation>;

  /**
   * Verify geometric consistency of governance decision
   */
  validateGeometricConsistency(
    decision: GovernanceDecision,
    context: GovernanceContext
  ): Promise<GeometricValidation>;

  /**
   * Apply time-as-incidence to governance evolution
   */
  validateTemporalConsistency(
    decisions: GovernanceDecision[]
  ): Promise<TemporalValidation>;
}

// ============================================================================
// Financial Markets Interface
// ============================================================================

/**
 * Interface for financial markets operations within sovereignty framework
 */
export interface IFinancialMarkets {
  /**
   * Detect triangular arbitrage opportunities using geometric analysis
   */
  detectTriangularArbitrage(
    markets: MarketPosition[],
    baseCurrency?: string
  ): Promise<TriangularArbitrageResult>;

  /**
   * Create prediction markets for governance decisions
   */
  createPredictionMarket(
    decision: FinancialGovernanceDecision,
    context: GovernanceContext
  ): Promise<PredictionMarket>;

  /**
   * Analyze group epistemics for collective economic decisions
   */
  analyzeGroupEpistemics(
    participants: CitizenInput[],
    economicContext: GovernanceContext
  ): Promise<GroupEpistemicsResult>;

  /**
   * Calculate market equilibrium using axiomatic optimization
   */
  calculateMarketEquilibrium(
    markets: MarketPosition[],
    constraints: EconomicConstraint[]
  ): Promise<MarketEquilibrium>;

  /**
   * Validate financial governance decisions
   */
  validateFinancialGovernance(
    decision: FinancialGovernanceDecision,
    context: GovernanceContext
  ): Promise<MarketValidation>;
}

// ============================================================================
// Comprehensive AGS Service Interface
// ============================================================================

/**
 * Main AGS service interface combining all operations
 */
export interface IAGSService {
  // Authority operations
  readonly authorityVerifier: IAuthorityVerifier;
  readonly democraticProcessor: IDemocraticProcessor;
  readonly conflictResolver: IConflictResolver;
  readonly governanceValidator: IGovernanceValidator;
  readonly sovereigntyNetwork: ISovereigntyNetwork;
  readonly axiomaticSovereignty: IAxiomaticSovereignty;
  readonly financialMarkets: IFinancialMarkets;

  /**
   * Process comprehensive governance request
   */
  processGovernanceRequest(
    request: GovernanceRequest
  ): Promise<GovernanceResponse>;

  /**
   * Initialize AGS service with configuration
   */
  initialize(config: AGSConfiguration): Promise<void>;

  /**
   * Get current service health and status
   */
  getServiceHealth(): Promise<ServiceHealth>;

  /**
   * Shutdown service gracefully
   */
  shutdown(): Promise<void>;
}

// ============================================================================
// Supporting Types for Interfaces
// ============================================================================
