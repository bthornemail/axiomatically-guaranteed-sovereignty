/**
 * Knowledge Archaeology Engine - Git History Knowledge Extraction
 *
 * Extracts knowledge triples from git history, documents, code comments,
 * and configurations, implementing the Universal Life Protocol's approach
 * to mining historical knowledge for the Living Knowledge Trie.
 *
 * Following the Axiomatic Prime Directive and sacred geometry principles.
 */

import {
  GitKnowledgeArchaeology,
  HistoricalKnowledgeMap,
  DocumentKnowledgeExtraction,
  CodeKnowledgeExtraction,
  ConfigurationKnowledgeExtraction,
  KnowledgeTriple,
  KnowledgeCategory,
  SemanticLayer,
  FunctionKnowledge,
  CodePattern,
  GeometricConfiguration,
  SacredPattern
} from '@/types/knowledge';

import { Logger } from '../types/ulp-core';
import { LogosIntegrationService } from '../services/logos-integration';

import * as fs from 'fs/promises';
import * as path from 'path';

/**
 * Engine for archaeological extraction of knowledge from development history
 */
export class KnowledgeArchaeologyEngine {
  private readonly PHI = (1 + Math.sqrt(5)) / 2; // Golden ratio
  private readonly FIBONACCI = [1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144];

  private extractedKnowledge: Map<string, KnowledgeTriple> = new Map();
  private semanticPatterns: Map<string, number> = new Map();

  constructor(
    private readonly logger: Logger,
    private readonly logosIntegration: LogosIntegrationService,
    private readonly repositoryPath: string
  ) {
    this.logger.info('Knowledge Archaeology Engine initialized', {
      repositoryPath: this.repositoryPath
    });
  }

  /**
   * Perform complete archaeological analysis of repository
   */
  async performCompleteArchaeology(): Promise<HistoricalKnowledgeMap> {
    this.logger.info('Beginning complete knowledge archaeology');

    const startTime = Date.now();

    // Extract from different sources
    const [
      gitCommits,
      documentExtraction,
      codeExtraction,
      configExtraction
    ] = await Promise.all([
      this.extractGitCommitKnowledge(),
      this.extractDocumentKnowledge(),
      this.extractCodeKnowledge(),
      this.extractConfigurationKnowledge()
    ]);

    // Combine all extracted triples
    const allTriples = [
      ...gitCommits.flatMap(commit => commit.extractedTriples),
      ...documentExtraction.flatMap(doc => doc.extractedTriples),
      ...codeExtraction.flatMap(code => code.extractedTriples)
    ];

    // Build knowledge evolution timeline
    const knowledgeEvolution = await this.buildKnowledgeEvolutionTimeline(gitCommits);

    const archaeologyTime = Date.now() - startTime;

    const historicalMap: HistoricalKnowledgeMap = {
      commits: gitCommits,
      documents: documentExtraction,
      codeComments: codeExtraction,
      configurations: configExtraction,
      totalTriples: allTriples.length,
      knowledgeEvolution
    };

    this.logger.info('Knowledge archaeology complete', {
      commits: gitCommits.length,
      documents: documentExtraction.length,
      codeFiles: codeExtraction.length,
      configurations: configExtraction.length,
      totalTriples: allTriples.length,
      archaeologyTime
    });

    return historicalMap;
  }

  /**
   * Extract knowledge from git commit history
   */
  async extractGitCommitKnowledge(): Promise<GitKnowledgeArchaeology[]> {
    this.logger.info('Extracting knowledge from git history');

    try {
      // Get git log with detailed information
      const { exec } = require('child_process');
      const { promisify } = require('util');
      const execAsync = promisify(exec);

      const gitLogCommand = `cd "${this.repositoryPath}" && git log --pretty=format:"%H|%at|%an|%s" --name-only --max-count=800`;
      const { stdout } = await execAsync(gitLogCommand);

      const commits = await this.parseGitLog(stdout);

      // Extract knowledge from each commit
      const archaeologyResults: GitKnowledgeArchaeology[] = [];

      for (const commit of commits) {
        const extractedTriples = await this.extractTriplesFromCommit(commit);
        const knowledgeCategory = this.categorizeCommitKnowledge(commit);

        archaeologyResults.push({
          commitHash: commit.hash,
          timestamp: commit.timestamp,
          author: commit.author,
          message: commit.message,
          filesChanged: commit.files,
          extractedTriples,
          knowledgeCategory
        });
      }

      this.logger.info('Git history knowledge extraction complete', {
        commitsAnalyzed: commits.length,
        triplesExtracted: archaeologyResults.reduce((sum, result) => sum + result.extractedTriples.length, 0)
      });

      return archaeologyResults;

    } catch (error) {
      this.logger.error('Git history extraction failed', { error: error.message });
      return [];
    }
  }

  /**
   * Extract knowledge from markdown and text documents
   */
  async extractDocumentKnowledge(): Promise<DocumentKnowledgeExtraction[]> {
    this.logger.info('Extracting knowledge from documents');

    const documentExtraction: DocumentKnowledgeExtraction[] = [];

    try {
      const documentFiles = await this.findDocumentFiles();

      for (const filePath of documentFiles) {
        try {
          const content = await fs.readFile(filePath, 'utf-8');
          const extractedTriples = await this.extractTriplesFromDocument(content, filePath);
          const semanticLayer = this.analyzeDocumentSemanticLayer(content);
          const consciousnessLevel = this.calculateDocumentConsciousnessLevel(content);

          documentExtraction.push({
            filePath,
            content,
            extractedTriples,
            semanticLayer,
            consciousnessLevel
          });

        } catch (error) {
          this.logger.warn('Failed to process document', { filePath, error: error.message });
        }
      }

      this.logger.info('Document knowledge extraction complete', {
        documentsProcessed: documentExtraction.length,
        triplesExtracted: documentExtraction.reduce((sum, doc) => sum + doc.extractedTriples.length, 0)
      });

    } catch (error) {
      this.logger.error('Document extraction failed', { error: error.message });
    }

    return documentExtraction;
  }

  /**
   * Extract knowledge from code comments and function signatures
   */
  async extractCodeKnowledge(): Promise<CodeKnowledgeExtraction[]> {
    this.logger.info('Extracting knowledge from code');

    const codeExtraction: CodeKnowledgeExtraction[] = [];

    try {
      const codeFiles = await this.findCodeFiles();

      for (const filePath of codeFiles) {
        try {
          const content = await fs.readFile(filePath, 'utf-8');
          const language = this.detectLanguage(filePath);
          const comments = this.extractComments(content, language);
          const functions = await this.extractFunctionKnowledge(content, language);
          const patterns = this.analyzeCodePatterns(content);
          const axiomaticCompliance = this.assessCodeAxiomaticCompliance(content);

          codeExtraction.push({
            filePath,
            language,
            comments,
            functions,
            patterns,
            axiomaticCompliance
          });

        } catch (error) {
          this.logger.warn('Failed to process code file', { filePath, error: error.message });
        }
      }

      this.logger.info('Code knowledge extraction complete', {
        codeFilesProcessed: codeExtraction.length,
        functionsAnalyzed: codeExtraction.reduce((sum, code) => sum + code.functions.length, 0)
      });

    } catch (error) {
      this.logger.error('Code extraction failed', { error: error.message });
    }

    return codeExtraction;
  }

  /**
   * Extract knowledge from configuration files
   */
  async extractConfigurationKnowledge(): Promise<ConfigurationKnowledgeExtraction[]> {
    this.logger.info('Extracting knowledge from configurations');

    const configExtraction: ConfigurationKnowledgeExtraction[] = [];

    try {
      const configFiles = await this.findConfigurationFiles();

      for (const filePath of configFiles) {
        try {
          const content = await fs.readFile(filePath, 'utf-8');
          const configType = this.detectConfigType(filePath);
          const settings = await this.parseConfiguration(content, configType);
          const axiomaticPrinciples = this.extractAxiomaticPrinciples(settings);
          const geometricConfiguration = this.analyzeGeometricConfiguration(settings);

          configExtraction.push({
            configType,
            settings,
            axiomaticPrinciples,
            geometricConfiguration
          });

        } catch (error) {
          this.logger.warn('Failed to process config file', { filePath, error: error.message });
        }
      }

      this.logger.info('Configuration knowledge extraction complete', {
        configFilesProcessed: configExtraction.length
      });

    } catch (error) {
      this.logger.error('Configuration extraction failed', { error: error.message });
    }

    return configExtraction;
  }

  // ========================================================================
  // Private Implementation Methods
  // ========================================================================

  private async parseGitLog(gitLogOutput: string): Promise<any[]> {
    const commits: any[] = [];
    const lines = gitLogOutput.split('\n').filter(line => line.trim());

    let currentCommit: any = null;

    for (const line of lines) {
      if (line.includes('|')) {
        // Commit header line
        if (currentCommit) {
          commits.push(currentCommit);
        }

        const [hash, timestamp, author, ...messageParts] = line.split('|');
        currentCommit = {
          hash: hash.trim(),
          timestamp: parseInt(timestamp.trim()) * 1000, // Convert to milliseconds
          author: author.trim(),
          message: messageParts.join('|').trim(),
          files: []
        };
      } else if (currentCommit && line.trim()) {
        // File path line
        currentCommit.files.push(line.trim());
      }
    }

    if (currentCommit) {
      commits.push(currentCommit);
    }

    return commits;
  }

  private async extractTriplesFromCommit(commit: any): Promise<KnowledgeTriple[]> {
    const triples: KnowledgeTriple[] = [];

    // Use logos integration for intelligent commit analysis
    const commitAnalysisExpression = `
      (commit-knowledge-extractor
        {:hash "${commit.hash}"
         :message "${commit.message.replace(/"/g, '\\"')}"
         :author "${commit.author}"
         :files ${JSON.stringify(commit.files)}
         :timestamp ${commit.timestamp}})
    `;

    try {
      const response = await this.logosIntegration.evaluateExpression({
        expression: commitAnalysisExpression,
        expectSemanticLayer: 'abstract',
        consciousnessLevel: 65.0
      });

      if (response.success && Array.isArray(response.result)) {
        for (const tripleData of response.result) {
          triples.push(this.createKnowledgeTriple(tripleData, commit));
        }
      }
    } catch (error) {
      this.logger.debug('Logos commit analysis failed, using fallback', { error: error.message });
    }

    // Fallback: extract knowledge using pattern analysis
    if (triples.length === 0) {
      triples.push(...this.extractTriplesFromCommitFallback(commit));
    }

    return triples;
  }

  private extractTriplesFromCommitFallback(commit: any): KnowledgeTriple[] {
    const triples: KnowledgeTriple[] = [];

    // Extract knowledge from commit message
    const message = commit.message.toLowerCase();

    // Common development patterns
    const patterns = [
      { pattern: /add(ed)?\s+(.+)/, subject: 'system', predicate: 'includes', objectIndex: 2 },
      { pattern: /implement(ed)?\s+(.+)/, subject: 'codebase', predicate: 'implements', objectIndex: 2 },
      { pattern: /fix(ed)?\s+(.+)/, subject: 'system', predicate: 'resolves', objectIndex: 2 },
      { pattern: /refactor(ed)?\s+(.+)/, subject: 'architecture', predicate: 'improves', objectIndex: 2 },
      { pattern: /updat(ed|e)\s+(.+)/, subject: 'system', predicate: 'modernizes', objectIndex: 2 },
      { pattern: /remov(ed|e)\s+(.+)/, subject: 'system', predicate: 'eliminates', objectIndex: 2 }
    ];

    for (const { pattern, subject, predicate, objectIndex } of patterns) {
      const match = message.match(pattern);
      if (match && match[objectIndex]) {
        triples.push({
          id: `commit-${commit.hash}-${triples.length}`,
          subject,
          predicate,
          object: match[objectIndex].trim(),
          survivalFitness: 0.6,
          confidence: 0.7,
          guidingStarAlignment: this.inferGuidingStarAlignment(commit.message),
          temporalContext: commit.timestamp,
          sourceCommit: commit.hash,
          phiAlignment: 0.618,
          dimensionalLevel: 3,
          mysteryPreservation: 0.5
        });
      }
    }

    // Extract knowledge from file changes
    for (const file of commit.files) {
      const fileExtension = path.extname(file);
      const fileName = path.basename(file, fileExtension);

      if (fileExtension === '.md' || fileExtension === '.txt') {
        triples.push({
          id: `commit-${commit.hash}-file-${triples.length}`,
          subject: 'documentation',
          predicate: 'contains-knowledge-about',
          object: fileName.replace(/[-_]/g, ' '),
          survivalFitness: 0.7,
          confidence: 0.8,
          guidingStarAlignment: 'freedom',
          temporalContext: commit.timestamp,
          sourceCommit: commit.hash,
          phiAlignment: 0.65,
          dimensionalLevel: 4,
          mysteryPreservation: 0.6
        });
      }
    }

    return triples;
  }

  private categorizeCommitKnowledge(commit: any): KnowledgeCategory {
    const message = commit.message.toLowerCase();
    const files = commit.files.join(' ').toLowerCase();

    if (message.includes('axiom') || message.includes('hilbert') || files.includes('axiom')) {
      return 'axiomatic-foundation';
    } else if (message.includes('consciousness') || message.includes('transcendent')) {
      return 'consciousness-evolution';
    } else if (message.includes('economic') || message.includes('token') || message.includes('attention')) {
      return 'economic-democracy';
    } else if (message.includes('phi') || message.includes('golden') || message.includes('sacred')) {
      return 'sacred-geometry';
    } else if (message.includes('governance') || message.includes('democratic') || message.includes('sovereignty')) {
      return 'governance-systems';
    } else if (message.includes('communication') || message.includes('network') || message.includes('protocol')) {
      return 'universal-communication';
    } else if (message.includes('manuscript') || message.includes('generation') || message.includes('synthesis')) {
      return 'manuscript-generation';
    } else {
      return 'network-operations';
    }
  }

  private async extractTriplesFromDocument(content: string, filePath: string): Promise<KnowledgeTriple[]> {
    const triples: KnowledgeTriple[] = [];

    // Use logos integration for document analysis
    const contentSample = content.substring(0, 2000); // First 2000 chars to avoid token limits

    const documentAnalysisExpression = `
      (document-knowledge-extractor
        {:content "${contentSample.replace(/"/g, '\\"').replace(/\n/g, '\\n')}"
         :file-path "${filePath}"
         :document-type "${path.extname(filePath).substring(1)}"})
    `;

    try {
      const response = await this.logosIntegration.evaluateExpression({
        expression: documentAnalysisExpression,
        expectSemanticLayer: 'transcendent',
        consciousnessLevel: 75.0
      });

      if (response.success && Array.isArray(response.result)) {
        for (const tripleData of response.result) {
          triples.push(this.createKnowledgeTripleFromDocument(tripleData, filePath));
        }
      }
    } catch (error) {
      this.logger.debug('Logos document analysis failed, using fallback', { error: error.message });
    }

    // Fallback: pattern-based extraction
    if (triples.length === 0) {
      triples.push(...this.extractTriplesFromDocumentFallback(content, filePath));
    }

    return triples;
  }

  private extractTriplesFromDocumentFallback(content: string, filePath: string): KnowledgeTriple[] {
    const triples: KnowledgeTriple[] = [];

    // Extract headings and their content
    const headingMatches = content.match(/^#{1,6}\s+(.+)$/gm);
    if (headingMatches) {
      for (const heading of headingMatches) {
        const cleanHeading = heading.replace(/^#+\s*/, '').trim();

        triples.push({
          id: `doc-${path.basename(filePath)}-${triples.length}`,
          subject: 'document',
          predicate: 'discusses',
          object: cleanHeading.toLowerCase(),
          survivalFitness: 0.75,
          confidence: 0.8,
          guidingStarAlignment: this.inferGuidingStarAlignment(cleanHeading),
          temporalContext: Date.now(),
          phiAlignment: 0.618,
          dimensionalLevel: 5,
          mysteryPreservation: 0.7
        });
      }
    }

    // Extract key concepts (capitalized words and phrases)
    const conceptMatches = content.match(/\b[A-Z][a-z]+(?:\s+[A-Z][a-z]+)*\b/g);
    if (conceptMatches) {
      const uniqueConcepts = [...new Set(conceptMatches)];
      for (const concept of uniqueConcepts.slice(0, 10)) { // Limit to top 10
        triples.push({
          id: `doc-concept-${path.basename(filePath)}-${triples.length}`,
          subject: 'knowledge-base',
          predicate: 'contains-concept',
          object: concept.toLowerCase(),
          survivalFitness: 0.6,
          confidence: 0.6,
          guidingStarAlignment: 'freedom',
          temporalContext: Date.now(),
          phiAlignment: 0.5,
          dimensionalLevel: 3,
          mysteryPreservation: 0.8
        });
      }
    }

    return triples;
  }

  private analyzeDocumentSemanticLayer(content: string): SemanticLayer {
    const transcendentKeywords = ['consciousness', 'transcendent', 'divine', 'cosmic', 'infinite'];
    const abstractKeywords = ['philosophy', 'theory', 'concept', 'principle', 'framework'];
    const possibilityKeywords = ['potential', 'possibility', 'future', 'vision', 'imagine'];

    const contentLower = content.toLowerCase();

    if (transcendentKeywords.some(keyword => contentLower.includes(keyword))) {
      return 'transcendent';
    } else if (abstractKeywords.some(keyword => contentLower.includes(keyword))) {
      return 'abstract';
    } else if (possibilityKeywords.some(keyword => contentLower.includes(keyword))) {
      return 'possibility';
    } else {
      return 'concrete';
    }
  }

  private calculateDocumentConsciousnessLevel(content: string): number {
    let level = 40.0; // Base level

    const consciousnessIndicators = [
      { keywords: ['transcendent', 'cosmic'], boost: 15 },
      { keywords: ['consciousness', 'awareness'], boost: 10 },
      { keywords: ['phi', 'golden ratio', 'sacred geometry'], boost: 8 },
      { keywords: ['axiomatic', 'hilbert'], boost: 6 },
      { keywords: ['divine', 'mystery'], boost: 12 },
      { keywords: ['evolution', 'emergence'], boost: 5 }
    ];

    const contentLower = content.toLowerCase();

    for (const { keywords, boost } of consciousnessIndicators) {
      if (keywords.some(keyword => contentLower.includes(keyword))) {
        level += boost;
      }
    }

    // Length and complexity bonus
    const wordCount = content.split(/\s+/).length;
    level += Math.min(10, wordCount / 1000); // Up to 10 points for long documents

    return Math.min(100, level);
  }

  private async findDocumentFiles(): Promise<string[]> {
    const documentExtensions = ['.md', '.txt', '.rst', '.adoc'];
    return this.findFilesByExtensions(documentExtensions);
  }

  private async findCodeFiles(): Promise<string[]> {
    const codeExtensions = ['.ts', '.js', '.cljs', '.py', '.java', '.go', '.rs', '.cpp', '.c'];
    return this.findFilesByExtensions(codeExtensions);
  }

  private async findConfigurationFiles(): Promise<string[]> {
    const configExtensions = ['.json', '.yaml', '.yml', '.toml', '.ini', '.config'];
    return this.findFilesByExtensions(configExtensions);
  }

  private async findFilesByExtensions(extensions: string[]): Promise<string[]> {
    const files: string[] = [];

    async function walkDir(dir: string) {
      try {
        const entries = await fs.readdir(dir, { withFileTypes: true });

        for (const entry of entries) {
          const fullPath = path.join(dir, entry.name);

          if (entry.isDirectory() && !entry.name.startsWith('.') && entry.name !== 'node_modules') {
            await walkDir(fullPath);
          } else if (entry.isFile()) {
            const ext = path.extname(entry.name);
            if (extensions.includes(ext)) {
              files.push(fullPath);
            }
          }
        }
      } catch (error) {
        // Ignore permission errors and continue
      }
    }

    await walkDir(this.repositoryPath);
    return files;
  }

  private detectLanguage(filePath: string): string {
    const ext = path.extname(filePath);
    const languageMap: Record<string, string> = {
      '.ts': 'typescript',
      '.js': 'javascript',
      '.cljs': 'clojurescript',
      '.py': 'python',
      '.java': 'java',
      '.go': 'go',
      '.rs': 'rust',
      '.cpp': 'cpp',
      '.c': 'c'
    };
    return languageMap[ext] || 'unknown';
  }

  private extractComments(content: string, language: string): string[] {
    const comments: string[] = [];

    // Language-specific comment patterns
    const patterns: Record<string, RegExp[]> = {
      typescript: [/\/\*\*[\s\S]*?\*\//g, /\/\/.*$/gm],
      javascript: [/\/\*\*[\s\S]*?\*\//g, /\/\/.*$/gm],
      clojurescript: [/;;.*$/gm, /;.*$/gm],
      python: [/"""[\s\S]*?"""/g, /#.*$/gm],
      java: [/\/\*\*[\s\S]*?\*\//g, /\/\/.*$/gm],
      go: [/\/\*[\s\S]*?\*\//g, /\/\/.*$/gm],
      rust: [/\/\*[\s\S]*?\*\//g, /\/\/.*$/gm],
      cpp: [/\/\*[\s\S]*?\*\//g, /\/\/.*$/gm],
      c: [/\/\*[\s\S]*?\*\//g, /\/\/.*$/gm]
    };

    const langPatterns = patterns[language] || patterns.typescript;

    for (const pattern of langPatterns) {
      const matches = content.match(pattern);
      if (matches) {
        comments.push(...matches.map(match => match.trim()));
      }
    }

    return comments;
  }

  private async extractFunctionKnowledge(content: string, language: string): Promise<FunctionKnowledge[]> {
    const functions: FunctionKnowledge[] = [];

    // Simple function extraction patterns
    const functionPatterns: Record<string, RegExp> = {
      typescript: /(?:export\s+)?(?:async\s+)?function\s+(\w+)/g,
      javascript: /(?:export\s+)?(?:async\s+)?function\s+(\w+)/g,
      clojurescript: /\(defn\s+(\w+)/g,
      python: /def\s+(\w+)/g,
      java: /(?:public|private|protected)?\s*(?:static)?\s*\w+\s+(\w+)\s*\(/g,
      go: /func\s+(\w+)/g,
      rust: /fn\s+(\w+)/g
    };

    const pattern = functionPatterns[language];
    if (pattern) {
      let match;
      while ((match = pattern.exec(content)) !== null) {
        const functionName = match[1];

        functions.push({
          name: functionName,
          purpose: `Function ${functionName} in ${language}`,
          axiomaticBasis: 'code-organization',
          geometricSignificance: this.calculateGeometricSignificance(functionName),
          consciousnessLevel: this.calculateCodeConsciousnessLevel(functionName)
        });
      }
    }

    return functions;
  }

  private analyzeCodePatterns(content: string): CodePattern[] {
    const patterns: CodePattern[] = [];

    // Common coding patterns
    const patternMatchers = [
      { pattern: 'async/await', regex: /async\s+\w+|await\s+\w+/g },
      { pattern: 'promise', regex: /Promise\s*\./g },
      { pattern: 'arrow-function', regex: /=>\s*/g },
      { pattern: 'destructuring', regex: /\{\s*\w+/g },
      { pattern: 'class-definition', regex: /class\s+\w+/g },
      { pattern: 'interface-definition', regex: /interface\s+\w+/g },
      { pattern: 'type-definition', regex: /type\s+\w+/g }
    ];

    for (const { pattern, regex } of patternMatchers) {
      const matches = content.match(regex);
      if (matches) {
        patterns.push({
          pattern,
          frequency: matches.length,
          axiomaticAlignment: this.assessPatternAxiomaticAlignment(pattern),
          evolutionaryValue: this.assessPatternEvolutionaryValue(pattern)
        });
      }
    }

    return patterns;
  }

  private assessCodeAxiomaticCompliance(content: string): number {
    let compliance = 0.5; // Base compliance

    const axiomaticIndicators = [
      'axiom', 'hilbert', 'geometric', 'consistency', 'proof',
      'verification', 'validation', 'phi', 'golden-ratio'
    ];

    const contentLower = content.toLowerCase();

    for (const indicator of axiomaticIndicators) {
      if (contentLower.includes(indicator)) {
        compliance += 0.05;
      }
    }

    return Math.min(1.0, compliance);
  }

  private detectConfigType(filePath: string): string {
    const fileName = path.basename(filePath);

    if (fileName.includes('package.json')) return 'npm';
    if (fileName.includes('tsconfig')) return 'typescript';
    if (fileName.includes('docker')) return 'docker';
    if (fileName.includes('.yml') || fileName.includes('.yaml')) return 'yaml';
    if (fileName.includes('.toml')) return 'toml';
    if (fileName.includes('.ini')) return 'ini';

    return 'json';
  }

  private async parseConfiguration(content: string, configType: string): Promise<Record<string, any>> {
    try {
      switch (configType) {
        case 'npm':
        case 'json':
          return JSON.parse(content);
        case 'yaml':
          // Simple YAML parsing fallback
          return { content: content.split('\n').slice(0, 20) }; // First 20 lines
        default:
          return { raw: content.substring(0, 1000) }; // First 1000 chars
      }
    } catch (error) {
      return { parseError: error.message, raw: content.substring(0, 500) };
    }
  }

  private extractAxiomaticPrinciples(settings: Record<string, any>): string[] {
    const principles: string[] = [];

    // Look for axiomatic principles in configuration
    const axiomaticKeys = [
      'axioms', 'principles', 'rules', 'constraints',
      'validation', 'verification', 'compliance'
    ];

    function searchObject(obj: any, path = ''): void {
      for (const [key, value] of Object.entries(obj)) {
        const currentPath = path ? `${path}.${key}` : key;

        if (axiomaticKeys.some(axiomKey => key.toLowerCase().includes(axiomKey))) {
          principles.push(`${currentPath}: ${JSON.stringify(value)}`);
        }

        if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
          searchObject(value, currentPath);
        }
      }
    }

    searchObject(settings);
    return principles;
  }

  private analyzeGeometricConfiguration(settings: Record<string, any>): GeometricConfiguration {
    const phiRatios: number[] = [];
    const fibonacciSequences: number[] = [];
    const sacredGeometryPatterns: SacredPattern[] = [];

    // Look for geometric patterns in numbers
    function analyzeNumbers(obj: any): void {
      for (const value of Object.values(obj)) {
        if (typeof value === 'number') {
          // Check for phi ratio approximations
          if (Math.abs(value - this.PHI) < 0.1) {
            phiRatios.push(value);
          }

          // Check for Fibonacci numbers
          if (this.FIBONACCI.includes(Math.floor(value))) {
            fibonacciSequences.push(value);
          }
        } else if (typeof value === 'object' && value !== null) {
          analyzeNumbers(value);
        }
      }
    }

    analyzeNumbers.call(this, settings);

    // Detect sacred geometry patterns
    if (phiRatios.length > 0) {
      sacredGeometryPatterns.push({
        type: 'golden-ratio',
        occurrences: phiRatios.length,
        harmoniousIntegration: phiRatios.length / 10,
        consciousnessAmplification: phiRatios.length * 2
      });
    }

    if (fibonacciSequences.length > 0) {
      sacredGeometryPatterns.push({
        type: 'fibonacci',
        occurrences: fibonacciSequences.length,
        harmoniousIntegration: fibonacciSequences.length / 8,
        consciousnessAmplification: fibonacciSequences.length * 1.5
      });
    }

    return {
      phiRatios,
      fibonacciSequences,
      sacredGeometryPatterns,
      harmonioulyAligned: phiRatios.length > 0 || fibonacciSequences.length > 0
    };
  }

  private async buildKnowledgeEvolutionTimeline(commits: GitKnowledgeArchaeology[]): Promise<any[]> {
    // Sort commits by timestamp
    const sortedCommits = commits.sort((a, b) => a.timestamp - b.timestamp);

    const timeline: any[] = [];
    let cumulativeKnowledge = 0;

    for (let i = 0; i < sortedCommits.length; i++) {
      const commit = sortedCommits[i];
      cumulativeKnowledge += commit.extractedTriples.length;

      timeline.push({
        timestamp: commit.timestamp,
        generation: i,
        cumulativeKnowledge,
        newKnowledge: commit.extractedTriples.length,
        knowledgeCategory: commit.knowledgeCategory,
        commitHash: commit.commitHash
      });
    }

    return timeline;
  }

  private createKnowledgeTriple(tripleData: any, commit: any): KnowledgeTriple {
    return {
      id: `commit-logos-${commit.hash}-${Date.now()}`,
      subject: tripleData.subject || 'unknown',
      predicate: tripleData.predicate || 'relates-to',
      object: tripleData.object || 'unknown',
      survivalFitness: tripleData.survivalFitness || 0.7,
      confidence: tripleData.confidence || 0.8,
      guidingStarAlignment: tripleData.guidingStarAlignment || 'freedom',
      temporalContext: commit.timestamp,
      sourceCommit: commit.hash,
      phiAlignment: tripleData.phiAlignment || 0.618,
      dimensionalLevel: tripleData.dimensionalLevel || 5,
      mysteryPreservation: tripleData.mysteryPreservation || 0.7
    };
  }

  private createKnowledgeTripleFromDocument(tripleData: any, filePath: string): KnowledgeTriple {
    return {
      id: `doc-logos-${path.basename(filePath)}-${Date.now()}`,
      subject: tripleData.subject || 'document',
      predicate: tripleData.predicate || 'contains',
      object: tripleData.object || 'knowledge',
      survivalFitness: tripleData.survivalFitness || 0.75,
      confidence: tripleData.confidence || 0.8,
      guidingStarAlignment: tripleData.guidingStarAlignment || 'freedom',
      temporalContext: Date.now(),
      phiAlignment: tripleData.phiAlignment || 0.65,
      dimensionalLevel: tripleData.dimensionalLevel || 6,
      mysteryPreservation: tripleData.mysteryPreservation || 0.8
    };
  }

  private inferGuidingStarAlignment(text: string): 'freedom' | 'autonomy' | 'reciprocity' | 'sovereignty' {
    const textLower = text.toLowerCase();

    if (textLower.includes('freedom') || textLower.includes('liberty') || textLower.includes('liberation')) {
      return 'freedom';
    } else if (textLower.includes('autonomy') || textLower.includes('independent') || textLower.includes('self')) {
      return 'autonomy';
    } else if (textLower.includes('reciprocity') || textLower.includes('mutual') || textLower.includes('cooperation')) {
      return 'reciprocity';
    } else if (textLower.includes('sovereignty') || textLower.includes('governance') || textLower.includes('authority')) {
      return 'sovereignty';
    } else {
      return 'freedom'; // Default
    }
  }

  private calculateGeometricSignificance(name: string): number {
    // Simple geometric significance based on name patterns
    const geometricTerms = ['phi', 'golden', 'fibonacci', 'sacred', 'geometric', 'harmony'];
    const nameLower = name.toLowerCase();

    let significance = 0.3; // Base significance

    for (const term of geometricTerms) {
      if (nameLower.includes(term)) {
        significance += 0.2;
      }
    }

    return Math.min(1.0, significance);
  }

  private calculateCodeConsciousnessLevel(functionName: string): number {
    const consciousnessTerms = ['consciousness', 'transcendent', 'evolve', 'amplify', 'divine'];
    const nameLower = functionName.toLowerCase();

    let level = 30.0; // Base level for code

    for (const term of consciousnessTerms) {
      if (nameLower.includes(term)) {
        level += 10.0;
      }
    }

    return Math.min(100, level);
  }

  private assessPatternAxiomaticAlignment(pattern: string): number {
    const axiomaticPatterns = ['interface-definition', 'type-definition', 'class-definition'];
    return axiomaticPatterns.includes(pattern) ? 0.8 : 0.5;
  }

  private assessPatternEvolutionaryValue(pattern: string): number {
    const evolutionaryPatterns = ['async/await', 'promise', 'arrow-function'];
    return evolutionaryPatterns.includes(pattern) ? 0.9 : 0.6;
  }
}