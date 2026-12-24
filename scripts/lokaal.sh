#!/bin/sh
# Lokaal testen met een echte Postgres (PGlite) op poort 5460 en de site op poort 3160.
# Gebruik: sh scripts/lokaal.sh [dev|start]
set -e
cd "$(dirname "$0")/.."
[ -f .env.local ] || echo "ADMIN_PASSWORD=lokaal-$(openssl rand -hex 8)" > .env.local
export DB_MAX=1 NEXT_PUBLIC_SITE_URL="${NEXT_PUBLIC_SITE_URL:-http://localhost:3160}"
# lokaal betalen: allesis.nl draait dan op poort 3170
export BETAAL_BASIS="${BETAAL_BASIS:-http://localhost:3170}"
exec npx pglite-server -d ./.pglite -p 5460 --include-database-url -r "npx next ${1:-dev} -p 3160"
