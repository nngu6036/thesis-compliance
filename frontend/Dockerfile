FROM node:24-alpine AS build
ENV NODE_OPTIONS=--max-old-space-size=1536 \
    NG_BUILD_MAX_WORKERS=1 \
    NG_BUILD_PARALLEL_TS=0
WORKDIR /src/frontend
COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci
COPY frontend ./
RUN npm run build

FROM nginx:1.27-alpine
COPY frontend/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /src/public/admin /usr/share/nginx/html/admin
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q -O - http://127.0.0.1/healthz || exit 1
