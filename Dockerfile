FROM node:24-bookworm-slim AS web
WORKDIR /app/client
COPY client/package*.json ./
RUN npm ci --no-audit
COPY client/ ./
RUN npm run build

FROM node:24-bookworm-slim
WORKDIR /app/server
COPY server/package*.json ./
RUN npm ci --omit=dev --no-audit
COPY server/ ./
COPY --from=web /app/client/dist /app/client/dist
ENV NODE_ENV=production PORT=3003
USER node
EXPOSE 3003
HEALTHCHECK --interval=20s --timeout=5s --start-period=40s CMD node -e "fetch('http://127.0.0.1:'+process.env.PORT+'/api/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["node","docker-start.js"]
