/**
 * Sovereignty Utilities - Helper functions for AGS operations
 *
 * Following SOLID principles:
 * - Single Responsibility: Each utility function has a focused purpose
 * - Open/Closed: Extensible through composition
 * - Interface Segregation: Minimal dependencies
 * - Dependency Inversion: Pure functions where possible
 */

import {
  SovereigntyClaiм,
  GovernanceDecision,
  CitizenInput,
  GeographicBounds,
  AuthorityValidation,
  SovereigntyNode
} from '@/types/core';

import {
  vec7,
  harmonize
} from '@universal-life-protocol/hypergraph';

/**
 * Golden ratio constant for phi-based calculations
 */
export const PHI = 1.618033988749895;
export const PHI_INVERSE = 1 / PHI;

/**
 * Sovereignty Claim Utilities
 */
export namespace SovereigntyClaimUtils {
  /**
   * Validate basic sovereignty claim structure
   */
  export function validateClaimStructure(claim: SovereigntyClaiм): { valid: boolean; violations: string[] } {
    const violations: string[] = [];

    if (!claim.id || claim.id.trim().length === 0) {
      violations.push('Claim ID is required');
    }

    if (!claim.authorityType) {
      violations.push('Authority type is required');
    }

    if (!claim.jurisdiction) {
      violations.push('Jurisdiction is required');
    }

    if (!claim.legalBasis) {
      violations.push('Legal basis is required');
    }

    if (!claim.claimant) {
      violations.push('Claimant is required');
    }

    if (!claim.evidence || claim.evidence.length === 0) {
      violations.push('Evidence is required');
    }

    if (claim.timestamp <= 0) {
      violations.push('Valid timestamp is required');
    }

    return {
      valid: violations.length === 0,
      violations
    };
  }

  /**
   * Calculate claim complexity score based on multiple factors
   */
  export function calculateClaimComplexity(claim: SovereigntyClaiм): number {
    const jurisdictionComplexity = calculateJurisdictionComplexity(claim.jurisdiction);
    const evidenceComplexity = Math.min(claim.evidence.length / 10, 1); // Normalize to 0-1
    const authorityComplexity = getAuthorityTypeComplexity(claim.authorityType);
    const legalComplexity = getLegalBasisComplexity(claim.legalBasis);

    return (jurisdictionComplexity + evidenceComplexity + authorityComplexity + legalComplexity) / 4;
  }

  /**
   * Generate sovereignty claim signature for verification
   */
  export function generateClaimSignature(claim: SovereigntyClaiм): string {
    return harmonize({
      id: claim.id,
      authorityType: claim.authorityType,
      jurisdiction: claim.jurisdiction,
      legalBasis: claim.legalBasis,
      claimant: claim.claimant,
      timestamp: claim.timestamp
    });
  }
}

/**
 * Geometric Consensus Utilities
 */
export namespace GeometricConsensusUtils {
  /**
   * Apply golden ratio weighting to citizen inputs
   */
  export function applyPhiWeighting(inputs: CitizenInput[]): CitizenInput[] {
    return inputs.map(input => ({
      ...input,
      vote: {
        ...input.vote,
        weight: (input.vote.weight || 1) * calculatePhiWeight(input.confidence)
      }
    }));
  }

  /**
   * Calculate phi-based weight for minority protection
   */
  export function calculatePhiWeight(confidence: number): number {
    // Higher confidence gets closer to phi ratio, ensuring minority voices are heard
    return PHI_INVERSE + (confidence * (PHI - PHI_INVERSE));
  }

  /**
   * Find geometric centroid of weighted votes
   */
  export function calculateVoteCentroid(votes: CitizenInput[]): { value: any; confidence: number } {
    if (votes.length === 0) {
      throw new Error('Cannot calculate centroid of empty vote set');
    }

    // Convert votes to vector representation
    const voteVectors = votes.map(vote => ({
      vector: voteToVector(vote),
      weight: vote.vote.weight || 1
    }));

    // Calculate weighted centroid
    const totalWeight = voteVectors.reduce((sum, v) => sum + v.weight, 0);
    const centroidComponents = voteVectors.reduce(
      (centroid, v) => {
        const weightRatio = v.weight / totalWeight;
        return centroid.map((component, index) =>
          component + (v.vector.components[index] * weightRatio)
        );
      },
      new Array(7).fill(0) // 7-dimensional vectors
    );

    // Calculate consensus confidence using geometric mean
    const confidenceProduct = votes.reduce((product, vote) => product * vote.confidence, 1);
    const consensusConfidence = Math.pow(confidenceProduct, 1 / votes.length);

    return {
      value: vectorToVoteValue(vec7(...centroidComponents)),
      confidence: consensusConfidence
    };
  }

  /**
   * Convert citizen input to 7-dimensional vector
   */
  function voteToVector(vote: CitizenInput): any {
    return vec7(
      typeof vote.vote.value === 'number' ? vote.vote.value : 0.5,
      vote.confidence,
      vote.vote.weight || 1,
      vote.timestamp / 1000000000, // Normalize timestamp
      vote.vote.type === 'binary' ? 0.2 :
      vote.vote.type === 'ranked' ? 0.4 :
      vote.vote.type === 'approval' ? 0.6 :
      vote.vote.type === 'quadratic' ? 0.8 : 1.0,
      Math.random(), // Entropy component
      PHI_INVERSE // Golden ratio component
    );
  }

  /**
   * Convert vector back to vote value
   */
  function vectorToVoteValue(vector: any): any {
    const [value, confidence, weight, timestamp, type, entropy, phi] = vector.components;

    // Determine vote type based on type component
    if (type <= 0.2) return { type: 'binary', value: value > 0.5 ? 1 : 0 };
    if (type <= 0.4) return { type: 'ranked', value: Math.round(value * 5) }; // 0-5 ranking
    if (type <= 0.6) return { type: 'approval', value: value > 0.5 };
    if (type <= 0.8) return { type: 'quadratic', value: Math.sqrt(value) };
    return { type: 'continuous', value };
  }
}

/**
 * Authority Validation Utilities
 */
export namespace AuthorityValidationUtils {
  /**
   * Combine multiple authority validations using phi weighting
   */
  export function combineValidations(validations: AuthorityValidation[]): AuthorityValidation {
    if (validations.length === 0) {
      throw new Error('Cannot combine empty validation set');
    }

    if (validations.length === 1) {
      return validations[0];
    }

    // Calculate weighted scores using phi ratios
    const weightedScores = validations.map(validation => ({
      legitimacy: validation.legitimacyScore * calculatePhiWeight(validation.confidence),
      confidence: validation.confidence,
      valid: validation.valid
    }));

    // Combine scores using geometric mean for conservative estimation
    const combinedLegitimacy = Math.pow(
      weightedScores.reduce((product, score) => product * score.legitimacy, 1),
      1 / weightedScores.length
    );

    const combinedConfidence = Math.pow(
      weightedScores.reduce((product, score) => product * score.confidence, 1),
      1 / weightedScores.length
    );

    const allValid = weightedScores.every(score => score.valid);

    return {
      valid: allValid,
      axiomaticProof: validations.flatMap(v => v.axiomaticProof),
      geometricConsensus: combineGeometricConsensus(validations.map(v => v.geometricConsensus)),
      legitimacyScore: combinedLegitimacy,
      timestamp: Date.now(),
      confidence: combinedConfidence
    };
  }

  /**
   * Calculate authority trust decay over time
   */
  export function calculateTrustDecay(
    initialTrust: number,
    timestamp: number,
    decayRate: number = 0.1
  ): number {
    const ageInDays = (Date.now() - timestamp) / (1000 * 60 * 60 * 24);
    return Math.max(0, initialTrust * Math.exp(-decayRate * ageInDays * PHI_INVERSE));
  }

  /**
   * Assess sovereignty node network position strength
   */
  export function assessNetworkPosition(
    node: SovereigntyNode,
    allNodes: SovereigntyNode[]
  ): number {
    if (allNodes.length <= 1) return 1;

    const connectionRatio = node.connections.length / (allNodes.length - 1);
    const trustRatio = node.trustLevel;
    const verificationStrength = node.verification?.confidence || 0;

    // Use phi weighting for optimal network positioning
    return (connectionRatio * PHI_INVERSE + trustRatio * PHI + verificationStrength) / (1 + PHI + PHI_INVERSE);
  }
}

/**
 * Jurisdiction and Geographic Utilities
 */
export namespace JurisdictionUtils {
  /**
   * Calculate overlap between two geographic bounds
   */
  export function calculateJurisdictionOverlap(
    bounds1: GeographicBounds,
    bounds2: GeographicBounds
  ): number {
    // Simplified overlap calculation - would need more sophisticated geographic logic
    if (bounds1.type !== bounds2.type) {
      return 0; // Different jurisdiction types don't overlap
    }

    if (bounds1.type === 'digital-space') {
      // Digital spaces can have complex overlaps
      return bounds1.description === bounds2.description ? 1 : 0;
    }

    if (bounds1.coordinates && bounds2.coordinates) {
      // Calculate geographic distance as inverse of overlap
      const distance = calculateGeographicDistance(bounds1.coordinates, bounds2.coordinates);
      return Math.max(0, 1 - (distance / 1000)); // Normalize to 0-1
    }

    // Default to description similarity for non-coordinate jurisdictions
    return calculateDescriptionSimilarity(bounds1.description, bounds2.description);
  }

  /**
   * Calculate distance between two coordinate points
   */
  function calculateGeographicDistance(
    coord1: { latitude: number; longitude: number },
    coord2: { latitude: number; longitude: number }
  ): number {
    const R = 6371; // Earth's radius in kilometers
    const dLat = toRadians(coord2.latitude - coord1.latitude);
    const dLon = toRadians(coord2.longitude - coord1.longitude);

    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(toRadians(coord1.latitude)) * Math.cos(toRadians(coord2.latitude)) *
              Math.sin(dLon / 2) * Math.sin(dLon / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  /**
   * Calculate similarity between jurisdiction descriptions
   */
  function calculateDescriptionSimilarity(desc1: string, desc2: string): number {
    const words1 = desc1.toLowerCase().split(/\s+/);
    const words2 = desc2.toLowerCase().split(/\s+/);

    const intersection = words1.filter(word => words2.includes(word));
    const union = new Set([...words1, ...words2]);

    return intersection.length / union.size; // Jaccard similarity
  }
}

// Helper functions
function calculateJurisdictionComplexity(jurisdiction: GeographicBounds): number {
  const typeComplexity = {
    'point': 0.1,
    'area': 0.3,
    'jurisdiction': 0.7,
    'digital-space': 0.9
  };

  const baseComplexity = typeComplexity[jurisdiction.type] || 0.5;
  const populationFactor = jurisdiction.population ? Math.min(jurisdiction.population / 1000000, 1) : 0.5;

  return (baseComplexity + populationFactor) / 2;
}

function getAuthorityTypeComplexity(authorityType: string): number {
  const complexity = {
    'democratic': 0.8,
    'constitutional': 0.9,
    'treaty-based': 0.7,
    'delegated': 0.6,
    'emergency': 0.4
  };

  return complexity[authorityType] || 0.5;
}

function getLegalBasisComplexity(legalBasis: any): number {
  const typeComplexity = {
    'constitution': 0.9,
    'treaty': 0.8,
    'law': 0.6,
    'custom': 0.4,
    'consensus': 0.7
  };

  return typeComplexity[legalBasis.type] || 0.5;
}

function combineGeometricConsensus(consensuses: any[]): any {
  // Simplified combination - would need more sophisticated geometric logic
  const avgAgreement = consensuses.reduce((sum, c) => sum + c.agreement, 0) / consensuses.length;
  const avgGeometricScore = consensuses.reduce((sum, c) => sum + c.geometricScore, 0) / consensuses.length;

  return {
    agreement: avgAgreement,
    geometricScore: avgGeometricScore,
    participants: consensuses.reduce((sum, c) => sum + c.participants, 0),
    convergenceTime: Math.max(...consensuses.map(c => c.convergenceTime)),
    proof: consensuses[0].proof, // Use first proof as representative
    minorityProtection: consensuses[0].minorityProtection // Use first protection as representative
  };
}

function toRadians(degrees: number): number {
  return degrees * (Math.PI / 180);
}

function calculatePhiWeight(confidence: number): number {
  return PHI_INVERSE + (confidence * (PHI - PHI_INVERSE));
}