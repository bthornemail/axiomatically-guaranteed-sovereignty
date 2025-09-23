# AGS Production Deployment Guide

This guide covers deploying Axiomatically Guaranteed Sovereignty (AGS) to production using Docker and Docker Compose.

## 🚀 Quick Start

1. **Clone and Setup**:
   ```bash
   git clone https://github.com/universal-life-protocol/axiomatically-guaranteed-sovereignty.git
   cd axiomatically-guaranteed-sovereignty
   ```

2. **Configure Environment**:
   ```bash
   cp .env.example .env
   # Edit .env with your production settings
   ```

3. **Deploy**:
   ```bash
   chmod +x scripts/deploy.sh
   ./scripts/deploy.sh deploy
   ```

4. **Verify**:
   ```bash
   curl http://localhost:3000/health
   ```

## 📋 Prerequisites

- **Docker** (version 20.10+)
- **Docker Compose** (version 2.0+)
- **curl** (for health checks)
- **2GB+ RAM** recommended
- **10GB+ storage** for data persistence

## 🔧 Configuration

### Environment Variables

Copy `.env.example` to `.env` and configure:

```bash
# Essential Configuration
NODE_ENV=production
PORT=3000
AGS_LOG_LEVEL=info

# Security (CHANGE THESE!)
JWT_SECRET=your-strong-jwt-secret-here
API_KEY=your-api-key-here
ENCRYPTION_KEY=your-32-character-encryption-key

# AGS Core Settings
AGS_VALIDATION_THRESHOLD=0.618      # Golden ratio for validation
AGS_CONSENSUS_THRESHOLD=0.618       # Phi-based consensus
AGS_ENABLE_GEOMETRIC_CONSENSUS=true # Enable geometric algorithms
```

### Security Considerations

⚠️ **IMPORTANT**: Before production deployment:

1. **Change default secrets**:
   ```bash
   # Generate strong secrets
   openssl rand -hex 32  # For ENCRYPTION_KEY
   openssl rand -base64 32  # For JWT_SECRET
   ```

2. **Configure MQTT authentication** (edit `config/mosquitto.conf`):
   ```
   allow_anonymous false
   password_file /mosquitto/config/passwd
   ```

3. **Enable HTTPS** (add SSL certificates to `ssl/` directory)

4. **Configure firewall** to restrict access to necessary ports only

## 🏗️ Architecture

The AGS stack consists of:

- **ags-app**: Main AGS application server (Node.js/TypeScript)
- **redis**: In-memory data store for caching and session management
- **mqtt**: Message broker for P2P sovereignty network communication
- **nginx**: Reverse proxy with rate limiting and security headers

## 📊 Monitoring

### Health Checks

All services include health checks:

```bash
# Check overall system health
curl http://localhost:3000/health

# Check individual service metrics
curl http://localhost:3000/metrics

# View service status
./scripts/deploy.sh status
```

### Logs

View logs for specific services:

```bash
# AGS application logs
./scripts/deploy.sh logs ags-app

# All service logs
./scripts/deploy.sh logs

# Follow logs in real-time
docker-compose logs -f
```

## 🔄 Deployment Operations

### Deploy/Update

```bash
# Initial deployment
./scripts/deploy.sh deploy

# Update to new version
git pull
./scripts/deploy.sh deploy
```

### Management Commands

```bash
# Stop all services
./scripts/deploy.sh stop

# Restart services
./scripts/deploy.sh restart

# View status
./scripts/deploy.sh status

# Check health
./scripts/deploy.sh health

# Create backup
./scripts/deploy.sh backup

# Clean up old containers/images
./scripts/deploy.sh cleanup
```

### Scaling

Scale individual services:

```bash
# Scale AGS app instances
docker-compose up -d --scale ags-app=3

# Update nginx config for load balancing
# Edit config/nginx.conf upstream block
```

## 💾 Data Persistence

AGS uses Docker volumes for data persistence:

- `ags-data`: Application data and state
- `ags-logs`: Application logs
- `redis-data`: Redis persistence
- `mqtt-data`: MQTT message persistence

### Backup Strategy

```bash
# Automated backup (included in deployment script)
./scripts/deploy.sh backup

# Manual backup
docker run --rm -v ags-data:/data -v $(pwd)/backups:/backup alpine \
  tar czf /backup/ags-data-$(date +%Y%m%d).tar.gz -C /data .
```

### Restore from Backup

```bash
# Stop services
docker-compose down

# Restore data volume
docker run --rm -v ags-data:/data -v $(pwd)/backups:/backup alpine \
  tar xzf /backup/ags-data-YYYYMMDD.tar.gz -C /data

# Restart services
docker-compose up -d
```

## 🌐 API Endpoints

AGS provides the following production endpoints:

### Core Endpoints
- `GET /` - Service information
- `GET /health` - Health check
- `GET /metrics` - Prometheus-compatible metrics

### Governance API
- `POST /api/governance` - Process governance requests
- `POST /api/authority/verify` - Verify sovereignty claims
- `POST /api/democracy/vote` - Democratic voting operations
- `POST /api/conflict/resolve` - Conflict resolution
- `POST /api/financial/analyze` - Financial market analysis

### Example Usage

```bash
# Check service health
curl -X GET http://localhost:3000/health

# Submit governance request
curl -X POST http://localhost:3000/api/governance \
  -H "Content-Type: application/json" \
  -d '{
    "type": "authority-verification",
    "payload": {
      "claim": {...},
      "context": {...}
    }
  }'
```

## 🔒 Security Features

### Built-in Security
- **Rate limiting**: 10 requests/second per IP for API endpoints
- **CORS protection**: Configurable cross-origin policies
- **Security headers**: XSS protection, HSTS, frame options
- **Input validation**: JSON schema validation for all inputs
- **Error handling**: No sensitive information in error responses

### Network Security
- **Container isolation**: Services run in isolated containers
- **Internal networking**: Services communicate via internal Docker network
- **Port restrictions**: Only necessary ports exposed externally

## 🔧 Troubleshooting

### Common Issues

**Services won't start**:
```bash
# Check logs
./scripts/deploy.sh logs

# Check Docker resources
docker system df
docker system prune -f
```

**Health check failures**:
```bash
# Verify configuration
./scripts/deploy.sh health

# Check service connectivity
docker-compose exec ags-app ping redis
docker-compose exec ags-app ping mqtt
```

**Permission errors**:
```bash
# Fix file permissions
sudo chown -R $USER:$USER .
chmod +x scripts/deploy.sh
```

### Performance Tuning

**For high-load environments**:

1. **Increase container resources**:
   ```yaml
   # In docker-compose.yml
   ags-app:
     deploy:
       resources:
         limits:
           memory: 2G
           cpus: '1.0'
   ```

2. **Configure Redis persistence**:
   ```bash
   # Add to redis command in docker-compose.yml
   redis-server --maxmemory 1gb --maxmemory-policy allkeys-lru
   ```

3. **Optimize nginx**:
   ```nginx
   # In config/nginx.conf
   worker_processes auto;
   worker_connections 2048;
   ```

## 🆙 Updates and Maintenance

### Regular Maintenance

1. **Update dependencies** (monthly):
   ```bash
   npm audit fix
   docker-compose pull
   ```

2. **Clean up resources** (weekly):
   ```bash
   ./scripts/deploy.sh cleanup
   docker system prune -f
   ```

3. **Backup data** (daily):
   ```bash
   ./scripts/deploy.sh backup
   ```

### Version Updates

1. **Pull latest changes**:
   ```bash
   git pull origin main
   ```

2. **Review breaking changes** in CHANGELOG.md

3. **Update environment** if needed

4. **Deploy with backup**:
   ```bash
   ./scripts/deploy.sh backup
   ./scripts/deploy.sh deploy
   ```

## 📞 Support

For production support:

- **Documentation**: Check README.md for API details
- **Issues**: Report bugs on GitHub
- **Community**: Join the Universal Life Protocol community
- **Monitoring**: Set up alerts on health check endpoints

## 🎯 Production Checklist

Before going live:

- [ ] Environment variables configured
- [ ] Secrets changed from defaults
- [ ] SSL certificates installed
- [ ] Firewall configured
- [ ] Backup strategy tested
- [ ] Monitoring alerts configured
- [ ] Load testing completed
- [ ] Security scan performed
- [ ] Documentation reviewed
- [ ] Team trained on operations

---

**🎉 Your AGS instance is now ready for production!**

Access your sovereignty validation system at: `http://your-domain:3000`