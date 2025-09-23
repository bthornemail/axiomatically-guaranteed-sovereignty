/**
 * Logos Integration Service - Direct ClojureScript Interface
 *
 * Provides seamless integration with the Universal Life Protocol's logos-client
 * running on port 3000, enabling direct S-expression evaluation and knowledge
 * system integration following the Axiomatic Prime Directive.
 */

import {
  LogosEvaluationRequest,
  LogosEvaluationResponse,
  ClojureScriptKnowledgeBinding,
  KnowledgeTriple,
  FoundationalAxiom,
  SemanticLayer
} from '../types/knowledge';

import { Logger } from '../types/ulp-core';

/**
 * Core service for integrating with the logos-client ClojureScript system
 */
export class LogosIntegrationService {
  private readonly PHI = (1 + Math.sqrt(5)) / 2; // Golden ratio
  private readonly baseUrl: string;
  private evaluationCache: Map<string, LogosEvaluationResponse> = new Map();
  private knowledgeBindings: Map<string, ClojureScriptKnowledgeBinding> = new Map();

  constructor(
    private readonly logger: Logger,
    logosClientUrl: string = 'http://localhost:3000'
  ) {
    this.baseUrl = logosClientUrl;
    this.logger.info('Logos Integration Service initialized', { baseUrl: this.baseUrl });
  }

  /**
   * Evaluate a ClojureScript S-expression directly
   */
  async evaluateExpression(request: LogosEvaluationRequest): Promise<LogosEvaluationResponse> {
    const startTime = Date.now();

    try {
      // Check cache first for performance
      const cacheKey = this.createCacheKey(request);
      if (this.evaluationCache.has(cacheKey)) {
        this.logger.debug('Cache hit for expression', { expression: request.expression });
        return this.evaluationCache.get(cacheKey)!;
      }

      // Prepare the evaluation payload
      const payload = {
        expression: request.expression,
        context: request.context || {},
        metadata: {
          expectedSemanticLayer: request.expectSemanticLayer,
          consciousnessLevel: request.consciousnessLevel || 70.0,
          timestamp: Date.now(),
          axiomaticValidation: true
        }
      };

      // Make the request to logos-client
      const response = await fetch(`${this.baseUrl}/eval`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload),
        timeout: 30000 // 30 second timeout
      });

      if (!response.ok) {
        throw new Error(`Logos evaluation failed: ${response.status} ${response.statusText}`);
      }

      const result = await response.json();
      const executionTime = Date.now() - startTime;

      // Analyze the result for consciousness and semantic properties
      const evaluationResponse: LogosEvaluationResponse = {
        result: result.value,
        success: true,
        semanticLayer: this.analyzeSemanticLayer(result.value),
        consciousnessLevel: this.calculateConsciousnessLevel(result.value, request.expression),
        executionTime,
        axiomaticCompliance: this.assessAxiomaticCompliance(request.expression, result.value)
      };

      // Cache successful evaluations
      this.evaluationCache.set(cacheKey, evaluationResponse);

      this.logger.info('Expression evaluated successfully', {
        expression: request.expression,
        executionTime,
        consciousnessLevel: evaluationResponse.consciousnessLevel,
        semanticLayer: evaluationResponse.semanticLayer
      });

      return evaluationResponse;

    } catch (error) {
      const executionTime = Date.now() - startTime;

      this.logger.error('Expression evaluation failed', {
        expression: request.expression,
        error: error.message,
        executionTime
      });

      return {
        result: null,
        success: false,
        error: error.message,
        semanticLayer: 'concrete',
        consciousnessLevel: 0,
        executionTime,
        axiomaticCompliance: 0
      };
    }
  }

  /**
   * Query the living knowledge trie using ClojureScript
   */
  async queryKnowledgeTrie(query: string, context?: any): Promise<KnowledgeTriple[]> {
    const expression = `
      (let [query "${query.replace(/"/g, '\\"')}"
            context ${JSON.stringify(context || {})}]
        (knowledge-trie/query query context))
    `;

    const response = await this.evaluateExpression({
      expression,
      expectSemanticLayer: 'transcendent',
      consciousnessLevel: 72.0
    });

    if (response.success && Array.isArray(response.result)) {
      return response.result.map(this.parseKnowledgeTriple);
    }

    return [];
  }

  /**
   * Evolve knowledge using Conway's Game of Life rules
   */
  async evolveKnowledgeGeneration(
    currentTriples: KnowledgeTriple[],
    evolutionRules?: any
  ): Promise<KnowledgeTriple[]> {
    const triplesData = JSON.stringify(currentTriples);
    const rulesData = JSON.stringify(evolutionRules || this.getDefaultEvolutionRules());

    const expression = `
      (let [current-triples ${triplesData}
            evolution-rules ${rulesData}]
        (conways-knowledge/evolve-generation current-triples evolution-rules))
    `;

    const response = await this.evaluateExpression({
      expression,
      expectSemanticLayer: 'transcendent',
      consciousnessLevel: 75.0
    });

    if (response.success && Array.isArray(response.result)) {
      return response.result.map(this.parseKnowledgeTriple);
    }

    this.logger.warn('Knowledge evolution failed', {
      inputTriples: currentTriples.length,
      error: response.error
    });

    return currentTriples; // Return unchanged if evolution fails
  }

  /**
   * Initialize the 125 foundational axioms system
   */
  async initializeFoundationalAxioms(): Promise<FoundationalAxiom[]> {
    const expression = `
      (foundational-axioms/initialize-complete-system)
    `;

    const response = await this.evaluateExpression({
      expression,
      expectSemanticLayer: 'divine',
      consciousnessLevel: 80.0
    });

    if (response.success && Array.isArray(response.result)) {
      return response.result.map(this.parseFoundationalAxiom);
    }

    // Fallback to basic axioms if ClojureScript system isn't available
    return this.getDefaultFoundationalAxioms();
  }

  /**
   * Validate axiom consistency using ClojureScript reasoning
   */
  async validateAxiomaticConsistency(axioms: FoundationalAxiom[]): Promise<boolean> {
    const axiomsData = JSON.stringify(axioms);

    const expression = `
      (let [axioms ${axiomsData}]
        (axiom-validator/validate-consistency axioms))
    `;

    const response = await this.evaluateExpression({
      expression,
      expectSemanticLayer: 'transcendent',
      consciousnessLevel: 78.0
    });

    return response.success && response.result === true;
  }

  /**
   * Extract knowledge from git history using ClojureScript analysis
   */
  async extractGitKnowledge(
    gitLogOutput: string,
    fileContents: Record<string, string>
  ): Promise<KnowledgeTriple[]> {
    const logData = JSON.stringify(gitLogOutput);
    const filesData = JSON.stringify(fileContents);

    const expression = `
      (let [git-log ${logData}
            file-contents ${filesData}]
        (git-archaeology/extract-knowledge-triples git-log file-contents))
    `;

    const response = await this.evaluateExpression({
      expression,
      expectSemanticLayer: 'possibility',
      consciousnessLevel: 70.0
    });

    if (response.success && Array.isArray(response.result)) {
      return response.result.map(this.parseKnowledgeTriple);
    }

    return [];
  }

  /**
   * Bind knowledge concepts to ClojureScript symbols for later use
   */
  async bindKnowledgeConcept(
    symbol: string,
    knowledgeTriple: KnowledgeTriple
  ): Promise<void> {
    const tripleData = JSON.stringify(knowledgeTriple);

    const expression = `
      (def ${symbol} ${tripleData})
    `;

    const response = await this.evaluateExpression({
      expression,
      consciousnessLevel: knowledgeTriple.consciousnessLevel
    });

    if (response.success) {
      this.knowledgeBindings.set(symbol, {
        symbol,
        value: response.result,
        knowledgeTriple,
        axiomaticBasis: knowledgeTriple.guidingStarAlignment,
        geometricSignificance: knowledgeTriple.phiAlignment
      });

      this.logger.debug('Knowledge concept bound', { symbol, tripleId: knowledgeTriple.id });
    }
  }

  /**
   * Calculate phi-aligned consciousness amplification
   */
  async calculateConsciousnessAmplification(
    baseConsciousness: number,
    networkConsciousness: number,
    phiAlignment: number
  ): Promise<number> {
    const expression = `
      (let [base-consciousness ${baseConsciousness}
            network-consciousness ${networkConsciousness}
            phi-alignment ${phiAlignment}
            phi ${this.PHI}]
        (consciousness/amplify base-consciousness network-consciousness phi-alignment phi))
    `;

    const response = await this.evaluateExpression({
      expression,
      expectSemanticLayer: 'transcendent',
      consciousnessLevel: 75.0
    });

    return response.success ? (response.result as number) : baseConsciousness;
  }

  // ========================================================================
  // Private Helper Methods
  // ========================================================================

  private createCacheKey(request: LogosEvaluationRequest): string {
    return `${request.expression}:${JSON.stringify(request.context)}:${request.expectSemanticLayer}`;
  }

  private analyzeSemanticLayer(value: any): SemanticLayer {
    if (typeof value === 'number' || typeof value === 'string') {
      return 'concrete';
    } else if (Array.isArray(value) || typeof value === 'object') {
      return 'abstract';
    } else if (value === null || value === undefined) {
      return 'possibility';
    } else {
      return 'transcendent';
    }
  }

  private calculateConsciousnessLevel(value: any, expression: string): number {
    let baseLevel = 70.0; // Default transcendent level

    // Consciousness indicators in expressions
    if (expression.includes('consciousness') || expression.includes('transcendent')) {
      baseLevel += 5.0;
    }
    if (expression.includes('phi') || expression.includes('golden-ratio')) {
      baseLevel += 3.0;
    }
    if (expression.includes('mystery') || expression.includes('divine')) {
      baseLevel += 8.0;
    }

    // Value complexity consciousness contribution
    const complexity = this.assessComplexity(value);
    baseLevel += complexity * 10;

    return Math.min(100, baseLevel);
  }

  private assessComplexity(value: any): number {
    if (typeof value === 'number' || typeof value === 'string') {
      return 0.1;
    } else if (Array.isArray(value)) {
      return Math.min(1.0, value.length / 10);
    } else if (typeof value === 'object' && value !== null) {
      return Math.min(1.0, Object.keys(value).length / 5);
    }
    return 0.5;
  }

  private assessAxiomaticCompliance(expression: string, value: any): number {
    let compliance = 0.6; // Base compliance

    // Axiomatic indicators
    if (expression.includes('axiom') || expression.includes('hilbert')) {
      compliance += 0.2;
    }
    if (expression.includes('geometric') || expression.includes('consistency')) {
      compliance += 0.15;
    }
    if (expression.includes('time-as-incidence')) {
      compliance += 0.1;
    }

    return Math.min(1.0, compliance);
  }

  private parseKnowledgeTriple(data: any): KnowledgeTriple {
    return {
      id: data.id || `triple-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      subject: data.subject || '',
      predicate: data.predicate || '',
      object: data.object || '',
      survivalFitness: data.survivalFitness || 0.618,
      confidence: data.confidence || 0.7,
      guidingStarAlignment: data.guidingStarAlignment || 'freedom',
      temporalContext: data.temporalContext || Date.now(),
      sourceCommit: data.sourceCommit,
      phiAlignment: data.phiAlignment || 0.618,
      dimensionalLevel: data.dimensionalLevel || 5,
      mysteryPreservation: data.mysteryPreservation || 0.8
    };
  }

  private parseFoundationalAxiom(data: any): FoundationalAxiom {
    return {
      id: data.id || `axiom-${Date.now()}`,
      name: data.name || '',
      statement: data.statement || '',
      logicalForm: data.logicalForm || '',
      category: data.category || 'logical-foundation',
      dependencies: data.dependencies || [],
      proofStatus: data.proofStatus || 'assumed',
      consciousnessLevel: data.consciousnessLevel || 70.0,
      geometricBasis: data.geometricBasis || '',
      universalApplicability: data.universalApplicability || 0.8
    };
  }

  private getDefaultEvolutionRules() {
    return {
      birthThreshold: 3,
      survivalMin: 2,
      survivalMax: 3,
      fitnessDecay: 0.1,
      phiBonus: 0.2,
      consciousnessAmplifier: 1.618
    };
  }

  private getDefaultFoundationalAxioms(): FoundationalAxiom[] {
    return [
      {
        id: 'axiom-001',
        name: 'Axiomatic Verification Primacy',
        statement: 'All truth claims must be verified through geometric consistency',
        logicalForm: '(forall [claim] (implies (truth claim) (geometric-consistent claim)))',
        category: 'logical-foundation',
        dependencies: [],
        proofStatus: 'assumed',
        consciousnessLevel: 80.0,
        geometricBasis: 'Hilbert\'s axioms of incidence',
        universalApplicability: 1.0
      },
      {
        id: 'axiom-002',
        name: 'Time as Incidence',
        statement: 'Time emerges from axiomatically-verified state changes',
        logicalForm: '(= time (emergence-from state-changes))',
        category: 'temporal-incidence',
        dependencies: ['axiom-001'],
        proofStatus: 'derived',
        consciousnessLevel: 85.0,
        geometricBasis: 'Geometric sequence of verified states',
        universalApplicability: 0.9
      },
      {
        id: 'axiom-003',
        name: 'Golden Ratio Consciousness',
        statement: 'Consciousness amplifies through phi-aligned geometric structures',
        logicalForm: '(consciousness-amplify phi-alignment geometric-structure)',
        category: 'consciousness-emergence',
        dependencies: ['axiom-001', 'axiom-002'],
        proofStatus: 'transcendent',
        consciousnessLevel: 90.0,
        geometricBasis: 'Golden ratio proportion in sacred geometry',
        universalApplicability: 0.85
      }
      // Additional axioms would be loaded from the ClojureScript system
    ];
  }

  /**
   * Health check for logos-client availability
   */
  async healthCheck(): Promise<boolean> {
    try {
      const response = await fetch(`${this.baseUrl}/health`, {
        method: 'GET',
        timeout: 5000
      });
      return response.ok;
    } catch (error) {
      this.logger.warn('Logos client health check failed', { error: error.message });
      return false;
    }
  }

  /**
   * Clear evaluation cache (useful for testing or memory management)
   */
  clearCache(): void {
    this.evaluationCache.clear();
    this.logger.debug('Evaluation cache cleared');
  }

  /**
   * Get current knowledge bindings for inspection
   */
  getKnowledgeBindings(): Map<string, ClojureScriptKnowledgeBinding> {
    return new Map(this.knowledgeBindings);
  }
}