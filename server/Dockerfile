# syntax=docker/dockerfile:1
# Learn With Suman - API image
FROM node:22-alpine AS deps
WORKDIR /app/server
COPY server/package.json server/package-lock.json ./
RUN npm ci --omit=dev

FROM node:22-alpine
ENV NODE_ENV=production
WORKDIR /app/server
RUN apk add --no-cache curl
COPY --from=deps /app/server/node_modules ./node_modules
COPY --chown=node:node server/package.json ./
COPY --chown=node:node server/src ./src
COPY --chown=node:node server/scripts ./scripts
COPY --chown=node:node server/content ./content
COPY --chown=node:node shared /app/shared
RUN mkdir -p /app/server/backups && chown -R node:node /app/server/backups
USER node
EXPOSE 5000
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD curl -fsS http://127.0.0.1:5000/api/health || exit 1
CMD ["node", "src/index.js"]
