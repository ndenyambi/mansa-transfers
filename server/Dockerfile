# ---------- deps ----------
FROM node:20-bookworm-slim AS deps
WORKDIR /app

# Prisma needs openssl in many environments
RUN apt-get update && apt-get install -y openssl && rm -rf /var/lib/apt/lists/*

COPY package*.json ./
RUN npm install

# ---------- build ----------
FROM node:20-bookworm-slim AS build
WORKDIR /app
RUN apt-get update && apt-get install -y openssl && rm -rf /var/lib/apt/lists/*

COPY --from=deps /app/node_modules ./node_modules

# ✅ Copy everything (includes prisma.config.ts, prisma/, src/, etc.)
COPY . .

# Generate Prisma client during build (optional but recommended)
RUN npx prisma generate

# Build NestJS
RUN npm run build

# ---------- runner ----------
FROM node:20-bookworm-slim AS runner
WORKDIR /app
ENV NODE_ENV=production

RUN apt-get update && apt-get install -y openssl && rm -rf /var/lib/apt/lists/*

# We need runtime deps for `node dist/main.js` and for Prisma CLI commands in entrypoint
COPY --from=deps /app/node_modules ./node_modules

# ✅ Copy everything (so prisma.config.ts exists in runtime too)
COPY --from=build /app ./

# Entrypoint runs prisma migrate deploy + starts server
COPY docker/entrypoint.sh ./docker/entrypoint.sh
RUN chmod +x ./docker/entrypoint.sh

EXPOSE 5000
CMD ["sh", "./docker/entrypoint.sh"]
