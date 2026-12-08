FROM php:8.4.8-apache-bookworm

ARG SHIFTSEC_DEMO_SOURCE=https://github.com/shift-sec-ai/shiftsec-demo-open
ARG SHIFTSEC_DEMO_REVISION=""
LABEL org.opencontainers.image.source="${SHIFTSEC_DEMO_SOURCE}" \
      org.opencontainers.image.revision="${SHIFTSEC_DEMO_REVISION}"

WORKDIR /var/www/html
COPY index.html service.js sample.php ./
COPY vendor/ ./vendor/

EXPOSE 80
