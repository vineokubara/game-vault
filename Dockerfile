FROM php:8.5-cli

# System dependencies
RUN apt-get update && apt-get install -y \
    git \
    unzip \
    libzip-dev \
    curl \
    && rm -rf /var/lib/apt/lists/*

# PHP extensions
RUN docker-php-ext-install pdo_mysql zip bcmath

# Workdir exception
RUN git config --global --add safe.directory /var/www

# Composer
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

# Node.js and NPM
COPY --from=node:lts /usr/local/bin /usr/local/bin
COPY --from=node:lts /usr/local/lib /usr/local/lib

WORKDIR /var/www