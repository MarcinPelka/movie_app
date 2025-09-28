# ---------- Build stage ----------
FROM node:18-alpine AS builder
WORKDIR /app

# Install deps based on lockfile
COPY package.json package-lock.json ./
RUN npm ci

# Copy sources
COPY . .

# Build-time envs (CRA reads them during build)
ARG REACT_APP_TMDB_API_KEY
ARG REACT_APP_TMDB_READ_ACCESS_TOKEN
ENV REACT_APP_TMDB_API_KEY=$REACT_APP_TMDB_API_KEY
ENV REACT_APP_TMDB_READ_ACCESS_TOKEN=$REACT_APP_TMDB_READ_ACCESS_TOKEN

# Build production bundle
RUN npm run build

# ---------- Runtime stage ----------
FROM nginx:alpine AS runtime

# Minimal SPA config (fallback to index.html)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Static assets
COPY --from=builder /app/build /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]


