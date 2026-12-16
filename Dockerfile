# ---------- Build stage: install all deps and compile TypeScript ----------
FROM node:22-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm ci --ignore-scripts

COPY tsconfig.json index.ts ./
COPY types ./types
COPY src ./src
RUN npm run build

# ---------- Runtime stage: production deps + compiled JS only ----------
FROM node:22-alpine

ENV NODE_ENV=production
WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev --ignore-scripts && npm cache clean --force \
  # The app runs with plain `node`; drop the package managers bundled in the base image
  # (npm, corepack, yarn). Their own dependencies carry HIGH/CRITICAL CVEs in image scans.
  && rm -rf /usr/local/lib/node_modules/npm /usr/local/lib/node_modules/corepack /opt/yarn-* \
     /usr/local/bin/npm /usr/local/bin/npx /usr/local/bin/corepack /usr/local/bin/yarn /usr/local/bin/yarnpkg /root/.npm

COPY --from=build /app/dist ./dist

# Run as the unprivileged "node" user that ships with the official image
USER node

# Default port used by index.ts when PORT is not set
EXPOSE 3009

HEALTHCHECK --interval=30s --timeout=5s --start-period=30s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:'+(process.env.PORT||3009)+'/ping').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

CMD ["node", "dist/index.js"]
