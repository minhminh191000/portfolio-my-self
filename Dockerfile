# Static portfolio served by Nginx
FROM nginx:1.27-alpine

LABEL org.opencontainers.image.title="portfolio-my-self" \
      org.opencontainers.image.description="Portfolio of Nguyen Van Minh — Odoo Developer" \
      org.opencontainers.image.source="https://github.com/minhminh191000/portfolio-my-self"

RUN rm -rf /usr/share/nginx/html/*
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY index.html /usr/share/nginx/html/
COPY assets/ /usr/share/nginx/html/assets/

# Cache-busting: every deploy gets new asset URLs (?v=<git commit>)
ARG VERSION=dev
RUN sed -i "s/__VERSION__/${VERSION}/g" /usr/share/nginx/html/index.html

EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s --retries=3 CMD wget -qO- http://127.0.0.1/healthz || exit 1
