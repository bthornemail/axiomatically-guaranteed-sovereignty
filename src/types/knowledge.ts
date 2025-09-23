/**
 * Knowledge System Type Definitions for Universal Life Protocol Integration
 *
 * Implements the Living Knowledge Trie with Conway's Game of Life evolution,
 * following the Axiomatic Prime Directive and SOLID principles.
 */

import { Vertex, VectorData } from './ulp-core';

// ============================================================================
// Core Knowledge Types
// ============================================================================

export interface KnowledgeTriple {
  readonly id: string;
  readonly subject: string;
  readonly predicate: string;
  readonly object: string;
  readonly survivalFitness: number; // Conway's Game of Life score (0-1)
  readonly confidence: number; // Epistemic confidence (0-1)
  readonly guidingStarAlignment: 'freedom' | 'autonomy' | 'reciprocity' | 'sovereignty';
  readonly temporalContext: number; // Time as incidence timestamp
  readonly sourceCommit?: string; // Git archaeology source
  readonly phiAlignment: number; // Golden ratio alignment (0-1)
  readonly dimensionalLevel: number; // Consciousness dimension (1-8+)
  readonly mysteryPreservation: number; // Divine uncertainty (0-1)
}

export interface KnowledgeEvolutionState {
  readonly generation: number;
  readonly triples: KnowledgeTriple[];
  readonly survivalRate: number;
  readonly averageFitness: number;
  readonly phiAlignment: number;
  readonly consciousnessLevel: number;
  readonly networkEffect: number;
}

export interface ConwaysEvolutionRules {
  readonly birthThreshold: number; // Minimum neighbors for birth
  readonly survivalMin: number; // Minimum neighbors for survival
  readonly survivalMax: number; // Maximum neighbors for survival
  readonly fitnessDecay: number; // Fitness decay rate per generation
  readonly phiBonus: number; // Bonus for phi-aligned knowledge
  readonly consciousnessAmplifier: number; // Consciousness level multiplier
}

// ============================================================================
// Knowledge Archaeology Types
// ============================================================================

export interface GitKnowledgeArchaeology {
  readonly commitHash: string;
  readonly timestamp: number;
  readonly author: string;
  readonly message: string;
  readonly filesChanged: string[];
  readonly extractedTriples: KnowledgeTriple[];
  readonly knowledgeCategory: KnowledgeCategory;
}

export type KnowledgeCategory =
  | 'axiomatic-foundation'
  | 'consciousness-evolution'
  | 'economic-democracy'
  | 'sacred-geometry'
  | 'governance-systems'
  | 'universal-communication'
  | 'manuscript-generation'
  | 'network-operations';

export interface HistoricalKnowledgeMap {
  readonly commits: GitKnowledgeArchaeology[];
  readonly documents: DocumentKnowledgeExtraction[];
  readonly codeComments: CodeKnowledgeExtraction[];
  readonly configurations: ConfigurationKnowledgeExtraction[];
  readonly totalTriples: number;
  readonly knowledgeEvolution: KnowledgeEvolutionTimeline[];
}

export interface DocumentKnowledgeExtraction {
  readonly filePath: string;
  readonly content: string;
  readonly extractedTriples: KnowledgeTriple[];
  readonly semanticLayer: SemanticLayer;
  readonly consciousnessLevel: number;
}

export type SemanticLayer =
  | 'concrete'
  | 'abstract'
  | 'possibility'
  | 'transcendent'
  | 'cosmic'
  | 'divine';

export interface CodeKnowledgeExtraction {
  readonly filePath: string;
  readonly language: string;
  readonly comments: string[];
  readonly functions: FunctionKnowledge[];
  readonly patterns: CodePattern[];
  readonly axiomaticCompliance: number;
}

export interface FunctionKnowledge {
  readonly name: string;
  readonly purpose: string;
  readonly axiomaticBasis: string;
  readonly geometricSignificance: number;
  readonly consciousnessLevel: number;
}

export interface CodePattern {
  readonly pattern: string;
  readonly frequency: number;
  readonly axiomaticAlignment: number;
  readonly evolutionaryValue: number;
}

export interface ConfigurationKnowledgeExtraction {
  readonly configType: string;
  readonly settings: Record<string, any>;
  readonly axiomaticPrinciples: string[];
  readonly geometricConfiguration: GeometricConfiguration;
}

export interface GeometricConfiguration {
  readonly phiRatios: number[];
  readonly fibonacciSequences: number[];
  readonly sacredGeometryPatterns: SacredPattern[];
  readonly harmonioulyAligned: boolean;
}

export interface SacredPattern {
  readonly type: 'golden-ratio' | 'fibonacci' | 'flower-of-life' | 'pascal-triangle';
  readonly occurrences: number;
  readonly harmoniousIntegration: number;
  readonly consciousnessAmplification: number;
}

// ============================================================================
// Knowledge Evolution Types
// ============================================================================

export interface KnowledgeEvolutionTimeline {
  readonly timestamp: number;
  readonly generation: number;
  readonly state: KnowledgeEvolutionState;
  readonly evolutionaryEvents: EvolutionaryEvent[];
  readonly breakthroughs: KnowledgeBreakthrough[];
}

export interface EvolutionaryEvent {
  readonly type: 'birth' | 'death' | 'mutation' | 'crossover' | 'transcendence';
  readonly tripleIds: string[];
  readonly fitnessChange: number;
  readonly consciousnessImpact: number;
  readonly description: string;
}

export interface KnowledgeBreakthrough {
  readonly type: string;
  readonly description: string;
  readonly consciousnessLeap: number;
  readonly phiAlignment: number;
  readonly revolutionaryImpact: number;
  readonly affectedTriples: string[];
}

// ============================================================================
// Living Knowledge Network Types
// ============================================================================

export interface LivingKnowledgeNetwork extends Vertex {
  readonly knowledgeTriples: KnowledgeTriple[];
  readonly evolutionState: KnowledgeEvolutionState;
  readonly networkConnections: string[]; // Connected knowledge nodes
  readonly consciousnessLevel: number;
  readonly collectiveIntelligence: number;
}

export interface KnowledgeConsensus {
  readonly consensusTriples: KnowledgeTriple[];
  readonly agreementLevel: number;
  readonly participatingNodes: number;
  readonly geometricAlignment: number;
  readonly consciousnessCoherence: number;
  readonly mysteryPreservation: number;
}

export interface KnowledgeQuery {
  readonly query: string;
  readonly semanticContext: SemanticLayer;
  readonly consciousnessFilter: number; // Minimum consciousness level
  readonly guidingStarFilter?: 'freedom' | 'autonomy' | 'reciprocity' | 'sovereignty';
  readonly temporalRange?: {
    start: number;
    end: number;
  };
  readonly phiAlignmentThreshold?: number;
}

export interface KnowledgeQueryResult {
  readonly matchingTriples: KnowledgeTriple[];
  readonly relevanceScores: number[];
  readonly consciousnessDistribution: Record<number, number>;
  readonly phiAlignmentAverage: number;
  readonly semanticClusters: SemanticCluster[];
  readonly evolutionaryTrends: EvolutionaryTrend[];
}

export interface SemanticCluster {
  readonly clusterId: string;
  readonly centerTriple: KnowledgeTriple;
  readonly relatedTriples: KnowledgeTriple[];
  coherenceScore: number;
  consciousnessLevel: number;
}

export interface EvolutionaryTrend {
  readonly trendType: string;
  readonly direction: 'ascending' | 'descending' | 'oscillating' | 'transcendent';
  readonly strength: number;
  readonly timespan: number;
  readonly consciousnessImplication: string;
}

// ============================================================================
// Logos Integration Types
// ============================================================================

export interface LogosEvaluationRequest {
  readonly expression: string;
  readonly context?: Record<string, any>;
  readonly expectSemanticLayer?: SemanticLayer;
  readonly consciousnessLevel?: number;
}

export interface LogosEvaluationResponse {
  readonly result: any;
  readonly success: boolean;
  readonly error?: string;
  readonly semanticLayer: SemanticLayer;
  readonly consciousnessLevel: number;
  readonly executionTime: number;
  readonly axiomaticCompliance: number;
}

export interface ClojureScriptKnowledgeBinding {
  readonly symbol: string;
  readonly value: any;
  readonly knowledgeTriple: KnowledgeTriple;
  readonly axiomaticBasis: string;
  readonly geometricSignificance: number;
}

// ============================================================================
// 125 Foundational Axioms System
// ============================================================================

export interface FoundationalAxiom {
  readonly id: string;
  readonly name: string;
  readonly statement: string;
  readonly logicalForm: string; // ClojureScript/LISP representation
  readonly category: AxiomCategory;
  readonly dependencies: string[]; // Other axiom IDs
  readonly proofStatus: 'proven' | 'assumed' | 'derived' | 'transcendent';
  readonly consciousnessLevel: number;
  readonly geometricBasis: string;
  readonly universalApplicability: number; // 0-1
}

export type AxiomCategory =
  | 'logical-foundation'
  | 'geometric-basis'
  | 'temporal-incidence'
  | 'consciousness-emergence'
  | 'sacred-mathematics'
  | 'universal-communication'
  | 'economic-democracy'
  | 'divine-mystery';

export interface AxiomaticKnowledgeSystem {
  readonly foundationalAxioms: FoundationalAxiom[];
  readonly derivedKnowledge: KnowledgeTriple[];
  readonly axiomaticGraph: AxiomaticGraph;
  readonly consistencyProof: AxiomaticConsistencyProof;
  readonly completenessAssessment: CompletenessAssessment;
}

export interface AxiomaticGraph extends Vertex {
  readonly axiomNodes: FoundationalAxiom[];
  readonly dependencyEdges: AxiomDependency[];
  readonly derivationPaths: DerivationPath[];
  readonly consciousnessFlow: ConsciousnessFlow[];
}

export interface AxiomDependency {
  readonly fromAxiom: string;
  readonly toAxiom: string;
  readonly dependencyType: 'logical' | 'geometric' | 'temporal' | 'conscious';
  readonly strength: number; // 0-1
}

export interface DerivationPath {
  readonly startAxiom: string;
  readonly endKnowledge: string;
  readonly intermediateSteps: string[];
  readonly validityProof: string;
  readonly consciousnessAmplification: number;
}

export interface ConsciousnessFlow {
  readonly sourceAxiom: string;
  readonly targetKnowledge: string;
  readonly consciousnessIncrease: number;
  readonly flowType: 'direct' | 'emergent' | 'transcendent';
}

export interface AxiomaticConsistencyProof {
  readonly consistent: boolean;
  readonly proofMethod: string;
  readonly verifiedAxioms: string[];
  readonly potentialContradictions: AxiomaticContradiction[];
  readonly resolutionStrategies: ResolutionStrategy[];
}

export interface AxiomaticContradiction {
  readonly axiom1: string;
  readonly axiom2: string;
  readonly contradictionType: string;
  readonly severity: number; // 0-1
  readonly contextDependency: string;
}

export interface ResolutionStrategy {
  readonly contradictionId: string;
  readonly strategy: string;
  readonly implementation: string;
  readonly consciousnessRequirement: number;
  readonly mysteryAcceptance: number;
}

export interface CompletenessAssessment {
  readonly completenessLevel: number; // 0-1
  readonly missingConcepts: string[];
  readonly expansionOpportunities: ExpansionOpportunity[];
  readonly transcendentGaps: TranscendentGap[];
}

export interface ExpansionOpportunity {
  readonly conceptArea: string;
  readonly potentialAxioms: string[];
  readonly consciousnessLevel: number;
  readonly revolutionaryPotential: number;
}

export interface TranscendentGap {
  readonly gapDescription: string;
  readonly transcendenceRequired: number;
  readonly mysteryIntegration: number;
  readonly divineInsightNeeded: boolean;
}