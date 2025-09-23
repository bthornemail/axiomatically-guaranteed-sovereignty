#!/bin/bash

# AGS Production Deployment Script
# Deploys Axiomatically Guaranteed Sovereignty to production environment

set -e

echo "🚀 Starting AGS Production Deployment..."

# Configuration
COMPOSE_FILE="docker-compose.yml"
ENV_FILE=".env"
BACKUP_DIR="backups/$(date +%Y%m%d_%H%M%S)"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Helper functions
log_info() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

log_warn() {
    echo -e "${YELLOW}[WARN]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check prerequisites
check_prerequisites() {
    log_info "Checking prerequisites..."
    
    if ! command -v docker &> /dev/null; then
        log_error "Docker is not installed"
        exit 1
    fi
    
    if ! command -v docker-compose &> /dev/null; then
        log_error "Docker Compose is not installed"
        exit 1
    fi
    
    if [ ! -f "$ENV_FILE" ]; then
        log_warn "Environment file not found. Copying from template..."
        cp .env.example "$ENV_FILE"
        log_warn "Please edit $ENV_FILE with your configuration before deploying"
        exit 1
    fi
    
    log_info "Prerequisites check passed ✅"
}

# Create backup
create_backup() {
    log_info "Creating backup..."
    
    mkdir -p "$BACKUP_DIR"
    
    # Backup data volumes if they exist
    if docker volume ls | grep -q ags-data; then
        docker run --rm -v ags-data:/data -v "$(pwd)/$BACKUP_DIR":/backup alpine \
            tar czf /backup/ags-data.tar.gz -C /data .
        log_info "Data backup created"
    fi
    
    # Backup configuration
    cp -r config "$BACKUP_DIR/"
    cp "$ENV_FILE" "$BACKUP_DIR/"
    
    log_info "Backup created in $BACKUP_DIR ✅"
}

# Build and deploy
deploy() {
    log_info "Building AGS application..."
    
    # Build the application
    docker-compose build --no-cache
    
    log_info "Deploying AGS stack..."
    
    # Deploy the stack
    docker-compose up -d
    
    log_info "Waiting for services to start..."
    sleep 30
    
    # Check health
    check_health
}

# Health check
check_health() {
    log_info "Performing health check..."
    
    local max_attempts=30
    local attempt=1
    
    while [ $attempt -le $max_attempts ]; do
        if curl -f http://localhost:3000/health &> /dev/null; then
            log_info "AGS is healthy ✅"
            return 0
        fi
        
        log_warn "Health check attempt $attempt/$max_attempts failed"
        sleep 10
        ((attempt++))
    done
    
    log_error "Health check failed after $max_attempts attempts"
    return 1
}

# Show status
show_status() {
    log_info "AGS Deployment Status:"
    echo
    docker-compose ps
    echo
    
    log_info "Service URLs:"
    echo "🌐 AGS API: http://localhost:3000"
    echo "📊 Health Check: http://localhost:3000/health"
    echo "📈 Metrics: http://localhost:3000/metrics"
    echo "🔗 MQTT: mqtt://localhost:1883"
    echo "💾 Redis: redis://localhost:6379"
    echo
}

# Cleanup old containers and images
cleanup() {
    log_info "Cleaning up old containers and images..."
    
    # Remove stopped containers
    docker container prune -f
    
    # Remove unused images
    docker image prune -f
    
    log_info "Cleanup completed ✅"
}

# Main deployment process
main() {
    log_info "AGS Production Deployment Starting..."
    echo "================================================"
    
    check_prerequisites
    create_backup
    deploy
    cleanup
    show_status
    
    echo "================================================"
    log_info "🎉 AGS Production Deployment Completed Successfully!"
    log_info "Access your AGS instance at: http://localhost:3000"
}

# Handle script arguments
case "${1:-deploy}" in
    "deploy")
        main
        ;;
    "stop")
        log_info "Stopping AGS services..."
        docker-compose down
        log_info "AGS services stopped ✅"
        ;;
    "restart")
        log_info "Restarting AGS services..."
        docker-compose restart
        check_health
        log_info "AGS services restarted ✅"
        ;;
    "logs")
        docker-compose logs -f "${2:-ags-app}"
        ;;
    "status")
        show_status
        ;;
    "health")
        check_health
        ;;
    "backup")
        create_backup
        ;;
    "cleanup")
        cleanup
        ;;
    *)
        echo "Usage: $0 {deploy|stop|restart|logs|status|health|backup|cleanup}"
        echo
        echo "Commands:"
        echo "  deploy   - Deploy AGS to production"
        echo "  stop     - Stop all AGS services"
        echo "  restart  - Restart all AGS services"
        echo "  logs     - Show logs (optionally specify service)"
        echo "  status   - Show deployment status"
        echo "  health   - Check service health"
        echo "  backup   - Create backup"
        echo "  cleanup  - Clean up old containers and images"
        exit 1
        ;;
esac