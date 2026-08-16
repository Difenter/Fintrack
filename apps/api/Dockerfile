############################
# 0) Base
FROM node:22-alpine AS base

############################
# 1) Prune — extract only files needed for `api`
FROM base AS prune

ARG SERVICE=api

WORKDIR /repo
COPY . .
RUN npm install --global turbo
RUN turbo prune ${SERVICE} --docker && cp pnpm-lock.yaml out/json/pnpm-lock.yaml

############################
# 2) Builder — install deps and compile
FROM base AS builder

ARG SERVICE=api
ARG NODE_ENV=production
ENV NODE_ENV=${NODE_ENV}

RUN corepack enable
WORKDIR /repo

COPY --from=prune /repo/out/json/ .
RUN pnpm install -r --frozen-lockfile

COPY --from=prune /repo/out/full/ .

# Build all workspace deps first, then the app itself
RUN pnpm dlx turbo build --filter=${SERVICE}^...
RUN pnpm install -r --frozen-lockfile
RUN pnpm dlx turbo build --filter=${SERVICE}

# Produce a production-only deploy folder
RUN pnpm --filter ${SERVICE} --prod deploy ./out

############################
# 3) Runtime — minimal image
FROM base AS runtime

ENV NODE_ENV=production
ENV NO_COLOR=1
ENV PORT=3000

WORKDIR /app

COPY --from=builder /repo/out/dist/ ./dist
COPY --from=builder /repo/out/node_modules/ ./node_modules

EXPOSE 3000

USER node

CMD ["node", "dist/main.js"]
