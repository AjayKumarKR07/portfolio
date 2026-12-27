# Build frontend static bundle
FROM node:22-alpine AS frontend-builder
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm ci
COPY frontend/ ./
RUN npm run build

# Build backend TypeScript bundle
FROM node:22-alpine AS backend-builder
WORKDIR /app/backend
COPY backend/package*.json ./
RUN npm ci
COPY backend/ ./
RUN npm run build

# Production runtime serving backend API + compiled frontend on Google Cloud Run
FROM node:22-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production
ENV SERVE_STATIC=true
ENV PORT=8080
ENV STATIC_DIR=/app/frontend/dist

COPY backend/package*.json ./backend/
RUN npm --prefix backend ci --omit=dev
COPY --from=backend-builder /app/backend/dist ./backend/dist
COPY --from=frontend-builder /app/frontend/dist ./frontend/dist

EXPOSE 8080
CMD ["node", "backend/dist/server.js"]
