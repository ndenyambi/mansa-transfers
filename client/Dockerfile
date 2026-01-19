# ---------- deps ----------
FROM node:20-bookworm-slim AS deps
WORKDIR /app

# Install deps (incl. dev deps needed for build)
COPY package.json package-lock.json ./
RUN npm install

# ---------- build ----------
FROM node:20-bookworm-slim AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Build Next
RUN npm run build

# ---------- runner ----------
FROM node:20-bookworm-slim AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# (Optional) improve security
RUN useradd -m nextjs && mkdir -p /app && chown -R nextjs:nextjs /app

# Copy the *entire* built project, including config files (next.config.ts),
# so you have everything you said you want available at runtime.
COPY --from=build /app ./

# If you want to slim a bit but still keep config, you can uncomment:
# RUN npm prune --omit=dev

EXPOSE 3000

USER nextjs

# `next start` reads .next + next.config.* at runtime
CMD ["npm", "run", "start"]
