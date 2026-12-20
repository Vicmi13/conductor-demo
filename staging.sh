#!/usr/bin/env bash
# Pretend "staging": run this once from the main checkout, in a normal terminal, before the demo.
set -euo pipefail
trap 'kill 0' EXIT
cd "$(dirname "$0")"

PORT=4002 npm run start -w account-service &
PORT=4001 ACCOUNT_URL="http://localhost:4002" npm run start -w profile-api &
echo "Staging: profile-api http://localhost:4001, account-service http://localhost:4002"
wait
