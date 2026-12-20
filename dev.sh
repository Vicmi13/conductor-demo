#!/usr/bin/env bash
# Starts the app in one of three modes. Usage: ./dev.sh full | api | ui
#   full  web + profile-api + account-service, all local
#   api   web + profile-api local, account-service on "staging"
#   ui    web local, profile-api on "staging"
# Ports come from Conductor: CONDUCTOR_PORT is the first of 10 ports per workspace.
set -euo pipefail
trap 'kill 0' EXIT
cd "$(dirname "$0")"

MODE="${1:-full}"
BASE="${CONDUCTOR_PORT:-5600}"
WEB_PORT=$BASE
API_PORT=$((BASE + 1))
ACCOUNT_PORT=$((BASE + 2))
STAGING_API="http://localhost:4001"
STAGING_ACCOUNT="http://localhost:4002"

case "$MODE" in
  full)
    PORT=$ACCOUNT_PORT npm run start -w account-service &
    PORT=$API_PORT ACCOUNT_URL="http://localhost:$ACCOUNT_PORT" npm run start -w profile-api &
    API_URL="http://localhost:$API_PORT" ;;
  api)
    PORT=$API_PORT ACCOUNT_URL="$STAGING_ACCOUNT" npm run start -w profile-api &
    API_URL="http://localhost:$API_PORT" ;;
  ui)
    API_URL="$STAGING_API" ;;
  *)
    echo "Unknown mode: $MODE (use full, api or ui)"; exit 1 ;;
esac

echo "Mode: $MODE  web: http://localhost:$WEB_PORT  API: $API_URL"
VITE_API_URL="$API_URL" npm run dev -w web -- --port "$WEB_PORT" --strictPort
