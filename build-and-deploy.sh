#!/bin/bash
set -e

echo "🔨 Building frontend..."
pnpm --filter @workspace/csms run build

echo "📦 Copying frontend dist to API server..."
mkdir -p artifacts/api-server/public
rm -rf artifacts/api-server/public/*
cp -r artifacts/csms/dist/public/* artifacts/api-server/public/

echo "🔨 Building API server..."
pnpm --filter @workspace/api-server run build

echo "✅ Build complete!"
