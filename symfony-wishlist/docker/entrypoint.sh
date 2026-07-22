#!/bin/sh
set -e

mkdir -p config/jwt

if [ -n "$JWT_SECRET_KEY_CONTENT" ]; then
	echo "$JWT_SECRET_KEY_CONTENT" | base64 -d > config/jwt/private.pem
fi

if [ -n "$JWT_PUBLIC_KEY_CONTENT" ]; then
	echo "$JWT_PUBLIC_KEY_CONTENT" | base64 -d > config/jwt/public.pem
fi

php bin/console cache:clear --env=prod --no-debug
php bin/console doctrine:migrations:migrate --no-interaction --allow-no-migration

exec "$@"
