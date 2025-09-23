/**
 * AGS Production Server
 * 
 * Production-ready HTTP server for Axiomatically Guaranteed Sovereignty
 * with health checks, metrics, and proper error handling.
 */

import { createServer, IncomingMessage, ServerResponse } from 'http';
import { AGSService } from '../services/ags-service';
import { createAGSSystem, createDefaultAGSConfiguration } from '../index';

export class AGSProductionServer {
  private server: ReturnType<typeof createServer>;
  private agsService: AGSService | null = null;
  private readonly port: number;
  private readonly host: string;
  private startTime: number = Date.now();

  constructor(port: number = 3000, host: string = '0.0.0.0') {
    this.port = port;
    this.host = host;
    this.server = createServer(this.handleRequest.bind(this));
  }

  async start(): Promise<void> {
    try {
      // Initialize AGS system
      const config = createDefaultAGSConfiguration();
      this.agsService = await createAGSSystem(config) as AGSService;
      
      // Start HTTP server
      this.server.listen(this.port, this.host, () => {
        console.log(`🚀 AGS Production Server running on http://${this.host}:${this.port}`);
        console.log(`📊 Health check available at http://${this.host}:${this.port}/health`);
        console.log(`🔧 Metrics available at http://${this.host}:${this.port}/metrics`);
      });

      // Graceful shutdown handling
      process.on('SIGTERM', this.shutdown.bind(this));
      process.on('SIGINT', this.shutdown.bind(this));

    } catch (error) {
      console.error('❌ Failed to start AGS server:', error);
      process.exit(1);
    }
  }

  private async handleRequest(req: IncomingMessage, res: ServerResponse): Promise<void> {
    const url = req.url || '/';
    const method = req.method || 'GET';

    // Set CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

    // Handle preflight requests
    if (method === 'OPTIONS') {
      res.writeHead(200);
      res.end();
      return;
    }

    try {
      switch (url) {
        case '/health':
          await this.handleHealthCheck(req, res);
          break;
        case '/metrics':
          await this.handleMetrics(req, res);
          break;
        case '/api/governance':
          await this.handleGovernanceRequest(req, res);
          break;
        case '/api/authority/verify':
          await this.handleAuthorityVerification(req, res);
          break;
        case '/api/democracy/vote':
          await this.handleDemocraticVoting(req, res);
          break;
        case '/api/conflict/resolve':
          await this.handleConflictResolution(req, res);
          break;
        case '/api/financial/analyze':
          await this.handleFinancialAnalysis(req, res);
          break;
        case '/':
          await this.handleRoot(req, res);
          break;
        default:
          this.handleNotFound(req, res);
      }
    } catch (error) {
      this.handleError(error, req, res);
    }
  }

  private async handleHealthCheck(req: IncomingMessage, res: ServerResponse): Promise<void> {
    if (!this.agsService) {
      res.writeHead(503, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        status: 'unhealthy',
        message: 'AGS service not initialized',
        timestamp: new Date().toISOString()
      }));
      return;
    }

    try {
      const health = await this.agsService.getServiceHealth();
      const isHealthy = health.overall > 0.8;

      res.writeHead(isHealthy ? 200 : 503, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        status: isHealthy ? 'healthy' : 'unhealthy',
        health,
        uptime: Date.now() - this.startTime,
        timestamp: new Date().toISOString(),
        version: '1.0.0'
      }));
    } catch (error) {
      res.writeHead(503, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        status: 'unhealthy',
        error: error instanceof Error ? error.message : 'Unknown error',
        timestamp: new Date().toISOString()
      }));
    }
  }

  private async handleMetrics(req: IncomingMessage, res: ServerResponse): Promise<void> {
    if (!this.agsService) {
      res.writeHead(503, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Service not available' }));
      return;
    }

    try {
      const health = await this.agsService.getServiceHealth();
      const metrics = {
        uptime_seconds: Math.floor((Date.now() - this.startTime) / 1000),
        health_score: health.overall,
        component_health: health.components,
        performance: health.performance,
        error_count: health.errors.length,
        memory_usage: process.memoryUsage(),
        timestamp: new Date().toISOString()
      };

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(metrics, null, 2));
    } catch (error) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Failed to get metrics' }));
    }
  }

  private async handleGovernanceRequest(req: IncomingMessage, res: ServerResponse): Promise<void> {
    if (req.method !== 'POST') {
      res.writeHead(405, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Method not allowed' }));
      return;
    }

    const body = await this.parseRequestBody(req);
    
    if (!this.agsService) {
      res.writeHead(503, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Service not available' }));
      return;
    }

    try {
      const result = await this.agsService.processGovernanceRequest(body);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(result));
    } catch (error) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ 
        error: error instanceof Error ? error.message : 'Request processing failed' 
      }));
    }
  }

  private async handleAuthorityVerification(req: IncomingMessage, res: ServerResponse): Promise<void> {
    // Implementation for authority verification endpoint
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ 
      message: 'Authority verification endpoint',
      status: 'available'
    }));
  }

  private async handleDemocraticVoting(req: IncomingMessage, res: ServerResponse): Promise<void> {
    // Implementation for democratic voting endpoint
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ 
      message: 'Democratic voting endpoint',
      status: 'available'
    }));
  }

  private async handleConflictResolution(req: IncomingMessage, res: ServerResponse): Promise<void> {
    // Implementation for conflict resolution endpoint
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ 
      message: 'Conflict resolution endpoint',
      status: 'available'
    }));
  }

  private async handleFinancialAnalysis(req: IncomingMessage, res: ServerResponse): Promise<void> {
    // Implementation for financial analysis endpoint
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ 
      message: 'Financial analysis endpoint',
      status: 'available'
    }));
  }

  private async handleRoot(req: IncomingMessage, res: ServerResponse): Promise<void> {
    const welcomeMessage = {
      name: 'Axiomatically Guaranteed Sovereignty (AGS)',
      version: '1.0.0',
      description: 'Mathematical sovereignty validation and democratic governance',
      status: 'operational',
      endpoints: {
        health: '/health',
        metrics: '/metrics',
        governance: '/api/governance',
        authority: '/api/authority/verify',
        democracy: '/api/democracy/vote',
        conflict: '/api/conflict/resolve',
        financial: '/api/financial/analyze'
      },
      documentation: 'https://github.com/universal-life-protocol/axiomatically-guaranteed-sovereignty',
      timestamp: new Date().toISOString()
    };

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(welcomeMessage, null, 2));
  }

  private handleNotFound(req: IncomingMessage, res: ServerResponse): void {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ 
      error: 'Not found',
      path: req.url,
      message: 'The requested resource was not found'
    }));
  }

  private handleError(error: unknown, req: IncomingMessage, res: ServerResponse): void {
    console.error('Request error:', error);
    
    res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      error: 'Internal server error',
      message: error instanceof Error ? error.message : 'Unknown error occurred',
      timestamp: new Date().toISOString()
    }));
  }

  private async parseRequestBody(req: IncomingMessage): Promise<any> {
    return new Promise((resolve, reject) => {
      let body = '';
      req.on('data', chunk => {
        body += chunk.toString();
      });
      req.on('end', () => {
        try {
          resolve(body ? JSON.parse(body) : {});
        } catch (error) {
          reject(new Error('Invalid JSON in request body'));
        }
      });
      req.on('error', reject);
    });
  }

  private async shutdown(): Promise<void> {
    console.log('🔄 Gracefully shutting down AGS server...');
    
    try {
      // Close HTTP server
      this.server.close(() => {
        console.log('✅ HTTP server closed');
      });

      // Shutdown AGS service
      if (this.agsService) {
        await this.agsService.shutdown();
        console.log('✅ AGS service shut down');
      }

      console.log('✅ AGS server shutdown complete');
      process.exit(0);
    } catch (error) {
      console.error('❌ Error during shutdown:', error);
      process.exit(1);
    }
  }
}

// Start server if this file is run directly
if (import.meta.url === `file://${process.argv[1]}`) {
  const port = parseInt(process.env.PORT || '3000');
  const host = process.env.HOST || '0.0.0.0';
  
  const server = new AGSProductionServer(port, host);
  server.start().catch(error => {
    console.error('Failed to start server:', error);
    process.exit(1);
  });
}