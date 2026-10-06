#!/bin/sh
set -e

# Run composer install if vendor/ doesn't exist on the host mount
if [ ! -d "vendor" ]; then
    echo "vendor/ not found. Running composer install..."
    composer install --no-interaction --prefer-dist
fi

# Run npm install if node_modules/ doesn't exist
if [ ! -d "node_modules" ]; then
    echo "node_modules/ not found. Running npm install..."
    npm install
fi

# Execute the main container process (e.g., php artisan serve)
exec "$@"