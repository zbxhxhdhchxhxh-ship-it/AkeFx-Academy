#!/bin/bash
# AkeFX Academy - Render Deployment Checklist
# Bu script deployment uchun barcha narsani tekshiradi

echo "🔍 AkeFX Academy Render Deployment Pre-Check"
echo "=============================================="
echo ""

# Node version check
NODE_VERSION=$(node --version)
echo "✓ Node version: $NODE_VERSION"
if [[ "$NODE_VERSION" < "v18" ]]; then
  echo "⚠️  WARNING: Node 18+ required for Render"
fi
echo ""

# Check .gitignore
echo "Checking .gitignore..."
if grep -q "^\.env" .gitignore; then
  echo "✓ .env is in .gitignore"
else
  echo "❌ ERROR: .env is NOT in .gitignore - add it immediately!"
fi
echo ""

# Check .env.example
if [ -f ".env.example" ]; then
  echo "✓ .env.example exists"
else
  echo "⚠️  WARNING: .env.example missing - creating template helpful"
fi
echo ""

# Check package.json scripts
echo "Checking package.json scripts..."
if grep -q '"build": "npx tsx script/build.ts"' package.json; then
  echo "✓ build script found"
else
  echo "❌ ERROR: build script missing or incorrect"
fi

if grep -q '"start": "cross-env NODE_ENV=production node dist/index.cjs"' package.json; then
  echo "✓ start script found"
else
  echo "❌ ERROR: start script missing or incorrect"
fi
echo ""

# Check for required dependencies
echo "Checking required dependencies..."
for dep in express tsx cross-env; do
  if grep -q "\"$dep\"" package.json; then
    echo "✓ $dep found"
  else
    echo "❌ ERROR: $dep missing from package.json"
  fi
done
echo ""

# Check render.yaml
if [ -f "render.yaml" ]; then
  echo "✓ render.yaml configuration file exists"
else
  echo "⚠️  WARNING: render.yaml not found (can use Render UI instead)"
fi
echo ""

# Check .env file exists (local development)
if [ -f ".env" ]; then
  echo "✓ .env file exists (local development)"
else
  echo "⚠️  WARNING: .env not found - ensure environment variables set on Render dashboard"
fi
echo ""

echo "=============================================="
echo "📋 Pre-Deployment Checklist:"
echo ""
echo "Before deploying to Render:"
echo "[ ] All checks above passed (no ❌ errors)"
echo "[ ] .env file has sensitive data (not in git)"
echo "[ ] DATABASE_URL properly configured"
echo "[ ] SESSION_SECRET is 32+ characters and STRONG"
echo "[ ] All environment variables set on Render dashboard"
echo "[ ] git status is clean (all changes committed)"
echo "[ ] npm run build works locally"
echo "[ ] npm start runs without errors locally"
echo ""
echo "Ready to deploy? Push your changes and trigger deploy on Render! 🚀"
