#!/bin/bash

# OctoFit Tracker API Verification Script
# Tests API endpoints for both Codespaces and localhost configurations

set -e

echo "🔧 OctoFit Tracker API Configuration Test"
echo "=========================================="
echo ""

# Determine API URL
if [ -n "$CODESPACE_NAME" ]; then
    API_URL="https://$CODESPACE_NAME-8000.app.github.dev"
    echo "✅ Codespaces Detected"
    echo "   CODESPACE_NAME: $CODESPACE_NAME"
    echo "   API URL: $API_URL"
else
    API_URL="http://localhost:8000"
    echo "✅ Local Development"
    echo "   API URL: $API_URL"
fi

echo ""
echo "🌐 Testing API Endpoints"
echo "=========================================="
echo ""

# Test root endpoint
echo "1️⃣  Testing root endpoint (/):"
echo "   GET $API_URL/"
echo ""
curl -s "$API_URL/" | jq '.' 2>/dev/null || echo "   ⚠️  Could not connect to API"
echo ""

# Test health endpoint
echo "2️⃣  Testing health endpoint (/health):"
echo "   GET $API_URL/health"
echo ""
curl -s "$API_URL/health" | jq '.' 2>/dev/null || echo "   ⚠️  Could not connect to API"
echo ""

# Test users endpoint
echo "3️⃣  Testing users endpoint (/api/users):"
echo "   GET $API_URL/api/users"
echo ""
USERS_RESPONSE=$(curl -s "$API_URL/api/users" 2>/dev/null || echo '{"error":"Connection failed"}')
echo "$USERS_RESPONSE" | jq '.' 2>/dev/null || echo "   ⚠️  Could not connect to API"
USERS_COUNT=$(echo "$USERS_RESPONSE" | jq '.count' 2>/dev/null || echo "0")
echo "   📊 Total users: $USERS_COUNT"
echo ""

# Test activities endpoint
echo "4️⃣  Testing activities endpoint (/api/activities):"
echo "   GET $API_URL/api/activities"
echo ""
ACTIVITIES_RESPONSE=$(curl -s "$API_URL/api/activities" 2>/dev/null || echo '{"error":"Connection failed"}')
echo "$ACTIVITIES_RESPONSE" | jq '.' 2>/dev/null || echo "   ⚠️  Could not connect to API"
ACTIVITIES_COUNT=$(echo "$ACTIVITIES_RESPONSE" | jq '.count' 2>/dev/null || echo "0")
echo "   📊 Total activities: $ACTIVITIES_COUNT"
echo ""

echo "=========================================="
echo "✨ API Configuration Test Complete"
echo ""
echo "📝 Configuration Summary:"
echo "   Backend Port: 8000"
echo "   Environment: $([ -n "$CODESPACE_NAME" ] && echo "Codespaces" || echo "Localhost")"
echo "   API Base URL: $API_URL"
echo ""
echo "💡 To start the backend:"
echo "   npm run dev  # Development with hot reload"
echo "   npm start    # Production mode"
echo ""
echo "💡 To seed the database:"
echo "   npm run seed"
echo ""
