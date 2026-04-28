#!/usr/bin/env bash
# deploy.sh — Runs on the Hetzner CO VPS after rsync
# Called by the GitHub Actions deploy job
set -euo pipefail

APP_DIR="/var/www/supply-pulse"
SERVICE_NAME="supply-pulse"

echo "==> Deploying SupplyPulse to ${APP_DIR}"
cd "${APP_DIR}"

# Detect package manager (lockfile-based)
if [ -f "pnpm-lock.yaml" ]; then
  PM="pnpm"
elif [ -f "yarn.lock" ]; then
  PM="yarn"
else
  PM="npm"
fi

echo "==> Installing production dependencies (${PM})"
if [ "${PM}" = "pnpm" ]; then
  pnpm install --frozen-lockfile --prod
elif [ "${PM}" = "yarn" ]; then
  yarn install --frozen-lockfile --production
else
  npm ci --omit=dev
fi

echo "==> Generating Prisma client"
npx prisma generate

echo "==> Running database migrations"
npx prisma migrate deploy

echo "==> Restarting ${SERVICE_NAME} service"
sudo systemctl restart "${SERVICE_NAME}"

echo "==> Service status:"
systemctl status "${SERVICE_NAME}" --no-pager

echo "==> Deploy complete"
