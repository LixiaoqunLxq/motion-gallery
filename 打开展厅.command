#!/bin/zsh
set -eu
cd -- "${0:A:h}"
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
url=http://127.0.0.1:8734/
if curl --noproxy '*' -fsS "$url" 2>/dev/null | grep -q '<title>动效展厅</title>'; then
  open "$url"
  exit 0
fi
if [[ ! -f dist/.gallery-ready ]]; then
  npm ci --legacy-peer-deps --no-audit --no-fund
  npm run build
fi
node serve.cjs &
gallery_pid=$!
trap 'kill "$gallery_pid" 2>/dev/null || true' EXIT
for attempt in {1..50}; do
  if curl --noproxy '*' -fsS "$url" 2>/dev/null | grep -q '<title>动效展厅</title>'; then open "$url"; break; fi
  sleep 0.2
done
wait "$gallery_pid"
