
FROM oven/bun:1.4.2-alpine AS dependencies

WORKDIR /app

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

FROM dependencies AS builder

WORKDIR /app

COPY . .
RUN bun run build

FROM oven/bun:1.4.2-alpine AS production-dependencies

WORKDIR /app

COPY package.json bun.lock ./
RUN bun install --production --frozen-lockfile

FROM node:22-alpine AS production

WORKDIR /app

ENV NODE_ENV=production

COPY --from=production-dependencies /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist

EXPOSE 3000

CMD ["node", "dist/server.mjs"]
