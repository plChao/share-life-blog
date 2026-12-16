#!/usr/bin/env bash
# 本機預覽:./run.sh
#   ./run.sh              開 dev server(含草稿),網址 http://localhost:1570/
#   ./run.sh prod         用正式環境設定建置後預覽,可檢查 sitemap、noindex 等實際輸出
#   PORT=8080 ./run.sh    換 port
set -euo pipefail
cd "$(dirname "$0")"

PORT="${PORT:-1570}"
MODE="${1:-dev}"

if ! command -v hugo >/dev/null 2>&1; then
  echo "找不到 hugo,請先安裝:brew install hugo" >&2
  exit 1
fi

# 主題是 git submodule,第一次 clone 後需要初始化
if [ ! -f themes/blowfish/package.json ]; then
  echo "初始化主題 submodule..."
  git submodule update --init --recursive
fi

case "$MODE" in
  dev)
    echo "預覽:http://localhost:${PORT}/  (Ctrl+C 結束)"
    exec hugo server --port "$PORT" --buildDrafts --disableFastRender \
      --baseURL "http://localhost:${PORT}/" --appendPort=false
    ;;
  prod)
    rm -rf public resources
    HUGO_ENVIRONMENT=production hugo --gc --minify --baseURL "http://localhost:${PORT}/"
    echo "預覽(正式建置):http://localhost:${PORT}/  (Ctrl+C 結束)"
    exec python3 -m http.server "$PORT" --directory public --bind 127.0.0.1
    ;;
  *)
    echo "用法:./run.sh [dev|prod]" >&2
    exit 1
    ;;
esac
