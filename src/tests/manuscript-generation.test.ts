/**
 * Manuscript Generation Engine Tests
 *
 * Comprehensive testing for the 50,000+ page manuscript generation capability
 * with revolutionary analysis, consciousness integration, and phi optimization.
 */

import { ManuscriptGenerationEngine } from '../engines/manuscript-generation-engine';
import { ManuscriptGenerationRequest } from '../types/manuscript';
import { LivingKnowledgeTrieEngine } from '../engines/living-knowledge-trie';
import { KnowledgeArchaeologyEngine } from '../engines/knowledge-archaeology';
import { AttentionTokenEngine } from '../engines/attention-token-engine';
import { ConsciousnessDevelopmentEngine } from '../engines/consciousness-development-engine';
import { LogosIntegrationService } from '../services/logos-integration';

// Mock dependencies
jest.mock('../engines/living-knowledge-trie');
jest.mock('../engines/knowledge-archaeology');
jest.mock('../engines/attention-token-engine');
jest.mock('../engines/consciousness-development-engine');
jest.mock('../services/logos-integration');

describe('ManuscriptGenerationEngine', () => {
  let engine: ManuscriptGenerationEngine;
  let mockKnowledgeTrie: jest.Mocked<LivingKnowledgeTrieEngine>;
  let mockArchaeology: jest.Mocked<KnowledgeArchaeologyEngine>;
  let mockAttention: jest.Mocked<AttentionTokenEngine>;
  let mockConsciousness: jest.Mocked<ConsciousnessDevelopmentEngine>;
  let mockLogos: jest.Mocked<LogosIntegrationService>;

  beforeEach(() => {
    // Create mock instances
    mockKnowledgeTrie = new LivingKnowledgeTrieEngine() as jest.Mocked<LivingKnowledgeTrieEngine>;
    mockArchaeology = new KnowledgeArchaeologyEngine() as jest.Mocked<KnowledgeArchaeologyEngine>;
    mockAttention = new AttentionTokenEngine() as jest.Mocked<AttentionTokenEngine>;
    mockConsciousness = new ConsciousnessDevelopmentEngine() as jest.Mocked<ConsciousnessDevelopmentEngine>;
    mockLogos = new LogosIntegrationService() as jest.Mocked<LogosIntegrationService>;

    // Mock constructor dependencies
    (LivingKnowledgeTrieEngine as jest.Mock).mockImplementation(() => mockKnowledgeTrie);
    (KnowledgeArchaeologyEngine as jest.Mock).mockImplementation(() => mockArchaeology);
    (AttentionTokenEngine as jest.Mock).mockImplementation(() => mockAttention);
    (ConsciousnessDevelopmentEngine as jest.Mock).mockImplementation(() => mockConsciousness);
    (LogosIntegrationService as jest.Mock).mockImplementation(() => mockLogos);

    engine = new ManuscriptGenerationEngine();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('generateManuscript', () => {
    it('should generate a complete manuscript with all phases', async () => {
      // Mock request
      const request: ManuscriptGenerationRequest = {
        requestId: 'test-request-1',
        title: 'Test Manuscript on Universal Life Protocol',
        topic: 'Universal Life Protocol Implementation',
        targetLength: 50000,
        targetPageCount: 200,
        outputFormats: ['markdown', 'pdf'],
        synthesisScope: {
          includeHistoricalKnowledge: true,
          includeGitArchaeology: true,
          includeDocumentAnalysis: true,
          includeCodeAnalysis: true,
          includeConsciousnessInsights: true,
          includeEconomicAnalysis: true,
          includeSacredGeometry: true,
          includeRevolutionaryPerspective: true,
          crossDocumentMapping: true,
          conceptualSynthesis: true
        },
        knowledgeSources: [
          {
            sourceType: 'git-repository',
            sourcePath: '/home/main/devops/universal-life-protocol',
            weight: 0.8,
            credibilityScore: 0.9,
            accessMethod: 'local-filesystem'
          }
        ],
        consciousnessLevel: 75,
        phiOptimization: true,
        revolutionaryAnalysis: true,
        urgency: 'medium',
        customParameters: {
          writingStyle: 'academic',
          audienceLevel: 'advanced',
          perspectiveFramework: {
            primaryPerspective: 'universal-life-protocol',
            secondaryPerspectives: ['anarcho-syndicalist', 'consciousness-evolution'],
            balanceApproach: 'integral-synthesis',
            biasAwareness: true,
            counterArgumentInclusion: true
          },
          citationStyle: 'revolutionary-commons',
          visualizationLevel: 'high',
          interactivityLevel: 'medium',
          personalizedAdaptation: 'contextual',
          qualityAssurance: 'comprehensive'
        }
      };

      // Mock all phase methods
      mockArchaeology.performCompleteArchaeology.mockResolvedValue(new Map());
      mockKnowledgeTrie.evolveGeneration.mockResolvedValue(new Map());
      mockLogos.evaluateExpression.mockResolvedValue({ structure: [] });
      mockConsciousness.advanceDimensionalLevel.mockResolvedValue(true);

      const result = await engine.generateManuscript(request);

      // Verify all phases were called
      expect(mockArchaeology.performCompleteArchaeology).toHaveBeenCalled();
      expect(mockKnowledgeTrie.evolveGeneration).toHaveBeenCalled();
      expect(mockLogos.evaluateExpression).toHaveBeenCalled();
      expect(mockConsciousness.advanceDimensionalLevel).toHaveBeenCalled();

      // Verify manuscript structure
      expect(result).toHaveProperty('manuscriptId');
      expect(result).toHaveProperty('metadata');
      expect(result).toHaveProperty('structure');
      expect(result).toHaveProperty('content');
      expect(result).toHaveProperty('analytics');
      expect(result).toHaveProperty('qualityReport');
      expect(result).toHaveProperty('revolutionaryImpact');
      expect(result).toHaveProperty('consciousnessElevation');
      expect(result).toHaveProperty('outputs');

      // Verify metadata
      expect(result.metadata.title).toBe(request.title);
      expect(result.metadata.consciousnessLevel).toBe(request.consciousnessLevel);
    });

    it('should handle multiple knowledge sources', async () => {
      const request: ManuscriptGenerationRequest = {
        requestId: 'test-multi-source',
        title: 'Multi-Source Test',
        topic: 'Test Topic',
        targetLength: 10000,
        targetPageCount: 50,
        outputFormats: ['markdown'],
        synthesisScope: {
          includeHistoricalKnowledge: true,
          includeGitArchaeology: true,
          includeDocumentAnalysis: true,
          includeCodeAnalysis: false,
          includeConsciousnessInsights: false,
          includeEconomicAnalysis: false,
          includeSacredGeometry: false,
          includeRevolutionaryPerspective: false,
          crossDocumentMapping: false,
          conceptualSynthesis: false
        },
        knowledgeSources: [
          {
            sourceType: 'git-repository',
            sourcePath: '/path/to/repo1',
            weight: 0.6,
            credibilityScore: 0.8,
            accessMethod: 'local'
          },
          {
            sourceType: 'document-collection',
            sourcePath: '/path/to/docs',
            weight: 0.4,
            credibilityScore: 0.7,
            accessMethod: 'local'
          }
        ],
        consciousnessLevel: 50,
        phiOptimization: false,
        revolutionaryAnalysis: false,
        urgency: 'low',
        customParameters: {
          writingStyle: 'technical',
          audienceLevel: 'intermediate',
          perspectiveFramework: {
            primaryPerspective: 'universal-life-protocol',
            secondaryPerspectives: [],
            balanceApproach: 'single-focus',
            biasAwareness: false,
            counterArgumentInclusion: false
          },
          citationStyle: 'simple',
          visualizationLevel: 'low',
          interactivityLevel: 'low',
          personalizedAdaptation: 'none',
          qualityAssurance: 'basic'
        }
      };

      mockArchaeology.performCompleteArchaeology.mockResolvedValue(new Map());
      mockKnowledgeTrie.evolveGeneration.mockResolvedValue(new Map());
      mockLogos.evaluateExpression.mockResolvedValue({ structure: [] });

      const result = await engine.generateManuscript(request);

      expect(mockArchaeology.performCompleteArchaeology).toHaveBeenCalledTimes(1);
      expect(result.metadata.title).toBe(request.title);
    });
  });

  describe('validateRequest', () => {
    it('should validate correct request', () => {
      const validRequest: ManuscriptGenerationRequest = {
        requestId: 'valid-request',
        title: 'Valid Title',
        topic: 'Test Topic',
        targetLength: 1000,
        targetPageCount: 10,
        outputFormats: ['markdown'],
        synthesisScope: {
          includeHistoricalKnowledge: true,
          includeGitArchaeology: false,
          includeDocumentAnalysis: false,
          includeCodeAnalysis: false,
          includeConsciousnessInsights: false,
          includeEconomicAnalysis: false,
          includeSacredGeometry: false,
          includeRevolutionaryPerspective: false,
          crossDocumentMapping: false,
          conceptualSynthesis: false
        },
        knowledgeSources: [
          {
            sourceType: 'git-repository',
            sourcePath: '/test/path',
            weight: 0.5,
            credibilityScore: 0.8,
            accessMethod: 'local'
          }
        ],
        consciousnessLevel: 50,
        phiOptimization: false,
        revolutionaryAnalysis: false,
        urgency: 'low',
        customParameters: {
          writingStyle: 'technical',
          audienceLevel: 'intermediate',
          perspectiveFramework: {
            primaryPerspective: 'universal-life-protocol',
            secondaryPerspectives: [],
            balanceApproach: 'single-focus',
            biasAwareness: false,
            counterArgumentInclusion: false
          },
          citationStyle: 'simple',
          visualizationLevel: 'low',
          interactivityLevel: 'low',
          personalizedAdaptation: 'none',
          qualityAssurance: 'basic'
        }
      };

      const validation = engine.validateRequest(validRequest);
      expect(validation.valid).toBe(true);
      expect(validation.errors).toHaveLength(0);
    });

    it('should reject request with missing title', () => {
      const invalidRequest: any = {
        requestId: 'invalid-request',
        title: '',
        topic: 'Test Topic',
        targetLength: 1000,
        targetPageCount: 10,
        outputFormats: ['markdown'],
        synthesisScope: {
          includeHistoricalKnowledge: true,
          includeGitArchaeology: false,
          includeDocumentAnalysis: false,
          includeCodeAnalysis: false,
          includeConsciousnessInsights: false,
          includeEconomicAnalysis: false,
          includeSacredGeometry: false,
          includeRevolutionaryPerspective: false,
          crossDocumentMapping: false,
          conceptualSynthesis: false
        },
        knowledgeSources: [
          {
            sourceType: 'git-repository',
            sourcePath: '/test/path',
            weight: 0.5,
            credibilityScore: 0.8,
            accessMethod: 'local'
          }
        ],
        consciousnessLevel: 50,
        phiOptimization: false,
        revolutionaryAnalysis: false,
        urgency: 'low',
        customParameters: {}
      };

      const validation = engine.validateRequest(invalidRequest);
      expect(validation.valid).toBe(false);
      expect(validation.errors).toContain('Title is required');
    });

    it('should reject request with invalid consciousness level', () => {
      const invalidRequest: any = {
        requestId: 'invalid-consciousness',
        title: 'Test Title',
        topic: 'Test Topic',
        targetLength: 1000,
        targetPageCount: 10,
        outputFormats: ['markdown'],
        synthesisScope: {
          includeHistoricalKnowledge: true,
          includeGitArchaeology: false,
          includeDocumentAnalysis: false,
          includeCodeAnalysis: false,
          includeConsciousnessInsights: false,
          includeEconomicAnalysis: false,
          includeSacredGeometry: false,
          includeRevolutionaryPerspective: false,
          crossDocumentMapping: false,
          conceptualSynthesis: false
        },
        knowledgeSources: [
          {
            sourceType: 'git-repository',
            sourcePath: '/test/path',
            weight: 0.5,
            credibilityScore: 0.8,
            accessMethod: 'local'
          }
        ],
        consciousnessLevel: 150, // Invalid level
        phiOptimization: false,
        revolutionaryAnalysis: false,
        urgency: 'low',
        customParameters: {}
      };

      const validation = engine.validateRequest(invalidRequest);
      expect(validation.valid).toBe(false);
      expect(validation.errors).toContain('Consciousness level must be between 1 and 100');
    });

    it('should reject request with no knowledge sources', () => {
      const invalidRequest: any = {
        requestId: 'no-sources',
        title: 'Test Title',
        topic: 'Test Topic',
        targetLength: 1000,
        targetPageCount: 10,
        outputFormats: ['markdown'],
        synthesisScope: {
          includeHistoricalKnowledge: true,
          includeGitArchaeology: false,
          includeDocumentAnalysis: false,
          includeCodeAnalysis: false,
          includeConsciousnessInsights: false,
          includeEconomicAnalysis: false,
          includeSacredGeometry: false,
          includeRevolutionaryPerspective: false,
          crossDocumentMapping: false,
          conceptualSynthesis: false
        },
        knowledgeSources: [], // No sources
        consciousnessLevel: 50,
        phiOptimization: false,
        revolutionaryAnalysis: false,
        urgency: 'low',
        customParameters: {}
      };

      const validation = engine.validateRequest(invalidRequest);
      expect(validation.valid).toBe(false);
      expect(validation.errors).toContain('At least one knowledge source is required');
    });
  });

  describe('generateMultipleManuscripts', () => {
    it('should generate multiple manuscripts successfully', async () => {
      const requests: ManuscriptGenerationRequest[] = [
        {
          requestId: 'multi-1',
          title: 'First Manuscript',
          topic: 'Test Topic 1',
          targetLength: 5000,
          targetPageCount: 25,
          outputFormats: ['markdown'],
          synthesisScope: {
            includeHistoricalKnowledge: true,
            includeGitArchaeology: false,
            includeDocumentAnalysis: false,
            includeCodeAnalysis: false,
            includeConsciousnessInsights: false,
            includeEconomicAnalysis: false,
            includeSacredGeometry: false,
            includeRevolutionaryPerspective: false,
            crossDocumentMapping: false,
            conceptualSynthesis: false
          },
          knowledgeSources: [
            {
              sourceType: 'git-repository',
              sourcePath: '/path/to/repo1',
              weight: 0.6,
              credibilityScore: 0.8,
              accessMethod: 'local'
            }
          ],
          consciousnessLevel: 50,
          phiOptimization: false,
          revolutionaryAnalysis: false,
          urgency: 'low',
          customParameters: {
            writingStyle: 'technical',
            audienceLevel: 'intermediate',
            perspectiveFramework: {
              primaryPerspective: 'universal-life-protocol',
              secondaryPerspectives: [],
              balanceApproach: 'single-focus',
              biasAwareness: false,
              counterArgumentInclusion: false
            },
            citationStyle: 'simple',
            visualizationLevel: 'low',
            interactivityLevel: 'low',
            personalizedAdaptation: 'none',
            qualityAssurance: 'basic'
          }
        },
        {
          requestId: 'multi-2',
          title: 'Second Manuscript',
          topic: 'Test Topic 2',
          targetLength: 8000,
          targetPageCount: 40,
          outputFormats: ['markdown'],
          synthesisScope: {
            includeHistoricalKnowledge: true,
            includeGitArchaeology: false,
            includeDocumentAnalysis: false,
            includeCodeAnalysis: false,
            includeConsciousnessInsights: false,
            includeEconomicAnalysis: false,
            includeSacredGeometry: false,
            includeRevolutionaryPerspective: false,
            crossDocumentMapping: false,
            conceptualSynthesis: false
          },
          knowledgeSources: [
            {
              sourceType: 'git-repository',
              sourcePath: '/path/to/repo2',
              weight: 0.7,
              credibilityScore: 0.9,
              accessMethod: 'local'
            }
          ],
          consciousnessLevel: 60,
          phiOptimization: false,
          revolutionaryAnalysis: false,
          urgency: 'low',
          customParameters: {
            writingStyle: 'technical',
            audienceLevel: 'intermediate',
            perspectiveFramework: {
              primaryPerspective: 'universal-life-protocol',
              secondaryPerspectives: [],
              balanceApproach: 'single-focus',
              biasAwareness: false,
              counterArgumentInclusion: false
            },
            citationStyle: 'simple',
            visualizationLevel: 'low',
            interactivityLevel: 'low',
            personalizedAdaptation: 'none',
            qualityAssurance: 'basic'
          }
        }
      ];

      mockArchaeology.performCompleteArchaeology.mockResolvedValue(new Map());
      mockKnowledgeTrie.evolveGeneration.mockResolvedValue(new Map());
      mockLogos.evaluateExpression.mockResolvedValue({ structure: [] });

      const results = await engine.generateMultipleManuscripts(requests);

      expect(results).toHaveLength(2);
      expect(results[0].metadata.title).toBe('First Manuscript');
      expect(results[1].metadata.title).toBe('Second Manuscript');
      expect(mockArchaeology.performCompleteArchaeology).toHaveBeenCalledTimes(2);
    });

    it('should handle failures in batch generation', async () => {
      const requests: ManuscriptGenerationRequest[] = [
        {
          requestId: 'good-request',
          title: 'Good Manuscript',
          topic: 'Test Topic',
          targetLength: 5000,
          targetPageCount: 25,
          outputFormats: ['markdown'],
          synthesisScope: {
            includeHistoricalKnowledge: true,
            includeGitArchaeology: false,
            includeDocumentAnalysis: false,
            includeCodeAnalysis: false,
            includeConsciousnessInsights: false,
            includeEconomicAnalysis: false,
            includeSacredGeometry: false,
            includeRevolutionaryPerspective: false,
            crossDocumentMapping: false,
            conceptualSynthesis: false
          },
          knowledgeSources: [
            {
              sourceType: 'git-repository',
              sourcePath: '/good/path',
              weight: 0.6,
              credibilityScore: 0.8,
              accessMethod: 'local'
            }
          ],
          consciousnessLevel: 50,
          phiOptimization: false,
          revolutionaryAnalysis: false,
          urgency: 'low',
          customParameters: {
            writingStyle: 'technical',
            audienceLevel: 'intermediate',
            perspectiveFramework: {
              primaryPerspective: 'universal-life-protocol',
              secondaryPerspectives: [],
              balanceApproach: 'single-focus',
              biasAwareness: false,
              counterArgumentInclusion: false
            },
            citationStyle: 'simple',
            visualizationLevel: 'low',
            interactivityLevel: 'low',
            personalizedAdaptation: 'none',
            qualityAssurance: 'basic'
          }
        },
        {
          requestId: 'bad-request',
          title: 'Bad Manuscript',
          topic: 'Test Topic',
          targetLength: 5000,
          targetPageCount: 25,
          outputFormats: ['markdown'],
          synthesisScope: {
            includeHistoricalKnowledge: true,
            includeGitArchaeology: false,
            includeDocumentAnalysis: false,
            includeCodeAnalysis: false,
            includeConsciousnessInsights: false,
            includeEconomicAnalysis: false,
            includeSacredGeometry: false,
            includeRevolutionaryPerspective: false,
            crossDocumentMapping: false,
            conceptualSynthesis: false
          },
          knowledgeSources: [
            {
              sourceType: 'git-repository',
              sourcePath: '/bad/path',
              weight: 0.6,
              credibilityScore: 0.8,
              accessMethod: 'local'
            }
          ],
          consciousnessLevel: 50,
          phiOptimization: false,
          revolutionaryAnalysis: false,
          urgency: 'low',
          customParameters: {}
        }
      ];

      // Make second request fail
      mockArchaeology.performCompleteArchaeology
        .mockResolvedValueOnce(new Map())
        .mockRejectedValueOnce(new Error('Failed to extract knowledge'));

      mockKnowledgeTrie.evolveGeneration.mockResolvedValue(new Map());
      mockLogos.evaluateExpression.mockResolvedValue({ structure: [] });

      const results = await engine.generateMultipleManuscripts(requests);

      // Should return only the successful manuscript
      expect(results).toHaveLength(1);
      expect(results[0].metadata.title).toBe('Good Manuscript');
    });
  });

  describe('generateFromTemplate', () => {
    it('should generate manuscript from template', async () => {
      const templateId = 'universal-life-protocol-template';
      const customParameters = {
        title: 'Custom ULP Implementation',
        consciousnessLevel: 80,
        revolutionaryAnalysis: true
      };

      // Mock template loading and generation
      const mockGenerateManuscript = jest.spyOn(engine, 'generateManuscript').mockResolvedValue({
        manuscriptId: 'template-generated',
        metadata: {
          title: 'Custom ULP Implementation',
          authors: [],
          contributors: [],
          creationDate: Date.now(),
          version: '1.0.0',
          wordCount: 0,
          pageCount: 0,
          readingTime: 0,
          targetAudience: 'advanced',
          subjects: [],
          keywords: [],
          abstract: '',
          revolutionaryThesis: '',
          consciousnessLevel: 80,
          phiAlignment: 0
        },
        structure: {} as any,
        content: {} as any,
        analytics: {} as any,
        qualityReport: {} as any,
        revolutionaryImpact: {} as any,
        consciousnessElevation: {} as any,
        outputs: []
      });

      const result = await engine.generateFromTemplate(templateId, customParameters);

      expect(mockGenerateManuscript).toHaveBeenCalled();
      expect(result.metadata.title).toBe('Custom ULP Implementation');
      expect(result.metadata.consciousnessLevel).toBe(80);

      mockGenerateManuscript.mockRestore();
    });
  });

  describe('Helper Methods', () => {
    it('should generate unique IDs', () => {
      const id1 = (engine as any).generateId();
      const id2 = (engine as any).generateId();

      expect(id1).toMatch(/^manuscript-\d+-[a-z0-9]+$/);
      expect(id2).toMatch(/^manuscript-\d+-[a-z0-9]+$/);
      expect(id1).not.toBe(id2);
    });

    it('should filter knowledge by credibility', () => {
      const knowledge = [
        { subject: 'test', predicate: 'is', object: 'important', confidence: 0.9, credibilityScore: 0.8 },
        { subject: 'test', predicate: 'is', object: 'unreliable', confidence: 0.9, credibilityScore: 0.3 }
      ];

      const filtered = (engine as any).filterKnowledgeByCredibility(knowledge, 0.5);
      expect(filtered).toHaveLength(1);
      expect(filtered[0].object).toBe('important');
    });

    it('should apply source weighting', () => {
      const knowledge = [
        { subject: 'test', predicate: 'has', object: 'weight', confidence: 0.8, credibilityScore: 0.9 }
      ];

      const weighted = (engine as any).applySourceWeighting(knowledge, 0.6);
      expect(weighted[0].confidence).toBeCloseTo(0.48); // 0.8 * 0.6
    });
  });
});