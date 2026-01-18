#!/bin/sh
set -e

echo "▶ Prisma generate..."
npx prisma generate

echo "▶ Prisma migrate..."
# PRODUCTION-SAFE + NON-INTERACTIVE:
# - migrate deploy applies existing migrations (no prompts)
npx prisma migrate deploy

echo "▶ Starting server..."
exec npm run start:prod
