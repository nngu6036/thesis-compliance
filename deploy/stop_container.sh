#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
COMPOSE_FILE="${SCRIPT_DIR}/docker-compose.yml"

if docker compose version >/dev/null 2>&1; then
  docker compose -f "${COMPOSE_FILE}" down --remove-orphans
elif command -v docker-compose >/dev/null 2>&1; then
  docker-compose -f "${COMPOSE_FILE}" down --remove-orphans
else
  echo "Docker Compose is not installed. Install the 'docker compose' plugin or docker-compose." >&2
  exit 1
fi
