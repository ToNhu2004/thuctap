# ====================================
# STAGE 1: BUILDER (Build Application)
# ====================================
FROM node:20-alpine AS builder

WORKDIR /app

COPY package.json package-lock.json* ./

RUN npm ci && \
    npm cache clean --force

COPY . .

RUN npm run build

# ====================================
# STAGE 2: RUNNER (Runtime Image)
# ====================================
FROM node:20-alpine

ENV NODE_ENV=production

WORKDIR /app

# Copy standalone build output
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public

RUN addgroup -g 1001 -S nodejs && \
    adduser -S nextjs -u 1001

RUN chown -R nextjs:nodejs /app

USER nextjs

EXPOSE 3000

CMD ["node", "server.js"]
