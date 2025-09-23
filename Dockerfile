# Axiomatically Guaranteed Sovereignty (AGS) - Production Docker Image
# Optimized for democratic governance and sovereignty validation

FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy source code
COPY . .

# Copy the full ULP server
COPY full-server.js .

# Production stage
FROM node:20-alpine AS production

# Install system dependencies
RUN apk add --no-cache \
    dumb-init \
    curl \
    ca-certificates

# Create non-root user
RUN addgroup -g 1001 -S ags && \
    adduser -S ags -u 1001 -G ags

WORKDIR /app

# Copy full ULP server and config
COPY --from=builder --chown=ags:ags /app/full-server.js ./full-server.js
COPY --from=builder --chown=ags:ags /app/config ./config

# Create necessary directories
RUN mkdir -p /app/logs /app/data && \
    chown -R ags:ags /app/logs /app/data

# Expose port
EXPOSE 3000

# Health check for AGS service
HEALTHCHECK --interval=30s --timeout=10s --start-period=30s --retries=3 \
    CMD curl -f http://localhost:3000/health || exit 1

# Switch to non-root user
USER ags

# Environment variables
ENV NODE_ENV=production
ENV AGS_LOG_LEVEL=info
ENV AGS_DATA_DIR=/app/data

# Start AGS service
ENTRYPOINT ["/usr/bin/dumb-init", "--"]
CMD ["node", "full-server.js"]