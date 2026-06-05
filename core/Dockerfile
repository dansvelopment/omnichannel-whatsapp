FROM php:8.4-fpm-alpine

# Instal dependensi sistem yang dibutuhkan untuk build ekstensi PHP
RUN apk add --no-cache \
    linux-headers \
    build-base \
    autoconf \
    curl-dev \
    libzip-dev \
    zip \
    unzip \
    git

# Instal ekstensi PHP (pdo_mysql untuk MySQL 8, dan ekstensi Redis)
RUN docker-php-ext-install pdo pdo_mysql zip \
    && pecl install redis \
    && docker-php-ext-enable redis

# Set direktori kerja
WORKDIR /var/www/core

# Install Composer di dalam container
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer
